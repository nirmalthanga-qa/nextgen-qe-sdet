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
        id: "ts-js-core",
        badge: "Chapters 1–4",
        title: "JavaScript Core, Modern ES6+, Async & OOP Patterns",
        description:
          "1. JavaScript Fundamentals, 2. Modern JavaScript (ES6+), 3. Asynchronous JavaScript, and 4. OOP & Framework Architecture Patterns.",
        lessonSlugs: [
          "ts-ch1-javascript-fundamentals",
          "ts-ch2-modern-javascript-es6",
          "ts-ch3-asynchronous-javascript",
          "ts-ch4-oop-and-framework-patterns",
        ],
      },
      {
        id: "ts-node-essentials",
        badge: "Chapters 5–6",
        title: "TypeScript Essentials for SDETs & Node.js Ecosystem",
        description:
          "5. TypeScript Essentials for SDETs (interfaces, generics, utility types, narrowing, tsconfig) and 6. Node.js & Ecosystem Basics (npm, fs/path, dotenv).",
        lessonSlugs: [
          "ts-ch5-typescript-essentials-for-sdets",
          "ts-ch6-nodejs-and-ecosystem-basics",
        ],
      },
    ],
  },
  "playwright-e2e-automation": {
    phase: "Web Automation",
    tools: ["Locators & POM", "API & Network", "Fixtures", "A11y & Visual", "Sharding & MCP"],
    sections: [
      {
        id: "pw-basics-intermediate",
        badge: "Chapters 1–4",
        title: "Basics to Intermediate · Architecture, Locators, UI Interactions & Auth",
        description:
          "1. Core Architecture & Setup, 2. Locators, Auto-Waiting & Assertions, 3. Handling Complex UI Interactions, and 4. Authentication & State Management.",
        lessonSlugs: [
          "pw-ch1-core-architecture-and-setup",
          "pw-ch2-locators-autowaiting-and-assertions",
          "pw-ch3-complex-ui-interactions",
          "pw-ch4-authentication-and-state-management",
        ],
      },
      {
        id: "pw-advanced",
        badge: "Chapters 5–8",
        title: "Intermediate to Advanced · Network/API, Fixtures, Visual/A11y & Scaling/MCP",
        description:
          "5. Network Interception & API Testing, 6. Framework Architecture & Fixtures, 7. Debugging, Visual Testing & Accessibility, and 8. Scaling, CI/CD & Modern Ecosystem.",
        lessonSlugs: [
          "pw-ch5-network-interception-and-api-testing",
          "pw-ch6-framework-architecture-and-fixtures",
          "pw-ch7-debugging-visual-and-accessibility",
          "pw-ch8-scaling-cicd-and-modern-ecosystem",
        ],
      },
    ],
  },
  "api-validation-postman-swagger": {
    phase: "API Engineering",
    tools: ["Postman", "Swagger / OpenAPI", "Newman"],
    sections: [
      {
        id: "api-part1-postman",
        badge: "Part 1",
        title: "Part 1: API Validation (Postman)",
        description:
          "1. API & Postman Fundamentals, 2. Scripting, Assertions & Request Chaining, 3. Mocking, Debugging & Traffic Capture, and 4. Automation, CI/CD & Modern Postman Ecosystem.",
        lessonSlugs: [
          "api-p1-ch1-postman-fundamentals",
          "api-p1-ch2-scripting-assertions-chaining",
          "api-p1-ch3-mocking-debugging-and-capture",
          "api-p1-ch4-automation-cicd-and-modern-postman",
        ],
      },
      {
        id: "api-part2-swagger",
        badge: "Part 2",
        title: "Part 2: API Documentation & Specs (Swagger UI / OpenAPI)",
        description:
          "1. OpenAPI Specification Fundamentals, 2. Interactive Exploration with Swagger UI, and 3. Spec-Driven Testing & Automation.",
        lessonSlugs: [
          "api-p2-ch1-openapi-specification-fundamentals",
          "api-p2-ch2-interactive-swagger-ui",
          "api-p2-ch3-spec-driven-testing-and-governance",
        ],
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
        title: "Part 1: Accessibility Testing (a11y)",
        description:
          "1. Standards & Semantics, 2. Automated Scanning (axe-core), 3. Manual Keyboard Navigation, 4. Color Contrast & Visual, 5. Screen Reader Testing, and 6. Shift-Left & Governance.",
        lessonSlugs: [
          "a11y-p1-ch1-standards-principles-semantics",
          "a11y-p1-ch2-automated-scanning-axe-core",
          "a11y-p1-ch3-manual-keyboard-navigation",
          "a11y-p1-ch4-color-contrast-and-visual",
          "a11y-p1-ch5-screen-reader-testing",
          "a11y-p1-ch6-shift-left-and-governance",
        ],
      },
      {
        id: "performance-k6",
        badge: "Part 2 · k6",
        title: "Part 2: Performance Testing (k6 with JavaScript)",
        description:
          "1. Fundamentals, 2. k6 Architecture & Lifecycle, 3. HTTP/Checks/Thresholds, 4. Scenarios & Executors, 5. SharedArray & Custom Metrics, 6. Protocol & Hybrid Browser, and 7. Observability & CI/CD.",
        lessonSlugs: [
          "perf-p2-ch1-performance-fundamentals",
          "perf-p2-ch2-k6-architecture-and-lifecycle",
          "perf-p2-ch3-http-checks-and-thresholds",
          "perf-p2-ch4-scenarios-and-executors",
          "perf-p2-ch5-data-modularity-custom-metrics",
          "perf-p2-ch6-protocol-and-hybrid-browser",
          "perf-p2-ch7-observability-scaling-cicd",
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
        badge: "Part 1",
        title: "Part 1: Core Database Concepts (SDET Essentials)",
        description:
          "1. Relational Database Fundamentals, 2. SQL Querying & Data Manipulation, 3. Transactions, Concurrency & Integrity, and 4. Database Testing & SDET Workflows.",
        lessonSlugs: [
          "db-p1-ch1-relational-database-fundamentals",
          "db-p1-ch2-sql-querying-and-dml",
          "db-p1-ch3-transactions-concurrency-integrity",
          "db-p1-ch4-database-testing-and-sdet-workflows",
        ],
      },
      {
        id: "part2-postgresql",
        badge: "Part 2",
        title: "Part 2: PostgreSQL Specifics (SDET Essentials)",
        description:
          "1. PostgreSQL Architecture & Tooling, 2. PostgreSQL-Specific Querying Features, 3. Performance, Indexing & Query Analysis, and 4. Automation, Containers & CI/CD.",
        lessonSlugs: [
          "db-p2-ch1-postgresql-architecture-and-tooling",
          "db-p2-ch2-postgresql-querying-features",
          "db-p2-ch3-performance-indexing-query-analysis",
          "db-p2-ch4-automation-containers-cicd-postgresql",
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
        title: "Part 1: Containerization (Docker)",
        description:
          "1. Core Docker Fundamentals, 2. Writing Test-Optimized Dockerfiles, 3. Docker Compose for Local & CI Test Stacks, and 4. Browser Automation & Production Container Secrets.",
        lessonSlugs: [
          "docker-p1-ch1-core-fundamentals",
          "docker-p1-ch2-test-optimized-dockerfiles",
          "docker-p1-ch3-docker-compose-test-stacks",
          "docker-p1-ch4-browser-automation-container-secrets",
        ],
      },
      {
        id: "github-actions",
        badge: "Part 2 · GitHub Actions",
        title: "Part 2: CI/CD (GitHub Actions)",
        description:
          "1. Core Architecture & Workflow Anatomy, 2. Dependencies, Caching & Artifacts, 3. Parallelism, Matrix & Sharding, 4. Job & Service Containers, 5. Security/Secrets/OIDC, and 6. Scaling & Quality Gates.",
        lessonSlugs: [
          "gha-p2-ch1-core-architecture-workflow-anatomy",
          "gha-p2-ch2-dependencies-caching-artifacts",
          "gha-p2-ch3-parallelism-matrix-sharding",
          "gha-p2-ch4-containers-service-containers",
          "gha-p2-ch5-security-secrets-environments",
          "gha-p2-ch6-scaling-modularity-quality-gates",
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
        badge: "Part 1",
        title: "Part 1: AI-Assisted Test Authoring & Maintenance (Writing Tests with AI)",
        description:
          "1. Prompt Engineering & Context Management, 2. AI Coding Assistants in the IDE, 3. Playwright MCP vs. CLI, 4. Planner/Generator/Healer Agents, and 5. Review Discipline, Guardrails & Security.",
        lessonSlugs: [
          "ai-p1-ch1-prompt-engineering-context-management",
          "ai-p1-ch2-ai-coding-assistants-ide",
          "ai-p1-ch3-playwright-mcp-vs-cli",
          "ai-p1-ch4-playwright-test-agents",
          "ai-p1-ch5-review-discipline-guardrails-security",
        ],
      },
      {
        id: "ai-part2-n8n-workflows",
        badge: "Part 2",
        title: "Part 2: Building End-to-End Agentic QA Workflows (n8n + MCP + LLMs)",
        description:
          "1. n8n Agentic Orchestration, 2. Connecting QA Toolchain via MCP & APIs, 3. Human-in-the-Loop (HITL) Patterns, 4. End-to-End SDLC Agent Pipeline, and 5. Observability, Evaluation & Reliability.",
        lessonSlugs: [
          "ai-p2-ch1-n8n-agentic-orchestration-fundamentals",
          "ai-p2-ch2-connecting-qa-toolchain-mcp-apis",
          "ai-p2-ch3-human-in-the-loop-patterns",
          "ai-p2-ch4-end-to-end-sdlc-agent-pipeline",
          "ai-p2-ch5-observability-evaluation-reliability",
        ],
      },
    ],
  },
  "mobile-testing-mobilewright": {
    phase: "Mobile Automation",
    tools: ["mobilecli", "screen & device", "WebViews", "Docker & CI/CD", "Mobile MCP"],
    sections: [
      {
        id: "mobile-core",
        badge: "Chapters 1–4",
        title: "Basics to Intermediate · Architecture, Locators, Device Control & WebViews",
        description:
          "1. Core Architecture & Setup, 2. Locators, Auto-Waiting & Assertions, 3. Device Control & Mobile Interactions, and 4. Hybrid Apps & WebViews.",
        lessonSlugs: [
          "mw-ch1-core-architecture-and-setup",
          "mw-ch2-locators-autowaiting-and-assertions",
          "mw-ch3-device-control-and-mobile-interactions",
          "mw-ch4-hybrid-apps-and-webviews",
        ],
      },
      {
        id: "mobile-advanced",
        badge: "Chapters 5–8",
        title: "Advanced · Framework/Fixtures, Inspector/Codegen, Cloud Scaling & AI/MCP",
        description:
          "5. Framework Architecture & Fixtures, 6. Debugging, Inspection & Reporting, 7. Scaling, CI/CD & Cloud Execution, and 8. AI & Agentic Workflows.",
        lessonSlugs: [
          "mw-ch5-framework-architecture-and-fixtures",
          "mw-ch6-debugging-inspection-and-reporting",
          "mw-ch7-scaling-cicd-and-cloud-execution",
          "mw-ch8-ai-and-agentic-workflows",
        ],
      },
      {
        id: "mobilewright-docker-ci",
        badge: "Docker & CI/CD",
        title: "Dockerization & GitHub Actions CI/CD for Mobilewright",
        description:
          "Dedicated section for containerizing Android Emulators with KVM + Docker Compose and running macOS iOS Simulators in GitHub Actions.",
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
        id: "git-basics-intermediate",
        badge: "Chapters 1–4",
        title: "Basics to Intermediate · Daily Workflow, Branching, History/Bisect & Stashing",
        description:
          "1. Core Setup & Daily Workflow, 2. Branching, Merging & Collaboration, 3. Inspecting History & Debugging Regressions, and 4. Undoing Changes & Stashing.",
        lessonSlugs: [
          "git-ch1-core-setup-and-daily-workflow",
          "git-ch2-branching-merging-collaboration",
          "git-ch3-inspecting-history-and-debugging",
          "git-ch4-undoing-changes-and-stashing",
        ],
      },
      {
        id: "git-advanced",
        badge: "Chapters 5–7",
        title: "Intermediate to Advanced · Rebasing, Conflict Hygiene, Hooks & CI/CD",
        description:
          "5. Rebasing, Cherry-Picking & Clean History, 6. Conflict Resolution & SDET Hygiene, and 7. Hooks, Worktrees & CI/CD Integration.",
        lessonSlugs: [
          "git-ch5-rebasing-cherry-picking-clean-history",
          "git-ch6-conflict-resolution-and-sdet-hygiene",
          "git-ch7-hooks-worktrees-and-cicd",
        ],
      },
    ],
  },
  "istqb-ct-ai": {
    phase: "AI Testing",
    learningPath: "ai-eval",
    tools: ["ISTQB CT-AI v2.0", "ML Metrics", "GenAI & LLM Testing", "Data & Model Testing"],
    sections: [
      {
        id: "ctai-ch1-3-foundations-ml",
        badge: "Chapters 1–3",
        title: "AI Quality Characteristics, Acceptance Criteria & ML Fundamentals",
        description:
          "Ch. 1–2 AI quality attributes & acceptance criteria, and Ch. 3 Machine Learning data splits, classification metrics & neural networks.",
        lessonSlugs: [
          "ctai-intro-quality-characteristics-and-acceptance",
          "ctai-machine-learning-data-metrics-and-neural-networks",
        ],
      },
      {
        id: "ctai-ch4-7-testing-ai-llms",
        badge: "Chapters 4–7",
        title: "Testing AI/LLMs, Input Data, Model & ML Development Testing",
        description:
          "Ch. 4–7 GenAI/LLM testing strategies, input data quality, model testing, ML development lifecycle & mastery check.",
        lessonSlugs: ["ctai-testing-ai-llms-input-data-model-and-dev"],
      },
    ],
  },
  "python-for-ai-evaluation": {
    phase: "Python",
    learningPath: "ai-eval",
    tools: ["Python 3.12", "Pytest", "Pydantic", "Asyncio", "httpx & logging"],
    sections: [
      {
        id: "py-core",
        badge: "Chapters 1–4",
        title: "Python Fundamentals, Data Structures, Generators/Decorators & OOP",
        description:
          "1. Python Fundamentals, 2. Core Data Structures & Comprehensions, 3. Functions, Generators & Decorators, and 4. OOP & Framework Architecture.",
        lessonSlugs: [
          "py-ch1-python-fundamentals",
          "py-ch2-data-structures-and-comprehensions",
          "py-ch3-functions-generators-and-decorators",
          "py-ch4-oop-and-framework-architecture",
        ],
      },
      {
        id: "py-advanced-testing",
        badge: "Chapters 5–8",
        title: "Type Hints/Pydantic, Asyncio, Stdlib/Env & Pytest Testing Ecosystem",
        description:
          "5. Type Hints & Data Validation, 6. Asynchronous Python, 7. Standard Library, Files & Environment Management, and 8. Core Testing Ecosystem (Pytest, httpx & Logging).",
        lessonSlugs: [
          "py-ch5-type-hints-and-data-validation",
          "py-ch6-asynchronous-python",
          "py-ch7-stdlib-files-and-environment",
          "py-ch8-core-testing-ecosystem",
        ],
      },
    ],
  },
  "ai-evaluation-deepeval": {
    phase: "DeepEval (Python)",
    learningPath: "ai-eval",
    tools: ["DeepEval (Python)", "Pytest", "RAG Metrics", "G-Eval & DAG", "Red Teaming"],
    sections: [
      {
        id: "deepeval-core",
        badge: "Chapters 1–4",
        title: "Core Architecture, Built-in Metrics, G-Eval/DAG & Synthetic Goldens",
        description:
          "1. Core Architecture & Fundamentals, 2. Core Built-in Metrics, 3. Custom Metrics & LLM-as-a-Judge, and 4. Datasets, Goldens & Synthetic Data.",
        lessonSlugs: [
          "deepeval-ch1-core-architecture-fundamentals",
          "deepeval-ch2-core-builtin-metrics",
          "deepeval-ch3-custom-metrics-llm-judge",
          "deepeval-ch4-datasets-goldens-synthesizer",
        ],
      },
      {
        id: "deepeval-advanced",
        badge: "Chapters 5–7",
        title: "Agentic/Multimodal Evals, LLM Red Teaming & CI/CD Scaling",
        description:
          "5. Agentic, Multimodal & Modern Evals, 6. LLM Red Teaming & AI Security, and 7. CI/CD, Observability & Scaling.",
        lessonSlugs: [
          "deepeval-ch5-agentic-multimodal-modern-evals",
          "deepeval-ch6-llm-red-teaming-ai-security",
          "deepeval-ch7-cicd-observability-scaling",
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
        id: "promptfoo-part1-cli",
        badge: "Part 1 · CLI & YAML",
        title: "Part 1: Declarative YAML & CLI Evaluation (Chapters 1–7)",
        description:
          "1. Declarative Setup, 2. Providers & Targets, 3. Assertions & Grading, 4. Datasets & Prompts, 5. Agentic/Trace Evals, 6. Red Teaming, and 7. CI/CD & Governance.",
        lessonSlugs: [
          "pf-p1-ch1-core-architecture-declarative-setup",
          "pf-p1-ch2-providers-custom-targets",
          "pf-p1-ch3-assertions-grading-mechanics",
          "pf-p1-ch4-datasets-prompts-organization",
          "pf-p1-ch5-agentic-trace-multimodal-evals",
          "pf-p1-ch6-automated-red-teaming-security",
          "pf-p1-ch7-cicd-quality-gates-governance",
        ],
      },
      {
        id: "promptfoo-part2-ts-api",
        badge: "Part 2 · Node/TS API",
        title: "Part 2: Programmatic Node.js / TypeScript API (Chapters 1–6)",
        description:
          "1. evaluate() SDK, 2. Custom ApiProvider & ProviderResponse, 3. Type-Safe Transforms & Graders, 4. Caching & Concurrency, 5. Extensions & OpenTelemetry, and 6. Guardrails & CI.",
        lessonSlugs: [
          "pf-p2-ch1-programmatic-nodejs-ts-api",
          "pf-p2-ch2-custom-typescript-apiprovider",
          "pf-p2-ch3-typesafe-assertions-transforms-graders",
          "pf-p2-ch4-caching-concurrency-controls",
          "pf-p2-ch5-extensions-tracing-agentic-workflows",
          "pf-p2-ch6-guardrails-redteam-cicd",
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
