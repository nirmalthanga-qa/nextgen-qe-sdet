import type { SeedTrack } from "./types";

export const track06PostgresqlSql: SeedTrack = {
  slug: "database-qe-postgresql",
  title: "Database Engineering for QE / SDET (PostgreSQL)",
  description:
    "Complete Basic-to-Advanced SQL & PostgreSQL mastery for SDETs: SELECT/WHERE/NULL/ORDER BY, DDL/DML/Data Types/UPSERT, Aggregations/CASE/Dates, Relational Keys/ACID, ALL JOINs/Subqueries/UNION/CTEs, Window Functions, EXPLAIN ANALYZE, JSONB, Node pg validation & parallel teardown.",
  orderIndex: 7,
  isPublished: true,
  lessons: [
    {
      slug: "sql-basics-select-where-order-limit",
      title: "SQL from Scratch: SELECT, WHERE, LIKE/ILIKE, NULL Logic, ORDER BY & LIMIT",
      orderIndex: 1,
      isPublished: true,
      contentMd: `# SQL from Scratch: \`SELECT\`, \`WHERE\`, \`NULL\` Logic, \`ORDER BY\` & \`LIMIT\`

Whether you are inspecting test data directly in \`psql\`, debugging an API response, or writing Playwright PostgreSQL assertions, **SQL (Structured Query Language)** is how you talk to relational databases like **PostgreSQL**.

## Visual Flow: Anatomy of a Basic Read Query

\`\`\`mermaid
flowchart LR
  T["FROM lessons<br/>Pick source table"] --> F["WHERE is_published = true<br/>Filter matching rows"]
  F --> S["SELECT title, slug<br/>Pick columns & aliases"]
  S --> O["ORDER BY order_index ASC<br/>Sort results"]
  O --> L["LIMIT 10 OFFSET 0<br/>Paginate output"]
\`\`\`

## Essential \`WHERE\` Filtering Operators in PostgreSQL

| Operator | What It Does | PostgreSQL Example |
| :--- | :--- | :--- |
| **\`=\`, \`!=\` / \`<>\`, \`<\`, \`>=\`** | Exact equality & numeric/date range comparisons | \`WHERE order_index >= 4 AND is_published = true\` |
| **\`BETWEEN a AND b\`** | Inclusive range check (\`>= a AND <= b\`) | \`WHERE quiz_score BETWEEN 70 AND 100\` |
| **\`IN (...)\`** | Matches any value inside a list | \`WHERE role IN ('ADMIN', 'LEARNER')\` |
| **\`LIKE\` vs. \`ILIKE\`** | Pattern matching (\`%\` = any chars, \`_\` = 1 char). **\`ILIKE\` is PostgreSQL's case-insensitive match!** | \`WHERE title ILIKE '%playwright%'\` |
| **\`IS NULL\` / \`IS NOT NULL\`** | Tests missing values safely | \`WHERE completed_at IS NOT NULL\` |
| **\`DISTINCT\`** | Removes duplicate values from output | \`SELECT DISTINCT category FROM interview_questions;\` |

## The #1 Beginner SQL Trap: Three-Valued \`NULL\` Logic!

> [!WARNING]
> In SQL, **\`NULL\` does NOT equal anything — not even another \`NULL\`!**
> - Writing \`WHERE quiz_score = NULL\` returns **0 rows** (it evaluates to \`UNKNOWN\`, not \`TRUE\`).
> - Always write **\`WHERE quiz_score IS NULL\`** or **\`WHERE quiz_score IS NOT NULL\`**!

## Sorting & Pagination (\`ORDER BY\`, \`LIMIT\`, \`OFFSET\`)
- Sort ascending (\`ASC\`, default) or descending (\`DESC\`): \`ORDER BY created_at DESC, title ASC\`.
- Control where \`NULL\` values appear when sorting with PostgreSQL's **\`NULLS LAST\`** / **\`NULLS FIRST\`**: \`ORDER BY quiz_score DESC NULLS LAST\`.
- Paginate results cleanly with \`LIMIT 10 OFFSET 10\` (Page 2 of size 10) — and always pair \`LIMIT\` with a deterministic \`ORDER BY\` so page rows never shuffle randomly!`,
      codeSnippet: `-- Basic PostgreSQL DQL queries you can run directly against our NextGen QE database!
-- Connect: docker exec -it nextgen-qe-postgres psql -U nextgen_admin -d nextgen_qe_sdet

-- 1. Filter published lessons matching 'playwright' (case-insensitive ILIKE) & sort cleanly
SELECT slug, title, order_index
FROM lessons
WHERE is_published = true
  AND title ILIKE '%playwright%'
ORDER BY order_index ASC
LIMIT 10;

-- 2. Inspect distinct categories in the Interview Q&A bank
SELECT DISTINCT category
FROM interview_questions
ORDER BY category ASC;

-- 3. Safely check for NULL vs non-NULL completion timestamps (NEVER use '= NULL'!)
SELECT user_id, lesson_id, quiz_score
FROM user_progress
WHERE completed_at IS NOT NULL
ORDER BY quiz_score DESC NULLS LAST;`,
    },
    {
      slug: "sql-ddl-dml-crud-and-datatypes",
      title: "SQL Commands (DDL vs. DML), PostgreSQL Data Types, CRUD, UPSERT & RETURNING",
      orderIndex: 2,
      isPublished: true,
      contentMd: `# SQL Command Families (DDL vs. DML), PostgreSQL Data Types & Safe CRUD

Every SQL statement falls into a well-defined family — knowing these categories (and the exact difference between \`DELETE\`, \`TRUNCATE\`, and \`DROP\`) is essential for both daily QA work and technical interviews.

## Visual Taxonomy: The 5 SQL Command Families

\`\`\`mermaid
flowchart TD
  SQL["PostgreSQL SQL"] --> DQL["DQL (Query)<br/>SELECT"]
  SQL --> DDL["DDL (Structure)<br/>CREATE · ALTER · DROP · TRUNCATE"]
  SQL --> DML["DML (Data / CRUD)<br/>INSERT · UPDATE · DELETE"]
  SQL --> TCL["TCL (Transactions)<br/>BEGIN · COMMIT · ROLLBACK"]
  SQL --> DCL["DCL (Permissions)<br/>GRANT · REVOKE"]
\`\`\`

## Core PostgreSQL Data Types Every SDET Must Recognize

| PostgreSQL Type | Use Case | QA Edge Case to Watch |
| :--- | :--- | :--- |
| **\`UUID\` / \`TEXT\`** | Unique IDs & variable-length strings (\`TEXT\` has zero perf penalty vs \`VARCHAR\` in PG!) | Validate invalid UUID strings return \`400\`, not Postgres \`22P02\` crash |
| **\`INTEGER\` / \`BIGINT\`** | Counters, IDs, order indexes | Watch 32-bit \`INT\` overflow (> 2.1 billion) |
| **\`NUMERIC(10, 2)\`** | **Exact decimal math (money, prices, tax!)** | **Never store money in \`FLOAT\` / \`DOUBLE\`** (floating-point \`0.1 + 0.2 = 0.30000000004\`) |
| **\`BOOLEAN\`** | Flags (\`is_published\`) | Test \`true\`, \`false\`, and unexpected string \`"yes"\` |
| **\`TIMESTAMPTZ\`** | Timezone-aware UTC timestamps | Always prefer \`TIMESTAMPTZ\` over \`TIMESTAMP\` without timezone! |
| **\`JSONB\` / \`VECTOR(128)\`** | Structured JSON documents & \`pgvector\` AI embeddings | Powers our \`knowledge_chunks\` semantic RAG index |

## \`DELETE\` vs. \`TRUNCATE\` vs. \`DROP\` (Top SQL Interview Question!)

| Command | Family | Keeps Table Structure? | Supports \`WHERE\`? | Rollback inside Transaction? | Speed |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **\`DELETE\`** | DML | Yes | **Yes** | Yes | Row-by-row (fires triggers) |
| **\`TRUNCATE\`** | DDL | Yes | **No** (wipes ALL rows!) | Yes (in PostgreSQL!) | Instant bulk reset |
| **\`DROP TABLE\`** | DDL | **No** (table vanishes!) | No | Yes (in PostgreSQL!) | Instant |

## PostgreSQL Superpowers: \`RETURNING *\` & Idempotent \`UPSERT\`
- **\`RETURNING id, created_at\`:** Append \`RETURNING\` to \`INSERT\`, \`UPDATE\`, or \`DELETE\` to get the modified rows back in **one round-trip** without running a second \`SELECT\`!
- **\`INSERT ... ON CONFLICT (...) DO UPDATE\` (UPSERT):** Atomically inserts a new row or updates the existing row on unique-key collision — the backbone of idempotent test seeding!`,
      codeSnippet: `-- 1. Safe DDL: Create a practice QA audit table with proper constraints & defaults
CREATE TABLE IF NOT EXISTS qa_test_runs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  suite_name TEXT NOT NULL,
  passed_count INTEGER NOT NULL CHECK (passed_count >= 0),
  failed_count INTEGER NOT NULL DEFAULT 0 CHECK (failed_count >= 0),
  executed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. DML INSERT with PostgreSQL RETURNING (returns generated UUID immediately!)
INSERT INTO qa_test_runs (suite_name, passed_count, failed_count)
VALUES ('playwright-smoke', 33, 0)
RETURNING id, suite_name, executed_at;

-- 3. Safe UPDATE & DELETE — ALWAYS include a specific WHERE clause!
UPDATE qa_test_runs
SET passed_count = 34
WHERE suite_name = 'playwright-smoke'
RETURNING *;

-- 4. Idempotent UPSERT pattern (insert or update on unique conflict)
INSERT INTO user_progress (id, user_id, lesson_id, completed_at, quiz_score, updated_at)
VALUES (gen_random_uuid()::text, $1, $2, NOW(), 100, NOW())
ON CONFLICT (user_id, lesson_id)
DO UPDATE SET quiz_score = EXCLUDED.quiz_score, updated_at = NOW()
RETURNING *;`,
    },
    {
      slug: "sql-aggregations-group-by-case-and-functions",
      title: "Intermediate SQL Part 1: Aggregates, GROUP BY, HAVING, CASE WHEN, COALESCE & Dates",
      orderIndex: 3,
      isPublished: true,
      contentMd: `# Intermediate SQL: Aggregations, \`GROUP BY\`, \`CASE WHEN\`, \`COALESCE\` & Date Functions

Once you can read and modify rows, **Intermediate SQL** lets you summarize dashboards, validate analytics endpoints, bucket business metrics, and inspect time-window queries in PostgreSQL.

## Visual Guide: How \`GROUP BY\` & \`HAVING\` Bucket Rows

\`\`\`mermaid
flowchart LR
  Rows["Raw Rows<br/>30 Interview Questions<br/>(FOUNDATIONAL · SENIOR · LEAD)"] -->|"GROUP BY difficulty"| Buckets["3 Grouped Buckets<br/>FOUNDATIONAL (8)<br/>SENIOR (14)<br/>LEAD (8)"]
  Buckets -->|"HAVING COUNT(*) >= 10"| Result["Filtered Summary<br/>SENIOR (14)"]
\`\`\`

## \`COUNT(*)\` vs. \`COUNT(column)\` vs. \`COUNT(DISTINCT column)\`

| Expression | Includes \`NULL\`s? | Includes Duplicates? | Example Use Case |
| :--- | :--- | :--- | :--- |
| **\`COUNT(*)\`** | **Yes** (counts every row) | Yes | Total rows in \`user_progress\` |
| **\`COUNT(quiz_score)\`** | **No** (skips \`NULL\`s!) | Yes | Count only attempts where a quiz score was recorded |
| **\`COUNT(DISTINCT user_id)\`** | **No** | **No** | Count unique active learners |

Other core aggregates: **\`SUM(col)\`**, **\`AVG(col)\`**, **\`MIN(col)\`**, **\`MAX(col)\`**, and PostgreSQL's **\`ROUND(AVG(quiz_score)::numeric, 1)\`**.

## Conditional Logic & Null-Safe Expressions
1. **\`CASE WHEN ... THEN ... ELSE ... END\`:** Turns SQL into conditional logic — ideal for bucketing pass/fail grades or pivoting counts across statuses inside one query!
2. **PostgreSQL \`FILTER (WHERE ...)\`:** Cleaner, PostgreSQL-native shorthand for conditional counts: \`COUNT(*) FILTER (WHERE difficulty = 'LEAD') AS lead_count\`.
3. **\`COALESCE(val1, val2, fallback)\`:** Returns the **first non-\`NULL\` value** (e.g., \`COALESCE(quiz_score, 0)\` so dashboards never display \`NULL\`).
4. **String & Date Helpers:** \`LOWER()\`, \`TRIM()\`, \`CONCAT()\`, \`LENGTH()\`, \`NOW() - INTERVAL '7 days'\`, and \`DATE_TRUNC('day', created_at)\` for daily/weekly trend assertions.`,
      codeSnippet: `-- 1. Group & pivot Interview Q&As per category using PostgreSQL FILTER + CASE WHEN
SELECT
  category,
  COUNT(*) AS total_questions,
  COUNT(*) FILTER (WHERE difficulty = 'FOUNDATIONAL') AS foundational,
  COUNT(*) FILTER (WHERE difficulty = 'SENIOR') AS senior,
  COUNT(*) FILTER (WHERE difficulty = 'LEAD') AS lead_level
FROM interview_questions
GROUP BY category
HAVING COUNT(*) >= 2
ORDER BY total_questions DESC, category ASC;

-- 2. COALESCE + CASE WHEN grading summary across learner progress
SELECT
  user_id,
  COUNT(*) AS completed_lessons,
  ROUND(AVG(COALESCE(quiz_score, 0))::numeric, 1) AS avg_score,
  CASE
    WHEN AVG(COALESCE(quiz_score, 0)) >= 90 THEN 'Distinction'
    WHEN AVG(COALESCE(quiz_score, 0)) >= 70 THEN 'Pass'
    ELSE 'Needs Review'
  END AS standing
FROM user_progress
WHERE completed_at >= NOW() - INTERVAL '30 days'
GROUP BY user_id;`,
      quiz: {
        title: "Basic & Intermediate PostgreSQL SQL Check",
        questions: [
          {
            question:
              "Why does `SELECT * FROM user_progress WHERE quiz_score = NULL;` return 0 rows even when NULL scores exist?",
            options: [
              "PostgreSQL does not allow NULL values in integer columns",
              "In SQL three-valued logic, comparing with `= NULL` evaluates to UNKNOWN; you must use `IS NULL`",
              "SELECT * ignores NULL rows automatically",
              "You must use `ILIKE NULL` instead",
            ],
            correctIndex: 1,
            explanation:
              "NULL represents an unknown value, so `= NULL` is never TRUE. Always test missing values with `IS NULL` or `IS NOT NULL`.",
          },
          {
            question:
              "What is the difference between `COUNT(*)` and `COUNT(quiz_score)`?",
            options: [
              "COUNT(*) is slower and skips NULLs",
              "COUNT(*) counts every row including NULLs, whereas COUNT(quiz_score) skips rows where quiz_score IS NULL",
              "COUNT(quiz_score) automatically deduplicates values",
              "They always return the exact same number",
            ],
            correctIndex: 1,
            explanation:
              "COUNT(*) counts all rows in the group, while COUNT(column) counts only rows where that specific column is NOT NULL.",
          },
          {
            question:
              "Which SQL command removes ALL rows from a table instantly while keeping the table schema intact (and cannot take a `WHERE` clause)?",
            options: ["DELETE", "TRUNCATE", "DROP TABLE", "ALTER TABLE"],
            correctIndex: 1,
            explanation:
              "TRUNCATE rapidly empties all rows while keeping the table structure, whereas DELETE supports WHERE filtering and DROP removes the table itself.",
          },
        ],
      },
    },
    {
      slug: "rdbms-keys-acid-and-indexes",
      title: "Relational Design, Primary/Foreign Keys, ACID & Query Indexes",
      orderIndex: 4,
      isPublished: true,
      contentMd: `# Relational Design, Keys, ACID & Indexes in PostgreSQL

As a Full-Stack SDET, understanding how **PostgreSQL** enforces data integrity lets you verify persistence directly and catch silent data corruption bugs (orphaned rows, duplicate progress entries, missing transactions) that UI tests can never see.

## Visual ER Diagram: NextGen QE PostgreSQL Database Schema

\`\`\`mermaid
erDiagram
  users ||--o{ user_progress : tracks
  tracks ||--o{ lessons : contains
  lessons ||--o{ user_progress : completed_by
  lessons ||--o{ quizzes : has
  quizzes ||--o{ quiz_questions : contains

  users {
    text id PK
    text email UK
    text role
  }
  tracks {
    text id PK
    text slug UK
    int order_index
    boolean is_published
  }
  lessons {
    text id PK
    text track_id FK
    text slug
    boolean is_published
  }
  user_progress {
    text id PK
    text user_id FK
    text lesson_id FK
    int quiz_score
  }
\`\`\`

## Relational Constraints That Protect Data Integrity
- **Primary Key (PK):** Uniquely identifies every row (\`id\` UUID), automatically \`NOT NULL\` and B-tree indexed.
- **Foreign Key (FK):** Guarantees referential integrity (\`lessons.track_id → tracks.id\`). Attempting to insert a lesson for a deleted track fails immediately at the DB layer!
- **Composite Unique Constraints:** Prevent subtle double-click race bugs — e.g., \`UNIQUE (user_id, lesson_id)\` on \`user_progress\` guarantees double-clicking *"Mark Complete"* updates one row instead of inserting duplicates.
- **\`ON DELETE CASCADE\`:** Deleting a parent \`Track\` cleanly removes child \`Lessons\` and \`Quizzes\` with **zero orphaned rows**.

## ACID Properties & Indexes Explained for QA

| Property / Feature | What It Guarantees | Real QA Scenario to Test |
| :--- | :--- | :--- |
| **Atomicity** | All writes in a transaction succeed together or roll back completely | Creating a quiz + 3 questions fails on Q3 → verify 0 partial quiz rows saved |
| **Consistency** | Every committed write obeys PK, FK, Unique & Check constraints | Duplicate email registration triggers unique constraint → clean HTTP \`409\` |
| **Isolation** | Concurrent requests don't overwrite or read uncommitted dirty data | Two parallel users updating progress simultaneously don't corrupt counts |
| **Durability** | Committed writes survive container/server restarts | Restart Docker Postgres container → seeded & learner data remains intact |
| **B-Tree & Vector Indexes** | Millisecond lookups instead of slow sequential table scans | Verify \`tracks.slug\`, \`users.email\`, and \`knowledge_chunks\` remain fast under k6 load |`,
      codeSnippet: `-- Inspect tables, foreign keys, and indexes directly in PostgreSQL
-- Connect via Docker: docker exec -it nextgen-qe-postgres psql -U nextgen_admin -d nextgen_qe_sdet

\\d lessons

-- 1. Referential Integrity Audit: verify ZERO orphaned lessons exist (must return 0 rows)
SELECT l.id, l.title, l.track_id
FROM lessons l
LEFT JOIN tracks t ON t.id = l.track_id
WHERE t.id IS NULL;

-- 2. Verify pgvector knowledge_chunks table row count & source breakdown
SELECT source_type, COUNT(*) AS chunk_count
FROM knowledge_chunks
GROUP BY source_type
ORDER BY chunk_count DESC;`,
    },
    {
      slug: "postgresql-validation-and-joins",
      title: "JOINs, Aggregations (WHERE vs. HAVING) & Readable CTEs (WITH)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `# JOINs, WHERE vs. HAVING & CTEs for QA Validation

Writing clean SQL lets you cross-check UI dashboards, API totals, and multi-table relationships directly against the **single source of truth**: PostgreSQL.

## Visual Guide: SQL Logical Execution Order (Interview Favorite!)

Notice that SQL does **not** execute top-to-bottom in the order you type it — understanding the real execution order explains why \`WHERE\` cannot filter \`COUNT(*)\` and why \`HAVING\` exists!

\`\`\`mermaid
flowchart LR
  S1["1. FROM / JOIN<br/>Combine tables"] --> S2["2. WHERE<br/>Filter raw rows"]
  S2 --> S3["3. GROUP BY<br/>Bucket rows"]
  S3 --> S4["4. HAVING<br/>Filter groups (COUNT/SUM)"]
  S4 --> S5["5. SELECT<br/>Pick columns & aliases"]
  S5 --> S6["6. ORDER BY / LIMIT<br/>Sort & cap results"]
\`\`\`

## \`INNER JOIN\` vs. \`LEFT JOIN\` (Anti-Join Pattern for QA)

| JOIN Type | Rows Returned | #1 QA / SDET Use Case |
| :--- | :--- | :--- |
| **\`INNER JOIN\`** | Only rows matching in **both** tables | Verify completed lessons + exact quiz scores for an active learner |
| **\`LEFT JOIN\`** | **All** rows from left table + matching right rows (or \`NULL\`) | Find tracks with **0 published lessons** or users with **0 progress** via \`WHERE right.id IS NULL\` |
| **\`CTE (WITH ... AS)\`** | Named temporary result set inside one query | Break complex dashboard/reporting validations into clean, reviewable steps |

> [!TIP]
> **Interview Shortcut:** When asked *"How do you find records in Table A that are missing from Table B?"*, immediately answer: **\`LEFT JOIN TableB ... WHERE TableB.id IS NULL\`** (the SQL Anti-Join pattern).`,
      codeSnippet: `-- Readable CTE + LEFT JOIN + GROUP BY + HAVING validation query
-- Verifies every published track has at least 1 published lesson
WITH published_lessons AS (
  SELECT id, track_id, title
  FROM lessons
  WHERE is_published = true
)
SELECT
  t.order_index,
  t.slug,
  COUNT(pl.id) AS lesson_count
FROM tracks t
LEFT JOIN published_lessons pl ON pl.track_id = t.id
WHERE t.is_published = true
GROUP BY t.id, t.order_index, t.slug
HAVING COUNT(pl.id) >= 1
ORDER BY t.order_index ASC;`,
    },
    {
      slug: "sql-joins-deep-dive-subqueries-and-set-ops",
      title: "Intermediate SQL Part 2: All JOIN Types, Subqueries (EXISTS vs. NOT IN), UNION & Views",
      orderIndex: 6,
      isPublished: true,
      contentMd: `# Intermediate SQL: All JOIN Types, Subqueries, Set Operators & Views

Real enterprise schemas span 10–100+ normalized tables. Mastering **all 6 JOIN types**, **Subqueries (\`EXISTS\` vs. \`IN\`)**, **Set Operators (\`UNION\` / \`EXCEPT\`)**, and **Views** makes complex multi-table QA validation effortless.

## Visual Map: All 6 SQL JOIN Types at a Glance

\`\`\`mermaid
flowchart TD
  J["SQL JOIN Family"] --> IJ["INNER JOIN<br/>Only matching rows in A & B"]
  J --> LJ["LEFT JOIN<br/>All of A + matching B (NULL if missing)"]
  J --> RJ["RIGHT JOIN<br/>All of B + matching A (rarely preferred over LEFT)"]
  J --> FJ["FULL OUTER JOIN<br/>All of A & B — spots mismatches on BOTH sides!"]
  J --> CJ["CROSS JOIN<br/>Cartesian product (A x B — test matrix generator!)"]
  J --> SJ["SELF JOIN<br/>Table joined to itself (e.g. employee -> manager_id)"]
\`\`\`

## Subqueries: Scalar, \`IN\`, and Why \`NOT EXISTS\` Beats \`NOT IN\`!

> [!CAUTION]
> **The Infamous SQL \`NOT IN\` + \`NULL\` Trap!**
> If a subquery \`SELECT track_id FROM ...\` returns even **one \`NULL\`**, then \`WHERE id NOT IN (subquery)\` evaluates to \`UNKNOWN\` for EVERY row and returns **0 rows**!
> Always use **\`WHERE NOT EXISTS (SELECT 1 FROM ... WHERE ...)\`** or a **\`LEFT JOIN ... WHERE right.id IS NULL\`** anti-join instead!

## Set Operators: Combining Two Result Sets Vertically

| Operator | What It Returns | Deduplicates Rows? | Performance |
| :--- | :--- | :--- | :--- |
| **\`UNION ALL\`** | Combines all rows from Query A + Query B | **No** (keeps all rows) | **Faster** (no sort/dedup step!) |
| **\`UNION\`** | Combines Query A + Query B, removing duplicates | **Yes** | Slightly slower due to dedup |
| **\`INTERSECT\`** | Only rows present in **both** Query A and Query B | Yes | Great for comparing Staging vs. Seed data |
| **\`EXCEPT\`** | Rows in Query A that are **missing** from Query B | Yes | Instant **data-migration diff check**! |

## Views (\`CREATE OR REPLACE VIEW\`)
A **View** saves a complex multi-table \`SELECT\` query under a reusable virtual table name (e.g., \`CREATE VIEW v_track_health AS ...\`) so QA engineers and BI dashboards query clean, standardized metrics without copying 30-line JOINs.`,
      codeSnippet: `-- 1. FULL OUTER JOIN: Spot any mismatch between expected track slugs & live DB rows
WITH expected_tracks(slug) AS (
  VALUES ('qa-foundations'), ('javascript-typescript'), ('playwright-e2e-automation')
)
SELECT e.slug AS expected_slug, t.slug AS actual_slug
FROM expected_tracks e
FULL OUTER JOIN tracks t ON t.slug = e.slug
WHERE e.slug IS NULL OR t.slug IS NULL;

-- 2. Safe NOT EXISTS subquery (immune to the NOT IN + NULL trap!):
-- Find all lessons that do NOT have a quiz attached yet
SELECT l.slug, l.title
FROM lessons l
WHERE NOT EXISTS (
  SELECT 1 FROM quizzes q WHERE q.lesson_id = l.id
)
ORDER BY l.order_index ASC
LIMIT 10;

-- 3. UNION ALL: Combine searchable titles across tracks & interview questions into 1 feed
SELECT 'TRACK' AS kind, title FROM tracks
UNION ALL
SELECT 'INTERVIEW' AS kind, question AS title FROM interview_questions
LIMIT 15;`,
    },
    {
      slug: "postgresql-window-functions-explain-jsonb-and-isolation",
      title: "PostgreSQL 16 Core Mastery: Window Functions, EXPLAIN ANALYZE, JSONB + GIN & Isolation Levels",
      orderIndex: 7,
      isPublished: true,
      contentMd: `# PostgreSQL 16 Mastery: Window Functions, \`EXPLAIN ANALYZE\`, \`JSONB\` & Isolation Levels

Straight from the official **PostgreSQL 16 Documentation**, these four advanced SQL capabilities unlock senior-level backend debugging, performance root-cause analysis, and concurrency testing.

## 1. Window Functions (\`OVER (PARTITION BY ... ORDER BY ...)\`)
Unlike \`GROUP BY\` (which collapses rows into one summary row), **Window Functions** compute rankings, running totals, and previous/next comparisons **while keeping every individual row intact**!
- **Ranking:** \`ROW_NUMBER()\` (1, 2, 3), \`RANK()\` (1, 1, 3), \`DENSE_RANK()\` (1, 1, 2) — ideal for finding the **latest quiz attempt per learner** or verifying top-N leaderboards!
- **Navigation:** \`LAG()\` / \`LEAD()\` — compare each row with the previous/next event timestamp.

## 2. Diagnosing Slow APIs with \`EXPLAIN (ANALYZE, BUFFERS)\`

\`\`\`mermaid
flowchart LR
  Slow["k6 Shows p95 = 1,800ms<br/>on GET /api/search"] --> Exp["Run EXPLAIN (ANALYZE, BUFFERS)"]
  Exp --> Plan{"Planner Node Type?"}
  Plan -->|"Seq Scan (Full Table Read)"| Fix["Add B-Tree / GIN / pgvector Index"]
  Plan -->|"Index Scan / Bitmap Index Scan"| Fast["p95 Drops to < 40ms!"]
\`\`\`

## 3. PostgreSQL MVCC Transaction Isolation Levels

| Isolation Level | Dirty Read | Non-Repeatable Read | Phantom Read | Serialization Anomaly |
| :--- | :--- | :--- | :--- | :--- |
| **Read Committed** *(PostgreSQL Default)* | Impossible | Possible | Possible | Possible |
| **Repeatable Read** *(MVCC Snapshot)* | Impossible | Impossible | **Impossible in PG!** | Possible (write skew) |
| **Serializable** *(SSI)* | Impossible | Impossible | Impossible | **Impossible** (throws SQLSTATE \`40001\` — app must retry!) |

## 4. Querying \`JSONB\` Columns & GIN Indexes
Modern APIs store flexible metadata in PostgreSQL **\`JSONB\`** (binary JSON):
- \`payload -> 'triage'\` returns nested \`jsonb\`; \`payload ->> 'rootCause'\` extracts plain \`text\`; \`payload @> '{"shouldBlockRelease": true}'\` tests JSON containment — accelerated by a **GIN Index** (\`CREATE INDEX ... USING GIN (payload)\`)!`,
      codeSnippet: `-- 1. Window Function: Rank lessons per track & compute running count without collapsing rows
SELECT
  t.slug AS track_slug,
  l.title,
  ROW_NUMBER() OVER (PARTITION BY t.id ORDER BY l.order_index ASC) AS lesson_num,
  COUNT(*) OVER (PARTITION BY t.id) AS total_in_track
FROM tracks t
JOIN lessons l ON l.track_id = t.id
WHERE l.is_published = true
ORDER BY t.order_index, lesson_num;

-- 2. EXPLAIN ANALYZE: Verify PostgreSQL uses an Index Scan (not a slow Seq Scan)
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, email, role
FROM users
WHERE email = 'admin@nextgenqe.dev';`,
    },
    {
      slug: "parameterized-sql-and-node-pg",
      title: "Parameterized Queries ($1) & PostgreSQL Validation in Node.js (pg)",
      orderIndex: 7,
      isPublished: true,
      contentMd: `# Parameterized Queries & PostgreSQL Validation in Node.js

Never concatenate strings into SQL queries (\`WHERE email = '\${email}'\`) — even inside automated test helpers! Always use **parameterized placeholders (\`$1\`, \`$2\`)** with a worker-scoped \`pg.Pool\`.

## Visual Sequence: End-to-End UI → API → PostgreSQL Verification

\`\`\`mermaid
sequenceDiagram
  participant PW as Playwright Test
  participant UI as Next.js UI (/admin)
  participant API as POST /api/admin/tracks
  participant DB as PostgreSQL (pg.Pool)

  PW->>UI: 1. Submit Create Track form (or API seed)
  UI->>API: 2. HTTP POST JSON + Admin Session Cookie
  API->>DB: 3. Prisma INSERT INTO tracks
  API-->>UI: 4. 201 Created
  PW->>DB: 5. SELECT id, slug, is_published FROM tracks WHERE slug = $1
  DB-->>PW: 6. Exact persisted row returned -> Assert matches UI & API!
\`\`\`

## Parameterized (\`$1\`) vs. String Concatenation

| Approach | Example | Safe Against Quotes (\`O'Connor\`) & SQLi? |
| :--- | :--- | :--- |
| **Unsafe Interpolation** | \`\` \`SELECT * FROM users WHERE email = '\${email}'\` \`\` | **NO!** Breaks on apostrophes and enables SQL injection |
| **Parameterized (\`$1\`)** | \`pool.query('SELECT * FROM users WHERE email = $1', [email])\` | **YES!** PostgreSQL parses SQL syntax separately from bound parameter values |

## Worker-Scoped Connection Pool Best Practices
1. Open **one \`pg.Pool({ max: 5 })\` per Playwright worker** inside \`e2e/fixtures/index.ts\` rather than opening a brand-new TCP connection in every single test.
2. Always call \`await pool.end()\` in fixture teardown so Playwright exits cleanly with zero hanging open handles.`,
      codeSnippet: `// Parameterized PostgreSQL validation helper using Node.js 'pg' Pool
import { Pool } from 'pg';

export const dbPool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
});

export async function findLearnerProgress(email: string, lessonSlug: string) {
  const { rows } = await dbPool.query<{
    email: string;
    lesson_slug: string;
    completed_at: Date | null;
    quiz_score: number | null;
  }>(
    \`SELECT u.email, l.slug AS lesson_slug, p.completed_at, p.quiz_score
     FROM users u
     JOIN user_progress p ON p.user_id = u.id
     JOIN lessons l ON l.id = p.lesson_id
     WHERE u.email = $1 AND l.slug = $2\`,
    [email, lessonSlug]
  );

  return rows[0] ?? null;
}`,
    },
    {
      slug: "test-data-seeding-isolation-and-teardown",
      title: "Idempotent Seeding, Parallel Test Data Isolation & Safe Teardown",
      orderIndex: 9,
      isPublished: true,
      contentMd: `# Idempotent Seeding, Parallel Isolation & Safe Teardown

Shared mutable test data is the **#2 cause of flaky CI pipelines**. If Worker 1 deletes a shared track while Worker 2 is asserting that same track exists, your tests fail randomly depending on CPU timing!

## Visual Strategy: Zero-Collision Parallel Worker Isolation

\`\`\`mermaid
flowchart TD
  Seed["Idempotent Base Seed (upsert)<br/>Shared Read-Only Tracks & Users"] --> W0["Worker 0<br/>Creates slug: e2e-track-w0-17334..."]
  Seed --> W1["Worker 1<br/>Creates slug: e2e-track-w1-17334..."]
  W0 --> Clean0["finally / Fixture Teardown<br/>DELETE WHERE id = $w0_id ONLY"]
  W1 --> Clean1["finally / Fixture Teardown<br/>DELETE WHERE id = $w1_id ONLY"]
\`\`\`

## The 4 Golden Rules of Database Test Data Management
1. **Idempotent Base Seeding (\`upsert\`):** Running \`npm run db:seed\` once or ten times must leave the exact same database counts with zero duplicate errors.
2. **Per-Test Unique Identifiers:** Every write test generates its own isolated slug/email (\`e2e-track-w\${testInfo.workerIndex}-\${Date.now()}\`) so parallel workers never collide.
3. **Scoped Teardown Inside \`finally\`:** Delete *only* the exact UUIDs created by that test (never \`TRUNCATE tracks\` while sibling workers are running!).
4. **Environment Safety Guard:** Assert \`DATABASE_URL\` points to \`localhost\` or \`staging\` before any destructive test helper executes—never risk touching production!`,
      codeSnippet: `// Scoped Playwright fixture: automatically cleans up ONLY rows created by that test
import { test as base } from '@playwright/test';
import { dbPool } from './db-pool';

export const test = base.extend<{ trackCleanup: (trackId: string) => void }>({
  trackCleanup: async ({}, use) => {
    const createdIds: string[] = [];
    await use((id: string) => createdIds.push(id));

    // Teardown always runs—even when an assertion fails mid-test
    if (createdIds.length > 0) {
      await dbPool.query('DELETE FROM tracks WHERE id = ANY($1::text[])', [
        createdIds,
      ]);
    }
  },
});`,
      quiz: {
        title: "PostgreSQL Engineering for SDETs Check",
        questions: [
          {
            question:
              "You want to find all `users` who have NEVER completed any lesson in `user_progress`. Which JOIN pattern should you write?",
            options: [
              "INNER JOIN user_progress p ON p.user_id = u.id",
              "LEFT JOIN user_progress p ON p.user_id = u.id WHERE p.id IS NULL",
              "CROSS JOIN user_progress",
              "RIGHT JOIN users ON users.id = user_progress.user_id",
            ],
            correctIndex: 1,
            explanation:
              "LEFT JOIN keeps every user even when there is no matching row in user_progress, and filtering WHERE p.id IS NULL isolates users with zero progress rows.",
          },
          {
            question:
              "Why should SQL validation queries in Playwright use `$1, $2` parameters instead of template-string interpolation?",
            options: [
              "PostgreSQL does not support strings in WHERE clauses",
              "Parameterized queries prevent SQL injection and safely escape special characters like quotes",
              "Template strings cannot run inside async functions",
              "Parameters disable database indexes",
            ],
            correctIndex: 1,
            explanation:
              "Parameterized queries separate SQL syntax from data values, preventing SQL injection and handling quotes/special characters safely.",
          },
          {
            question:
              "Why does PostgreSQL reject `WHERE COUNT(id) > 3` and require `HAVING COUNT(id) > 3` instead?",
            options: [
              "WHERE is deprecated in PostgreSQL 16",
              "WHERE executes BEFORE GROUP BY on individual raw rows, whereas HAVING executes AFTER GROUP BY on aggregated groups",
              "COUNT() only works inside CTEs",
              "HAVING is only for LEFT JOINs",
            ],
            correctIndex: 1,
            explanation:
              "In SQL logical execution order, WHERE filters raw rows before grouping; HAVING filters the resulting aggregated buckets after GROUP BY.",
          },
        ],
      },
    },
  ],
};
