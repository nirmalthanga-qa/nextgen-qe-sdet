import { expect, test } from "../../fixtures";

test.describe("Learner UI Core Journeys @smoke", () => {
  test("homepage renders Structured Steps Roadmap diagram, external right-side labs, header search, and theme toggle", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Master Modern Quality Engineering, Step by Step/i,
      })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Structured Steps Roadmap/i })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Interactive Labs & Docs/i })
    ).toBeVisible();

    // Right-side external lab links
    const labsPanel = page.getByRole("complementary", {
      name: /Interactive Labs & Docs/i,
    });
    for (const label of ["AI Lab", "Playground", "API Docs"]) {
      await expect(
        labsPanel.getByRole("link", { name: new RegExp(label, "i") })
      ).toHaveAttribute("target", "_blank");
    }

    // Header search bar (desktop)
    const searchInput = page.getByRole("searchbox", {
      name: /Search platform topics and features/i,
    });
    if (await searchInput.isVisible()) {
      await searchInput.fill("Playwright");
      await expect(
        page.getByRole("region", { name: "Search results" })
      ).toBeVisible();
    }

    // Light / Dark theme toggle updates root html class
    const themeBtn = page.getByRole("button", { name: /Switch to (dark|light) mode/i });
    const wasDark = await page.evaluate(() =>
      document.documentElement.classList.contains("dark")
    );
    await themeBtn.click();
    const isDarkNow = await page.evaluate(() =>
      document.documentElement.classList.contains("dark")
    );
    expect(isDarkNow).toBe(!wasDark);

    // Zero horizontal overflow on both desktop & Pixel 7 mobile viewports
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasOverflow).toBe(false);

    // Footer credit link & removal of legacy "Built with" copy
    const devLink = page.getByRole("link", { name: "Nirmal Kumar" });
    await expect(devLink).toHaveAttribute("href", "https://nirmal-thanga.com/");
    await expect(page.getByText(/using AI-assisted workflows/i)).toBeVisible();
    await expect(page.getByText(/Built with Next\.js/i)).toHaveCount(0);

    // Dynamic scroll-based Back-to-Top button appears on scroll and returns to top
    await page.evaluate(() => window.scrollTo(0, 900));
    const backToTop = page.getByRole("button", { name: "Back to top" });
    await expect(backToTop).toBeVisible();
    await backToTop.click();
    await expect
      .poll(async () => page.evaluate(() => window.scrollY), { timeout: 5000 })
      .toBeLessThan(20);

    // Start Learning Path CTA navigates to /roadmap
    await page.getByRole("link", { name: /Start Learning Path/i }).click();
    await expect(page).toHaveURL(/\/roadmap$/);
  });

  test("Roadmap renders ISTQB Step 1, TypeScript/Python Step 2, Mobilewright, and DeepEval AI Evaluation", async ({
    page,
  }) => {
    await page.goto("/roadmap");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Your Path from QE Concepts to AI-Driven QE/i,
      })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Software Quality Engineering Concepts/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Pick a Programming Language \(TypeScript & Python\)/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /AI Evaluation Engineering \(DeepEval · Python\)/i })
    ).toBeVisible();
    await expect(page.getByText("Final Goal · Capstone")).toBeVisible();

    // Verify Step 1 ISTQB CT-AI v2.0 section
    await page.goto("/tracks/qa-foundations");
    await expect(
      page.getByRole("heading", { name: /ISTQB Certified Tester AI Testing \(CT-AI v2\.0\)/i })
    ).toBeVisible();

    // Verify Step 3 Mobile Testing & Mobilewright chapters
    await page.goto("/tracks/mobile-testing-mobilewright");
    await expect(
      page.getByRole("heading", { level: 1, name: /Mobile Testing & Native App Automation/i })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Chapter 1 · Mobile QA Foundations/i })
    ).toBeVisible();

    // Verify DeepEval track
    await page.goto("/tracks/ai-evaluation-deepeval");
    await expect(
      page.getByRole("heading", { level: 1, name: /AI Evaluation Engineering \(DeepEval/i })
    ).toBeVisible();
  });

  test("Playwright track differentiates all 6 engineering pillars (UI, API, A11y, DB, Hybrid, CI/CD)", async ({
    page,
  }) => {
    await page.goto("/tracks/playwright-e2e-automation");

    for (const heading of [
      "UI Automation",
      "API Automation",
      "Accessibility (A11y) Automation",
      "Database Validations (PostgreSQL)",
      "Hybrid Framework (UI + API + DB + A11y)",
      "CI/CD for Playwright (Docker & GitHub Actions)",
    ]) {
      await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    }
  });

  test("Revision Hub filters concepts and toggles Flashcard Mode", async ({ page }) => {
    await page.goto("/revision");

    await page.getByLabel("Filter revision concepts").fill("Playwright");
    await expect(
      page.getByRole("heading", { name: /Playwright Automation Concepts/i })
    ).toBeVisible();

    await page.getByRole("button", { name: "Flashcards" }).click();
    await page.getByRole("button", { name: "Reveal Answer" }).click();
    await expect(page.getByText("Simple Definition")).toBeVisible();
    await expect(page.getByText("Real-World Example")).toBeVisible();
  });

  test("Interview Q&A Bank filters by difficulty and expands structured answer", async ({
    page,
  }) => {
    await page.goto("/interview-questions");

    await page.getByRole("button", { name: "Lead", exact: true }).click();
    await expect(
      page.getByRole("heading", { name: /SAFe PI Planning/i })
    ).toBeVisible();

    await page.getByRole("button", { name: /SAFe PI Planning/i }).click();
    await expect(page.getByText("Model Structured Answer")).toBeVisible();
  });

  test("AI-Driven QE Lab runs pgvector RAG search, Test Generator, and n8n Failure Triage", async ({
    page,
  }) => {
    await page.goto("/ai-lab");

    await expect(
      page.getByRole("heading", { level: 1, name: /AI-Driven QE Interactive Lab/i })
    ).toBeVisible();
    await expect(page.getByText(/\d+ Vector Chunks/)).toBeVisible();

    // 1. pgvector Semantic RAG
    await page.getByRole("button", { name: /Run pgvector Semantic Search/i }).click();
    await expect(
      page.getByText(/Grounded Synthesis \(postgresql-pgvector-cosine\)/i)
    ).toBeVisible();
    await expect(page.getByText(/cosine similarity/i).first()).toBeVisible();

    // 2. Grounded Test Generator
    await page.getByRole("tab", { name: /2\. Grounded Test Generator/i }).click();
    await page
      .getByRole("button", { name: /Generate Grounded Plan & Playwright Spec/i })
      .click();
    await expect(page.getByText("TC-01 · HAPPY_PATH")).toBeVisible();
    await expect(page.getByText("TC-04 · ACCESSIBILITY")).toBeVisible();
    await expect(page.getByText("Generated Playwright (TypeScript) Spec")).toBeVisible();

    // 3. n8n CI Failure Triage + Downloadable Workflow JSON link
    await page.getByRole("tab", { name: /3\. n8n CI Failure Triage/i }).click();
    await expect(
      page.getByRole("link", { name: /Download n8n Workflow JSON/i })
    ).toBeVisible();
    await page.getByRole("button", { name: "WCAG Contrast Failure" }).click();
    await page
      .getByRole("button", { name: /Classify Failure & Build n8n Webhook Payload/i })
      .click();
    await expect(page.getByText("rootCause: a11y_violation")).toBeVisible();
    await expect(page.getByText("Block Release Gate")).toBeVisible();
  });
});
