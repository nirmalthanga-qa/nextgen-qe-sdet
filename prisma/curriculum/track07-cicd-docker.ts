import type { SeedTrack } from "./types";

export const track07CicdDocker: SeedTrack = {
  slug: "cicd-github-actions-docker",
  title: "Containerization and CI/CD",
  description:
    "Core concentration track: Master Docker (Fundamentals, Test-Optimized Dockerfiles, Compose Stacks & Production Container Secrets) and GitHub Actions (Workflows, Caching/Artifacts, Matrix Sharding, Service Containers, OIDC Security & Quality Gates) with 4–5 practical examples in every chapter.",
  orderIndex: 9,
  isPublished: true,
  lessons: [
    {
      slug: "docker-p1-ch1-core-fundamentals",
      title: "1. Core Docker Fundamentals (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Images vs. Containers, CLI, Ports, Volumes & Bridge Networks
- **Image:** Read-only, versioned blueprint of an OS + runtime + test dependencies.
- **Container:** Ephemeral, isolated running instance of an image.
- **Ports (\`HOST:CONTAINER\`):** Map \`5433:5432\` to avoid colliding with a local Postgres install.
- **Volumes / Bind Mounts:** Persist Playwright HTML reports, traces, and videos back to the host.
- **Bridge Networks:** Connect containers by service DNS name (\`http://app:3000\`, \`db:5432\`).

### Practical Examples (5 Essential Docker Commands for QE)
1. **Example 1 — Spin Up Disposable PostgreSQL 16 + pgvector:** Launch a clean test DB in 2 seconds with \`--rm\`.
2. **Example 2 — Bind-Mount Test Reports Out of a Container:** Mount \`-v "$PWD/playwright-report:/app/playwright-report"\`.
3. **Example 3 — Inspect Logs & Exec Into a Failing Container:** Debug with \`docker logs -f\` and \`docker exec -it <name> sh\`.
4. **Example 4 — Custom Bridge Network DNS:** Connect app + Postgres + test runner without hardcoded IPs.
5. **Example 5 — Reclaim Disk Space Safely:** Clean stopped containers and dangling images with \`docker system prune -f\`.`,
      codeSnippet: `# Example 1: Disposable PostgreSQL 16 + pgvector container
docker run -d --rm --name qe-pg -p 5433:5432 \\
  -e POSTGRES_PASSWORD=postgres pgvector/pgvector:pg16

# Example 2: Run tests and persist HTML report on host
docker run --rm --ipc=host -v "$PWD/playwright-report:/app/playwright-report" qe-tests:v1

# Example 3: Live logs & interactive shell debugging
docker logs --tail 100 qe-pg
docker exec -it qe-pg psql -U postgres -c "\\dt"

# Example 4 & 5: Bridge network + disk cleanup
docker network create qe-net
docker system prune -f`,
    },
    {
      slug: "docker-p1-ch2-test-optimized-dockerfiles",
      title: "2. Writing Test-Optimized Dockerfiles (Basics to Intermediate)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### Core Instructions, Tag Pinning, Layer Caching, \`.dockerignore\` & Multi-Stage Builds
- **Pin Exact Versions:** Always pin \`node:22-bookworm-slim\` or \`mcr.microsoft.com/playwright:v1.58.2-noble\` — never \`:latest\`.
- **Layer Caching:** Copy \`package*.json\` and run \`npm ci\` **before** \`COPY . .\` so changing one test spec never re-downloads 500MB of \`node_modules\`.
- **\`.dockerignore\`:** Exclude \`node_modules/\`, \`.next/\`, \`.git/\`, and \`playwright-report/\`.
- **Multi-Stage Builds:** Compile TypeScript/Next.js in a builder stage and copy only runtime artifacts to a slim final stage.

### Practical Examples (4 Dockerfile Patterns)
1. **Example 1 — Layer-Cached Playwright Test Dockerfile:** Fast 2-second rebuilds when only \`e2e/\` changes.
2. **Example 2 — Multi-Stage Production App Dockerfile:** Shrinks image size by >60% for faster CI pulls.
3. **Example 3 — Strict \`.dockerignore\` File:** Prevents leaking local \`.env\` or bloated reports into the build context.
4. **Example 4 — Build-Time \`ARG\` vs. Runtime \`ENV\`:** Pass \`NODE_ENV\` cleanly without baking secrets into image layers.`,
      codeSnippet: `# Example 1: Layer-cached Playwright Dockerfile
FROM mcr.microsoft.com/playwright:v1.58.2-noble
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["npx", "playwright", "test"]

# Example 3: .dockerignore
# node_modules
# .next
# .git
# .env
# playwright-report
# test-results`,
    },
    {
      slug: "docker-p1-ch3-docker-compose-test-stacks",
      title: "3. Docker Compose for Local & CI Test Stacks (Intermediate)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### Full-Stack Ephemeral Test Orchestration
- Start **App + PostgreSQL + Mock Server + Playwright Runner** with a single command.
- Replace brittle \`sleep 15\` scripts with \`healthcheck\` + \`depends_on: { condition: service_healthy }\`.
- Mount **\`tmpfs\`** (RAM disk) on \`/var/lib/postgresql/data\` for dramatically faster DB migrations and seeding.
- Always tear down containers, networks, and anonymous volumes via \`docker compose down -v --remove-orphans\`.

### Practical Examples (4 Docker Compose Patterns)
1. **Example 1 — PostgreSQL Service with \`pg_isready\` Healthcheck & \`tmpfs\`.**
2. **Example 2 — App Service Waiting on \`db: service_healthy\`.**
3. **Example 3 — Playwright Runner Exiting CI with Exact Test Exit Code (\`--exit-code-from\`).**
4. **Example 4 — Zero-Residue Teardown (\`down -v --remove-orphans\`).**`,
      codeSnippet: `# docker-compose.test.yml
services:
  db:
    image: pgvector/pgvector:pg16
    environment:
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: nextgen_qe
    tmpfs: ["/var/lib/postgresql/data"]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      retries: 10

  e2e:
    build: .
    ipc: host
    depends_on:
      db: { condition: service_healthy }
    environment:
      DATABASE_URL: postgresql://postgres:postgres@db:5432/nextgen_qe
    volumes:
      - ./playwright-report:/app/playwright-report

# Run & clean up:
# docker compose -f docker-compose.test.yml up --abort-on-container-exit --exit-code-from e2e
# docker compose -f docker-compose.test.yml down -v --remove-orphans`,
    },
    {
      slug: "docker-p1-ch4-browser-automation-container-secrets",
      title: "4. Browser Automation & Production-Grade Container Secrets (Advanced)",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### Production Container Hardening for Browser Suites
- **\`/dev/shm\` Tuning:** Pass \`--shm-size=2gb\` or \`--ipc=host\` so Chromium tabs never crash on Docker's tiny 64MB default shared memory.
- **Process Reaping (\`--init\` / Tini / \`dumb-init\`):** Forward \`SIGTERM\` cleanly and reap zombie browser processes.
- **Non-Root Execution (\`--user pwuser\`):** Enforce least privilege and prevent root-owned report folders from locking CI workspaces.
- **Visual Snapshot Consistency & Testcontainers:** Standardize Linux fonts inside Docker and spin up disposable Postgres/Kafka containers programmatically via **Testcontainers**.

### Practical Examples (4 Hardened Container Patterns)
1. **Example 1 — Crash-Free Chromium Run (\`--ipc=host --init --user pwuser\`).**
2. **Example 2 — Generating Cross-OS Visual Baselines Inside Docker.**
3. **Example 3 — Programmatic PostgreSQL Testcontainer in TypeScript.**
4. **Example 4 — Runtime Secret Injection via \`--env-file\` (Never \`COPY .env\`).**`,
      codeSnippet: `# Example 1: Hardened non-root Playwright run with --ipc=host and --init
docker run --rm --ipc=host --init --user pwuser \\
  --env-file .env.ci \\
  -v "$PWD/playwright-report:/app/playwright-report" \\
  mcr.microsoft.com/playwright:v1.58.2-noble npx playwright test

# Example 2: Update visual regression snapshots inside Linux Docker
docker run --rm --ipc=host -v "$PWD:/app" -w /app \\
  mcr.microsoft.com/playwright:v1.58.2-noble npx playwright test --update-snapshots`,
    },
    {
      slug: "gha-p2-ch1-core-architecture-workflow-anatomy",
      title: "1. Core Architecture & Workflow Anatomy (Basics)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Workflows, Events, Jobs, Runners & Conditionals
- **Building Blocks:** \`.github/workflows/*.yml\`, Triggers (\`on\`), Jobs (\`jobs\`), Runners (\`ubuntu-latest\`, \`macos-15\`, \`windows-latest\`, self-hosted), Steps (\`uses\` vs. \`run\`).
- **QA Trigger Strategy:** \`pull_request\` (fast smoke/API), \`schedule\` cron (nightly regression), \`workflow_dispatch\` (manual run with custom environment/tag inputs).
- **Chaining & Conditionals:** Order jobs with \`needs: [lint, build]\` and gate steps with \`if: always()\`, \`if: failure()\`, \`if: success()\`.

### Practical Examples (4 Workflow Patterns)
1. **Example 1 — PR Smoke + Nightly Cron + Manual Dispatch Triggers.**
2. **Example 2 — Multi-Job Pipeline (\`typecheck → e2e → merge-reports\`).**
3. **Example 3 — Failure-Only Diagnostic Step (\`if: failure()\`).**
4. **Example 4 — Path Filters (\`paths:\`) to Skip E2E on Docs-Only PRs.**`,
      codeSnippet: `name: NextGen QE Quality Gate
on:
  pull_request:
    branches: [main]
  schedule:
    - cron: "0 2 * * *" # Nightly 02:00 UTC full regression
  workflow_dispatch:
    inputs:
      grep_tag:
        description: "Test tag to run"
        default: "@smoke"

jobs:
  typecheck:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci && npm run typecheck`,
    },
    {
      slug: "gha-p2-ch2-dependencies-caching-artifacts",
      title: "2. Dependencies, Caching & Artifacts (Basics to Intermediate)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### Caching, Failure Evidence Artifacts & Job Summaries
- **\`actions/cache@v4\`:** Cache \`npm\` packages and \`~/.cache/ms-playwright\` keyed on lockfile hash to cut CI setup time by 60–80%.
- **\`actions/upload-artifact@v4\`:** Always set \`if: always()\` and \`retention-days: 7\` so traces, screenshots, videos, and HTML reports are preserved even when tests fail!
- **\`$GITHUB_STEP_SUMMARY\`:** Render clean Markdown pass/fail summaries directly on the GitHub Actions run page.

### Practical Examples (4 Caching & Reporting Patterns)
1. **Example 1 — Caching npm Dependencies via \`setup-node\`.**
2. **Example 2 — Caching Playwright Browsers Keyed on \`package-lock.json\`.**
3. **Example 3 — Preserving Traces & HTML Reports with \`if: always()\`.**
4. **Example 4 — Publishing a Markdown Table to \`$GITHUB_STEP_SUMMARY\`.**`,
      codeSnippet: `- uses: actions/cache@v4
  with:
    path: ~/.cache/ms-playwright
    key: playwright-\${{ runner.os }}-\${{ hashFiles('package-lock.json') }}

- uses: actions/upload-artifact@v4
  if: always()
  with:
    name: playwright-report
    path: playwright-report/
    retention-days: 7

- name: Write Job Summary
  if: always()
  run: |
    echo "### Playwright Quality Gate" >> "$GITHUB_STEP_SUMMARY"
    echo "- Branch: \`\${{ github.ref_name }}\`" >> "$GITHUB_STEP_SUMMARY"`,
    },
    {
      slug: "gha-p2-ch3-parallelism-matrix-sharding",
      title: "3. Parallelism, Matrix Strategy & Sharding (Intermediate)",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### Matrix Fan-Out, \`fail-fast: false\`, Sharding & Concurrency
- **\`strategy.matrix\`:** Fan out tests across shards (\`1/4..4/4\`) or browsers concurrently.
- **\`fail-fast: false\`:** Never let shard 1 failing cancel shards 2–4 — always collect the full failure picture!
- **Merge Blob Reports:** Upload \`blob-report/\` from each shard and merge in a final \`needs: e2e\` job with \`if: always()\`.
- **\`concurrency\`:** Cancel outdated PR runs automatically when a new commit is pushed.

### Practical Examples (4 Scaling Patterns)
1. **Example 1 — PR Auto-Cancel Concurrency Group.**
2. **Example 2 — 4-Shard Matrix with \`fail-fast: false\`.**
3. **Example 3 — Uploading Per-Shard Blob Reports.**
4. **Example 4 — Final \`merge-reports\` Job Producing One Unified HTML Report.**`,
      codeSnippet: `concurrency:
  group: \${{ github.workflow }}-\${{ github.ref }}
  cancel-in-progress: true

jobs:
  e2e:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        shardIndex: [1, 2, 3, 4]
        shardTotal: [4]
    steps:
      - run: npx playwright test --shard=\${{ matrix.shardIndex }}/\${{ matrix.shardTotal }} --reporter=blob
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: blob-report-\${{ matrix.shardIndex }}
          path: blob-report/

  merge-reports:
    if: always()
    needs: [e2e]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v4
        with: { path: all-blob-reports, pattern: blob-report-*, merge-multiple: true }
      - run: npx playwright merge-reports --reporter=html ./all-blob-reports`,
    },
    {
      slug: "gha-p2-ch4-containers-service-containers",
      title: "4. Containers & Service Containers in GitHub Actions (Intermediate to Advanced)",
      orderIndex: 8,
      isPublished: true,
      contentMd: `### Job Containers, Sidecar Service Containers & Buildx
- **Job Containers (\`container:\`):** Run your entire test job inside a pinned Playwright Docker image with \`options: --ipc=host\`.
- **Service Containers (\`services:\`):** Launch sidecar PostgreSQL (\`pgvector/pgvector:pg16\`) or Redis containers with built-in healthchecks and automatic teardown.
- **Docker Buildx:** Build and cache custom test runner images to GHCR or AWS ECR.

### Practical Examples (4 Container CI Patterns)
1. **Example 1 — Pinned Playwright Job Container with \`--ipc=host\`.**
2. **Example 2 — PostgreSQL \`pgvector\` Service Container with \`pg_isready\` Healthcheck.**
3. **Example 3 — Running Prisma Migrations + Seed Against the Service Container.**
4. **Example 4 — Pushing a Cached Test Image to GHCR with \`docker/build-push-action\`.**`,
      codeSnippet: `jobs:
  e2e-containerized:
    runs-on: ubuntu-latest
    container:
      image: mcr.microsoft.com/playwright:v1.58.2-noble
      options: --ipc=host
    services:
      postgres:
        image: pgvector/pgvector:pg16
        env:
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: nextgen_qe
        ports: ["5432:5432"]
        options: --health-cmd pg_isready --health-interval 10s --health-retries 5
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npx prisma migrate deploy && npm run db:seed && npm run test:e2e`,
    },
    {
      slug: "gha-p2-ch5-security-secrets-environments",
      title: "5. Security, Secrets & Environments (Intermediate to Advanced)",
      orderIndex: 9,
      isPublished: true,
      contentMd: `### Secrets vs. Variables, Environments, Least-Privilege Permissions & OIDC
- **\`secrets.*\` vs. \`vars.*\`:** Credentials live in encrypted Secrets (auto-masked in logs); non-sensitive URLs/flags live in Variables.
- **GitHub Environments:** Separate \`dev\`, \`staging\`, and \`production\` secrets with branch rules and manual approval gates.
- **Least-Privilege \`permissions\`:** Explicitly restrict \`GITHUB_TOKEN\` (e.g., \`contents: read\`).
- **OIDC:** Authenticate to AWS/GCP/Azure using short-lived OIDC tokens — zero static cloud keys!

### Practical Examples (4 CI Security Patterns)
1. **Example 1 — Separating \`secrets.ADMIN_PASSWORD\` and \`vars.STAGING_URL\`.**
2. **Example 2 — Targeting Protected \`staging\` Environment.**
3. **Example 3 — Least-Privilege \`permissions:\` Block.**
4. **Example 4 — Keyless AWS/GCP Login via \`id-token: write\` OIDC.**`,
      codeSnippet: `permissions:
  contents: read
  id-token: write

jobs:
  staging-smoke:
    runs-on: ubuntu-latest
    environment: staging
    env:
      BASE_URL: \${{ vars.STAGING_URL }}
      ADMIN_PASSWORD: \${{ secrets.ADMIN_PASSWORD }}
    steps:
      - run: npx playwright test --grep @smoke`,
    },
    {
      slug: "gha-p2-ch6-scaling-modularity-quality-gates",
      title: "6. Scaling, Modularity & Quality Gates (Advanced)",
      orderIndex: 10,
      isPublished: true,
      contentMd: `### Reusable Workflows, Branch Protection, Runner Sizing & Failure Alerts
- **Reusable Workflows (\`workflow_call\`) & Composite Actions:** Eliminate copy-pasted YAML across microservices.
- **Branch Protection & Required Status Checks:** Block PR merges unless required smoke, API, a11y, and typecheck gates pass.
- **Runner Optimization:** Use GitHub-hosted runners for public/standard apps, larger runners for heavy builds, and self-hosted runners for VPC-private staging.
- **Observability:** Post structured failure alerts with trace links to Slack/Teams and track flaky rates over time.

### Practical Examples (4 Enterprise CI Governance Patterns)
1. **Example 1 — Reusable Playwright Workflow (\`workflow_call\`).**
2. **Example 2 — Calling the Reusable Workflow from Multiple Repos.**
3. **Example 3 — Slack Failure Notification Step with Run URL.**
4. **Example 4 — Required Branch Protection Checks Matrix.**`,
      codeSnippet: `# .github/workflows/reusable-playwright.yml
on:
  workflow_call:
    inputs:
      base_url: { required: true, type: string }
      tag: { required: false, type: string, default: "@smoke" }
    secrets:
      ADMIN_PASSWORD: { required: true }

jobs:
  run-suite:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npx playwright test --grep "\${{ inputs.tag }}"
        env:
          BASE_URL: \${{ inputs.base_url }}
          ADMIN_PASSWORD: \${{ secrets.ADMIN_PASSWORD }}`,
    },
  ],
};
