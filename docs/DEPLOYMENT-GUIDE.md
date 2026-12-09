# NextGen QE & SDET — Production Docker & Cloud Deployment Guide

This guide explains how to run the **NextGen QE & SDET** full stack (**Next.js App + PostgreSQL `pgvector` + optional `n8n` CI Failure Triage**) via Docker Compose or deploy it to managed cloud platforms.

---

## 1. Docker Compose Profiles (Local, Staging, or Single-VM VPS)

Our `docker-compose.yml` uses **Compose Profiles** so you can spin up only the services you need:

| Command | Services Started | Best For |
| :--- | :--- | :--- |
| `docker compose up -d` | `postgres` (`:5432`) | Daily local development with `npm run dev` |
| `docker compose --profile app up -d --build` | `postgres` (`:5432`) + `web` (`:3000`) | Running the full production container locally or on a Linux VM / EC2 |
| `docker compose --profile app --profile ai up -d --build` | `postgres` + `web` (`:3000`) + `n8n` (`:5678`) | Complete AI-Driven QE stack with live n8n CI triage webhooks |

### First-Time Setup
1. Copy the environment template and generate a strong `JWT_SECRET`:
   ```bash
   cp .env.example .env
   openssl rand -base64 48
   ```
2. Set `JWT_SECRET` (and strong `POSTGRES_PASSWORD`) in `.env`.
3. Boot the production stack:
   ```bash
   docker compose --profile app up -d --build
   ```
   - `docker/entrypoint.sh` waits for PostgreSQL healthcheck, automatically applies Prisma migrations (`npx prisma migrate deploy`), runs the idempotent seed (`npx prisma db seed` — indexing all **315 `pgvector` chunks**), and launches Next.js as non-root user `nextjs` on port `3000`.
4. Verify live health:
   ```bash
   curl -s http://localhost:3000/api/health
   ```

---

## 2. Importing & Testing the Live `n8n` CI Failure Triage Workflow

1. Start `n8n` alongside Postgres (and optionally `web`):
   ```bash
   docker compose --profile ai up -d
   ```
2. Open **http://localhost:5678** in your browser and complete the local n8n owner setup.
3. Click **Workflows → Import from File** and select:
   ```text
   n8n/ci-failure-triage-workflow.json
   ```
4. Toggle the workflow **Active** (top-right switch) so `POST /webhook/nextgen-ci-triage` starts listening.
5. Add the webhook URL to `.env`:
   - If running Next.js locally (`npm run dev`):
     ```env
     N8N_TRIAGE_WEBHOOK_URL="http://localhost:5678/webhook/nextgen-ci-triage"
     ```
   - If running Next.js inside Docker (`--profile app --profile ai`):
     ```env
     N8N_TRIAGE_WEBHOOK_URL="http://n8n:5678/webhook/nextgen-ci-triage"
     ```
6. Send a test failure event to `POST /api/ai/triage` with `"forwardToN8n": true` (via Swagger `/api/docs` or `curl`) and inspect the live execution graph in n8n! You can later drop real **Slack** and **Jira** nodes directly after `Build P1 Draft Jira & Slack Brief`.

---

## 3. Cloud Deployment Option A — Vercel + Neon / Supabase PostgreSQL (`pgvector`)

Fastest zero-ops HTTPS deployment (unlocks installable **PWA** on iOS/Android automatically!):

1. **Create a PostgreSQL 16 database** on [Neon](https://neon.tech) or [Supabase](https://supabase.com) (both ship with the `pgvector` extension pre-installed).
2. **Apply migrations & seed once** from your machine against the cloud `DATABASE_URL`:
   ```bash
   DATABASE_URL="postgresql://..." npm run db:deploy
   DATABASE_URL="postgresql://..." npm run db:seed
   ```
3. **Import repo into Vercel** and set Environment Variables:
   - `DATABASE_URL` — your pooled/direct Postgres connection string
   - `JWT_SECRET` — strong 48+ char random secret
   - `N8N_TRIAGE_WEBHOOK_URL` *(optional)* — your hosted n8n webhook URL
4. Deploy and run a post-deploy Playwright smoke check:
   ```bash
   BASE_URL="https://your-app.vercel.app" npx playwright test --grep @smoke
   ```

---

## 4. Cloud Deployment Option B — AWS ECS Fargate + Amazon RDS (`pgvector`) + S3

Enterprise cloud pattern taught in **Track 08 (Cloud Infrastructure for QE)**:

1. **Container Registry (ECR):** Build and push the multi-stage `Dockerfile` to Amazon ECR via GitHub Actions OIDC (`aws-actions/configure-aws-credentials@v4`).
2. **Database (RDS PostgreSQL 16):** Deploy inside **Private Subnets** with `pgvector` enabled (`CREATE EXTENSION IF NOT EXISTS vector;`) and TLS required.
3. **Compute (ECS Fargate):** Run `nextgen-qe-sdet:latest` behind an **Application Load Balancer (ALB)** with HTTPS (ACM certificate) and ALB health check pointed at `GET /api/health`.
4. **Secrets:** Inject `DATABASE_URL` and `JWT_SECRET` from **AWS Secrets Manager** (never plaintext task definitions).
5. **Test Reports (S3):** Upload merged Playwright HTML reports & k6 summaries to a private S3 bucket per PR using a least-privilege IAM Role.

---

## 5. Pre-Launch Production Security Checklist

- [ ] Replace default `JWT_SECRET` with a fresh 48+ character random secret (`openssl rand -base64 48`).
- [ ] Change or disable seeded dev credentials (`admin@nextgenqe.dev` / `Admin@1234`) in production.
- [ ] Serve exclusively over **HTTPS** so session cookies carry the `Secure` attribute and PWA installation activates.
- [ ] Set `AUTO_SEED=false` in production after initial bootstrap if you manage all tracks/lessons via the `/admin` CMS.
- [ ] Run `npm run test:e2e` and `k6 run perf/k6-smoke.js` against Staging before promoting to Production.
