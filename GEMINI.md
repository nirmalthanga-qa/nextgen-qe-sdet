# NextGen QE Learning Platform — Project Guide

## Stack & Production
- **Framework:** Next.js 16.5 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4.
- **Database:** Prisma 7 (`src/generated/prisma/client`) + PostgreSQL 16 (`pgvector`), deployed on Vercel (`https://nextgenqe.nirmal-thanga.com`) + Neon PostgreSQL.
- **Testing:** Playwright E2E + API/RBAC + `@axe-core/playwright` (WCAG 2.1 AA Light & Dark).
- **Auth:** HttpOnly JWT cookies + Bearer JWT, RBAC (`ADMIN` / `LEARNER`), `ADMIN_PASSWORD` env var in `prisma/seed.ts` (never hardcode credentials in UI/OpenAPI).

## Folder Structure
- `src/app/` — `/` (Home), `/roadmap` (Learn), `/curriculum` (2-Phase Categorized Syllabus), `/tracks/[slug]/[lessonSlug]` (Lesson + Mobile Drawer), `/revision` (2-Path Revision Hub), `/interview-questions`, `/playground` (Playwright UI Practice), `/ai-lab`, `/admin`, `/api/*` (23 OpenAPI routes).
- `src/components/` — `AppHeader`, `HeaderSearch`, `NavigationLoader`, `FrameworkComparisonCollapse`, `RoadmapSection`, `MobileLessonDrawer`, `PlaygroundWidgets`, `RevisionHubClient`, `MarkdownContent`, `CodeBlock`.
- `src/lib/` — `prisma.ts`, `auth.ts`, `session.ts`, `trackMeta.ts` (2-phase grouping & chapters), `embeddings.ts`, `glossary.ts`, `openapi.ts`.
- `prisma/` — `schema.prisma`, `seed.ts` (14 tracks, auto-cleans stale lessons & quizzes), `curriculum/` (Phase 01: 10 tracks; Phase 02: 4 tracks).
- `docs/REVISION-GUIDE-SEED-SOURCE.md` — Seed source for Revision Hub (Phase 01 & Phase 02 sections).
- `e2e/` — Playwright fixtures, `setup/auth.setup.ts`, `tests/api/`, `tests/ui/`, `tests/a11y/`.

## Key Rules & Commands
- **2-Phase Curriculum (No Quizzes):** Phase 01 = Traditional QE (10 Topics); Phase 02 = AI Evaluation & Agentic Quality (4 Topics: CT-AI v2.0, Python, DeepEval, Promptfoo).
- **Commands:** `npm run typecheck`, `npm run db:seed`, `rm -rf .next && npm run build`, `npm run test:e2e`.
- **Note:** Always run `npx prisma generate` on fresh clones and `rm -rf .next` before `npm run build`.
