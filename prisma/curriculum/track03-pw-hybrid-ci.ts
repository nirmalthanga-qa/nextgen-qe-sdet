import type { SeedLesson } from "./types";

export const playwrightHybridCiLessons: SeedLesson[] = [
  {
    slug: "playwright-api-chaining-and-db",
    title: "Hybrid · Combining UI + API + DB + A11y with Enterprise Project Folder Structure",
    orderIndex: 11,
    isPublished: true,
    contentMd: `# Enterprise Hybrid Playwright Architecture (UI + API + DB + A11y)

Pure UI-only E2E tests are slow and brittle because they waste 80% of their runtime clicking through login forms, prerequisite creation screens, and cleanup modals. **Hybrid Playwright Automation** uses the **fastest, cleanest layer for each step**:
- **API (\`APIRequestContext\`):** Instant auth setup, prerequisite data creation, and guaranteed \`finally\` cleanup (< 100ms!).
- **Browser UI (\`Page\` + POM):** Verifies the **real end-user journey** (rendering, interactions, visual layout).
- **Accessibility (\`@axe-core/playwright\`):** Proves WCAG 2.1 AA compliance on the live rendered DOM.
- **PostgreSQL (\`pg.Pool\`):** Proves ground-truth persistence and clean deletion in the database!

## Visual Sequence: Complete Hybrid Test Lifecycle

\`\`\`mermaid
sequenceDiagram
  participant Test as Hybrid Playwright Spec
  participant API as REST API (/api/admin/tracks)
  participant UI as Browser UI (/)
  participant DB as PostgreSQL (pg.Pool)

  Test->>API: 1. Setup: POST /api/admin/tracks (Bearer adminToken) -> 201 { id }
  Test->>UI: 2. Verify: page.goto('/') -> Assert new track renders on live Roadmap!
  Test->>DB: 3. Ground Truth: SELECT slug, is_published FROM tracks WHERE id = $1
  DB-->>Test: Exact DB row verified!
  Test->>API: 4. Cleanup (in finally!): DELETE /api/admin/tracks/{id} -> 200 OK
  Test->>DB: 5. Confirm Deletion: SELECT COUNT(*) WHERE id = $1 -> 0 rows!
\`\`\`

## Enterprise TypeScript Project Folder Structure (Used Right Inside This Repo!)

\`\`\`text
project-root/
├── playwright.config.ts          # Projects: setup, api, chromium, mobile-chrome + webServer
├── e2e/
│   ├── .auth/                    # gitignored saved storageState JSON (admin.json, learner.json)
│   ├── setup/
│   │   └── auth.setup.ts         # Runs once before UI suites to create multi-role sessions
│   ├── fixtures/
│   │   ├── authPaths.ts          # Plain path constants (never import *.setup.ts from specs!)
│   │   └── index.ts              # Custom test.extend(): POMs (test) + pg.Pool & adminToken (worker)
│   ├── pages/
│   │   └── LoginPage.ts          # Encapsulated Page Object Models (private locators, intent methods)
│   └── tests/
│       ├── ui/                   # Learner journeys & Playground widget specs (@smoke, @playground)
│       ├── api/                  # Headless REST, Zod contracts, RBAC 401/403 & AI Lab (@api, @rbac)
│       ├── a11y/                 # Dual Light/Dark WCAG 2.1 AA axe-core & keyboard scans (@a11y)
│       └── hybrid/               # Full-stack API -> UI -> PostgreSQL -> Cleanup journeys (@hybrid, @db)
├── perf/                         # Grafana k6 smoke & staged load scripts
└── .github/workflows/ci.yml      # Sharded CI + Postgres service container + merged blob HTML report
\`\`\`

## Why This Hybrid Architecture Wins in Real Teams & Senior Interviews

| Dimension | Legacy UI-Only Suite | Enterprise Hybrid Suite |
| :--- | :--- | :--- |
| **Execution Speed** | 25–45 seconds per test (UI setup + UI cleanup) | **2–4 seconds per test** (API setup + focused UI check + API cleanup) |
| **Failure Signal** | Ambiguous (*"Couldn't find track"* — was it API, DB, or UI?) | Crystal-clear \`test.step()\` pinpoints exact failing layer in 5 seconds |
| **Parallel Safety** | Frequent collisions on shared fixtures | Zero collisions via unique per-worker slugs & scoped \`finally\` deletes |`,
    codeSnippet: `// Full-Stack Hybrid Test: API Seed -> Live UI Roadmap -> PostgreSQL Proof -> Guaranteed API Cleanup
import { expect, test } from '../../fixtures';
import { ADMIN_AUTH_FILE } from '../../fixtures/authPaths';

test.describe('Hybrid Full-Stack Journey (API -> UI -> Postgres -> Cleanup) @hybrid @db', () => {
  test.use({ storageState: ADMIN_AUTH_FILE });

  test('created track renders on live Roadmap, persists in Postgres, and cleans up cleanly', async ({
    page,
    request,
    dbPool,
    adminToken,
  }, testInfo) => {
    const slug = \`e2e-hybrid-w\${testInfo.workerIndex}-\${Date.now()}\`;
    const title = \`Hybrid Verified Track \${testInfo.workerIndex}\`;
    let createdId = '';

    try {
      await test.step('1. Seed track via Admin REST API', async () => {
        const res = await request.post('/api/admin/tracks', {
          headers: { Authorization: \`Bearer \${adminToken}\` },
          data: { slug, title, description: 'Hybrid E2E verification track', orderIndex: 98, isPublished: true },
        });
        expect(res.status()).toBe(201);
        createdId = (await res.json()).track.id;
      });

      await test.step('2. Verify live rendering on Homepage Roadmap UI', async () => {
        await page.goto('/');
        await expect(page.getByRole('heading', { name: title })).toBeVisible();
      });

      await test.step('3. Verify ground-truth row in PostgreSQL via parameterized $1 query', async () => {
        const { rows } = await dbPool.query<{ slug: string; is_published: boolean }>(
          'SELECT slug, is_published FROM tracks WHERE id = $1',
          [createdId]
        );
        expect(rows).toHaveLength(1);
        expect(rows[0]).toEqual({ slug, is_published: true });
      });
    } finally {
      if (createdId) {
        await request.delete(\`/api/admin/tracks/\${createdId}\`, {
          headers: { Authorization: \`Bearer \${adminToken}\` },
        });
      }
    }
  });
});`,
  },
  {
    slug: "playwright-ci-sharding-and-reports",
    title: "CI/CD · Dockerized Playwright, GitHub Actions Sharding & Merged Blob Reports",
    orderIndex: 12,
    isPublished: true,
    contentMd: `# Running Playwright at Scale: Docker, GitHub Actions Sharding & Merged Blob Reports

Writing a great local Playwright suite is only half the job — running it **automatically on every Pull Request in under 5 minutes** with full forensic traces and zero environment drift is what makes it a true **CI/CD Quality Gate**.

## Visual Architecture: Sharded GitHub Actions + Ephemeral PostgreSQL + Blob Merge

\`\`\`mermaid
flowchart LR
  PR["Pull Request Opened"] --> S1["Runner Shard 1/4<br/>pgvector:pg16 Service Container<br/>--shard=1/4 --reporter=blob"]
  PR --> S2["Runner Shard 2/4<br/>pgvector:pg16 Service Container<br/>--shard=2/4 --reporter=blob"]
  PR --> S3["Runner Shard 3/4<br/>pgvector:pg16 Service Container<br/>--shard=3/4 --reporter=blob"]
  PR --> S4["Runner Shard 4/4<br/>pgvector:pg16 Service Container<br/>--shard=4/4 --reporter=blob"]
  S1 --> Merge["merge-reports Job (if: always())<br/>npx playwright merge-reports --reporter html"]
  S2 --> Merge
  S3 --> Merge
  S4 --> Merge
  Merge --> HTML["1 Unified Executive HTML Report<br/>+ trace.zip Artifacts (14-day retention)"]
\`\`\`

## 5 Critical Production Rules for Playwright in Docker & GitHub Actions

| Rule | Exact Setting | What Breaks If You Skip It |
| :--- | :--- | :--- |
| **1. Chromium Shared Memory in Docker** | Pass **\`--ipc=host\`** (or \`shm_size: '1gb'\`) | Docker's tiny 64MB \`/dev/shm\` crashes Chromium tabs randomly on heavy pages! |
| **2. Matrix \`fail-fast: false\`** | \`strategy: { fail-fast: false, matrix: { shard: [1,2,3,4] } }\` | If Shard 1 fails at 1 min, GitHub kills Shards 2–4 and hides other bugs! |
| **3. Upload Evidence Always** | \`if: always()\` on \`actions/upload-artifact@v4\` | When tests fail, GitHub skips uploading the exact \`trace.zip\` & \`blob-report\` you need! |
| **4. Ephemeral Postgres Service Container** | \`services: postgres: image: pgvector/pgvector:pg16\` | No fragile shared staging DB; every PR tests against a clean migrated + seeded database! |
| **5. Merge Blob Reports** | \`--reporter=blob\` per shard → \`npx playwright merge-reports\` | Gives engineers **1 single unified HTML report** instead of downloading 4 separate zips! |

## Common Mistake vs. Senior SDET Best Practice

| Common Mistake | Senior SDET Best Practice |
| :--- | :--- |
| Installing all 3 browsers when CI only tests Chromium + Mobile Chrome | Run \`npx playwright install --with-deps chromium\` (cuts install time by 65%!) |
| Running \`npm install\` in CI | Always run \`npm ci\` with \`actions/setup-node\` \`cache: npm\` for deterministic builds |
| Forgetting \`forbidOnly: Boolean(process.env.CI)\` | Enabling \`forbidOnly\` fails CI immediately if anyone accidentally commits \`test.only()\`! |`,
    codeSnippet: `# Production Sharded Playwright CI Job (.github/workflows/ci.yml)
  e2e-sharded:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        shard: [1, 2]
    services:
      postgres:
        image: pgvector/pgvector:pg16
        env:
          POSTGRES_USER: nextgen_admin
          POSTGRES_PASSWORD: nextgen_dev_password
          POSTGRES_DB: nextgen_qe_sdet
        ports:
          - 5432:5432
        options: >-
          --health-cmd pg_isready
          --health-interval 5s
          --health-timeout 5s
          --health-retries 10
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npm run db:deploy && npm run db:seed && npm run build
      - run: npx playwright test --shard=\${{ matrix.shard }}/2 --reporter=blob
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: blob-report-\${{ matrix.shard }}
          path: blob-report/
          retention-days: 7`,
    quiz: {
      title: "Playwright Hybrid Framework & CI Sharding Check",
      questions: [
        {
          question:
            "Why does an enterprise Hybrid Playwright test create prerequisites via `APIRequestContext` and verify persistence in PostgreSQL instead of doing everything through the UI?",
          options: [
            "Playwright cannot click form buttons",
            "API setup/cleanup is 10–50x faster and far less flaky, keeping browser execution focused on real user value while PostgreSQL proves ground-truth persistence",
            "Because it disables Chromium rendering",
            "Because it removes the need for CI pipelines",
          ],
          correctIndex: 1,
          explanation:
            "Hybrid tests keep UI checks focused on real user value while using APIs for fast isolated setup/cleanup and PostgreSQL for ground-truth persistence validation.",
        },
        {
          question:
            "When running Playwright inside Docker, why should you pass `--ipc=host` (or increase `shm_size`)?",
          options: [
            "To enable TypeScript compilation",
            "To overcome Docker's default 64MB /dev/shm shared memory limit that otherwise causes Chromium tabs to crash on complex pages",
            "To expose port 5432 to the internet",
            "To merge blob reports automatically",
          ],
          correctIndex: 1,
          explanation:
            "Chromium relies heavily on shared memory (/dev/shm); Docker's 64MB default frequently causes page crashes without --ipc=host or larger shm_size.",
        },
        {
          question:
            "What does setting `forbidOnly: Boolean(process.env.CI)` in `playwright.config.ts` prevent?",
          options: [
            "Running tests on Firefox",
            "Accidentally merging a committed `test.only(...)` that would silently skip the rest of your CI test suite",
            "Uploading trace.zip artifacts",
            "Using worker-scoped fixtures",
          ],
          correctIndex: 1,
          explanation:
            "If a developer leaves `test.only()` in a spec, `forbidOnly: true` immediately fails the CI run instead of falsely reporting a green 1-test build!",
        },
      ],
    },
  },
];
