import type { SeedTrack } from "./types";

export const track07CicdDocker: SeedTrack = {
  slug: "cicd-github-actions-docker",
  title: "CI/CD & Containerization for SDETs (GitHub Actions & Docker)",
  description:
    "End-to-end SDET DevOps engineering beyond Playwright: Dockerfiles, layer caching, Docker Compose service stacks, GitHub Actions multi-job pipelines, quality gates, secrets/vars, matrix strategies, and release automation.",
  orderIndex: 9,
  isPublished: true,
  lessons: [
    {
      slug: "docker-images-containers-and-dockerfile",
      title: "Containers vs. VMs, Dockerfiles, Layer Caching & .dockerignore",
      orderIndex: 1,
      isPublished: true,
      contentMd: `# Containers vs. VMs, Dockerfiles & Layer Caching

*"It works on my MacBook, why did it fail in CI?"* — **Docker** eliminates environment drift permanently by packaging the exact Linux OS libraries, Node.js runtime, Chromium binaries, and dependencies into one immutable, reproducible **Image**.

## Visual Comparison: Virtual Machines vs. Docker Containers

\`\`\`mermaid
flowchart TD
  subgraph VM["Traditional Virtual Machines (Heavy)"]
    VHost["Host Hardware + OS + Hypervisor"] --> VG1["Full Guest OS #1 (GBs)<br/>App A"]
    VHost --> VG2["Full Guest OS #2 (GBs)<br/>App B"]
  end
  subgraph DC["Docker Containers (Fast & Lightweight)"]
    DHost["Host Hardware + Linux Kernel + Docker Engine"] --> C1["Container #1 (MBs)<br/>Next.js App"]
    DHost --> C2["Container #2 (MBs)<br/>PostgreSQL pgvector"]
    DHost --> C3["Container #3 (MBs)<br/>Playwright Runner"]
  end
\`\`\`

## Visual Guide: Dockerfile Layer Caching (2-Second Rebuilds vs. 3-Minute Rebuilds)

\`\`\`mermaid
flowchart LR
  L1["Layer 1: FROM playwright:noble<br/>(Cached)"] --> L2["Layer 2: COPY package*.json ./<br/>(Cached unless deps change)"]
  L2 --> L3["Layer 3: RUN npm ci<br/>(Cached — saves 90+ seconds!)"]
  L3 --> L4["Layer 4: COPY . .<br/>(Rebuilds fast when tests change)"]
\`\`\`

## Core Docker Terms Every SDET Must Know

| Term | Plain-English Analogy | Practical QA Example |
| :--- | :--- | :--- |
| **Dockerfile** | The recipe / build instructions | Text file declaring base image, \`npm ci\`, and default \`CMD\` |
| **Docker Image** | Read-only blueprint (like a \`class\`) | \`pgvector/pgvector:pg16\` or \`nextgen-test-runner:latest\` |
| **Docker Container** | Live running instance (like \`new Obj()\`) | \`nextgen-qe-postgres\` running on \`localhost:5432\` |
| **\`.dockerignore\`** | Exclusion filter for build context | Excludes \`node_modules/\`, \`.next/\`, \`.git/\`, \`playwright-report/\` so builds stay lean and fast |

> [!TIP]
> **Layer Caching Rule:** Always copy \`package.json\` + \`package-lock.json\` and run \`npm ci\` **before** \`COPY . .\`. Whenever you edit a single Playwright spec, Docker reuses the cached \`node_modules\` layer automatically!`,
      codeSnippet: `# Clean SDET Test Runner Dockerfile with Optimal Layer Caching
FROM mcr.microsoft.com/playwright:v1.50.0-noble

WORKDIR /app

# 1. Copy lockfile first so npm ci layer stays cached across test edits
COPY package.json package-lock.json ./
RUN npm ci

# 2. Copy application & E2E tests afterward
COPY . .

# 3. Default test command
CMD ["npx", "playwright", "test"]`,
    },
    {
      slug: "docker-compose-and-github-actions-gates",
      title: "Multi-Service Docker Compose Stacks, Volumes, Healthchecks & --ipc=host",
      orderIndex: 2,
      isPublished: true,
      contentMd: `# Multi-Service Docker Compose Stacks & Test Isolation

Real full-stack testing requires multiple cooperating services: your **Next.js App**, **PostgreSQL (\`pgvector\`)**, optional **n8n** workflow engine, and **Playwright Test Runner**. **Docker Compose** boots the entire stack on one isolated private network with a single command.

## Visual Architecture: Multi-Service Docker Compose Network

\`\`\`mermaid
flowchart LR
  subgraph Net["Private Docker Compose Network (nextgen-net)"]
    App["web (Next.js)<br/>http://web:3000"] -->|"Service DNS: postgres:5432"| DB[("postgres (pgvector:pg16)<br/>healthcheck: pg_isready")]
    Runner["test-runner (Playwright)<br/>ipc: host"] -->|"HTTP E2E"| App
    Runner -->|"SQL Validation"| DB
    N8N["n8n (profile: ai)<br/>http://n8n:5678"] -->|"Webhook Triage"| App
  end
  Host["Your MacBook / CI Host<br/>./playwright-report"] <-->|"Bind Volume Mount"| Runner
  Vol[("Named Volume<br/>nextgen_pgdata")] <--> DB
\`\`\`

## 4 Docker Compose Features That Prevent Flaky Runs

| Feature | Problem It Solves | Exact Config |
| :--- | :--- | :--- |
| **Service DNS** | \`localhost\` inside Container A means Container A, NOT Postgres! | Connect via service name: \`postgresql://...@postgres:5432/nextgen_qe_sdet\` |
| **Healthchecks + \`depends_on\`** | App/tests crash because Postgres container started but isn't accepting SQL yet | \`condition: service_healthy\` waits until \`pg_isready\` exits \`0\` |
| **Bind & Named Volumes** | Container exits wipe internal files | Named volume persists DB data; bind mount \`./playwright-report:/app/playwright-report\` saves test reports to host |
| **Shared Memory (\`ipc: host\`)** | Docker defaults \`/dev/shm\` to 64MB, causing Chromium tabs to crash with \`SIGBUS\` | Set \`ipc: host\` (or \`shm_size: '1gb'\`) on browser runner containers |

> [!TIP]
> In our repo's \`docker-compose.yml\`, we use **Compose Profiles** (\`profiles: ["ai"]\`) for \`n8n\`: \`docker compose up -d\` starts PostgreSQL fast for daily coding, while \`docker compose --profile ai up -d\` starts PostgreSQL + n8n together!`,
      codeSnippet: `# Multi-service docker-compose.yml pattern for reproducible full-stack QA
services:
  postgres:
    image: pgvector/pgvector:pg16
    environment:
      POSTGRES_USER: nextgen_admin
      POSTGRES_PASSWORD: nextgen_dev_password
      POSTGRES_DB: nextgen_qe_sdet
    ports:
      - "5432:5432"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U nextgen_admin -d nextgen_qe_sdet"]
      interval: 5s
      timeout: 5s
      retries: 10
    volumes:
      - nextgen_pgdata:/var/lib/postgresql/data

  test-runner:
    build: .
    ipc: host
    depends_on:
      postgres:
        condition: service_healthy
    environment:
      DATABASE_URL: postgresql://nextgen_admin:nextgen_dev_password@postgres:5432/nextgen_qe_sdet
    volumes:
      - ./playwright-report:/app/playwright-report

volumes:
  nextgen_pgdata:`,
    },
    {
      slug: "github-actions-architecture-and-triggers",
      title: "GitHub Actions Architecture: Workflows, Triggers, Runners, Jobs & Service Containers",
      orderIndex: 3,
      isPublished: true,
      contentMd: `# GitHub Actions Architecture for Full-Stack SDETs

**GitHub Actions** turns your quality strategy into executable YAML inside \`.github/workflows/\` — automatically verifying every Pull Request, nightly regression window, and release tag on clean cloud VMs.

## Visual Pipeline: Triggers → Jobs → Service Containers

\`\`\`mermaid
flowchart TD
  T1["pull_request (main)<br/>Fast PR Gate"] --> W["GitHub Actions Workflow"]
  T2["schedule (0 2 * * *)<br/>Nightly Full Regression + k6"] --> W
  T3["workflow_dispatch<br/>Manual Run w/ Tag Input"] --> W

  W --> J1["Job 1: quality-gate<br/>ubuntu-latest + pgvector Service Container"]
  J1 -->|"needs: [quality-gate]"| J2["Job 2: e2e-sharded (Matrix 1/2, 2/2)"]
  J2 -->|"needs: [e2e-sharded] + if: always()"| J3["Job 3: merge-reports<br/>Single Executive HTML Report"]
\`\`\`

## Choosing the Right Trigger for Each Test Layer

| Trigger (\`on:\`) | Ideal Test Scope | Target Feedback Time |
| :--- | :--- | :--- |
| **\`pull_request\`** | Typecheck + Build + API/RBAC + \`@smoke\` UI + WCAG A11y | **3–8 minutes** (keeps developers moving!) |
| **\`push\` (to \`main\`)** | Full regression + Staging deploy + post-deploy synthetic smoke | **10–15 minutes** |
| **\`schedule\` (cron)** | Cross-browser full suite + k6 Load Test + n8n AI failure triage | Overnight (e.g., \`0 2 * * *\`) |
| **\`workflow_dispatch\`** | On-demand QA run targeting Staging or a specific grep tag (\`@a11y\`, \`@rbac\`) | Anytime via GitHub UI button |

## Service Containers (\`services:\`) — Zero External Staging Dependency
Instead of pointing PR tests at a fragile shared staging database, GitHub Actions spins up an **ephemeral \`pgvector/pgvector:pg16\` Service Container** right inside the runner VM. Every PR runs Prisma migrations + \`npm run db:seed\` + Playwright DB tests against a pristine database that disappears cleanly when the job ends!`,
      codeSnippet: `# .github/workflows/ci.yml — Triggers & PostgreSQL pgvector Service Container
name: Full-Stack Quality Pipeline
on:
  pull_request:
    branches: [main]
  push:
    branches: [main]
  schedule:
    - cron: '0 2 * * *'
  workflow_dispatch:
    inputs:
      grepTag:
        description: 'Optional Playwright grep tag (e.g. @smoke, @a11y, @api)'
        required: false
        default: ''

jobs:
  verify:
    runs-on: ubuntu-latest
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
          --health-retries 10`,
    },
    {
      slug: "secrets-caching-artifacts-and-gates",
      title: "Secrets vs. Vars, Caching, Failure Artifacts & Branch Protection Gates",
      orderIndex: 4,
      isPublished: true,
      contentMd: `# Secrets, Caching, Artifacts & Branch Protection Quality Gates

A CI pipeline that merely runs isn't enough — a production SDET pipeline must be **fast** (cached), **secure** (masked secrets), **forensically debuggable** (\`if: always()\` artifacts), and **unenforceable-to-bypass** (Branch Protection Rules).

## Visual Flow: Secure Evidence Collection & Merge Protection

\`\`\`mermaid
flowchart LR
  Code["Developer Opens PR"] --> Run["CI Runs Build + Tests<br/>Uses secrets.* & npm cache"]
  Run -->|"Pass OR Fail"| Art["if: always()<br/>Upload trace.zip + HTML Report"]
  Run -->|"Green Check"| Gate{"Branch Protection Gate<br/>All Required Checks Passed?"}
  Gate -->|"Yes"| Merge["Merge to main Allowed"]
  Gate -->|"No"| Block["Merge Blocked<br/>Inspect Uploaded Trace Artifact"]
\`\`\`

## \`secrets\` vs. \`vars\` in GitHub Actions

| Configuration Type | Visibility in Logs & UI | Store Here |
| :--- | :--- | :--- |
| **GitHub Secrets (\`\${{ secrets.* }}\`)** | Encrypted at rest & automatically masked as \`***\` in CI logs | \`DATABASE_URL\`, \`JWT_SECRET\`, \`AWS_ROLE_ARN\`, \`N8N_TRIAGE_WEBHOOK_URL\`, \`OPENAI_API_KEY\` |
| **GitHub Variables (\`\${{ vars.* }}\`)** | Plaintext visible to collaborators | \`STAGING_BASE_URL\`, \`NODE_VERSION\`, \`PLAYWRIGHT_SHARDS\` |

> [!WARNING]
> **The #1 CI Artifact Mistake:** Forgetting \`if: always()\` on \`actions/upload-artifact@v4\`! When a Playwright test fails, GitHub Actions skips all remaining steps by default—meaning you lose the exact \`trace.zip\`, screenshots, and axe-core JSON needed to debug the failure!

## Turning Tests Into True Branch Protection Quality Gates
Configure **Repository Settings → Branches → Branch protection rules** on \`main\`:
- Require status checks to pass before merging (\`quality-gate\`, \`e2e-sharded\`, \`merge-reports\`).
- Require branches to be up to date before merging.
- Quality becomes automatic engineering policy instead of a manual checklist.`,
      codeSnippet: `      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies (reproducible lockfile)
        run: npm ci

      - name: Apply Prisma migrations & seed pgvector knowledge base
        run: npm run db:deploy && npm run db:seed

      - name: Typecheck & Production Build
        run: npm run typecheck && npm run build

      - name: Run Playwright Suite
        run: npm run test:e2e

      # CRITICAL: if: always() ensures traces & screenshots upload even when tests fail!
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: qa-evidence-bundle
          path: |
            playwright-report/
            test-results/
          retention-days: 14`,
    },
    {
      slug: "ci-matrix-sharding-and-delivery",
      title: "Matrix Builds, Sharded CI Execution & Continuous Delivery vs. Deployment",
      orderIndex: 5,
      isPublished: true,
      contentMd: `# Matrix Builds, Sharding & Continuous Delivery vs. Deployment

As your test suite grows from 30 tests to 400 tests, running everything sequentially on 1 VM slows PR merges to a crawl. **Matrix Sharding** splits the exact same suite horizontally across multiple cloud runners in parallel!

## Visual Architecture: 4-Way Sharded Fan-Out & Blob Report Merge

\`\`\`mermaid
flowchart LR
  PR["PR Opened"] --> S1["Runner 1<br/>--shard=1/4 -> blob-1"]
  PR --> S2["Runner 2<br/>--shard=2/4 -> blob-2"]
  PR --> S3["Runner 3<br/>--shard=3/4 -> blob-3"]
  PR --> S4["Runner 4<br/>--shard=4/4 -> blob-4"]
  S1 --> Merge["merge-reports Job<br/>npx playwright merge-reports"]
  S2 --> Merge
  S3 --> Merge
  S4 --> Merge
  Merge --> Dash["1 Unified HTML Report<br/>+ Optional n8n Failure Triage"]
\`\`\`

## Continuous Integration vs. Continuous Delivery vs. Continuous Deployment

| Practice | Automation Scope | Production Release Trigger | QA Role |
| :--- | :--- | :--- | :--- |
| **Continuous Integration (CI)** | Auto-build + Unit + API + Smoke tests on every PR | Manual deploy | Prevent broken code from reaching \`main\` |
| **Continuous Delivery** | Auto-deploys every green \`main\` commit to **Staging** (always release-ready) | **1-click human approval** to Production | Sign off on staging regression, exploratory & k6 gates |
| **Continuous Deployment** | Every commit passing all automated gates ships directly to Production | **Fully automated** (guarded by canary + auto-rollback) | Engineer rock-solid automated gates, synthetic monitors & SLO alerts |

> [!IMPORTANT]
> Always set **\`fail-fast: false\`** on a sharded test matrix! With default \`fail-fast: true\`, if Shard 1 fails at minute 1, GitHub cancels Shards 2, 3, and 4—hiding additional defects until your next commit.`,
      codeSnippet: `  # Parallel 4-shard fan-out with fail-fast: false + unified blob merge
  e2e-sharded:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        shard: [1, 2, 3, 4]
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npx playwright test --shard=\${{ matrix.shard }}/4 --reporter=blob
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: blob-report-\${{ matrix.shard }}
          path: blob-report/

  merge-reports:
    if: always()
    needs: [e2e-sharded]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/download-artifact@v4
        with:
          path: all-blob-reports
          pattern: blob-report-*
          merge-multiple: true
      - run: npx playwright merge-reports --reporter html ./all-blob-reports`,
      quiz: {
        title: "CI/CD, Docker & GitHub Actions Check",
        questions: [
          {
            question:
              "Why should `COPY package*.json ./` and `RUN npm ci` appear BEFORE `COPY . .` in a Dockerfile?",
            options: [
              "Docker requires package.json to be copied first or it throws a syntax error",
              "It allows Docker to reuse the cached dependency layer whenever only source or test files change",
              "It reduces the number of files in .gitignore",
              "It disables TypeScript strict mode during builds",
            ],
            correctIndex: 1,
            explanation:
              "Docker invalidates cache starting from the first changed layer. Installing dependencies before copying app source keeps npm ci cached across code edits.",
          },
          {
            question:
              "Why do we add `if: always()` to the `actions/upload-artifact` step for Playwright traces and HTML reports in GitHub Actions?",
            options: [
              "To make the workflow run on a daily cron schedule",
              "Because without `if: always()`, GitHub skips subsequent steps after a test failure—preventing failure traces from being uploaded",
              "To encrypt secrets automatically",
              "To retry failed tests 3 times",
            ],
            correctIndex: 1,
            explanation:
              "When a test command exits non-zero, GitHub Actions skips remaining steps by default unless `if: always()` or `if: failure()` is set.",
          },
          {
            question:
              "Why should a sharded Playwright matrix job in GitHub Actions set `fail-fast: false`?",
            options: [
              "So failed tests are ignored and the PR turns green",
              "So all remaining shards finish and report every failure in one run instead of cancelling mid-flight",
              "To disable PostgreSQL service containers",
              "To skip uploading blob reports",
            ],
            correctIndex: 1,
            explanation:
              "`fail-fast: false` ensures every shard completes and uploads its blob report so engineers see the full set of failures in one CI cycle.",
          },
        ],
      },
    },
    {
      slug: "github-actions-reusable-workflows-concurrency-and-environments",
      title: "Production DevOps Patterns: Concurrency, Reusable Workflows, Environments & Multi-Stage Docker",
      orderIndex: 6,
      isPublished: true,
      contentMd: `# Production DevOps Patterns: Concurrency, Reusable Workflows, Environments & Multi-Stage Docker

Official **GitHub Actions** and **Docker** production documentation highlights four architectural patterns that keep enterprise CI/CD pipelines fast, DRY, and hardened against security flaws.

## Visual Architecture: Multi-Stage Hardened Docker Image (Like Our Own \`Dockerfile\`!)

\`\`\`mermaid
flowchart LR
  S1["Stage 1: deps<br/>node:24-slim + npm ci<br/>(Cached Layer)"] --> S2["Stage 2: builder<br/>prisma generate + next build"]
  S2 --> S3["Stage 3: runner (Hardened)<br/>Non-root USER nextjs (uid 1001)<br/>HEALTHCHECK /api/health<br/>ENTRYPOINT auto-migrate + next start"]
\`\`\`

## Official GitHub Actions Scale & Governance Patterns

| Pattern | YAML Keyword | Problem It Solves |
| :--- | :--- | :--- |
| **Concurrency Cancellation** | \`concurrency: { group, cancel-in-progress: true }\` | Automatically cancels outdated CI runs when a developer pushes 3 rapid commits to the same PR — saving 60%+ runner minutes! |
| **Reusable Workflows** | \`on: workflow_call\` + \`uses: ./.github/workflows/e2e.yml\` | Share one centrally maintained Playwright/k6 quality gate across 15 repositories without copy-pasting YAML |
| **Composite Actions** | \`.github/actions/setup-app/action.yml\` | Package repeated step sequences (Node setup + Prisma deploy + seed) into one clean \`uses:\` line |
| **Deployment Environments** | \`environment: staging\` / \`environment: production\` | Scope secrets strictly per environment and enforce **Required Human Reviewers** before Production deploys |

> [!TIP]
> Check out our own repo's hardened 3-stage \`Dockerfile\` (\`deps → builder → runner\` with \`USER nextjs\` and \`HEALTHCHECK /api/health\`) and \`docker/entrypoint.sh\` to see these exact production patterns in action!`,
      codeSnippet: `# Production GitHub Actions governance: Concurrency + Environments + Reusable Workflow Call
name: PR Quality Gate & Staging Deploy
on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

# Cancel older in-progress runs on the same PR branch to save CI minutes
concurrency:
  group: \${{ github.workflow }}-\${{ github.ref }}
  cancel-in-progress: true

jobs:
  qa-gate:
    uses: ./.github/workflows/reusable-playwright-gate.yml
    with:
      shards: 2

  deploy-staging:
    if: github.ref == 'refs/heads/main'
    needs: [qa-gate]
    runs-on: ubuntu-latest
    environment:
      name: staging
      url: https://staging.nextgen-qe.example.com
    steps:
      - run: echo "Deploying verified artifact to Staging after QA Gate passed!"`,
    },
  ],
};
