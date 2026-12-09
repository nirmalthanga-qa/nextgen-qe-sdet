export interface TrackSectionDef {
  id: string;
  badge: string;
  title: string;
  description: string;
  lessonSlugs: string[];
}

export interface TrackDisplayMeta {
  phase: string;
  tools: string[];
  isCapstone?: boolean;
  electiveOf?: string;
  sections?: TrackSectionDef[];
}

const TRACK_META_BY_SLUG: Record<string, TrackDisplayMeta> = {
  "qa-foundations": {
    phase: "Phase 1 · Foundations",
    tools: ["ISTQB CTFL v4.0", "ISTQB CTAL-TAE v2.0", "Scrum · Kanban · SAFe", "Jira & Zephyr"],
    sections: [
      {
        id: "qa-core-foundations",
        badge: "QA Core",
        title: "Chapter 1 · Software QA & Web Engineering Foundations",
        description:
          "How the web works (HTTP, DevTools, HAR), testing levels & Shift-Left/Shift-Right, test cases & BDD Gherkin, defect lifecycle, environments, cross-browser/mobile & OWASP Top 10.",
        lessonSlugs: [
          "web-and-browser-fundamentals-for-qa",
          "testing-levels-and-shift-left",
          "test-scenarios-test-cases-and-bdd",
          "bug-reporting-defect-lifecycle-and-triage",
          "environments-builds-and-release-management",
          "security-and-cross-browser-qa-essentials",
        ],
      },
      {
        id: "istqb-foundation-and-automation-specialist",
        badge: "ISTQB",
        title: "Chapter 2 · ISTQB Foundation (CTFL v4.0) & Test Automation Specialist (CTAL-TAE v2.0)",
        description:
          "Complete official syllabi for ISTQB Foundation (all 6 chapters) and Test Automation Specialist (all 8 chapters + gTAA architecture), static reviews, black-box & white-box techniques, risk-based testing, quadrants, importance of automation, when to automate & ROI.",
        lessonSlugs: [
          "istqb-ctfl-v4-complete-syllabus-roadmap",
          "istqb-principles-and-sdlc-stlc",
          "istqb-static-testing-and-reviews",
          "istqb-test-design-techniques",
          "istqb-whitebox-risk-quadrants-and-tools",
          "istqb-test-automation-specialist-syllabus-and-strategy",
          "manual-vs-automation-roi",
        ],
      },
      {
        id: "agile-scrum-jira-safe",
        badge: "Agile & SAFe",
        title: "Chapter 3 · Agile, Scrum, Kanban, Jira & SAFe PI Planning",
        description:
          "End-to-end Scrum sprint mechanics, Jira mastery (Kanban vs. Scrum, User Stories, Tasks, Bugs, Story Points, Velocity, Zephyr), and how SAFe PI Planning connects to team-level Scrum.",
        lessonSlugs: [
          "agile-scrum-end-to-end-sprint",
          "jira-kanban-scrum-estimation-velocity-zephyr",
          "safe-pi-planning-to-team-scrum",
        ],
      },
    ],
  },
  "javascript-typescript": {
    phase: "Phase 1 · Foundations",
    tools: ["JavaScript ES2022+", "TypeScript", "Zod"],
    sections: [
      {
        id: "javascript",
        badge: "JS",
        title: "JavaScript from Scratch",
        description:
          "Variables, operators, functions, arrays, objects, JSON, regex, closures, ES6 classes, Event Loop & async/await.",
        lessonSlugs: [
          "js-getting-started-variables-and-types",
          "js-operators-conditionals-and-loops",
          "js-functions-parameters-and-arrows",
          "js-arrays-and-functional-methods",
          "js-objects-destructuring-and-json",
          "js-strings-regex-dates-and-errors",
          "js-execution-scope-closures",
          "js-classes-modules-and-nodejs",
          "async-await-and-event-loop",
          "js-collections-prototypes-and-promises",
        ],
      },
      {
        id: "typescript",
        badge: "TS",
        title: "TypeScript for QE / SDET",
        description:
          "Static typing, tsconfig strict mode, interfaces vs. types, narrowing, discriminated unions, satisfies, .d.ts, Zod runtime validation, generics & utility types.",
        lessonSlugs: [
          "ts-getting-started-and-core-types",
          "typescript-core-and-narrowing",
          "typescript-generics-and-utility-types",
          "ts-discriminated-unions-satisfies-and-dts",
          "ts-oop-pillars-classes-abstract-and-pom",
        ],
      },
    ],
  },
  "playwright-e2e-automation": {
    phase: "Phase 2 · Core Automation",
    tools: ["UI", "API", "A11y", "PostgreSQL DB", "Hybrid", "Docker & GitHub Actions"],
    sections: [
      {
        id: "ui",
        badge: "UI",
        title: "UI Automation",
        description:
          "Architecture & CLI, user-facing locators, Strict Mode & .filter(), iFrames, Shadow DOM, dialogs, multiple tabs/windows, external links, POM, custom fixtures, storageState, network mocking & mobile emulation.",
        lessonSlugs: [
          "playwright-setup-architecture-and-cli",
          "playwright-architecture-and-locators",
          "playwright-advanced-locators-and-interactions",
          "playwright-iframes-shadowdom-dialogs-tabs",
          "locators-fixtures-and-storagestate",
          "playwright-visual-and-emulation",
          "playwright-clock-retries-steps-and-dependencies",
        ],
      },
      {
        id: "api",
        badge: "API",
        title: "API Automation",
        description:
          "APIRequestContext, request/response payloads, response bodies & headers, path/query parameters, Zod contracts, API chaining, Bearer/Cookie RBAC authorization, parameterization, GraphQL queries/mutations/mocking, file upload & download.",
        lessonSlugs: [
          "playwright-api-requests-payloads-and-params",
          "playwright-api-chaining-auth-and-params",
          "playwright-graphql-and-advanced-api",
        ],
      },
      {
        id: "a11y",
        badge: "A11y",
        title: "Accessibility (A11y) Automation",
        description:
          "Automated WCAG 2.1 AA scans with @axe-core/playwright across Light & Dark themes, keyboard/skip-link checks, soft assertions & violation attachments.",
        lessonSlugs: ["playwright-a11y-and-debugging"],
      },
      {
        id: "db",
        badge: "DB",
        title: "Database Validations (PostgreSQL)",
        description:
          "Worker-scoped PostgreSQL pg.Pool fixtures, parameterized SQL assertions ($1, $2), relational integrity checks, and isolated test teardown.",
        lessonSlugs: ["playwright-db-validations-postgresql"],
      },
      {
        id: "hybrid",
        badge: "Hybrid",
        title: "Hybrid Framework (UI + API + DB + A11y)",
        description:
          "Combining API setup, live UI journeys, WCAG gates, PostgreSQL assertions, and guaranteed API cleanup inside one enterprise TypeScript folder structure.",
        lessonSlugs: ["playwright-api-chaining-and-db"],
      },
      {
        id: "cicd",
        badge: "CI/CD",
        title: "CI/CD for Playwright (Docker & GitHub Actions)",
        description:
          "Dockerized Playwright runners (--ipc=host), GitHub Actions Postgres service containers, matrix sharding (--shard=1/4), trace artifacts & merged blob HTML reports.",
        lessonSlugs: ["playwright-ci-sharding-and-reports"],
      },
    ],
  },
  "api-validation-postman-swagger": {
    phase: "Phase 2 · Core Automation",
    tools: ["Postman", "Swagger / OpenAPI", "Newman"],
  },
  "non-functional-a11y-performance": {
    phase: "Phase 3 · Non-Functional",
    tools: ["WCAG POUR", "axe-core & WAVE", "k6"],
    sections: [
      {
        id: "accessibility",
        badge: "A11y",
        title: "Accessibility Testing (WCAG 2.1 / 2.2 AA)",
        description:
          "POUR principles, semantic HTML vs. ARIA, automated axe-core Light/Dark scans, keyboard focus traps, contrast ratios & screen readers.",
        lessonSlugs: [
          "wcag-pour-and-a11y-tooling",
          "keyboard-focus-contrast-and-screen-readers",
        ],
      },
      {
        id: "performance-k6",
        badge: "k6 Perf",
        title: "Performance Engineering with Grafana k6",
        description:
          "Smoke/Load/Stress/Spike/Soak types, p95/p99 percentiles, 4-phase k6 lifecycle, checks vs. thresholds SLO gates, SharedArray & custom Trends.",
        lessonSlugs: [
          "performance-testing-types-and-metrics",
          "k6-thresholds-and-slo-gates",
          "k6-data-driven-and-ci-integration",
          "k6-scenarios-executors-and-browser-vitals",
        ],
      },
    ],
  },
  "database-qe-postgresql": {
    phase: "Phase 3 · Data Integrity",
    tools: ["Basic -> Adv SQL", "PostgreSQL 16", "Node pg"],
    sections: [
      {
        id: "basic-sql",
        badge: "Basic SQL",
        title: "Chapter 1 · SQL from Scratch (Basic → Intermediate)",
        description:
          "SELECT, WHERE, LIKE/ILIKE, NULL three-valued logic, ORDER BY/LIMIT, DDL vs. DML, PostgreSQL data types, DELETE vs. TRUNCATE vs. DROP, UPSERT/RETURNING, Aggregates, GROUP BY, HAVING, CASE WHEN, COALESCE & Dates.",
        lessonSlugs: [
          "sql-basics-select-where-order-limit",
          "sql-ddl-dml-crud-and-datatypes",
          "sql-aggregations-group-by-case-and-functions",
        ],
      },
      {
        id: "intermediate-sql",
        badge: "Intermediate SQL",
        title: "Chapter 2 · Relational Modeling, All JOINs, Subqueries, Set Ops & CTEs",
        description:
          "PK/FK constraints, ER diagrams, ACID & indexes, SQL logical execution order, INNER/LEFT/RIGHT/FULL OUTER/CROSS/SELF JOINs, EXISTS vs. NOT IN NULL trap, UNION/INTERSECT/EXCEPT, Views & readable CTEs.",
        lessonSlugs: [
          "rdbms-keys-acid-and-indexes",
          "postgresql-validation-and-joins",
          "sql-joins-deep-dive-subqueries-and-set-ops",
        ],
      },
      {
        id: "advanced-pg-qa",
        badge: "Advanced & QA",
        title: "Chapter 3 · Advanced PostgreSQL 16 & SDET Automation",
        description:
          "Window Functions (ROW_NUMBER/RANK/LAG), EXPLAIN ANALYZE, MVCC Isolation Levels, JSONB + GIN Indexes, parameterized Node pg.Pool queries ($1) & parallel worker test isolation/teardown.",
        lessonSlugs: [
          "postgresql-window-functions-explain-jsonb-and-isolation",
          "parameterized-sql-and-node-pg",
          "test-data-seeding-isolation-and-teardown",
        ],
      },
    ],
  },
  "cicd-github-actions-docker": {
    phase: "Phase 4 · DevOps & Scale",
    tools: ["GitHub Actions", "Docker", "Quality Gates"],
    sections: [
      {
        id: "docker",
        badge: "Docker",
        title: "Containerization with Docker & Compose",
        description:
          "Containers vs. VMs, Dockerfiles, layer caching, .dockerignore, multi-service Compose DNS, healthchecks, volumes & --ipc=host.",
        lessonSlugs: [
          "docker-images-containers-and-dockerfile",
          "docker-compose-and-github-actions-gates",
        ],
      },
      {
        id: "github-actions",
        badge: "CI/CD",
        title: "GitHub Actions Quality Pipelines",
        description:
          "Workflow triggers, Postgres service containers, Secrets vs. Vars, npm caching, if: always() failure artifacts, matrix sharding & CD.",
        lessonSlugs: [
          "github-actions-architecture-and-triggers",
          "secrets-caching-artifacts-and-gates",
          "ci-matrix-sharding-and-delivery",
          "github-actions-reusable-workflows-concurrency-and-environments",
        ],
      },
    ],
  },
  "cloud-qe-aws": {
    phase: "Phase 4 · Cloud Engineering",
    tools: ["AWS", "IAM · S3 · CloudWatch", "RDS"],
  },
  "ai-driven-qe": {
    phase: "Final Goal · Capstone",
    tools: ["LLMs", "RAG (pgvector)", "Playwright MCP", "LangGraph & Agents", "n8n", "Testing AI Apps"],
    isCapstone: true,
    sections: [
      {
        id: "ai-foundations-grounding",
        badge: "AI Core",
        title: "Chapter 1 · LLMs, pgvector RAG, Playwright MCP & Guardrails",
        description:
          "Prompt engineering at temperature=0, strict Zod structured outputs, PostgreSQL pgvector RAG grounding, live browser grounding with @playwright/mcp, HITL safety guardrails & Golden Dataset AI Evals.",
        lessonSlugs: [
          "llm-fundamentals-prompting-and-structured-outputs",
          "embeddings-pgvector-and-rag-for-qe",
          "grounded-agents-with-playwright-mcp",
          "guardrails-hitl-and-ai-evals",
        ],
      },
      {
        id: "building-agents-and-n8n",
        badge: "Build & n8n",
        title: "Chapter 2 · Building AI QE Agents, LangGraph, n8n & Testing AI Apps",
        description:
          "Hands-on TypeScript AI Agent orchestrator, Planner/Generator/Executor/Healer loops, LangChain/LangGraph vs. Plain SDK vs. n8n, Jira → CI/CD orchestration, and QE for AI (Promptfoo, LLM-as-a-Judge & Prompt Injection).",
        lessonSlugs: [
          "building-ai-qe-agents-step-by-step",
          "multi-agent-workflows-and-n8n-triage",
          "n8n-end-to-end-jira-to-cicd-automation",
          "agent-frameworks-langchain-langgraph-and-testing-ai-apps",
        ],
      },
    ],
  },
  "cypress-e2e-automation": {
    phase: "Phase 2 · Core Automation (Elective)",
    tools: ["Cypress", "cy.intercept()", "cy.session()", "cy.origin()", "cy.task() DB", "Component Testing"],
    electiveOf: "playwright-e2e-automation",
    sections: [
      {
        id: "cypress-core",
        badge: "Core",
        title: "Cypress Architecture, Command Queue & Resilient UI",
        description:
          "In-browser same-loop architecture, Time-Travel runner, asynchronous Command Queue & retry-ability, Shadow DOM, cy.origin() SSO, Custom Commands, App Actions & cy.session().",
        lessonSlugs: [
          "cypress-architecture-setup-and-runner",
          "cypress-command-queue-retryability-and-aliases",
          "cypress-locators-interactions-shadowdom-and-origin",
          "cypress-custom-commands-pom-fixtures-and-sessions",
        ],
      },
      {
        id: "cypress-network-api-db",
        badge: "Network & DB",
        title: "Network Interception, API & PostgreSQL Hybrid Testing",
        description:
          "Deterministic spying and stubbing with cy.intercept(), negative/RBAC API testing via cy.request(), and bridging to Node.js PostgreSQL queries via cy.task().",
        lessonSlugs: [
          "cypress-network-intercept-stubbing-and-spying",
          "cypress-api-request-and-task-db-validation",
        ],
      },
      {
        id: "cypress-component-ci",
        badge: "CT, CI & Strategy",
        title: "Component Testing, Accessibility, CI & Playwright Comparison",
        description:
          "Real-browser Component Testing (cy.mount), cypress-axe WCAG checks, Docker/GitHub Actions CI, and an objective Playwright vs. Cypress migration guide.",
        lessonSlugs: [
          "cypress-component-a11y-and-ci",
          "playwright-vs-cypress-decision-and-migration",
        ],
      },
    ],
  },
  "mobile-testing-mobilewright": {
    phase: "Phase 2 · Core Automation",
    tools: ["Mobile QA Basics", "iOS & Android", "Mobilewright", "Mobile MCP"],
    sections: [
      {
        id: "mobile-qa-foundations",
        badge: "Mobile Basics",
        title: "Chapter 1 · Mobile QA Foundations (Web vs. Native, Devices & Scenarios)",
        description:
          "Core differences between Web, Mobile Web, Native & Hybrid/WebView apps, iOS Simulators vs. Android Emulators vs. Real Devices, fragmentation, gestures, OS permissions, lifecycle & offline testing.",
        lessonSlugs: [
          "web-apps-vs-mobile-native-and-hybrid-apps",
          "simulators-emulators-real-devices-and-fragmentation",
          "mobile-specific-testing-scenarios-and-checklists",
        ],
      },
      {
        id: "mobilewright-automation",
        badge: "Mobilewright",
        title: "Chapter 2 · Native iOS & Android Automation with Mobilewright",
        description:
          "Why Mobilewright replaces legacy Appium, Playwright-style screen/device fixtures, accessibility-tree locators, swipes & app lifecycle, mobile CI/CD, cloud device farms, and AI-Driven Mobile MCP.",
        lessonSlugs: [
          "mobilewright-architecture-vs-appium-and-setup",
          "mobilewright-screen-locators-and-touch-actions",
          "mobilewright-gestures-device-lifecycle-and-cross-platform",
          "mobile-cicd-cloud-devices-and-mobile-mcp",
        ],
      },
    ],
  },
};

export function getTrackMeta(slug: string): TrackDisplayMeta {
  return (
    TRACK_META_BY_SLUG[slug] ?? {
      phase: "Learning Track",
      tools: [],
      isCapstone: false,
    }
  );
}

export function isCapstoneTrack(slug: string): boolean {
  return Boolean(TRACK_META_BY_SLUG[slug]?.isCapstone);
}

export function isElectiveStreamTrack(slug: string): boolean {
  return Boolean(TRACK_META_BY_SLUG[slug]?.electiveOf);
}

export interface GroupedLessonSection<T extends { slug: string }> {
  id: string;
  badge: string;
  title: string;
  description: string;
  lessons: T[];
}

/**
 * Groups a track's lessons into structured sections when defined in TRACK_META_BY_SLUG.
 * Any additional lessons created via Admin CMS automatically appear in an "Additional Lessons" group.
 */
export function groupLessonsBySection<T extends { slug: string }>(
  trackSlug: string,
  lessons: T[]
): GroupedLessonSection<T>[] | null {
  const sectionDefs = TRACK_META_BY_SLUG[trackSlug]?.sections;
  if (!sectionDefs || sectionDefs.length === 0) return null;

  const lessonBySlug = new Map(lessons.map((l) => [l.slug, l]));
  const assignedSlugs = new Set<string>();
  const groups: GroupedLessonSection<T>[] = [];

  for (const def of sectionDefs) {
    const matched: T[] = [];
    for (const slug of def.lessonSlugs) {
      const found = lessonBySlug.get(slug);
      if (found) {
        matched.push(found);
        assignedSlugs.add(slug);
      }
    }
    if (matched.length > 0) {
      groups.push({
        id: def.id,
        badge: def.badge,
        title: def.title,
        description: def.description,
        lessons: matched,
      });
    }
  }

  const remaining = lessons.filter((l) => !assignedSlugs.has(l.slug));
  if (remaining.length > 0) {
    groups.push({
      id: "additional",
      badge: "More",
      title: "Additional Lessons",
      description: "Extra lessons added to this track via Admin CMS.",
      lessons: remaining,
    });
  }

  return groups;
}
