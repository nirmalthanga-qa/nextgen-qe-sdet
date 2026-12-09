import { expect, test } from "../../fixtures";

test.describe("AI-Driven QE Lab APIs (pgvector RAG, Generator & n8n Triage) @api", () => {
  test("POST /api/ai/rag performs real PostgreSQL pgvector cosine search and supports sourceType filters", async ({
    request,
  }) => {
    const res = await request.post("/api/ai/rag", {
      data: {
        query: "How do I prevent flaky tests in Playwright CI?",
        topK: 5,
        sourceType: "ALL",
      },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();

    expect(body.engine).toBe("postgresql-pgvector-cosine");
    expect(body.groundedAnswer).toContain("PostgreSQL pgvector");
    expect(body.matches.length).toBeGreaterThan(0);
    expect(body.matches.length).toBeLessThanOrEqual(5);

    for (const match of body.matches) {
      expect(typeof match.id).toBe("string");
      expect(typeof match.title).toBe("string");
      expect(match.href).toMatch(/^\//);
      expect(match.similarityPct).toBeGreaterThanOrEqual(0);
      expect(match.similarityPct).toBeLessThanOrEqual(100);
    }

    // Verify sourceType filtering strictly scopes results
    const filtered = await request.post("/api/ai/rag", {
      data: {
        query: "SAFe PI Planning Scrum velocity",
        topK: 3,
        sourceType: "INTERVIEW",
      },
    });
    expect(filtered.status()).toBe(200);
    const filteredBody = await filtered.json();
    expect(filteredBody.matches.length).toBeGreaterThan(0);
    for (const match of filteredBody.matches) {
      expect(match.sourceType).toBe("INTERVIEW");
    }
  });

  test("POST /api/ai/rag rejects invalid short queries with HTTP 400", async ({
    request,
  }) => {
    const res = await request.post("/api/ai/rag", {
      data: { query: "hi" },
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.error).toBe("Validation failed");
    expect(body.details.query).toBeTruthy();
  });

  test("POST /api/ai/generate-tests returns grounded Zod-validated scenarios and Playwright TypeScript spec", async ({
    request,
  }) => {
    const res = await request.post("/api/ai/generate-tests", {
      data: {
        story:
          "As an ADMIN, I want to publish a new Revision Item on /admin so learners can study it in Flashcard mode on /revision.",
        targetRoute: "/revision",
        includeRbac: true,
        includeA11y: true,
      },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();

    expect(body.scenarios).toHaveLength(4);
    expect(body.scenarios.map((s: { category: string }) => s.category)).toEqual([
      "HAPPY_PATH",
      "NEGATIVE_BOUNDARY",
      "RBAC_SECURITY",
      "ACCESSIBILITY",
    ]);
    expect(body.playwrightSpec).toContain("getByRole('heading'");
    expect(body.playwrightSpec).toContain("AxeBuilder");
    expect(body.playwrightSpec).toContain("'/revision'");
    expect(body.groundedSources.length).toBeGreaterThan(0);
    expect(body.guardrails.length).toBeGreaterThanOrEqual(3);

    // Negative validation on too-short story
    const bad = await request.post("/api/ai/generate-tests", {
      data: { story: "too short", targetRoute: "no-leading-slash" },
    });
    expect(bad.status()).toBe(400);
  });

  test("POST /api/ai/triage classifies CI failure categories deterministically and emits n8n webhook payload", async ({
    request,
  }) => {
    const cases = [
      {
        label: "a11y",
        log: "Error: WCAG 2.1 AA color-contrast violation: ratio 2.51 < 4.5:1",
        expectedCause: "a11y_violation",
        expectedBlock: true,
      },
      {
        label: "locator",
        log: "Error: strict mode violation: getByRole('button', { name: 'Edit' }) resolved to 9 elements",
        expectedCause: "locator_changed",
        expectedBlock: false,
      },
      {
        label: "backend",
        log: "HTTP 500 Internal Server Error — PrismaClientKnownRequestError P1001",
        expectedCause: "backend_regression",
        expectedBlock: true,
      },
      {
        label: "rbac",
        log: "Expected HTTP 403 Forbidden for LEARNER role on POST /api/admin/tracks",
        expectedCause: "rbac_auth_failure",
        expectedBlock: true,
      },
    ];

    for (const c of cases) {
      const res = await request.post("/api/ai/triage", {
        data: {
          specName: `e2e/tests/${c.label}.spec.ts`,
          errorLog: c.log,
          branch: "feature/ai-lab",
          forwardToN8n: false,
        },
      });
      expect(res.status()).toBe(200);
      const body = await res.json();
      expect(body.triage.rootCause).toBe(c.expectedCause);
      expect(body.triage.shouldBlockRelease).toBe(c.expectedBlock);
      expect(body.n8nPayload.event).toBe("ci.playwright.failure_triaged");
      expect(body.n8nPayload.branch).toBe("feature/ai-lab");
      expect(body.n8nDelivery.forwarded).toBe(false);
    }
  });

  test("Live LLM provider toggle falls back gracefully when API keys are absent & n8n workflow JSON downloads cleanly", async ({
    request,
  }) => {
    // 1. Requesting gemini/openai without keys must gracefully fall back to local engine (200 OK)
    const ragRes = await request.post("/api/ai/rag", {
      data: {
        query: "Explain Playwright Strict Mode and auto-waiting",
        topK: 3,
        provider: "gemini",
      },
    });
    expect(ragRes.status()).toBe(200);
    const ragBody = await ragRes.json();
    expect(["local", "gemini"]).toContain(ragBody.providerUsed);
    expect(typeof ragBody.providerNote).toBe("string");
    expect(ragBody.matches.length).toBeGreaterThan(0);

    // 2. Downloadable importable n8n workflow JSON endpoint
    const wfRes = await request.get("/api/ai/n8n-workflow");
    expect(wfRes.status()).toBe(200);
    expect(wfRes.headers()["content-disposition"]).toContain(
      "nextgen-qe-ci-failure-triage-workflow.json"
    );
    const wfJson = await wfRes.json();
    expect(wfJson.name).toContain("NextGen QE");
    expect(Array.isArray(wfJson.nodes)).toBe(true);
    expect(wfJson.nodes.length).toBeGreaterThanOrEqual(4);
  });
});
