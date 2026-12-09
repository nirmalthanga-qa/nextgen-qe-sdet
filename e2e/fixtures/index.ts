import { test as base, expect } from "@playwright/test";
import { Pool } from "pg";
import { LoginPage } from "../pages/LoginPage";

type TestFixtures = {
  loginPage: LoginPage;
};

type WorkerFixtures = {
  db: Pool;
  adminToken: string;
};

export const test = base.extend<TestFixtures, WorkerFixtures>({
  // Test-scoped Page Object fixture (fresh per test)
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  // Worker-scoped PostgreSQL connection pool (1 shared pool per parallel worker)
  db: [
    async ({}, use) => {
      const connectionString = process.env.DATABASE_URL;
      if (!connectionString) {
        throw new Error("DATABASE_URL is required for PostgreSQL DB fixtures");
      }
      const pool = new Pool({ connectionString, max: 5 });
      await use(pool);
      await pool.end();
    },
    { scope: "worker" },
  ],

  // Worker-scoped Admin JWT for fast API setup & teardown in hybrid specs
  adminToken: [
    async ({ playwright }, use) => {
      const baseURL = process.env.BASE_URL ?? "http://127.0.0.1:3005";
      const api = await playwright.request.newContext({ baseURL });
      const res = await api.post("/api/auth/login", {
        data: {
          email: "admin@nextgenqe.dev",
          password: process.env.ADMIN_PASSWORD ?? "123Admin@",
        },
      });
      if (!res.ok()) {
        throw new Error(`Admin token fixture failed with HTTP ${res.status()}`);
      }
      const body = await res.json();
      await api.dispose();
      await use(body.token as string);
    },
    { scope: "worker" },
  ],
});

export { expect };
