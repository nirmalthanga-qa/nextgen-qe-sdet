import { expect, test } from "@playwright/test";
import { z } from "zod";

const HealthSchema = z.object({
  status: z.literal("ok"),
  database: z.literal("connected"),
  timestamp: z.string(),
});

const SearchSchema = z.object({
  query: z.string(),
  tracks: z.array(z.object({ id: z.string().uuid(), slug: z.string(), title: z.string() })),
  lessons: z.array(z.object({ id: z.string().uuid(), slug: z.string(), title: z.string() })),
  revisionItems: z.array(z.object({ id: z.string().uuid(), concept: z.string() })),
  interviewQuestions: z.array(z.object({ id: z.string().uuid(), question: z.string() })),
  total: z.number().int().min(1),
});

test.describe("REST API, Contracts & RBAC Security @api @rbac", () => {
  test("GET /api/health and GET /api/search match strict Zod schemas", async ({
    request,
  }) => {
    const healthRes = await request.get("/api/health");
    expect(healthRes.status()).toBe(200);
    expect(HealthSchema.safeParse(await healthRes.json()).success).toBe(true);

    const searchRes = await request.get("/api/search", {
      params: { q: "Playwright", limit: "5" },
    });
    expect(searchRes.status()).toBe(200);
    const searchJson = await searchRes.json();
    const parsed = SearchSchema.safeParse(searchJson);
    expect(parsed.success, JSON.stringify(parsed.error?.issues)).toBe(true);
  });

  const rbacCases = [
    { role: "UNAUTHENTICATED", email: null, password: null, expectedStatus: 401 },
    {
      role: "LEARNER",
      email: "learner@nextgenqe.dev",
      password: "Learner@1234",
      expectedStatus: 403,
    },
    {
      role: "ADMIN",
      email: "admin@nextgenqe.dev",
      password: process.env.ADMIN_PASSWORD ?? "123Admin@",
      expectedStatus: 200,
    },
  ] as const;

  for (const tc of rbacCases) {
    test(`GET /api/admin/overview enforces RBAC for ${tc.role} -> HTTP ${tc.expectedStatus}`, async ({
      request,
    }) => {
      const headers: Record<string, string> = {};
      if (tc.email && tc.password) {
        const login = await request.post("/api/auth/login", {
          data: { email: tc.email, password: tc.password },
        });
        expect(login.status()).toBe(200);
        const body = await login.json();
        expect(body.user).not.toHaveProperty("passwordHash");
        headers.Authorization = `Bearer ${body.token}`;
      }

      const res = await request.get("/api/admin/overview", { headers });
      expect(res.status()).toBe(tc.expectedStatus);
    });
  }

  test("ADMIN Interview Q&A CRUD chaining (POST -> PATCH -> DELETE -> 404) & validation", async ({
    request,
  }) => {
    const login = await request.post("/api/auth/login", {
      data: {
        email: "admin@nextgenqe.dev",
        password: process.env.ADMIN_PASSWORD ?? "123Admin@",
      },
    });
    const { token } = await login.json();
    const headers = { Authorization: `Bearer ${token}` };

    // Negative validation test -> 400
    const badRes = await request.post("/api/admin/interview-questions", {
      headers,
      data: { category: "X", question: "Short", answerMd: "No" },
    });
    expect(badRes.status()).toBe(400);

    // Create -> 201
    const createRes = await request.post("/api/admin/interview-questions", {
      headers,
      data: {
        category: "Playwright",
        difficulty: "SENIOR",
        question: "How does Playwright APIRequestContext support API chaining in CI?",
        answerMd: "Extract tokens/IDs from responses and pass them via Authorization headers.",
        followUpTip: "Always clean up created entities in a finally block.",
      },
    });
    expect(createRes.status()).toBe(201);
    const { question } = await createRes.json();

    try {
      // Update -> 200
      const patchRes = await request.patch(
        `/api/admin/interview-questions/${question.id}`,
        {
          headers,
          data: { difficulty: "LEAD" },
        }
      );
      expect(patchRes.status()).toBe(200);
      const patched = await patchRes.json();
      expect(patched.question.difficulty).toBe("LEAD");
    } finally {
      // Delete -> 200
      const delRes = await request.delete(
        `/api/admin/interview-questions/${question.id}`,
        { headers }
      );
      expect(delRes.status()).toBe(200);

      // Idempotent second delete -> 404
      const delAgain = await request.delete(
        `/api/admin/interview-questions/${question.id}`,
        { headers }
      );
      expect(delAgain.status()).toBe(404);
    }
  });
});
