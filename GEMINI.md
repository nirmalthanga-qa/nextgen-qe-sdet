# NextGen QE & SDET Learning Platform
Read only relevant line ranges (`rg -n` then `read_file`). Run targeted checks before full suites.

## Stack
- Next.js 16.5 (App Router, Turbopack), React 19, TypeScript 7 (`strict`), Tailwind CSS 4
- PostgreSQL 16 + `pgvector`, Prisma 7 (`@prisma/adapter-pg`), Zod 4, `jose` JWT (`HttpOnly` cookies)
- UI/Docs: `lucide-react`, `mermaid`, offline `swagger-ui-dist` (`/api/docs`)
- Testing/AI: Playwright 1.65 + `@axe-core/playwright` (WCAG 2.1 AA), Gemini/OpenAI fallback (`src/lib/llm.ts`), `n8n`

## Project Structure
- `src/app/`: Pages (`/`, `/roadmap`, `/tracks/[slug]/[lessonSlug]`, `/revision`, `/interview-questions`, `/ai-lab`, `/playground`, `/admin`, `/login`, `/register`) & `api/` (auth, admin, ai, search, progress, docs)
- `src/components/`: `AppHeader`, `RoadmapSection`, `HomeSearch`, `LessonActions`, `LessonVocabulary`, `CodeBlock`, `PlaygroundClient`, `AiLabClient`
- `src/lib/`: `prisma.ts`, `auth.ts`, `openapi.ts`, `trackMeta.ts`, `glossary.ts`, `embeddings.ts`, `llm.ts`
- `prisma/`: `schema.prisma`, `seed.ts`, `curriculum/` (tracks, revision guide, interview Q&As)
- `e2e/`: `setup/auth.setup.ts`, `fixtures/`, `tests/{api,ui,hybrid,a11y}/`
- `n8n/`, `docker/`, `perf/`, `docs/`

## Commands & Gotchas
- Verify: `npm run typecheck` | Targeted E2E: `npm run test:e2e -- --grep "<name>"`
- Seed DB: `npm run db:seed` | Build (clean cache first): `rm -rf .next && npm run build`
- Curriculum template literals: escape inner backticks and `\${`; run `npm run typecheck` after edits.
- Auth rules: keep Admin creds out of `/login` & `/api/docs`; Admin password via `ADMIN_PASSWORD` env.
