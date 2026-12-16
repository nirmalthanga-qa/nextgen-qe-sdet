import type { SeedTrack } from "./types";

export const track06PostgresqlSql: SeedTrack = {
  slug: "database-qe-postgresql",
  title: "Database",
  description:
    "Complete 2-part Database & PostgreSQL syllabus: Part 1 — Core Database Concepts (4 chapters: Relational Fundamentals, SQL Querying & DML, Transactions/Concurrency & SDET Workflows) and Part 2 — PostgreSQL Specifics (4 chapters: Architecture/Tooling, JSONB/Window Functions/UPSERT, EXPLAIN ANALYZE/Indexing/MVCC & Automation/Testcontainers).",
  orderIndex: 7,
  isPublished: true,
  lessons: [
    {
      slug: "db-p1-ch1-relational-database-fundamentals",
      title: "1. Relational Database Fundamentals (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### RDBMS vs. NoSQL, Constraints, Keys & ER Diagrams
- **RDBMS vs. NoSQL:** Relational DBs enforce schemas and strict ACID guarantees; NoSQL (Document, Key-Value, Graph, Columnar) trades rigid joins for horizontal scale.
- **Core Building Blocks:** Databases, schemas, tables, rows, columns, constraints (\`NOT NULL\`, \`UNIQUE\`, \`CHECK\`, \`DEFAULT\`), and data types.
- **Keys & Referential Integrity:** Primary Keys, Foreign Keys, Composite Keys, Surrogate vs. Natural keys, and cascade rules (\`ON DELETE CASCADE\`, \`SET NULL\`, \`RESTRICT\`).
- **Normalization (1NF, 2NF, 3NF) vs. Denormalization** and reading **ER Diagrams** (1:1, 1:N, M:N junction tables) to trace UI/API actions across backend tables.`,
      codeSnippet: `CREATE TABLE tracks (
  id UUID PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  order_index INT NOT NULL CHECK (order_index > 0)
);`,
    },
    {
      slug: "db-p1-ch2-sql-querying-and-dml",
      title: "2. SQL Querying & Data Manipulation (Basics to Intermediate)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### SQL Sub-Languages, Filtering, Joins, Aggregations & CTEs
- **Sub-Languages:** DDL (\`CREATE\`, \`ALTER\`, \`DROP\`), DML (\`SELECT\`, \`INSERT\`, \`UPDATE\`, \`DELETE\`), DCL (\`GRANT\`, \`REVOKE\`), TCL (\`BEGIN\`, \`COMMIT\`, \`ROLLBACK\`, \`SAVEPOINT\`).
- **Filtering & Pagination:** \`WHERE\`, \`IN\`, \`BETWEEN\`, \`LIKE\`, \`IS NULL / IS NOT NULL\`, \`DISTINCT\`, \`ORDER BY\`, \`LIMIT\`, \`OFFSET\`.
- **Joins & Set Ops:** \`INNER\`, \`LEFT\`, \`RIGHT\`, \`FULL OUTER\`, \`CROSS\`, \`SELF\` joins; \`UNION\` vs. \`UNION ALL\`, \`INTERSECT\`, \`EXCEPT\`.
- **Aggregations & CTEs:** \`COUNT\`, \`SUM\`, \`AVG\`, \`MIN\`, \`MAX\`, \`GROUP BY\`, \`WHERE\` (row filter) vs. \`HAVING\` (group filter), subqueries, \`WITH\` CTEs, \`CASE WHEN\`, \`COALESCE\`, \`NULLIF\`.`,
      codeSnippet: `WITH published_counts AS (
  SELECT track_id, COUNT(*) AS lesson_count
  FROM lessons
  WHERE is_published = true
  GROUP BY track_id
  HAVING COUNT(*) >= 5
)
SELECT t.slug, pc.lesson_count
FROM tracks t
INNER JOIN published_counts pc ON pc.track_id = t.id
ORDER BY pc.lesson_count DESC;`,
    },
    {
      slug: "db-p1-ch3-transactions-concurrency-integrity",
      title: "3. Transactions, Concurrency & Integrity (Intermediate to Advanced)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### ACID, Isolation Levels, Locking & Indexing
- **ACID:** Atomicity, Consistency, Isolation, Durability — test that partial failures roll back cleanly without orphaned rows.
- **Isolation Levels & Anomalies:** Dirty reads, non-repeatable reads, and phantom reads across \`Read Committed\`, \`Repeatable Read\`, and \`Serializable\`.
- **Locking & Race Conditions:** Row vs. table locks, optimistic vs. pessimistic locking, deadlocks, and testing concurrent mutations (e.g., two users booking the last seat).
- **Indexing Fundamentals:** B-Tree and composite indexes speed up reads at a small write cost; missing indexes cause full table scans and API timeouts.`,
      codeSnippet: `BEGIN;
UPDATE seats SET reserved_by = $1 WHERE id = $2 AND reserved_by IS NULL;
-- Verify affected rows === 1 before committing
COMMIT;`,
    },
    {
      slug: "db-p1-ch4-database-testing-and-sdet-workflows",
      title: "4. Database Testing & SDET Workflows (Intermediate to Advanced)",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### UI/API-to-DB Validation, TDM, Migrations & Security
- **UI/API-to-DB Validation:** Verify persisted data types, decimal precision, UTC timezone conversions, soft deletes (\`deleted_at\`), and audit logs.
- **Test Data Management (TDM):** Seed deterministic state via SQL/API, isolate parallel workers, and clean up via transaction rollbacks or teardown hooks.
- **Schema Migrations:** Verify forward/backward migrations (Prisma, Flyway, Liquibase, Alembic) for zero-downtime safety.
- **Security & Privacy:** Parameterized queries prevent SQL injection; verify least-privilege RBAC roles and PII masking in non-production environments.`,
      codeSnippet: `// Always use parameterized queries ($1, $2) — never string interpolation
const { rows } = await pool.query(
  "SELECT id, role FROM users WHERE email = $1",
  ["learner@nextgenqe.dev"]
);`,
    },
    {
      slug: "db-p2-ch1-postgresql-architecture-and-tooling",
      title: "1. PostgreSQL Architecture & Tooling (Basics)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Hierarchy, \`psql\` Meta-Commands & PostgreSQL Data Types
- **Logical Hierarchy:** \`Cluster → Databases → Schemas (public / custom) → Tables, Views, Functions\`.
- **CLI & GUI Tooling:** Navigate with \`psql\` (\`\\l\`, \`\\c\`, \`\\dt\`, \`\\d table_name\`, \`\\du\`, \`\\x\`) and pgAdmin / DBeaver / DataGrip.
- **Key Postgres Types:** \`UUID\`, \`SERIAL / GENERATED ALWAYS AS IDENTITY\`, \`TIMESTAMPTZ\`, \`NUMERIC\` (exact money math), \`ARRAY\`, \`ENUM\`, and \`JSON\` vs. **\`JSONB\`**.`,
      codeSnippet: `# Common psql inspection commands
\\l                 -- list databases
\\dt                -- list tables in current schema
\\d lessons         -- describe columns, indexes, constraints`,
    },
    {
      slug: "db-p2-ch2-postgresql-querying-features",
      title: "2. PostgreSQL-Specific Querying Features (Intermediate)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### JSONB, Window Functions, UPSERT/RETURNING & Views
- **JSONB Operators:** \`->\`, \`->>\`, \`@>\`, \`?\`, and \`jsonb_array_elements()\` for inspecting semi-structured API payloads.
- **Window Functions:** \`ROW_NUMBER()\`, \`RANK()\`, \`DENSE_RANK()\`, \`LAG()\`, \`LEAD()\` with \`OVER (PARTITION BY ... ORDER BY ...)\`.
- **UPSERT & \`RETURNING\`:** \`INSERT ... ON CONFLICT DO UPDATE / DO NOTHING RETURNING id\` for idempotent test seeding.
- **Views vs. Materialized Views** (\`REFRESH MATERIALIZED VIEW\`) and case-insensitive \`ILIKE\` / POSIX regex (\`~\`, \`~*\`).`,
      codeSnippet: `INSERT INTO tracks (id, slug, title, order_index)
VALUES (gen_random_uuid(), 'demo-track', 'Demo', 99)
ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title
RETURNING id, slug;`,
    },
    {
      slug: "db-p2-ch3-performance-indexing-query-analysis",
      title: "3. Performance, Indexing & Query Analysis (Intermediate to Advanced)",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### \`EXPLAIN ANALYZE\`, Postgres Index Types, MVCC & Pooling
- **\`EXPLAIN ANALYZE\`:** Spot \`Seq Scan\` vs. \`Index Scan\`, join strategies (Nested Loop, Hash Join, Merge Join), and actual row/timing bottlenecks during load tests.
- **Postgres Index Types:** B-Tree (default), **GIN** (JSONB, arrays, full-text search), GiST, and **Partial Indexes** (\`WHERE active = true\`).
- **MVCC & Vacuuming:** Readers never block writers; \`VACUUM / ANALYZE\` prevents table bloat during long soak tests.
- **Connection Pooling:** Manage \`max_connections\` with PgBouncer or Neon pooled endpoints under k6 concurrency.`,
      codeSnippet: `EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM lessons WHERE track_id = $1 AND is_published = true;`,
    },
    {
      slug: "db-p2-ch4-automation-containers-cicd-postgresql",
      title: "4. Automation, Containers & CI/CD with PostgreSQL (Advanced)",
      orderIndex: 8,
      isPublished: true,
      contentMd: `### Programmatic DB Clients, Ephemeral CI Containers & Snapshots
- **Clients:** Run direct SQL assertions from TypeScript (\`pg\` / Prisma) or Python (\`psycopg\` / SQLAlchemy) inside Playwright or Pytest suites.
- **Ephemeral CI Databases:** Spin up clean PostgreSQL containers per run via Docker Compose or **Testcontainers**.
- **Snapshots:** Use \`pg_dump\` and \`pg_restore\` to snapshot baseline test datasets or clone sanitized schemas for local bug reproduction.`,
      codeSnippet: `# Snapshot & restore a clean baseline test dataset
pg_dump --format=custom --file=baseline.dump "$DATABASE_URL"
pg_restore --clean --if-exists --dbname="$TEST_DATABASE_URL" baseline.dump`,
      quiz: {
        title: "Database & PostgreSQL for SDETs Mastery Check",
        questions: [
          {
            question: "What is the key difference between `WHERE` and `HAVING` in SQL?",
            options: [
              "`WHERE` filters individual rows before grouping; `HAVING` filters aggregated groups after `GROUP BY`",
              "`HAVING` is only supported in NoSQL",
              "`WHERE` runs after `ORDER BY`",
              "They are identical aliases",
            ],
            correctIndex: 0,
            explanation: "`WHERE` filters raw rows before aggregation; `HAVING` filters grouped results.",
          },
          {
            question: "Which PostgreSQL index type is designed for querying `JSONB` columns and arrays?",
            options: ["B-Tree only", "GIN (Generalized Inverted Index)", "Hash only", "Sequential Scan"],
            correctIndex: 1,
            explanation: "GIN indexes efficiently index composite values like JSONB keys/values and arrays.",
          },
        ],
      },
    },
  ],
};
