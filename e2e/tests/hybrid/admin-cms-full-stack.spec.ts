import { expect, test } from "../../fixtures";
import { ADMIN_AUTH_FILE, LEARNER_AUTH_FILE } from "../../fixtures/authPaths";

test.describe("Multi-Role RBAC UI & Hybrid PostgreSQL Validation @hybrid @db", () => {
  test.describe("Learner storageState RBAC", () => {
    test.use({ storageState: LEARNER_AUTH_FILE });

    test("Learner visiting /admin sees 403 Access Required alert", async ({ page }) => {
      await page.goto("/admin");
      await expect(
        page.getByRole("alert").filter({ hasText: "403 — Admin Access Required" })
      ).toBeVisible();
    });
  });

  test.describe("Admin storageState + Full-Stack Hybrid (API -> UI -> Postgres -> Cleanup)", () => {
    test.use({ storageState: ADMIN_AUTH_FILE });

    test("Admin accesses /admin CMS dashboard cleanly", async ({ page }) => {
      await page.goto("/admin");
      await expect(
        page.getByRole("heading", { name: "Content Management Dashboard" })
      ).toBeVisible();
      await expect(page.getByRole("tab", { name: /Interview Q&A/i })).toBeVisible();
    });

    test("Hybrid E2E: API seeds Track -> renders live on Roadmap -> verified in PostgreSQL -> cleaned up", async ({
      request,
      page,
      db,
      adminToken,
    }) => {
      const slug = `pw-hybrid-${Date.now()}`;
      const title = `Hybrid Verified Track ${Date.now()}`;

      // 1. Seed isolated track via Admin REST API
      const createRes = await request.post("/api/admin/tracks", {
        headers: { Authorization: `Bearer ${adminToken}` },
        data: {
          slug,
          title,
          description: "End-to-end hybrid test verifying API, UI, and PostgreSQL state.",
          orderIndex: 80,
          isPublished: true,
        },
      });
      expect(createRes.status()).toBe(201);
      const { track } = await createRes.json();

      try {
        // 2. Verify track renders live on the Roadmap UI
        await page.goto("/roadmap");
        await expect(page.getByRole("link", { name: title })).toBeVisible();

        // 3. Verify directly in PostgreSQL via worker-scoped pg.Pool ($1 parameterized)
        const { rows } = await db.query<{
          id: string;
          slug: string;
          is_published: boolean;
        }>("SELECT id, slug, is_published FROM tracks WHERE id = $1", [track.id]);
        expect(rows).toHaveLength(1);
        expect(rows[0].slug).toBe(slug);
        expect(rows[0].is_published).toBe(true);
      } finally {
        // 4. Guaranteed API teardown + verify deletion in PostgreSQL
        const delRes = await request.delete(`/api/admin/tracks/${track.id}`, {
          headers: { Authorization: `Bearer ${adminToken}` },
        });
        expect(delRes.status()).toBe(200);

        const { rows: afterRows } = await db.query(
          "SELECT id FROM tracks WHERE id = $1",
          [track.id]
        );
        expect(afterRows).toHaveLength(0);
      }
    });

    test("PostgreSQL relational integrity: zero orphaned lessons exist", async ({ db }) => {
      const { rows } = await db.query<{ orphan_count: number }>(
        `SELECT COUNT(*)::int AS orphan_count
         FROM lessons l
         LEFT JOIN tracks t ON t.id = l.track_id
         WHERE t.id IS NULL`
      );
      expect(rows[0].orphan_count).toBe(0);
    });
  });
});
