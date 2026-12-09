import { expect, test } from "../../fixtures";

test.describe("Learner UI Core Journeys @smoke", () => {
  test("homepage compares Selenium Java vs modern JS frameworks, runs live search, and links to Roadmap", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Why Modern Quality Engineering Runs on JavaScript & TypeScript/i,
      })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: /Legacy Selenium \+ Java vs\. Modern JS\/TS Frameworks/i,
      })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: /6 Pros of Modern JavaScript & TypeScript Automation Tools/i,
      })
    ).toBeVisible();

    // Centralized live search with persistent quick chips
    await page.getByRole("button", { name: "Playwright", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Tracks & Lessons" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Interview Questions" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Revision Guide Concepts" })).toBeVisible();

    // Quick chip remains visible for 1-click switching
    await expect(page.getByRole("button", { name: "Docker", exact: true })).toBeVisible();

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
    await expect(page.getByText(/Senior Quality Engineer \/ SDET/i)).toBeVisible();
    await expect(page.getByText(/Built with Next\.js/i)).toHaveCount(0);

    // Dynamic scroll-based Back-to-Top button appears on scroll and returns to top
    await page.evaluate(() => window.scrollTo(0, 900));
    const backToTop = page.getByRole("button", { name: "Back to top" });
    await expect(backToTop).toBeVisible();
    await backToTop.click();
    await expect
      .poll(async () => page.evaluate(() => window.scrollY), { timeout: 5000 })
      .toBeLessThan(20);

    // Bottom Roadmap CTA navigates to dedicated /roadmap page
    await page
      .getByRole("link", { name: /Explore the Full Learning Roadmap/i })
      .click();
    await expect(page).toHaveURL(/\/roadmap$/);
  });

  test("Roadmap renders connected milestones and switches Step 03 between Playwright (Primary) and Cypress (Elective)", async ({
    page,
  }) => {
    await page.goto("/roadmap");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Your Path from QA Foundations to AI-Driven QE/i,
      })
    ).toBeVisible();
    await expect(page.getByText("Final Goal · Capstone")).toBeVisible();

    const step03Card = page.getByTestId("step-03-dual-stream-card");
    const playwrightBtn = step03Card.getByRole("button", { name: /Playwright/i });
    const cypressBtn = step03Card.getByRole("button", { name: /Cypress/i });

    // Defaults to Playwright (Primary)
    await expect(playwrightBtn).toHaveAttribute("aria-pressed", "true");
    await expect(cypressBtn).toHaveAttribute("aria-pressed", "false");
    await expect(
      step03Card.getByRole("link", { name: /Open Playwright Stream/i })
    ).toBeVisible();

    // Switch Step 03 to Cypress Elective stream
    await cypressBtn.click();
    await expect(cypressBtn).toHaveAttribute("aria-pressed", "true");
    await expect(playwrightBtn).toHaveAttribute("aria-pressed", "false");
    await expect(
      step03Card.getByRole("link", { name: /Open Cypress Stream/i })
    ).toHaveAttribute("href", "/tracks/cypress-e2e-automation");

    // Open Cypress track and verify official curriculum lessons render
    await step03Card.getByRole("link", { name: /Open Cypress Stream/i }).click();
    await expect(page).toHaveURL(/\/tracks\/cypress-e2e-automation$/);
    await expect(
      page.getByRole("heading", { level: 1, name: /Cypress Stream/i })
    ).toBeVisible();
    await expect(
      page.getByText(/Network Control with cy\.intercept\(\)/i)
    ).toBeVisible();

    // Verify Step 04 Mobile Testing & Mobilewright track renders both chapters
    await page.goto("/tracks/mobile-testing-mobilewright");
    await expect(
      page.getByRole("heading", { level: 1, name: /Mobile Testing & Native App Automation/i })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Chapter 1 · Mobile QA Foundations/i })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Chapter 2 · Native iOS & Android Automation with Mobilewright/i })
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
