import type { SeedTrack } from "./types";

export const track07CicdDocker: SeedTrack = {
  slug: "cicd-github-actions-docker",
  title: "Containerization and CI/CD",
  description:
    "Complete 2-part Containerization & CI/CD syllabus: Part 1 — Docker (4 chapters: Fundamentals, Test-Optimized Dockerfiles, Docker Compose Stacks & Production Container Secrets) and Part 2 — GitHub Actions (6 chapters: Workflow Anatomy, Caching & Artifacts, Matrix Sharding, Service Containers, Secrets/OIDC & Quality Gates).",
  orderIndex: 9,
  isPublished: true,
  lessons: [
    {
      slug: "docker-p1-ch1-core-fundamentals",
      title: "1. Core Docker Fundamentals (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Images vs. Containers, Essential CLI, Ports, Volumes & Networks
- **Image vs. Container:** An **image** is a read-only, versioned filesystem snapshot; a **container** is an ephemeral, isolated running instance.
- **Essential CLI:** \`docker pull\`, \`docker build\`, \`docker run\` (\`-d\`, \`-p\`, \`-e\`, \`-v\`, \`--rm\`, \`--name\`), \`docker ps\`, \`docker logs\`, \`docker exec -it\`, \`docker stop\`, \`docker rm\`, \`docker system prune\`.
- **Ports (\`HOST:CONTAINER\`):** Map Postgres to \`5433:5432\` to avoid local port collisions.
- **Volumes & Bind Mounts:** Persist Playwright reports, traces, screenshots, and videos outside the ephemeral container.
- **Bridge Networks:** Address services by DNS name (\`http://api:3000\`, \`db:5432\`) instead of brittle IPs.`,
      codeSnippet: `docker run -d --rm --name qe-pg -p 5433:5432 \\
  -e POSTGRES_PASSWORD=postgres pgvector/pgvector:pg16`,
    },
    {
      slug: "docker-p1-ch2-test-optimized-dockerfiles",
      title: "2. Writing Test-Optimized Dockerfiles (Basics to Intermediate)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### Core Instructions, Tag Pinning, Layer Caching & Multi-Stage Builds
- **Instructions:** \`FROM\`, \`WORKDIR\`, \`COPY\`, \`RUN\`, \`ENV\`, \`ARG\`, \`EXPOSE\`, \`ENTRYPOINT\`, \`CMD\`.
- **Tag Pinning:** Pin exact tags (\`node:22-alpine\`, \`mcr.microsoft.com/playwright:v1.58.2-noble\`) — never \`:latest\`.
- **Layer Caching:** Copy \`package*.json\` and run \`npm ci\` **before** copying test source code so rebuilds stay fast.
- **\`.dockerignore\`:** Exclude \`node_modules/\`, \`.venv/\`, \`.git/\`, and local reports.
- **Multi-Stage Builds:** Separate build stages from lean runtime stages to shrink CI pull times.`,
      codeSnippet: `FROM mcr.microsoft.com/playwright:v1.58.2-noble
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["npx", "playwright", "test"]`,
    },
    {
      slug: "docker-p1-ch3-docker-compose-test-stacks",
      title: "3. Docker Compose for Local & CI Test Stacks (Intermediate)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### Multi-Container Orchestration, Healthchecks, \`tmpfs\` & Teardown
- **\`docker-compose.test.yml\`:** Spin up the app under test, PostgreSQL/Redis, mock servers, and test runners with one \`docker compose up\` command.
- **Healthchecks:** Use \`healthcheck\` + \`depends_on: { condition: service_healthy }\` instead of flaky \`sleep\` commands.
- **Fast Ephemeral DBs (\`tmpfs\`):** Mount RAM-backed \`tmpfs\` on \`/var/lib/postgresql/data\` for blazing-fast test suites.
- **Teardown Hygiene:** Always clean up with \`docker compose down -v --remove-orphans\`.`,
      codeSnippet: `services:
  db:
    image: pgvector/pgvector:pg16
    tmpfs: ["/var/lib/postgresql/data"]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      retries: 10`,
    },
    {
      slug: "docker-p1-ch4-browser-automation-container-secrets",
      title: "4. Browser Automation & Production-Grade Container Secrets (Advanced)",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### \`/dev/shm\`, Process Reaping, Non-Root Users, Fonts & Testcontainers
- **Shared Memory Tuning:** Always pass \`--shm-size=2gb\` or \`--ipc=host\` so Chromium doesn't crash on Docker's tiny 64MB default \`/dev/shm\`.
- **Process Reaping (\`dumb-init\` / Tini):** Forward \`SIGTERM\`/\`SIGINT\` cleanly and reap zombie browser processes.
- **Non-Root Execution:** Run containers as \`pwuser\` to enforce security and prevent root-owned report files from locking CI workspaces.
- **Visual Consistency & Testcontainers:** Standardize OS fonts inside Docker for deterministic visual snapshots, and use **Testcontainers** to spin up disposable DB/Kafka containers programmatically.`,
      codeSnippet: `docker run --rm --ipc=host --init --user pwuser \\
  -v "$PWD/playwright-report:/app/playwright-report" \\
  my-playwright-tests`,
    },
    {
      slug: "gha-p2-ch1-core-architecture-workflow-anatomy",
      title: "1. Core Architecture & Workflow Anatomy (Basics)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Building Blocks, Trigger Strategies & Job Dependencies
- **Building Blocks:** Workflows (\`.github/workflows/*.yml\`), Events (\`on\`), Jobs, Runners (\`ubuntu-latest\`, \`macos-latest\`, \`windows-latest\`, self-hosted), Steps, and Actions (\`uses\` vs. \`run\`).
- **QA Triggers:** \`pull_request\` / \`push\` (fast smoke/API), \`schedule\` cron (nightly regression/visual), \`workflow_dispatch\` (manual runs with custom env/browser/tag inputs).
- **Dependencies & Conditionals:** Chain jobs via \`needs\` and control step execution with \`if: always()\`, \`if: failure()\`, and \`if: success()\`.`,
      codeSnippet: `on:
  pull_request:
    branches: [main]
  workflow_dispatch:
    inputs:
      tag: { description: "Playwright grep tag", default: "@smoke" }`,
    },
    {
      slug: "gha-p2-ch2-dependencies-caching-artifacts",
      title: "2. Dependencies, Caching & Artifacts (Basics to Intermediate)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### Caching, Failure Artifacts & Job Summaries
- **Caching (\`actions/cache@v4\`):** Cache npm/pnpm/pip dependencies and Playwright browser binaries to cut CI minutes.
- **Artifacts (\`actions/upload-artifact\`):** Always attach \`if: always()\` on Playwright HTML reports, traces, videos, screenshots, and JUnit XML with \`retention-days\`.
- **Job Summaries (\`$GITHUB_STEP_SUMMARY\`):** Write Markdown pass/fail tables directly onto the GitHub Actions run summary.`,
      codeSnippet: `- uses: actions/upload-artifact@v4
  if: always()
  with:
    name: playwright-report
    path: playwright-report/
    retention-days: 7`,
    },
    {
      slug: "gha-p2-ch3-parallelism-matrix-sharding",
      title: "3. Parallelism, Matrix Strategy & Sharding (Intermediate)",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### Matrix, \`fail-fast: false\`, Sharding & Concurrency
- **\`strategy.matrix\`:** Fan out tests across browsers, OSes, runtimes, or shards.
- **\`fail-fast: false\`:** Never let one failing shard cancel the other running shards — capture the complete failure picture.
- **Sharding & Report Merging:** Split suites via \`--shard=1/4..4/4\`, upload blob reports, and merge in a final \`needs\` job.
- **Concurrency Controls:** Set \`cancel-in-progress: true\` on PR branches to cancel superseded runs automatically.`,
      codeSnippet: `concurrency:
  group: \${{ github.workflow }}-\${{ github.ref }}
  cancel-in-progress: true
strategy:
  fail-fast: false
  matrix:
    shard: [1/4, 2/4, 3/4, 4/4]`,
    },
    {
      slug: "gha-p2-ch4-containers-service-containers",
      title: "4. Containers & Service Containers in GitHub Actions (Intermediate to Advanced)",
      orderIndex: 8,
      isPublished: true,
      contentMd: `### Job Containers, Service Containers & Docker Buildx
- **Job Containers (\`container:\`):** Run the entire job inside a pinned \`mcr.microsoft.com/playwright\` image with \`options: --ipc=host\`.
- **Service Containers (\`services:\`):** Launch sidecar PostgreSQL, Redis, or Elastic containers with healthchecks and automatic teardown.
- **Buildx & Registries:** Build and cache custom test images to GitHub Container Registry (GHCR) or AWS ECR.`,
      codeSnippet: `services:
  postgres:
    image: pgvector/pgvector:pg16
    env: { POSTGRES_PASSWORD: postgres }
    ports: ["5432:5432"]
    options: --health-cmd pg_isready --health-interval 10s --health-retries 5`,
    },
    {
      slug: "gha-p2-ch5-security-secrets-environments",
      title: "5. Security, Secrets & Environments (Intermediate to Advanced)",
      orderIndex: 9,
      isPublished: true,
      contentMd: `### Secrets vs. Vars, Environments, Least-Privilege Permissions & OIDC
- **\`secrets.*\` vs. \`vars.*\`:** Store credentials in encrypted Secrets (auto-masked in logs) and non-sensitive config in Variables.
- **GitHub Environments:** Isolate \`dev\`, \`staging\`, and \`production\` secrets with manual approval gates.
- **Least-Privilege \`permissions\`:** Explicitly scope \`GITHUB_TOKEN\` (e.g., \`contents: read\`).
- **OIDC (OpenID Connect):** Authenticate to AWS/GCP/Azure with short-lived OIDC tokens instead of static cloud access keys.`,
      codeSnippet: `permissions:
  contents: read
  id-token: write`,
    },
    {
      slug: "gha-p2-ch6-scaling-modularity-quality-gates",
      title: "6. Scaling, Modularity & Quality Gates (Advanced)",
      orderIndex: 10,
      isPublished: true,
      contentMd: `### Reusable Workflows, Branch Protection, Runner Optimization & Notifications
- **Reusable Workflows (\`workflow_call\`) & Composite Actions:** Share test-execution, reporting, and notification templates across multiple repos.
- **Branch Protection & Required Status Checks:** Block PR merges until required smoke, API, a11y, and security checks pass.
- **Runner Optimization & Observability:** Choose GitHub-hosted, larger, or self-hosted runners (for VPC-private staging); post failure alerts with trace links to Slack/Teams and track flaky rates over time.`,
      codeSnippet: `on:
  workflow_call:
    inputs:
      base_url: { required: true, type: string }`,
      quiz: {
        title: "Containerization & CI/CD Mastery Check",
        questions: [
          {
            question: "Why should Playwright Docker containers use `--shm-size=2gb` or `--ipc=host`?",
            options: [
              "To prevent Chromium crashes caused by Docker's small 64MB default `/dev/shm`",
              "To install Node.js automatically",
              "To enable root privileges",
              "To disable GitHub Actions caching",
            ],
            correctIndex: 0,
            explanation: "Chromium uses `/dev/shm` heavily; Docker's 64MB default causes tab crashes without `--shm-size` or `--ipc=host`.",
          },
          {
            question: "Why is `fail-fast: false` recommended on sharded Playwright matrix jobs?",
            options: [
              "So a single failing shard does not cancel other in-progress shards, giving you the complete failure report",
              "To skip failed tests",
              "To disable artifact uploads",
              "To run shards sequentially",
            ],
            correctIndex: 0,
            explanation: "`fail-fast: false` lets all shards finish so every regression is surfaced in one run.",
          },
        ],
      },
    },
  ],
};
