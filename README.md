# NextGen QE & SDET — Learning Platform

Full-stack Web + Mobile-First PWA Learning Platform with an Admin CMS for teaching **Software QA → JavaScript/TypeScript → Playwright → Postman → k6 → Accessibility → Docker → GitHub Actions → AI-Driven QE (LLMs, RAG, MCP, AI Agents, n8n)**.

Also serves as a real-world Application Under Test (AUT) for Playwright UI/API/DB/A11y automation, k6 performance tests, Docker, and GitHub Actions.

## Locked Decisions
- **Project Path:** `/Users/nirmal-macbook/.gemini/antigravity/scratch/nextgen-qe-sdet` (separate from `/Users/nirmal-macbook/.gemini/antigravity/scratch/sdet-playwright-mastery`)
- **Platform Strategy:** Responsive Mobile-First Web + Installable PWA first (API-first), then React Native (Expo) mobile app reusing the same REST APIs in Phase 4.
- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui (Radix WCAG AA primitives) + PostgreSQL (`pgvector/pgvector:pg16` via Docker Compose) + Prisma ORM + JWT/HttpOnly Cookie RBAC (`ADMIN` & `LEARNER`) + Swagger UI (`/api/docs`).
- **Teaching Style:** Explain every step clearly before/as we build—zero black-box magic. Build one small vertical slice at a time.

## Current Progress
- [x] **Step 1:** Docker Compose PostgreSQL 16 (`pgvector/pgvector:pg16`) configured in `docker-compose.yml` & `.env`, container `nextgen-qe-postgres` running and verified on `localhost:5432`.
- [x] **Step 2:** Scaffold Next.js + TypeScript + Prisma schema (`users`, `tracks`, `lessons`, `revision_items`, `quizzes`, `quiz_questions`, `user_progress`) and apply initial PostgreSQL migration.
- [x] **Step 3:** Seed Admin account, Learner account, starter tracks/lessons/quiz, and all 218 concepts across the 16-section Revision Guide (`docs/REVISION-GUIDE-SEED-SOURCE.md`).
- [x] **Step 4:** Build Auth APIs (Login/Register/Logout/Me with JWT + HttpOnly Cookie RBAC), Core Read APIs (`/api/health`, `/api/tracks`, `/api/revision-items`, `/api/admin/overview`), and offline Swagger UI (`/api/docs`).
- [x] **Step 5:** Build Mobile-First Learner UI (Light/Dark theme, Homepage with centralized search & live roadmap, Login/Register, Track & Lesson Reader with Progress/Quiz, and Searchable Revision Hub with Table + Flashcard modes).
- [x] **Step 6:** Build Admin CMS Dashboard (`/admin`) + RBAC-protected Admin CRUD APIs to create/edit/publish/delete Tracks, Lessons, and Revision Guide concepts (documented in Swagger UI).
- [x] **Phase 2 (QA Automation, k6, CI/CD & PWA):** Full Playwright TS suite (25/25 passing across `setup`, `api`, `chromium`, `mobile-chrome` — POM, custom fixtures, multi-role `storageState`, Zod API contracts, RBAC `401`/`403`, PostgreSQL `pg` validation, `@axe-core/playwright` Light/Dark WCAG 2.1 AA scans), k6 smoke/load scripts (`perf/`), GitHub Actions sharded CI (`.github/workflows/ci.yml`), and PWA manifest (`/manifest.webmanifest`).
- [x] **Phase 3 (AI-Driven QE Lab):** PostgreSQL `pgvector` semantic RAG search over **315 indexed vector chunks** (`knowledge_chunks`), Grounded Playwright Test Generator with strict Zod contracts, CI Failure Triage & Dockerized n8n webhook integration (`docker compose --profile ai up -d`), interactive `/ai-lab` sandbox, OpenAPI docs, and **32/32 passing Playwright tests** (including API, Desktop/Mobile UI, and Light/Dark WCAG 2.1 AA scans).
- [x] **Production Dockerization & Cloud Deploy Pack:** Multi-stage Node 24 `Dockerfile` (non-root `nextjs` user + built-in `/api/health` healthcheck), `.dockerignore`, `docker/entrypoint.sh` (auto-migrate + idempotent seed), full-stack Compose profiles (`--profile app`, `--profile ai`), `.env.example`, importable `n8n/ci-failure-triage-workflow.json`, and `docs/DEPLOYMENT-GUIDE.md`.

## Docs
- `docs/ARCHITECTURE-PLAN.md` — Full architecture & tech stack plan
- `docs/DEPLOYMENT-GUIDE.md` — Production Docker, live n8n triage import, Vercel/Neon & AWS ECS/RDS deployment guide
- `docs/REVISION-GUIDE-SEED-SOURCE.md` — 16-section Revision Guide (Concept | Simple Definition | Example) to seed into PostgreSQL
