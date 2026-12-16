import type { SeedTrack } from "./types";

export const track06PostgresqlSql: SeedTrack = {
  slug: "database-qe-postgresql",
  title: "Database",
  description:
    "Complete 2-part Database & PostgreSQL syllabus — Part 1: Core Database Concepts (4 chapters) and Part 2: PostgreSQL Specifics (4 chapters) — with 4–5 practical examples in every chapter.",
  orderIndex: 7,
  isPublished: true,
  lessons: [
    {
      slug: "db-p1-ch1-relational-database-fundamentals",
      title: "1. Relational Database Fundamentals (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### RDBMS vs. NoSQL, Constraints, Keys, Normalization & ER Diagrams
- Understand structured ACID tables vs. NoSQL stores, \`NOT NULL / UNIQUE / CHECK / DEFAULT\`, PK/FK/Composite keys, \`ON DELETE CASCADE / RESTRICT\`, 1NF–3NF vs. denormalization, and 1:1 / 1:N / M:N ER diagrams.

### Practical Examples (4 Relational Modeling Scenarios)
1. **Example 1 — Enforcing Unique Slugs & Positive Order Indexes via Constraints.**
2. **Example 2 — Testing Foreign Key \`ON DELETE CASCADE\` (Deleting Track Removes Lessons).**
3. **Example 3 — Tracing a Single UI Action Across 3 Normalized Tables (\`users → progress → lessons\`).**
4. **Example 4 — Checking Composite Unique Key (\`trackId + slug\`) Rejection.**`,
      codeSnippet: `CREATE TABLE lessons (
  id UUID PRIMARY KEY,
  track_id UUID NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  UNIQUE (track_id, slug)
);`,
    },
    {
      slug: "db-p1-ch2-sql-querying-and-dml",
      title: "2. SQL Querying & Data Manipulation (Basics to Intermediate)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### DDL/DML/DCL/TCL, Filtering, Joins, Set Ops, Aggregations & CTEs
Master \`WHERE/IN/BETWEEN/LIKE/IS NULL\`, \`LIMIT/OFFSET\` pagination edge cases, all 6 JOINs, \`UNION vs. UNION ALL\`, \`GROUP BY + HAVING\`, subqueries, \`WITH\` CTEs, and \`CASE WHEN / COALESCE\`.

### Practical Examples (5 Essential SDET SQL Queries)
1. **Example 1 — \`LEFT JOIN\` Orphan Detection (Find Tracks with Zero Lessons).**
2. **Example 2 — \`GROUP BY\` + \`HAVING\` to Verify Published Counts.**
3. **Example 3 — \`WITH\` CTE Comparing Expected vs. Actual Row Counts.**
4. **Example 4 — Pagination \`ORDER BY id LIMIT 10 OFFSET 10\` Stability Check.**
5. **Example 5 — \`COALESCE\` & \`CASE WHEN\` Normalizing Nullable Audit Columns.**`,
      codeSnippet: `WITH counts AS (
  SELECT track_id, COUNT(*) AS total FROM lessons WHERE is_published = true GROUP BY track_id HAVING COUNT(*) >= 5
)
SELECT t.slug, COALESCE(c.total, 0) AS lesson_count
FROM tracks t LEFT JOIN counts c ON c.track_id = t.id ORDER BY lesson_count DESC;`,
    },
    {
      slug: "db-p1-ch3-transactions-concurrency-integrity",
      title: "3. Transactions, Concurrency & Integrity (Intermediate to Advanced)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### ACID, Isolation Levels, Locking & Indexing
Test rollback safety on partial failures, dirty/non-repeatable/phantom reads across \`Read Committed / Repeatable Read / Serializable\`, concurrent booking race conditions, and B-Tree/composite index speedups.

### Practical Examples (4 Concurrency & Integrity Tests)
1. **Example 1 — Simulating Mid-Transaction Error to Verify Zero Orphaned Rows.**
2. **Example 2 — Concurrent Seat-Booking Race Condition (\`Promise.all\` x 2).**
3. **Example 3 — Optimistic Locking with \`WHERE version = $1\`.**
4. **Example 4 — Detecting Missing Foreign-Key Index Causing API Timeouts.**`,
      codeSnippet: `BEGIN;
UPDATE seats SET reserved_by = $1, version = version + 1 WHERE id = $2 AND reserved_by IS NULL AND version = $3;
COMMIT;`,
    },
    {
      slug: "db-p1-ch4-database-testing-and-sdet-workflows",
      title: "4. Database Testing & SDET Workflows (Intermediate to Advanced)",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### UI/API-to-DB Validation, Test Data Management, Migrations & Security
Verify persisted precision, UTC timestamps, soft deletes (\`deleted_at\`), audit logs, parallel worker isolation, forward/backward Prisma migrations, parameterized SQL, and PII masking.

### Practical Examples (4 SDET DB Workflows)
1. **Example 1 — API Create → Parameterized \`$1\` PostgreSQL Assertion → Cleanup.**
2. **Example 2 — Verifying Soft Delete Sets \`deleted_at\` Instead of Hard Deleting.**
3. **Example 3 — Testing Prisma Migration Apply on a Fresh Ephemeral DB.**
4. **Example 4 — Confirming Parameterized Queries Neutralize \`' OR 1=1 --\` Input.**`,
      codeSnippet: `const { rows } = await pool.query("SELECT id, role FROM users WHERE email = $1", [email]);`,
    },
    {
      slug: "db-p2-ch1-postgresql-architecture-and-tooling",
      title: "1. PostgreSQL Architecture & Tooling (Basics)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Cluster → DB → Schema, \`psql\` & Key PostgreSQL Types
Navigate with \`psql\` (\`\\l\`, \`\\c\`, \`\\dt\`, \`\\d\`, \`\\du\`, \`\\x\`) and leverage \`UUID\`, \`GENERATED ALWAYS AS IDENTITY\`, \`TIMESTAMPTZ\`, \`NUMERIC\`, \`ARRAY\`, \`ENUM\`, and \`JSONB\`.

### Practical Examples (4 PostgreSQL Tooling & Type Checks)
1. **Example 1 — Inspecting Table Constraints & Indexes with \`\\d lessons\`.**
2. **Example 2 — Exact Financial Math with \`NUMERIC(10,2)\` vs. Float Rounding Bugs.**
3. **Example 3 — Timezone-Safe \`TIMESTAMPTZ\` Storage Across Regions.**
4. **Example 4 — Listing Active Roles & Privileges via \`\\du\`.**`,
      codeSnippet: `\\l
\\dt
\\d lessons
\\du`,
    },
    {
      slug: "db-p2-ch2-postgresql-querying-features",
      title: "2. PostgreSQL-Specific Querying Features (Intermediate)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### JSONB, Window Functions, UPSERT/\`RETURNING\`, Views & \`ILIKE\`
Query JSONB via \`->\`, \`->>\`, \`@>\`, \`?\`; validate rankings/history with \`ROW_NUMBER / RANK / LAG / LEAD\`; seed idempotently with \`ON CONFLICT DO UPDATE RETURNING id\`; refresh materialized views; match case-insensitively with \`ILIKE\`.

### Practical Examples (5 PostgreSQL Power Queries)
1. **Example 1 — Querying Nested JSONB API Payload with \`->>\` and \`@>\`.**
2. **Example 2 — \`ROW_NUMBER() OVER (PARTITION BY track_id ORDER BY order_index)\`.**
3. **Example 3 — Idempotent Test Seeding with \`ON CONFLICT (slug) DO UPDATE RETURNING id\`.**
4. **Example 4 — Debugging Stale Data with \`REFRESH MATERIALIZED VIEW\`.**
5. **Example 5 — Case-Insensitive Search Validation with \`ILIKE\`.**`,
      codeSnippet: `INSERT INTO tracks (id, slug, title, order_index)
VALUES (gen_random_uuid(), 'demo', 'Demo Track', 99)
ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title
RETURNING id, slug;`,
    },
    {
      slug: "db-p2-ch3-performance-indexing-query-analysis",
      title: "3. Performance, Indexing & Query Analysis (Intermediate to Advanced)",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### \`EXPLAIN ANALYZE\`, Postgres Index Types, MVCC & Connection Pooling
Spot \`Seq Scan\` vs. \`Index Scan\`, choose B-Tree / GIN / GiST / Partial Indexes (\`WHERE active = true\`), understand MVCC + \`VACUUM ANALYZE\`, and prevent \`max_connections\` exhaustion with PgBouncer/Neon poolers.

### Practical Examples (4 Query Performance Patterns)
1. **Example 1 — Reading \`EXPLAIN (ANALYZE, BUFFERS)\` Execution Time.**
2. **Example 2 — Adding a GIN Index for Fast JSONB \`@>\` Lookups.**
3. **Example 3 — Partial Index on \`WHERE is_published = true\`.**
4. **Example 4 — Checking Active Pool Connections Under k6 Load.**`,
      codeSnippet: `EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM lessons WHERE track_id = $1 AND is_published = true;`,
    },
    {
      slug: "db-p2-ch4-automation-containers-cicd-postgresql",
      title: "4. Automation, Containers & CI/CD with PostgreSQL (Advanced)",
      orderIndex: 8,
      isPublished: true,
      contentMd: `### Programmatic DB Clients, Ephemeral CI Containers & Snapshots
Run direct SQL assertions via \`pg\` / Prisma (TypeScript) or \`psycopg\` (Python), spin up clean containers via Docker Compose / Testcontainers, and snapshot/restore baselines with \`pg_dump\` & \`pg_restore\`.

### Practical Examples (4 Automated PostgreSQL Patterns)
1. **Example 1 — Worker-Scoped \`pg.Pool\` Fixture in Playwright.**
2. **Example 2 — GitHub Actions \`pgvector/pgvector:pg16\` Service Container.**
3. **Example 3 — Disposable Testcontainers Postgres in Vitest/Playwright.**
4. **Example 4 — \`pg_dump\` / \`pg_restore\` Baseline Snapshot Workflow.**`,
      codeSnippet: `pg_dump --format=custom --file=baseline.dump "$DATABASE_URL"
pg_restore --clean --if-exists --dbname="$TEST_DATABASE_URL" baseline.dump`,
    },
  ],
};
