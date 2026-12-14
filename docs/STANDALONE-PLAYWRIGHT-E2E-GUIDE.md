# Standalone Playwright E2E Automation Blueprint for NextGen QE

Use this guide to build a **separate, production-grade Playwright (TypeScript) automation repository** that tests **NextGen QE & SDET Learning Platform** as a black-box / gray-box Application Under Test (AUT) — locally (`http://localhost:3000`) or against your deployed URL (`https://nextgenqe.nirmal-thanga.com`).

---

## 1. Target Stack & Repo Setup

```bash
mkdir nextgen-qe-e2e && cd nextgen-qe-e2e
npm init -y
npm init playwright@latest -- --lang=ts --quiet
npm install zod dotenv pg @axe-core/playwright
npm install -D @types/pg @types/node typescript
```

### Recommended Separate Repository Structure
```text
nextgen-qe-e2e/
├── .env.example
├── .gitignore                 # Ignore .env, .auth/, playwright-report/, test-results/, blob-report/
├── package.json
├── tsconfig.json              # strict: true
├── playwright.config.ts       # Projects: setup, api, chromium (1440x900), mobile-chrome (Pixel 7)
├── .github/workflows/e2e.yml  # Sharded CI (--shard=1/2, 2/2) + merge-reports
└── src/
    ├── fixtures/
    │   ├── authPaths.ts       # .auth/admin.json & .auth/learner.json
    │   └── index.ts           # Extended test() with page objects, adminToken, optional pg.Pool
    ├── pages/
    │   ├── LoginPage.ts
    │   ├── RoadmapPage.ts
    │   ├── PlaygroundPage.ts
    │   ├── AiLabPage.ts
    │   └── AdminPage.ts
    ├── schemas/
    │   └── apiSchemas.ts      # Strict Zod response contracts
    └── tests/
        ├── setup/
        │   └── auth.setup.ts  # API login -> storageState for LEARNER & ADMIN
        ├── api/
        │   ├── auth-rbac.spec.ts
        │   ├── learning-search.spec.ts
        │   └── ai-lab.spec.ts
        ├── ui/
        │   ├── home-and-roadmap.spec.ts
        │   ├── tracks-and-lessons.spec.ts
        │   ├── revision-and-interview.spec.ts
        │   └── playground.spec.ts
        ├── hybrid/
        │   └── admin-crud-e2e.spec.ts
        └── a11y/
            └── wcag-aa.spec.ts
```

---

## 2. Environment Variables (`.env`)

```env
# Local dev or deployed Vercel URL
BASE_URL="http://localhost:3000"

# Demo Learner credentials
LEARNER_EMAIL="learner@nextgenqe.dev"
LEARNER_PASSWORD="Learner@1234"

# Admin credentials (provided via CI Secrets — never hardcode in public repos!)
ADMIN_EMAIL="admin@nextgenqe.dev"
ADMIN_PASSWORD="<your-admin-password>"

# Optional: Only needed for Hybrid DB assertions (PostgreSQL pg.Pool)
DATABASE_URL=""
```

---

## 3. `playwright.config.ts` Blueprint

- **Projects:**
  1. `setup`: runs `src/tests/setup/auth.setup.ts` to populate `.auth/learner.json` and `.auth/admin.json`.
  2. `api`: runs `src/tests/api/**/*.spec.ts` (headless `APIRequestContext`, no browser needed).
  3. `chromium`: depends on `setup`, runs `ui/`, `hybrid/`, `a11y/` at `1440x900`.
  4. `mobile-chrome`: depends on `setup`, runs `ui/` on `devices["Pixel 7"]`.
- **Failure Artifacts:** `trace: "on-first-retry"`, `screenshot: "only-on-failure"`, `video: "retain-on-failure"`.
- **No `webServer` needed** when running against an already-running local dev server or deployed `https://nextgenqe.nirmal-thanga.com` (configure `BASE_URL` cleanly).

---

## 4. Complete Test Coverage Matrix (AUT Endpoints & Pages)

### A. API & RBAC Suite (`@api @rbac`)
| Endpoint | Method | Expected Coverage |
| :--- | :--- | :--- |
| `/api/health` | `GET` | `200`, Zod schema check (`ok`, `db` status) |
| `/api/auth/login` | `POST` | `200` valid Learner/Admin (verify no `passwordHash` returned), `401` invalid password |
| `/api/auth/me` | `GET` | `401` unauthenticated, `200` with Bearer token or cookie |
| `/api/tracks` | `GET` | `200`, validates 11 published tracks & lessons |
| `/api/search?q=Playwright` | `GET` | `200`, grouped tracks, lessons, revisionItems, interviewQuestions |
| `/api/revision-items` | `GET` | `200`, filter by `q` and `section` |
| `/api/interview-questions` | `GET` | `200`, filter by `category` (12 categories) & `difficulty` (`FOUNDATIONAL`/`SENIOR`/`LEAD`) |
| `/api/progress` | `GET` / `POST` | `401` unauthenticated; authenticated learner completion upsert |
| `/api/ai/rag` | `POST` | `400` short query; `200` `pgvector` ranked results & `sourceType` filter |
| `/api/ai/generate-tests` | `POST` | `200` Zod-validated scenarios (`HAPPY_PATH`, `NEGATIVE_BOUNDARY`, `RBAC_SECURITY`, `ACCESSIBILITY`) + TS spec |
| `/api/ai/triage` | `POST` | `200` deterministic failure classification + `n8nPayload` |
| `/api/ai/n8n-workflow` | `GET` | `200` downloadable JSON attachment |
| `/api/admin/overview` | `GET` | `401` unauth, `403` Learner, `200` Admin |
| `/api/admin/tracks` & `/{id}` | `POST` / `PATCH` / `DELETE` | Full Admin CRUD lifecycle + cleanup |
| `/api/admin/interview-questions` & `/{id}` | `POST` / `PATCH` / `DELETE` | Negative `400` validation + `201` -> `PATCH` -> `DELETE` -> `404` |
| `/api/openapi` & `/api/docs` | `GET` | `200` valid OpenAPI 3.0.3 JSON & Swagger UI HTML |

### B. UI User Journeys (`@smoke @ui`) — Desktop & Pixel 7 Mobile
1. **Home Page (`/`):**
   - Hero heading, Selenium Java vs. Playwright/Cypress comparison table, 6 Pros of Modern JS cards.
   - Live Search (`HomeSearch`) quick chips (`Playwright`, `Docker`), grouped result headings.
   - Light/Dark theme toggle updates `document.documentElement.classList.contains("dark")`.
   - Zero horizontal overflow (`scrollWidth <= innerWidth`), dynamic Back-to-Top button on scroll, footer link check, bottom CTA navigates to `/roadmap`.
2. **Roadmap (`/roadmap`):**
   - Renders 9 numbered core milestones + `Final Goal · Capstone`.
   - **Step 03 Dual-Stream Switcher:** Defaults to `Playwright` (`aria-pressed="true"`); clicking `Cypress` switches card link to `/tracks/cypress-e2e-automation`.
3. **Tracks & Lessons (`/tracks/[slug]` & `/tracks/[slug]/[lessonSlug]`):**
   - Verify Playwright 6 pillars (`UI`, `API`, `A11y`, `DB`, `Hybrid`, `CI/CD`), Cypress 8 lessons, Mobilewright 2 chapters (`Mobile QA Basics`, `Mobilewright`).
   - Verify `LessonVocabulary` fresher glossary box renders on technical lessons (e.g., AWS / AI / Cypress / Mobile).
   - Signed-in learner marks lesson complete & submits interactive quiz.
4. **Revision Hub (`/revision`) & Interview Bank (`/interview-questions`):**
   - Filter 218 concepts, switch to `Flashcards` mode, click `Reveal Answer`.
   - Filter 154 Q&As by category (`Cypress E2E Automation`, `Mobile Testing & Mobilewright`, etc.) and difficulty (`Lead` exact match), expand structured answer.
5. **Playwright Practice Playground (`/playground`, `/playground/iframe`, `/playground/popup`):**
   - Automate all 8 widgets:
     1. Dynamic table `.filter()` row status scoping
     2. Embedded iFrame via `page.frameLocator()`
     3. Open Shadow DOM automatic piercing
     4. Native `prompt()` dialog via `page.once("dialog")`
     5. In-memory file upload + `page.waitForEvent("download")`
     6. Drag & drop Kanban card (`dragTo`)
     7. Multi-tab popup via `context.waitForEvent("page")`
     8. Async delayed reveal with zero `waitForTimeout()`
6. **AI-Driven QE Lab (`/ai-lab`):**
   - Tab 1 (`pgvector` RAG search + citations), Tab 2 (Grounded Test Generator), Tab 3 (n8n CI Failure Triage + Download Workflow link).

### C. Hybrid & RBAC End-to-End (`@hybrid`)
- **Learner `storageState`:** Visiting `/admin` displays `403 — Admin Access Required`.
- **Admin `storageState`:** `POST /api/admin/tracks` -> verify live link on `/roadmap` -> (optional `DATABASE_URL`) verify PostgreSQL row via parameterized `$1` query -> guaranteed `try/finally` `DELETE` cleanup.

### D. Automated WCAG 2.1 AA (`@a11y`)
- Scan `/`, `/roadmap`, `/tracks/playwright-e2e-automation`, `/tracks/cypress-e2e-automation`, `/tracks/mobile-testing-mobilewright`, `/revision`, `/interview-questions`, `/ai-lab`, `/playground`, `/login` in **both Light and Dark modes** using `@axe-core/playwright` (`withTags(["wcag2a", "wcag2aa", "wcag21aa"])`).
- Keyboard check: first `Tab` on `/` focuses `Skip to main content`.

---

## 5. App-Specific Playwright Rules & Anti-Flake Notes

1. **Strict Mode `role="alert"`:** Next.js mounts `#__next-route-announcer__` (`role="alert"`). Always scope alert assertions: `page.getByRole("alert").filter({ hasText: "..." })`.
2. **Exact Matching on Short Labels:** Use `{ exact: true }` for short chip/button names (e.g., `getByRole("button", { name: "Lead", exact: true })`).
3. **Disable Transitions During `axe-core` Theme Scans:** Inject `*, *::before, *::after { transition-duration: 0s !important; }` before toggling `.dark` so mid-fade colors never trigger false contrast failures.
4. **Zero `waitForTimeout()`:** Use web-first assertions (`await expect(...).toBeVisible()`) and race-free event promises (`waitForResponse`, `waitForEvent("download")`, `waitForEvent("page")`).
5. **Guaranteed Parallel Cleanup:** Wrap Admin-created test entities in `try { ... } finally { ... }` (and `Promise.allSettled` for batch deletions) so shared staging/production DBs stay clean.

---

## 6. Starter Prompt for a New Standalone Repo Chat

Copy-paste this into a fresh workspace folder when you're ready to generate the separate Playwright project:

> Read `STANDALONE-PLAYWRIGHT-E2E-GUIDE.md` and scaffold the complete separate Playwright TypeScript E2E framework targeting `BASE_URL` (supporting both local and deployed URLs), with POM classes, Zod API schemas, multi-role `storageState` auth setup, API/UI/Hybrid/Playground/WCAG specs, and a sharded GitHub Actions workflow.
