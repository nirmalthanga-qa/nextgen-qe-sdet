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

    // Visit SDET Practice Lab external link replaces Jump to Step 1
    const practiceLabLink = page.getByRole("link", { name: /Visit SDET Practice Lab/i });
    await expect(practiceLabLink).toHaveAttribute(
      "href",
      "https://sdetpracticehub.nirmal-thanga.com/"
    );
    await expect(practiceLabLink).toHaveAttribute("target", "_blank");
    await expect(page.getByRole("link", { name: /Jump to Step 1/i })).toHaveCount(0);

    // Collapsible Comparison Table (collapsed by default, expands on click)
    await expect(
      page.getByRole("heading", {
        name: /Comparison of Selenium vs\. Cypress vs\. Playwright/i,
      })
    ).toBeVisible();
    const comparisonToggle = page.getByRole("button", { name: /Compare Tools/i });
    await expect(comparisonToggle).toHaveAttribute("aria-expanded", "false");
    await comparisonToggle.click();
    await expect(
      page.getByRole("button", { name: /Hide Comparison/i })
    ).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText(/Auto-Waiting & Isolation/i)).toBeVisible();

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

  test("Roadmap switches between Traditional QE (10 Topics) and AI Evaluation & Agentic Quality (4 Topics)", async ({
    page,
  }) => {
    await page.goto("/roadmap");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Learn Quality Engineering & AI Evaluation/i,
      })
    ).toBeVisible();
    await expect(page.getByText("Final Goal · Capstone")).toHaveCount(0);

    // Path 1: Traditional Quality Engineering
    await expect(
      page.getByRole("link", { name: /Software Quality Engineering Concepts/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Git Commands for Quality Engineers/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /AI-Driven Quality Engineering/i })
    ).toBeVisible();

    // Switch to Path 2: AI Evaluation & Agentic Quality
    await page.getByRole("tab", { name: /AI Evaluation & Agentic Quality/i }).click();
    await expect(
      page.getByRole("link", { name: /ISTQB AI Testing \(CT-AI v2\.0\)/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Programming Language: Python for AI Evaluation/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Python-based AI Evaluation Tool: DeepEval/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /TypeScript-based AI Evaluation Tool: Promptfoo/i })
    ).toBeVisible();
  });

  test("Course Curriculum page renders Phase 01 (10 Topics) and Phase 02 (4 Topics)", async ({
    page,
  }) => {
    await page.goto("/curriculum");
    await expect(
      page.getByRole("heading", { level: 1, name: /Course Curriculum/i })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Traditional Quality Engineering/i })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /AI Evaluation & Agentic Quality \(4 Topics\)/i })
    ).toBeVisible();
  });

  test("Playwright track organizes all 8 chapters from Core Setup to Scaling & CI/CD", async ({
    page,
  }) => {
    await page.goto("/tracks/playwright-e2e-automation");

    for (const lessonTitle of [
      "1. Core Architecture & Setup (Basics)",
      "2. Locators, Auto-Waiting & Assertions (Basics to Intermediate)",
      "3. Handling Complex UI Interactions (Intermediate)",
      "4. Authentication & State Management (Intermediate)",
      "5. Network Interception & API Testing (Intermediate to Advanced)",
      "6. Framework Architecture & Fixtures (Advanced)",
      "7. Debugging, Visual Testing & Accessibility (Advanced)",
      "8. Scaling, CI/CD & Modern Ecosystem (Advanced)",
    ]) {
      await expect(page.getByRole("link", { name: new RegExp(lessonTitle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) })).toBeVisible();
    }

    // Zero horizontal overflow on Track page (desktop & mobile)
    const trackOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(trackOverflow).toBe(false);

    // Zero horizontal overflow on Lesson page (desktop & mobile)
    await page.goto("/tracks/playwright-e2e-automation/pw-ch1-core-architecture-and-setup");
    await expect(
      page.getByRole("heading", { level: 1, name: /1\. Core Architecture & Setup/i })
    ).toBeVisible();
    const lessonOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(lessonOverflow).toBe(false);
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

  test("Interview Q&A Bank switches between Phase 01 & Phase 02, filters by difficulty, and expands structured answer", async ({
    page,
  }) => {
    await page.goto("/interview-questions");

    await page.getByRole("button", { name: "Lead", exact: true }).click();
    await expect(
      page.getByRole("heading", { name: /SAFe PI Planning/i })
    ).toBeVisible();

    await page.getByRole("button", { name: /SAFe PI Planning/i }).click();
    await expect(page.getByText("Model Structured Answer")).toBeVisible();

    // Switch to Phase 02 (AI Evaluation & Agentic Quality)
    await page.getByRole("tab", { name: /Phase 02/i }).click();
    await page.getByRole("button", { name: "All Levels", exact: true }).click();
    await expect(
      page.getByRole("heading", { name: /DeepEval/i }).first()
    ).toBeVisible();
  });

  test("Course Curriculum filters by Phase 01 / Phase 02 and module search", async ({
    page,
  }) => {
    await page.goto("/curriculum");

    await page.getByRole("button", { name: /Phase 02 · AI Evaluation/i }).click();
    await expect(page.getByText(/DeepEval/i).first()).toBeVisible();

    await page
      .getByPlaceholder(/Search topics, chapters, or tools/i)
      .fill("Promptfoo");
    await expect(page.getByRole("heading", { name: /Promptfoo/i })).toBeVisible();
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

    // 4. AI Eval & Guardrails Simulator (DeepEval / Promptfoo)
    await page.getByRole("tab", { name: /4\. AI Eval/i }).click();
    await page.getByRole("button", { name: /Run AI Eval Gate/i }).click();
    await expect(page.getByText(/CI Eval Gate: PASS/i)).toBeVisible();
    await expect(page.getByText("Exported DeepEval Pytest Suite (test_eval.py)")).toBeVisible();
  });
});
