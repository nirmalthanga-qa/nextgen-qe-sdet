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
    tools: ["JavaScript ES6+", "Async/Await", "TypeScript", "Node.js"],
    sections: [
      {
        id: "js-fundamentals",
        badge: "Ch 1",
        title: "1. JavaScript Fundamentals",
        description:
          "Variables & scoping (var/let/const, hoisting, TDZ), primitives vs. references, == vs. ===, loops, functions, strings/regex & try/catch.",
        lessonSlugs: [
          "js-getting-started-variables-and-types",
          "js-operators-conditionals-and-loops",
          "js-functions-parameters-and-arrows",
          "js-strings-regex-dates-and-errors",
        ],
      },
      {
        id: "modern-js-es6",
        badge: "Ch 2",
        title: "2. Modern JavaScript (ES6+)",
        description:
          "Array methods (map/filter/reduce), Object.entries/Map/Set, destructuring & spread, optional chaining (?. / ??), ESM vs. CJS & JSON.",
        lessonSlugs: [
          "js-arrays-and-functional-methods",
          "js-objects-destructuring-and-json",
          "js-classes-modules-and-nodejs",
        ],
      },
      {
        id: "async-js",
        badge: "Ch 3",
        title: "3. Asynchronous JavaScript (Critical for Automation)",
        description:
          "Event Loop & Call Stack (macro vs. microtasks), Promises, async/await and Promise.all/allSettled/race.",
        lessonSlugs: [
          "async-await-and-event-loop",
          "js-collections-prototypes-and-promises",
        ],
      },
      {
        id: "oop-architecture",
        badge: "Ch 4",
        title: "4. OOP & Framework Architecture Patterns",
        description:
          "Classes & inheritance for Page Object Model (POM), closures, higher-order functions and this context.",
        lessonSlugs: [
          "js-execution-scope-closures",
          "ts-oop-pillars-classes-abstract-and-pom",
        ],
      },
      {
        id: "ts-essentials-node",
        badge: "Ch 5–6",
        title: "5–6. TypeScript Essentials for SDETs & Node.js Basics",
        description:
          "Interfaces vs. types, unions, enums & as const, access modifiers, generics (<T>), utility types, narrowing, tsconfig, npm, fs/path & dotenv.",
        lessonSlugs: [
          "ts-getting-started-and-core-types",
          "typescript-core-and-narrowing",
          "typescript-generics-and-utility-types",
          "ts-discriminated-unions-satisfies-and-dts",
        ],
      },
    ],
  },
  "playwright-e2e-automation": {
    phase: "Web Automation",
    tools: ["Locators & POM", "API & Network", "Fixtures", "A11y & Visual", "Sharding & MCP"],
    sections: [
      {
        id: "pw-ch1-setup",
        badge: "Ch 1",
        title: "1. Core Architecture & Setup (Basics)",
        description:
          "Driverless architecture, Browser → BrowserContext → Page isolation, playwright.config.ts, hooks, annotations & tags.",
        lessonSlugs: ["playwright-setup-architecture-and-cli"],
      },
      {
        id: "pw-ch2-locators",
        badge: "Ch 2",
        title: "2. Locators, Auto-Waiting & Assertions (Basics to Intermediate)",
        description:
          "User-facing locators, .filter() chaining, Shadow DOM & iframe, actionability checks and web-first assertions.",
        lessonSlugs: [
          "playwright-architecture-and-locators",
          "playwright-advanced-locators-and-interactions",
        ],
      },
      {
        id: "pw-ch3-interactions",
        badge: "Ch 3",
        title: "3. Handling Complex UI Interactions (Intermediate)",
        description:
          "Dialogs, file uploads/downloads, multi-tab & multi-user BrowserContexts, mobile/geolocation/locale emulation.",
        lessonSlugs: [
          "playwright-iframes-shadowdom-dialogs-tabs",
          "playwright-visual-and-emulation",
        ],
      },
      {
        id: "pw-ch4-auth",
        badge: "Ch 4",
        title: "4. Authentication & State Management (Intermediate)",
        description:
          "Reusing storageState via setup dependencies and multi-role authentication (Admin vs. Standard User).",
        lessonSlugs: ["locators-fixtures-and-storagestate"],
      },
      {
        id: "pw-ch5-network-api",
        badge: "Ch 5",
        title: "5. Network Interception & API Testing (Intermediate to Advanced)",
        description:
          "APIRequestContext, page.route() mocking/modification, GraphQL, waitForResponse() & HAR replay.",
        lessonSlugs: [
          "playwright-api-requests-payloads-and-params",
          "playwright-api-chaining-auth-and-params",
          "playwright-graphql-and-advanced-api",
        ],
      },
      {
        id: "pw-ch6-architecture",
        badge: "Ch 6",
        title: "6. Framework Architecture & Fixtures (Advanced)",
        description:
          "Page Object Model, custom test.extend() fixtures, project dependencies, PostgreSQL validation & data-driven testing.",
        lessonSlugs: [
          "playwright-clock-retries-steps-and-dependencies",
          "playwright-db-validations-postgresql",
          "playwright-api-chaining-and-db",
        ],
      },
      {
        id: "pw-ch7-debug-a11y",
        badge: "Ch 7",
        title: "7. Debugging, Visual Testing & Accessibility (Advanced)",
        description:
          "Trace Viewer, UI Mode, @axe-core/playwright WCAG scans, ARIA snapshots, toHaveScreenshot() & Clock API.",
        lessonSlugs: ["playwright-a11y-and-debugging"],
      },
      {
        id: "pw-ch8-scaling-ai",
        badge: "Ch 8",
        title: "8. Scaling, CI/CD & Modern Ecosystem (Advanced)",
        description:
          "Parallelism, --shard=1/4 & merged blob reports, Docker/GitHub Actions, Playwright MCP & Playwright CLI.",
        lessonSlugs: ["playwright-ci-sharding-and-reports"],
      },
    ],
  },
  "api-validation-postman-swagger": {
    phase: "API Engineering",
    tools: ["Postman", "Swagger / OpenAPI", "Newman"],
    sections: [
      {
        id: "api-part1-fundamentals",
        badge: "Part 1 · Ch 1",
        title: "Part 1 · 1. API & Postman Fundamentals (Basics)",
        description:
          "HTTP methods, status codes, headers/caching/CORS, workspace organization, variable precedence & OAuth/JWT/API Key auth.",
        lessonSlugs: [
          "rest-http-status-and-idempotency",
          "http-headers-caching-pagination-and-cors",
          "api-authentication-deep-dive",
        ],
      },
      {
        id: "api-part1-scripting",
        badge: "Part 1 · Ch 2",
        title: "Part 1 · 2. Scripting, Assertions & Request Chaining (Intermediate)",
        description:
          "Pre-request & post-response lifecycle, pm.test/pm.expect, Ajv JSON Schema validation, request chaining & CSV/JSON iterations.",
        lessonSlugs: [
          "postman-crud-chaining-and-negative-testing",
          "authn-authz-and-schema-validation",
        ],
      },
      {
        id: "api-part1-automation",
        badge: "Part 1 · Ch 3–4",
        title: "Part 1 · 3–4. Mocking, Debugging, GraphQL & Newman CI (Advanced)",
        description:
          "Mock servers, Postman Console & Proxy, GraphQL & webhooks, Postman CLI/Newman CI reports & Monitors.",
        lessonSlugs: [
          "graphql-and-webhooks-for-qa",
          "newman-cli-and-ci-reporting",
          "postman-mocks-monitors-sendrequest-and-cli",
        ],
      },
      {
        id: "api-part2-openapi",
        badge: "Part 2 · Swagger",
        title: "Part 2 · API Documentation & Specs (Swagger UI / OpenAPI)",
        description:
          "OpenAPI 3.0/3.1 spec anatomy, Swagger UI Try It Out, $ref schema inspection, error contracts & spec-driven drift testing.",
        lessonSlugs: ["swagger-contracts-and-postman-chaining"],
      },
    ],
  },
  "non-functional-a11y-performance": {
    phase: "Non-Functional QE",
    tools: ["WCAG 2.2 AA", "axe-core", "Grafana k6"],
    sections: [
      {
        id: "accessibility",
        badge: "Part 1 · a11y",
        title: "Part 1 · Accessibility Testing (Standards, axe-core, Keyboard, Contrast & Screen Readers)",
        description:
          "WCAG 2.1/2.2 POUR principles, semantic HTML & ARIA, @axe-core/playwright scanning, keyboard focus/skip links, 4.5:1 contrast & NVDA/VoiceOver.",
        lessonSlugs: [
          "wcag-pour-and-a11y-tooling",
          "keyboard-focus-contrast-and-screen-readers",
        ],
      },
      {
        id: "performance-k6",
        badge: "Part 2 · k6",
        title: "Part 2 · Performance Testing (k6 Fundamentals, Lifecycle, Executors, Metrics & Browser Vitals)",
        description:
          "Smoke/Load/Stress/Spike/Soak, p95/p99 percentiles, 4 k6 lifecycle stages, checks vs. thresholds, open/closed executors, SharedArray & k6 Browser.",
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
    tools: ["Core SQL", "PostgreSQL 16", "Node pg"],
    sections: [
      {
        id: "part1-core-db",
        badge: "Part 1 · Core DB",
        title: "Part 1 · Core Database Concepts (Fundamentals, SQL Querying, Transactions & TDM)",
        description:
          "RDBMS vs. NoSQL, keys & normalization, ER diagrams, DDL/DML/TCL, JOINs, aggregations, CTEs, ACID isolation levels, locking & test data management.",
        lessonSlugs: [
          "rdbms-keys-acid-and-indexes",
          "sql-basics-select-where-order-limit",
          "sql-ddl-dml-crud-and-datatypes",
          "sql-aggregations-group-by-case-and-functions",
          "sql-joins-deep-dive-subqueries-and-set-ops",
          "test-data-seeding-isolation-and-teardown",
        ],
      },
      {
        id: "part2-postgresql",
        badge: "Part 2 · PostgreSQL",
        title: "Part 2 · PostgreSQL Specifics (JSONB, Window Functions, EXPLAIN ANALYZE & Node pg)",
        description:
          "psql tooling, UUID/TIMESTAMPTZ/JSONB, window functions, UPSERT/RETURNING, EXPLAIN ANALYZE, B-Tree/GIN indexes, MVCC, Node pg & Testcontainers.",
        lessonSlugs: [
          "postgresql-validation-and-joins",
          "postgresql-window-functions-explain-jsonb-and-isolation",
          "parameterized-sql-and-node-pg",
        ],
      },
    ],
  },
  "cicd-github-actions-docker": {
    phase: "DevOps & CI/CD",
    tools: ["Docker", "GitHub Actions", "Quality Gates"],
    sections: [
      {
        id: "docker",
        badge: "Part 1 · Docker",
        title: "Part 1 · Containerization (Docker Fundamentals, Dockerfiles, Compose & /dev/shm)",
        description:
          "Images vs. containers, ports/volumes/networks, layer caching, .dockerignore, multi-stage builds, Compose healthchecks, --ipc=host & Testcontainers.",
        lessonSlugs: [
          "docker-images-containers-and-dockerfile",
          "docker-compose-and-github-actions-gates",
        ],
      },
      {
        id: "github-actions",
        badge: "Part 2 · GitHub Actions",
        title: "Part 2 · CI/CD (Workflows, Caching, Matrix Sharding, Service Containers & OIDC)",
        description:
          "Triggers, actions/cache, if: always() artifacts, strategy.matrix & sharding, services:, Secrets/Vars, Environments, OIDC & reusable workflows.",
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
    tools: ["Playwright MCP & CLI", "Planner/Generator/Healer", "n8n", "HITL"],
    learningPath: "traditional",
    isCapstone: false,
    sections: [
      {
        id: "ai-part1-authoring",
        badge: "Part 1 · AI Authoring",
        title: "Part 1 · AI-Assisted Test Authoring, Playwright MCP/CLI & Planner/Generator/Healer",
        description:
          "Structured QA prompting, context grounding, Playwright MCP vs. CLI, Planner/Generator/Healer agents, seed tests, mutation checks & AI security.",
        lessonSlugs: [
          "llm-fundamentals-prompting-and-structured-outputs",
          "embeddings-pgvector-and-rag-for-qe",
          "grounded-agents-with-playwright-mcp",
          "building-ai-qe-agents-step-by-step",
          "guardrails-hitl-and-ai-evals",
        ],
      },
      {
        id: "ai-part2-n8n-workflows",
        badge: "Part 2 · n8n + MCP",
        title: "Part 2 · Building End-to-End Agentic QA Workflows (n8n + MCP + HITL + Jira → CI/CD)",
        description:
          "n8n AI Agent nodes & $fromAI(), MCP toolchain integration, 3 HITL gates, Jira → Test Cases → Draft PR → Self-Healing → Bug Deduplication & observability.",
        lessonSlugs: [
          "multi-agent-workflows-and-n8n-triage",
          "n8n-end-to-end-jira-to-cicd-automation",
          "agent-frameworks-langchain-langgraph-and-testing-ai-apps",
        ],
      },
    ],
  },
  "mobile-testing-mobilewright": {
    phase: "Mobile Automation",
    tools: ["mobilecli", "screen & device", "WebViews", "Docker & CI/CD", "Mobile MCP"],
    sections: [
      {
        id: "mobile-ch1-2-arch-locators",
        badge: "Ch 1–2",
        title: "1–2. Core Architecture, Setup, Locators, Auto-Waiting & Assertions",
        description:
          "Driverless mobilecli architecture, screen & device fixtures, mobilewright doctor, accessibility-first locators & retrying assertions.",
        lessonSlugs: [
          "web-apps-vs-mobile-native-and-hybrid-apps",
          "simulators-emulators-real-devices-and-fragmentation",
          "mobilewright-architecture-vs-appium-and-setup",
          "mobilewright-screen-locators-and-touch-actions",
        ],
      },
      {
        id: "mobile-ch3-6-device-webview-debug",
        badge: "Ch 3–6",
        title: "3–6. Device Control, Hybrid WebViews, POM, Inspector & Codegen",
        description:
          "Deep links, locales, GPS & system dialogs, Playwright-compatible WebView switching, Screen Objects, Inspector, Codegen & failure artifacts.",
        lessonSlugs: [
          "mobile-specific-testing-scenarios-and-checklists",
          "mobilewright-gestures-device-lifecycle-and-cross-platform",
          "mobilewright-webviews-inspector-codegen-and-pom",
        ],
      },
      {
        id: "mobile-ch7-8-scaling-mcp",
        badge: "Ch 7–8",
        title: "7–8. Scaling, Cloud Device Farms & Mobilewright MCP",
        description:
          "Concurrent workers, sharded blob reports, real device farms (BrowserStack/Sauce Labs) & Mobilewright MCP for AI coding agents.",
        lessonSlugs: ["mobile-cicd-cloud-devices-and-mobile-mcp"],
      },
      {
        id: "mobilewright-docker-ci",
        badge: "Docker & CI/CD",
        title: "Dockerization & GitHub Actions CI/CD for Mobilewright",
        description:
          "Separate Dockerized Android Emulator (KVM + Docker Compose) and macOS iOS Simulator GitHub Actions pipelines with artifact retention.",
        lessonSlugs: ["mobilewright-docker-and-github-actions-cicd"],
      },
    ],
  },
  "git-for-quality-engineers": {
    phase: "Git for QE",
    learningPath: "traditional",
    tools: ["Git CLI", "Branching & PRs", "git bisect", "Rebase & Hygiene"],
    sections: [
      {
        id: "git-ch1-2-workflow",
        badge: "Ch 1–2",
        title: "1–2. Core Setup, Daily Workflow, Branching & Merging",
        description:
          "git config, shallow clones, Working Tree → Staging → Repo, git switch -c, fast-forward vs. 3-way merge, remote tracking & PR hygiene.",
        lessonSlugs: [
          "git-basics-clone-status-add-commit",
          "git-branching-merging-rebase-and-conflicts",
        ],
      },
      {
        id: "git-ch3-5-history-undo-rebase",
        badge: "Ch 3–5",
        title: "3–5. Inspecting History, Undoing Changes, Rebasing & Cherry-Picking",
        description:
          "git log, git diff, git blame, git bisect run, stash, restore, reset vs. revert, reflog, interactive rebase & cherry-pick.",
        lessonSlugs: ["git-undo-stash-reset-revert-and-cherry-pick"],
      },
      {
        id: "git-ch6-7-hygiene-ci",
        badge: "Ch 6–7",
        title: "6–7. Conflict Resolution, SDET Hygiene, Hooks & CI/CD Integration",
        description:
          "Resolving merge conflicts, .gitignore discipline for reports/artifacts, Git LFS, secret hygiene, Husky pre-commit hooks & git worktree.",
        lessonSlugs: ["git-bisect-blame-gitignore-and-sdet-hygiene"],
      },
    ],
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
    sections: [
      {
        id: "py-ch1-2-core",
        badge: "Ch 1–2",
        title: "1–2. Python Fundamentals, Core Data Structures & Comprehensions",
        description:
          "Dynamic typing, control flow, f-strings/regex, try/except, list/tuple/dict/set, comprehensions, *args/**kwargs & shallow vs. deep copy.",
        lessonSlugs: ["python-fundamentals-collections-and-comprehensions"],
      },
      {
        id: "py-ch3-4-func-oop",
        badge: "Ch 3–4",
        title: "3–4. Functions, Generators (yield), Decorators & OOP Architecture",
        description:
          "Positional/keyword args, yield for Pytest fixtures, @decorators, context managers (with), classes, ABC & dunder methods.",
        lessonSlugs: [
          "python-functions-generators-decorators-and-context",
          "python-oop-type-hints-and-pydantic",
        ],
      },
      {
        id: "py-ch5-7-types-async-env",
        badge: "Ch 5–7",
        title: "5–7. Type Hints, Pydantic, Asyncio, Files & Environment Management",
        description:
          "@dataclass, TypedDict, Pydantic schemas, asyncio.gather(), pathlib, json/PyYAML, dotenv, venv/uv/pyproject.toml & modules.",
        lessonSlugs: ["python-async-files-env-and-packaging"],
      },
      {
        id: "py-ch8-pytest",
        badge: "Ch 8",
        title: "8. Core Testing Ecosystem (Pytest, httpx & Logging)",
        description:
          "Pytest fixtures & scopes, conftest.py, markers, @pytest.mark.parametrize, requests/httpx API clients & structured logging.",
        lessonSlugs: ["python-pytest-httpx-and-logging"],
      },
    ],
  },
  "ai-evaluation-deepeval": {
    phase: "DeepEval (Python)",
    learningPath: "ai-eval",
    tools: ["DeepEval (Python)", "Pytest", "RAG Metrics", "G-Eval & DAG", "Red Teaming"],
    sections: [
      {
        id: "deepeval-ch1-2",
        badge: "Ch 1–2",
        title: "1–2. Core Architecture, Fundamentals & Built-in Metrics",
        description:
          "assert_test(), LLMTestCase & ConversationalTestCase, End-to-End/Component/Trajectory scopes, RAG, Multi-Turn & Safety metrics.",
        lessonSlugs: [
          "deepeval-core-architecture-and-test-cases",
          "deepeval-rag-multiturn-and-safety-metrics",
        ],
      },
      {
        id: "deepeval-ch3-5",
        badge: "Ch 3–5",
        title: "3–5. Custom Metrics (G-Eval/DAG), Goldens, Synthesizer & Agentic Tracing",
        description:
          "G-Eval, DAG metrics, BaseMetric & DeepEvalBaseLLM, EvaluationDataset & Synthesizer, @observe tracing, simulation, voice & MCP evals.",
        lessonSlugs: [
          "deepeval-geval-dag-custom-metrics-and-judges",
          "deepeval-datasets-goldens-and-synthesizer",
          "deepeval-tracing-agentic-multimodal-and-mcp",
        ],
      },
      {
        id: "deepeval-ch6-7",
        badge: "Ch 6–7",
        title: "6–7. LLM Red Teaming, AI Security, CI/CD & Scaling",
        description:
          "red_team() 40+ vulnerabilities, OWASP LLM 2025 & Agents 2026, YAML red-team suites, async_mode, caching (-c) & Confident AI.",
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
        id: "promptfoo-ch1-3",
        badge: "Ch 1–3",
        title: "1–3. Declarative YAML, Programmatic TS API (evaluate()), ApiProvider & Assertions",
        description:
          "promptfooconfig.yaml & CLI matrix, promptfoo.evaluate() in Vitest/Jest, custom ApiProvider & ProviderResponse, deterministic vs. llm-rubric & transforms.",
        lessonSlugs: [
          "promptfoo-fundamentals-and-declarative-yaml",
          "promptfoo-assertions-deterministic-and-llm-judges",
          "promptfoo-programmatic-typescript-sdk",
          "promptfoo-custom-apiprovider-and-provider-response",
        ],
      },
      {
        id: "promptfoo-ch4-5",
        badge: "Ch 4–5",
        title: "4–5. Datasets, Caching, Extensions & OpenTelemetry Tracing",
        description:
          "Externalized CSV/JSONL data, prompt versioning, disk caching & namespaces, beforeAll/afterAll extensions & OpenTelemetry agent trace evals.",
        lessonSlugs: ["promptfoo-transforms-caching-and-extensions"],
      },
      {
        id: "promptfoo-ch6-7",
        badge: "Ch 6–7",
        title: "6–7. Automated Red Teaming, Guardrails & CI/CD Quality Gates",
        description:
          "promptfoo redteam init/run, OWASP LLM/RAG/MCP plugins & strategies, GitHub Actions --fail-on-error gates, JUnit/JSON artifacts & secret stripping.",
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
