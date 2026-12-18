import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "../../fixtures";

const ROUTES_TO_SCAN = [
  { name: "Homepage", path: "/" },
  { name: "Learning Roadmap", path: "/roadmap" },
  { name: "Course Curriculum", path: "/curriculum" },
  { name: "QA Foundations Track", path: "/tracks/qa-foundations" },
  { name: "TypeScript & JS Track", path: "/tracks/javascript-typescript" },
  { name: "Playwright Track", path: "/tracks/playwright-e2e-automation" },
  { name: "Mobile Testing & Mobilewright Track", path: "/tracks/mobile-testing-mobilewright" },
  { name: "API Validation & Swagger Track", path: "/tracks/api-validation-postman-swagger" },
  { name: "Non-Functional Testing (a11y & k6) Track", path: "/tracks/non-functional-a11y-performance" },
  { name: "Database QE (PostgreSQL) Track", path: "/tracks/database-qe-postgresql" },
  { name: "Git Commands for QE Track", path: "/tracks/git-for-quality-engineers" },
  { name: "CI/CD & Docker Track", path: "/tracks/cicd-github-actions-docker" },
  { name: "AI-Driven QE Track", path: "/tracks/ai-driven-qe" },
  { name: "ISTQB CT-AI v2.0 Track", path: "/tracks/istqb-ct-ai" },
  { name: "Python for AI Evaluation Track", path: "/tracks/python-for-ai-evaluation" },
  { name: "DeepEval AI Evaluation Track", path: "/tracks/ai-evaluation-deepeval" },
  { name: "Promptfoo AI Evaluation Track", path: "/tracks/ai-evaluation-promptfoo" },
  { name: "Revision Hub", path: "/revision" },
  { name: "Interview Q&A Bank", path: "/interview-questions" },
  { name: "AI-Driven QE Lab", path: "/ai-lab" },
  { name: "Playwright Playground", path: "/playground" },
  {
    name: "QA Foundations Lesson with Fresher Vocabulary Box",
    path: "/tracks/qa-foundations/web-and-browser-fundamentals-for-qa",
  },
  { name: "Login Page", path: "/login" },
  { name: "Register Page", path: "/register" },
];

test.describe("WCAG 2.1 AA Automated Accessibility Suite @a11y", () => {
  test("keyboard user can focus WCAG Skip-to-Main-Content link on first Tab", async ({
    page,
  }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Skip to main content" })
    ).toBeFocused();
  });

  test("Compare Tools button passes WCAG 2.1 AA contrast while hovered & expanded via keyboard in Light & Dark modes", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.addStyleTag({
      content: "*, *::before, *::after { transition-duration: 0s !important; }",
    });

    const compareBtn = page.getByRole("button", { name: /Compare Tools/i });
    for (const theme of ["light", "dark"] as const) {
      await page.evaluate((target) => {
        document.documentElement.classList.toggle("dark", target === "dark");
      }, theme);

      await compareBtn.hover();
    // Focused HeaderSearch input in Dark Mode must keep dark background & readable text
    const headerSearch = page.getByRole("searchbox", {
      name: /Search platform topics and features/i,
    });
    if (await headerSearch.isVisible()) {
      await headerSearch.click();
      await headerSearch.fill("Playwright");
      const searchScan = await new AxeBuilder({ page })
        .include("header")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(
        searchScan.violations,
        "Focused header search bar contrast violations in dark mode"
      ).toEqual([]);
    }
      const hoverScan = await new AxeBuilder({ page })
        .include("section[aria-labelledby='comparison-collapse-heading']")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(
        hoverScan.violations,
        `Hover contrast violations on Compare Tools (${theme} mode)`
      ).toEqual([]);
    }

    // Keyboard activation (Enter) expands comparison table & passes WCAG in both themes
    await compareBtn.focus();
    await page.keyboard.press("Enter");
    await expect(
      page.getByRole("button", { name: /Hide Comparison/i })
    ).toHaveAttribute("aria-expanded", "true");
    await expect(
      page.getByRole("heading", { name: /Why Playwright Is Better Than Selenium/i })
    ).toBeVisible();

    for (const theme of ["light", "dark"] as const) {
      await page.evaluate((target) => {
        document.documentElement.classList.toggle("dark", target === "dark");
      }, theme);
      const expandedScan = await new AxeBuilder({ page })
        .include("section[aria-labelledby='comparison-collapse-heading']")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(
        expandedScan.violations,
        `Expanded comparison violations (${theme} mode)`
      ).toEqual([]);
    }
  });

  test("keyboard ArrowRight switches between Phase 01 and Phase 02 tabs on /roadmap and /revision", async ({
    page,
  }) => {
    await page.goto("/roadmap");
    const tradTab = page.getByRole("tab", { name: /Traditional Quality Engineering/i });
    const aiTab = page.getByRole("tab", { name: /AI Evaluation & Agentic Quality/i });
    await tradTab.focus();
    await page.keyboard.press("ArrowRight");
    await expect(aiTab).toHaveAttribute("aria-selected", "true");

    await page.goto("/revision");
    const revTradTab = page.getByRole("tab", { name: /Traditional Quality Engineering/i });
    const revAiTab = page.getByRole("tab", { name: /AI Evaluation & Agentic Quality/i });
    await revTradTab.focus();
    await page.keyboard.press("ArrowRight");
    await expect(revAiTab).toHaveAttribute("aria-selected", "true");
  });

  for (const route of ROUTES_TO_SCAN) {
    test(`${route.name} (${route.path}) has 0 WCAG 2.1 AA violations in Light & Dark modes`, async ({
      page,
    }, testInfo) => {
      test.setTimeout(60_000);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(route.path);
      await page.addStyleTag({
        content: "*, *::before, *::after { transition-duration: 0s !important; }",
      });

      for (const theme of ["light", "dark"] as const) {
        await page.evaluate((target) => {
          document.documentElement.classList.toggle("dark", target === "dark");
        }, theme);

        const scan = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();

        await testInfo.attach(`axe-${route.name}-${theme}.json`, {
          body: JSON.stringify(scan.violations, null, 2),
          contentType: "application/json",
        });

        expect
          .soft(
            scan.violations,
            `WCAG 2.1 AA violations on ${route.path} (${theme} mode)`
          )
          .toEqual([]);
      }
    });
  }
});
