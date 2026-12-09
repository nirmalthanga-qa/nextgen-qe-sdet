# AI-Driven QE Learning Platform — Architecture & Tech Stack Plan

> [!IMPORTANT]
> **Double Win Strategy:** Every technology chosen below aligns directly with your **Senior SDET / AI-Driven QE resume** (TypeScript, PostgreSQL, REST API, WCAG AA A11y, Docker, GitHub Actions, AI Agents/MCP/n8n). This app will serve both as:
> 1. **A real Web + Mobile Learning Platform** with an Admin CMS for teaching QA → AI-Driven QE & Agent Development.
> 2. **Your own real-world Application Under Test (AUT)** for Playwright E2E, API chaining, PostgreSQL DB validation, `@axe-core/playwright`, k6 performance tests, Docker, and GitHub Actions!

---

## 1. Core Features & User Roles

| Role | Capabilities |
| :--- | :--- |
| **Learner (Web & Mobile)** | Browse structured learning tracks (QA → JS/TS → Playwright → Postman → k6 → A11y → Docker → CI/CD → **AI Agents / MCP / RAG / n8n**), interactive revision tables (searchable/filterable), progress tracking, hands-on quizzes/challenges, bookmarking, dark/light mode, WCAG AA accessible UX. |
| **Admin Account (CMS Panel)** | Secure role-based login (`ADMIN`), create/edit/reorder/publish Tracks, Modules, Lessons (Markdown + Code blocks + Concept Tables), manage Quizzes, upload downloadable cheat sheets/resources, manage learners & view progress analytics. |
| **AI Agent Lab (Phase 2 Feature)** | Interactive guided modules + live sandbox tutorials showing QAs how to build AI Testing Agents (Prompting → Tool Calling → Playwright MCP → RAG over docs → n8n Failure Triage workflows). |

---

## 2. Recommended Tech Stack (Web + Mobile + Admin + PostgreSQL)

### Option A (Recommended — Fastest, 100% TypeScript, Web + Mobile Ready)

| Layer | Technology | Why It Fits Your Goal |
| :--- | :--- | :--- |
| **Frontend + Backend (Full-Stack)** | **Next.js (App Router) + TypeScript** | Industry-standard React + TS framework. Built-in REST API Routes (perfect for Swagger/Postman/Playwright API chaining + k6 load tests), SSR/SEO, fast UI, and easy mobile responsiveness. |
| **Web + Mobile Access** | **Responsive Mobile-First UI + PWA** *(Phase 1)* → optional **Capacitor / Expo** wrapper *(Phase 2)* | A **PWA (Progressive Web App)** works immediately on iOS/Android browsers AND installs to the mobile home screen like a native app with 1 codebase. If you later want App Store / Play Store binaries, **Capacitor** wraps the exact same web app (or we can build an **Expo React Native** app sharing the same REST APIs). |
| **UI & Styling (WCAG AA First)** | **Tailwind CSS + shadcn/ui (Radix Primitives)** | Radix primitives come with built-in **WCAG keyboard navigation, focus traps, and ARIA roles** out of the box—ideal for your A11y expertise and `@axe-core/playwright` demos. |
| **Database** | **PostgreSQL + Prisma ORM** | Directly uses **PostgreSQL** (matches your resume!), gives clean relational tables (`users`, `tracks`, `lessons`, `revision_cards`, `quizzes`, `progress`), and lets you run real `pg` SQL validation in Playwright. |
| **Authentication & RBAC** | **JWT + HttpOnly Cookies** (or **Auth.js / NextAuth**) with `USER` & `ADMIN` roles | Real login/session flow to practice Playwright `storageState`, multi-role auth (`admin.json` vs `learner.json`), and `401`/`403` API security tests. |
| **API Documentation** | **OpenAPI 3.0 + Swagger UI** (`/api/docs`) | Auto-documents all backend endpoints so you can test with **Postman**, **Swagger UI**, **Playwright APIRequestContext**, and **k6**. |
| **AI & Agent Integration** | **Vercel AI SDK / TypeScript OpenAI-compatible client + MCP + pgvector + n8n** | Keeps everything in **TypeScript**, uses **PostgreSQL (`pgvector`)** for RAG (no extra vector DB needed!), connects to **Playwright MCP**, and exposes webhooks for **n8n** workflows. |
| **Containerization & CI/CD** | **Docker + Docker Compose + GitHub Actions** | One `docker compose up` spins up **App + PostgreSQL + n8n** locally; GitHub Actions runs build, Playwright UI/API/A11y/DB tests, and k6 smoke tests. |

### Alternative Comparison (Web + Mobile Strategy)

| Approach | Pros | Trade-offs | Best For |
| :--- | :--- | :--- | :--- |
| **1. Responsive Web + Installable PWA** *(Recommended to start)* | 1 codebase, instant Web + iOS/Android install, zero store review delays, fastest to ship before Jan | No App Store listing unless wrapped later | Shipping fast + testing web & mobile viewports in Playwright |
| **2. Next.js Web + Capacitor** | Wraps your exact web app into native Android/iOS builds when ready | Requires Xcode/Android Studio to compile store binaries | Wanting Play Store / App Store later without rewriting UI |
| **3. Separate Backend API + Next.js Web + React Native (Expo)** | True native mobile components | 2 separate frontends to build & maintain (2x effort) | Dedicated multi-person product teams |

---

## 3. High-Level System Architecture

```mermaid
flowchart LR
    Web["Web Browser (Desktop & Mobile PWA)"] --> App["Next.js + TypeScript App & REST API"]
    Admin["Admin Dashboard (/admin)"] --> App
    App --> DB[("PostgreSQL + pgvector")]
    App --> Swagger["Swagger UI (/api/docs)"]
    App --> AI["AI Agent Lab (LLM + RAG + Playwright MCP)"]
    App <--> N8N["n8n Workflows (Webhooks / Triage / Notifications)"]
    QA["Playwright + axe-core + k6 + Docker + GitHub Actions"] --> App
    QA --> DB
```

---

## 4. Database Schema Preview (PostgreSQL)

Core tables we'll design (clean, normalized, great for SQL & Playwright DB validation):
- `users` (`id`, `email`, `password_hash`, `name`, `role` [`ADMIN` | `LEARNER`], `created_at`)
- `tracks` (`id`, `slug`, `title`, `description`, `order_index`, `is_published`) — e.g., QA Foundations, JS/TS, Playwright, AI-Driven QE
- `lessons` (`id`, `track_id`, `slug`, `title`, `content_md`, `code_snippet`, `order_index`, `is_published`)
- `revision_items` (`id`, `section`, `concept`, `definition`, `example`, `order_index`) — powers the searchable Revision Guide directly from Postgres!
- `quizzes` & `quiz_questions` (`id`, `lesson_id`, `question`, `options_json`, `correct_index`, `explanation`)
- `user_progress` (`id`, `user_id`, `lesson_id`, `completed_at`, `quiz_score`)

---

## 5. Phased Build Roadmap

| Phase | What We Build | Learning & Resume Value |
| :--- | :--- | :--- |
| **Phase 1: Core Platform & Admin CMS** | Next.js + TS + Tailwind + PostgreSQL (Docker), Learner UI (mobile-first PWA), Searchable Revision Guide, Auth (`USER` & `ADMIN`), Admin Dashboard to create/edit/publish Tracks, Lessons & Revision Tables, Swagger UI (`/api/docs`). | Real Full-Stack TS + Postgres + REST API + Auth + WCAG AA UI |
| **Phase 2: Interactive Learning & QA Automation Suite** | Quizzes, Progress Tracker, Cheat-Sheet Upload/Download + Full **Playwright TS Framework** (POM, custom fixtures, multi-role `storageState`, API chaining, Postgres DB checks, `@axe-core/playwright`, file upload/download) + **k6** scripts + **GitHub Actions**. | 100% hands-on mastery of every single resume skill against a real app |
| **Phase 3: AI-Driven QE Lab (LLM, RAG, MCP, Agents, n8n)** | Hands-on curriculum + live working demos: Building a QA Test-Generator Agent in TS, RAG over your platform's lessons (`pgvector`), Playwright MCP walkthrough, and Dockerized **n8n** CI Failure Triage Agent. | Rare 2026/2027 Senior AI-Driven QE portfolio differentiator |
| **Phase 4: Deployment & Mobile Polish** | PWA installability (manifest + icons + offline revision cache), optional cloud deploy (Vercel/Render/Supabase or Neon Postgres), optional Capacitor mobile wrapper. | Live URL you can share on LinkedIn & your resume! |

---

## 6. Decisions Needed Before We Start Building

1. **Mobile approach:** Start with **Responsive Web + Installable PWA** (Option 1 — works great on phones immediately, can wrap with Capacitor later), or do you want a separate **React Native (Expo)** mobile app from day one?
2. **Database hosting for dev:** Run **PostgreSQL locally via Docker Compose** (recommended—we'll install Docker Desktop/Colima and it teaches Docker too!), or use a free cloud Postgres like **Neon / Supabase** so we can start right away without waiting for Docker?
3. **Pacing with your January job search:** Should we keep doing **our daily JS/TS + Playwright tutoring in parallel** while building this platform step-by-step (using the platform itself as our hands-on practice project)?
