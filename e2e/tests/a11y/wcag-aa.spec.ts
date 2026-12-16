import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "../../fixtures";

const ROUTES_TO_SCAN = [
  { name: "Homepage", path: "/" },
  { name: "Learning Roadmap", path: "/roadmap" },
  { name: "Course Curriculum", path: "/curriculum" },
  { name: "Playwright Track", path: "/tracks/playwright-e2e-automation" },
  { name: "Mobile Testing & Mobilewright Track", path: "/tracks/mobile-testing-mobilewright" },
  { name: "Git Commands for QE Track", path: "/tracks/git-for-quality-engineers" },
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

  for (const route of ROUTES_TO_SCAN) {
    test(`${route.name} (${route.path}) has 0 WCAG 2.1 AA violations in Light & Dark modes`, async ({
      page,
    }, testInfo) => {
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
