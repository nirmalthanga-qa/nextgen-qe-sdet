import type { SeedTrack } from "./types";
import { playwrightUiLessons } from "./track03-pw-ui";
import { playwrightApiA11yDbLessons } from "./track03-pw-api-a11y-db";
import { playwrightHybridCiLessons } from "./track03-pw-hybrid-ci";

export const track03Playwright: SeedTrack = {
  slug: "playwright-e2e-automation",
  title: "End-to-End Automation Engineering (Playwright)",
  description:
    "Master all 6 Playwright engineering pillars step-by-step: UI Automation (locators, iFrames, Shadow DOM, dialogs, tabs, POM, fixtures, Clock API), API Automation (payloads, Zod contracts, chaining, RBAC, upload/download), Accessibility (WCAG 2.1 AA), PostgreSQL DB Validations, Hybrid Architecture & Sharded Docker/GitHub Actions CI/CD.",
  orderIndex: 3,
  isPublished: true,
  lessons: [
    ...playwrightUiLessons,
    ...playwrightApiA11yDbLessons,
    ...playwrightHybridCiLessons,
  ].sort((a, b) => a.orderIndex - b.orderIndex),
};
