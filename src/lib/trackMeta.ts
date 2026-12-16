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
  learningPath?: "traditional" | "ai-eval";
  isCapstone?: boolean;
  electiveOf?: string;
  sections?: TrackSectionDef[];
}

const TRACK_META_BY_SLUG: Record<string, TrackDisplayMeta> = {
  "qa-foundations": {
    phase: "QE Concepts",
    learningPath: "traditional",
    tools: ["ISTQB CTFL v4.0", "ISTQB CTAL-TAE v2.0", "Scrum · Jira · SAFe"],
    sections: [
      {
        id: "qa-core-foundations",
        badge: "QE Core",
        title: "Software QA & Web Engineering Foundations",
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
        badge: "CTFL & TAE",
        title: "ISTQB CTFL v4.0 & CTAL-TAE v2.0",
        description:
          "Complete ISTQB Foundation (all 6 chapters) and Test Automation Engineering (all 7 chapters + gTAA architecture), static reviews, black-box & white-box techniques, risk-based testing, CI/CD & continuous improvement.",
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
        title: "Agile, Scrum, Kanban, Jira & SAFe PI Planning",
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
    phase: "TypeScript & JS",
    learningPath: "traditional",
    tools: ["TypeScript", "JavaScript ES2022+", "Zod", "Node.js"],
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
        title: "TypeScript for Playwright & Mobilewright",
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
    phase: "Web Automation",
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
    phase: "API Engineering",
    tools: ["Postman", "Swagger / OpenAPI", "Newman"],
  },
  "non-functional-a11y-performance": {
    phase: "Non-Functional QE",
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
    phase: "Database QE",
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
    phase: "DevOps & CI/CD",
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
    phase: "Cloud QE",
    tools: ["AWS", "IAM · S3 · CloudWatch", "RDS"],
  },
  "ai-driven-qe": {
    phase: "AI-Driven QE",
    learningPath: "traditional",
    tools: ["LLMs", "RAG (pgvector)", "Playwright MCP", "LangGraph & Agents", "n8n"],
    isCapstone: false,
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
  "mobile-testing-mobilewright": {
    phase: "Mobile Automation",
    tools: ["Mobile QA Basics", "mobilecli", "screen & device", "WebViews", "Docker & CI/CD"],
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
          "Driverless mobilecli architecture, screen & device fixtures, accessibility-tree locators, swipes, Deep Links, Hybrid WebViews, Inspector/Codegen & Mobile MCP.",
        lessonSlugs: [
          "mobilewright-architecture-vs-appium-and-setup",
          "mobilewright-screen-locators-and-touch-actions",
          "mobilewright-gestures-device-lifecycle-and-cross-platform",
          "mobile-cicd-cloud-devices-and-mobile-mcp",
          "mobilewright-webviews-inspector-codegen-and-pom",
        ],
      },
      {
        id: "mobilewright-docker-ci",
        badge: "Docker & CI/CD",
        title: "Chapter 3 · Dockerization & GitHub Actions CI/CD for Mobilewright",
        description:
          "Containerizing Android Emulators with KVM + Docker Compose, macOS iOS Simulator runners, artifact retention & merged blob reports.",
        lessonSlugs: ["mobilewright-docker-and-github-actions-cicd"],
      },
    ],
  },
  "git-for-quality-engineers": {
    phase: "Git for QE",
    learningPath: "traditional",
    tools: ["Git CLI", "Branching & PRs", "Merge vs. Rebase", "git bisect", ".gitignore"],
  },
  "istqb-ct-ai": {
    phase: "AI Testing",
    learningPath: "ai-eval",
    tools: ["ISTQB CT-AI v2.0", "ML Metrics", "GenAI & LLM Testing", "Data & Model Testing"],
  },
  "python-for-ai-evaluation": {
    phase: "Python",
    learningPath: "ai-eval",
    tools: ["Python 3.12", "Pytest", "Pydantic", "Asyncio", "httpx & logging"],
  },
  "ai-evaluation-deepeval": {
    phase: "DeepEval (Python)",
    learningPath: "ai-eval",
    tools: ["DeepEval (Python)", "Pytest", "RAG Metrics", "G-Eval & DAG", "Red Teaming"],
    sections: [
      {
        id: "deepeval-core-metrics",
        badge: "Core & Metrics",
        title: "Section 1 · DeepEval Architecture, Test Cases & Built-In Metrics",
        description:
          "Pytest unit testing with assert_test(), LLMTestCase & ConversationalTestCase, End-to-End/Component/Trajectory scopes, RAG, Multi-Turn & Safety metrics.",
        lessonSlugs: [
          "deepeval-core-architecture-and-test-cases",
          "deepeval-rag-multiturn-and-safety-metrics",
        ],
      },
      {
        id: "deepeval-judges-datasets-agents",
        badge: "Judges & Agents",
        title: "Section 2 · G-Eval, Goldens, Synthesizer & Agentic Tracing",
        description:
          "Custom G-Eval & DAG metrics, BaseMetric & DeepEvalBaseLLM, Golden datasets & Synthesizer, @observe tracing, ToolCorrectness, simulation & MCP evals.",
        lessonSlugs: [
          "deepeval-geval-dag-custom-metrics-and-judges",
          "deepeval-datasets-goldens-and-synthesizer",
          "deepeval-tracing-agentic-multimodal-and-mcp",
        ],
      },
      {
        id: "deepeval-redteam-ci",
        badge: "Red Team & CI",
        title: "Section 3 · OWASP Red Teaming, CI Gates & Confident AI",
        description:
          "red_team() adversarial attacks, OWASP LLM 2025 & Agents 2026, YAML suites, caching (-c) & Confident AI dashboards.",
        lessonSlugs: [
          "deepeval-red-teaming-and-ai-security",
          "deepeval-cicd-optimization-and-confident-ai",
        ],
      },
    ],
  },
  "ai-evaluation-promptfoo": {
    phase: "Promptfoo (TypeScript)",
    learningPath: "ai-eval",
    tools: ["Promptfoo CLI", "Node/TS SDK", "ApiProvider", "Red Teaming", "GitHub Actions"],
    sections: [
      {
        id: "promptfoo-yaml-assertions",
        badge: "CLI & Assertions",
        title: "Section 1 · Declarative YAML Matrices & Layered Assertions",
        description:
          "Prompts × Providers × Tests evaluation matrices, deterministic vs. custom JS/TS evaluators, and LLM-as-a-Judge rubrics.",
        lessonSlugs: [
          "promptfoo-fundamentals-and-declarative-yaml",
          "promptfoo-assertions-deterministic-and-llm-judges",
        ],
      },
      {
        id: "promptfoo-sdk-providers",
        badge: "TypeScript SDK",
        title: "Section 2 · Programmatic TS SDK, ApiProvider, Transforms & Tracing",
        description:
          "promptfoo.evaluate() in Vitest/Jest, custom ApiProvider returning ProviderResponse, output transforms, caching, extensions & OpenTelemetry tracing.",
        lessonSlugs: [
          "promptfoo-programmatic-typescript-sdk",
          "promptfoo-custom-apiprovider-and-provider-response",
          "promptfoo-transforms-caching-and-extensions",
        ],
      },
      {
        id: "promptfoo-redteam-ci",
        badge: "Red Team & CI",
        title: "Section 3 · OWASP LLM Red Teaming & GitHub Actions Quality Gates",
        description:
          "Automated jailbreak/PII/prompt-injection probes and blocking PR merges with Promptfoo CI thresholds & JUnit/JSON artifacts.",
        lessonSlugs: [
          "promptfoo-red-teaming-and-security-probes",
          "promptfoo-github-actions-ci-and-reporting",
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

export function getTrackLearningPath(slug: string): "traditional" | "ai-eval" {
  return TRACK_META_BY_SLUG[slug]?.learningPath ?? "traditional";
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
