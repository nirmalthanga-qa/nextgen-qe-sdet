import { mkdirSync } from "node:fs";
import { expect, test as setup } from "@playwright/test";
import {
  ADMIN_AUTH_FILE,
  AUTH_DIR,
  LEARNER_AUTH_FILE,
} from "../fixtures/authPaths";

setup("authenticate ADMIN and save storageState", async ({ page }) => {
  mkdirSync(AUTH_DIR, { recursive: true });

  const adminPassword = process.env.ADMIN_PASSWORD ?? "123Admin@";
  // Authenticate via API on the browser context so the real HttpOnly cookie is stored
  const res = await page.request.post("/api/auth/login", {
    data: { email: "admin@nextgenqe.dev", password: adminPassword },
  });
  expect(res.status()).toBe(200);

  // Verify the HttpOnly session unlocks /admin in the real browser
  await page.goto("/admin");
  await expect(
    page.getByRole("heading", { name: "Content Management Dashboard" })
  ).toBeVisible();

  await page.context().storageState({ path: ADMIN_AUTH_FILE });
});

setup("authenticate LEARNER and save storageState", async ({ page }) => {
  mkdirSync(AUTH_DIR, { recursive: true });

  const res = await page.request.post("/api/auth/login", {
    data: { email: "learner@nextgenqe.dev", password: "Learner@1234" },
  });
  expect(res.status()).toBe(200);

  // Verify the HttpOnly session signs the learner in on the live homepage
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Sign out" })).toBeVisible();

  await page.context().storageState({ path: LEARNER_AUTH_FILE });
});
