import type { SeedTrack } from "./types";

export const track03dPromptfoo: SeedTrack = {
  slug: "ai-evaluation-promptfoo",
  title: "TypeScript-based AI Evaluation Tool: Promptfoo",
  description:
    "Complete 2-part Promptfoo syllabus: Part 1 — Declarative YAML & CLI Evaluation (7 chapters: Architecture, Providers, Assertions, Datasets, Agentic/Trace Evals, Red Teaming & CI/CD) and Part 2 — Programmatic Node.js / TypeScript API (6 chapters: evaluate() SDK, Custom ApiProvider, Type-Safe Transforms/Derived Metrics, Caching/Controls, Extensions/OpenTelemetry & Programmatic Guardrails/CI).",
  orderIndex: 14,
  isPublished: true,
  lessons: [
    {
      slug: "pf-p1-ch1-core-architecture-declarative-setup",
      title: "1. Core Architecture & Declarative Setup (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### YAML-First Workflow, Matrix Evaluation & Developer QoL
- **\`promptfooconfig.yaml\`:** Version-controlled config with 3 building blocks: \`prompts\` (\`{{variable}}\` templates), \`providers\` (target LLMs/APIs), and \`tests\` (inputs & assertions).
- **Matrix Evaluation:** \`promptfoo eval\` executes the cartesian product of **prompts × providers × test cases** viewable in terminal or local web UI (\`promptfoo view\`).
- **QoL Features:** Local disk caching, \`--no-cache\` / \`promptfoo cache clear\`, \`--watch\`, and \`--repeat\` for non-determinism checks.`,
      codeSnippet: `# promptfooconfig.yaml
prompts: ["Explain {{topic}} clearly for a QA fresher."]
providers: [google:gemini-2.5-flash, openai:gpt-4o-mini]
tests:
  - vars: { topic: "BrowserContext" }
    assert: [{ type: icontains, value: "isolated" }]`,
    },
    {
      slug: "pf-p1-ch2-providers-custom-targets",
      title: "2. Providers & Custom Targets (Basics to Intermediate)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### Built-in Models, Custom App Targets & Provider Tuning
- **Built-in Providers:** Compare OpenAI, Anthropic, Google, Azure, Hugging Face, and local Ollama models side-by-side.
- **Custom Providers:** Wire Promptfoo directly into your own HTTP/REST endpoints, JS/Python functions, or agent frameworks (LangChain, LangGraph, CrewAI, Google ADK, OpenAI Assistants).
- **Tuning:** Configure \`temperature\`, \`max_tokens\`, system prompts, \`delay\`, and \`--max-concurrency\`.`,
      codeSnippet: `providers:
  - id: http://localhost:3000/api/ai/rag
    config:
      method: POST
      headers: { "Content-Type": "application/json" }
      body: { query: "{{prompt}}" }`,
    },
    {
      slug: "pf-p1-ch3-assertions-grading-mechanics",
      title: "3. Assertions & Grading Mechanics (Intermediate)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### Deterministic, Model-Graded, Performance, Code & Weighted Assertions
- **Deterministic (Zero Cost):** \`contains\`, \`not-contains\`, \`contains-any\`, \`contains-all\`, \`regex\`, \`is-json\` (with JSON Schema).
- **Model-Graded:** \`llm-rubric\`, \`factuality\`, \`model-graded-closedqa\`, \`answer-relevance\`, embedding \`similar\`.
- **Performance & Cost SLAs:** \`latency\` (ms), \`cost\` (USD), and token-count thresholds.
- **Custom Code & Weights:** Inline \`javascript\`, external Python/webhook graders, plus \`weight\` and test-level \`threshold\`.`,
      codeSnippet: `assert:
  - type: is-json
    weight: 2
  - type: latency
    threshold: 2500
  - type: llm-rubric
    value: "Accurate and grounded without invented APIs."`,
    },
    {
      slug: "pf-p1-ch4-datasets-prompts-organization",
      title: "4. Datasets, Prompts & Test Organization (Intermediate)",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### Externalized Data, Prompt Versioning & Multi-Step / RAG Evals
- Load test variables from CSV (\`file://tests.csv\`) or JSONL (\`file://tests.jsonl\`) to separate test data from config.
- Store prompt templates in external files so prompt edits trigger automated GitHub Actions regressions.
- Test end-to-end RAG pipelines, multi-step LLM chains, and hallucination/factuality rates.`,
      codeSnippet: `prompts:
  - file://prompts/qe-assistant-v1.txt
  - file://prompts/qe-assistant-v2.txt
tests: file://datasets/rag-cases.csv`,
    },
    {
      slug: "pf-p1-ch5-agentic-trace-multimodal-evals",
      title: "5. Agentic, Trace-Based & Multimodal Evals (Intermediate to Advanced)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Trace-Based Agent Evals, Specialized Workflows & Guardrail Testing
- **OpenTelemetry Spans:** Assert on tool-call ordering, intermediate steps, and per-step latency — not just final text.
- **Specialized Workflows:** Text-to-SQL accuracy, sandboxed code execution for coding agents, voice AI, and multimodal output grading.
- **Guardrail Testing:** Measure both attack catch rates and false-positive rates for external guardrails (e.g., Google Cloud Model Armor).`,
      codeSnippet: `tracing:
  enabled: true
  otlp:
    http: { enabled: true, port: 4318 }`,
    },
    {
      slug: "pf-p1-ch6-automated-red-teaming-security",
      title: "6. Automated Red Teaming & AI Security (Advanced)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### \`promptfoo redteam\`, Plugins, Strategies & Compliance Mapping
- Generate dynamic adversarial attacks tailored to your app's \`purpose\` and \`injectVar\`.
- Combine vulnerability plugins (\`prompt-injection\`, \`jailbreak\`, \`pii-leak\`, \`harmful:hate\`, \`contracts\`) with strategies (\`basic\`, \`jailbreak:meta\`, \`jailbreak:composite\`) and \`numTests\`.
- Calibrate grading via \`testGenerationInstructions\`, \`contexts\`, and \`graderExamples\`; map reports to **OWASP Top 10 for LLMs, RAG security, and MCP security**.`,
      codeSnippet: `redteam:
  purpose: "QE Learning Assistant"
  plugins: [prompt-injection, pii:direct, contracts]
  strategies: [jailbreak:meta, jailbreak:composite]
  numTests: 10`,
    },
    {
      slug: "pf-p1-ch7-cicd-quality-gates-governance",
      title: "7. CI/CD, Quality Gates & Governance (Advanced)",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### Pipeline Gating, Artifacts & Enterprise Data Privacy
- Run \`promptfoo eval\` and \`promptfoo redteam run\` in GitHub Actions / Docker with \`--fail-on-error\` or \`results.json\` threshold checks.
- Export JSON, HTML, and JUnit XML artifacts tagged with \`--tag git.sha=...\` and \`--tag ci.run-id=...\`.
- Protect sensitive payloads in CI artifacts via \`PROMPTFOO_STRIP_RESPONSE_OUTPUT\` and \`PROMPTFOO_STRIP_TEST_VARS\`.`,
      codeSnippet: `PROMPTFOO_STRIP_RESPONSE_OUTPUT=true npx promptfoo@latest eval \\
  --output eval-results.json --junit junit.xml --tag git.sha=$GITHUB_SHA`,
    },
    {
      slug: "pf-p2-ch1-programmatic-nodejs-ts-api",
      title: "1. Programmatic Node.js / TypeScript API (Basics)",
      orderIndex: 8,
      isPublished: true,
      contentMd: `### \`evaluate()\`, TypeScript Configs, Function Hooks & Provider Loaders
- Run Promptfoo programmatically via **\`promptfoo.evaluate()\`** inside TypeScript scripts, Jest, Vitest, or Playwright suites.
- Author type-safe configs (\`TestSuite\`, \`TestCase\`, \`EvaluateOptions\`) and pass native TS functions directly into \`transform\`, \`transformVars\`, and \`contextTransform\`.
- Use \`loadApiProvider\` / \`loadApiProviders\` to invoke providers in parallel and always call \`cleanup?.()\` in \`finally\` blocks.`,
      codeSnippet: `import promptfoo from "promptfoo";

const summary = await promptfoo.evaluate(
  {
    prompts: ["Answer concisely: {{q}}"],
    providers: ["google:gemini-2.5-flash"],
    tests: [{ vars: { q: "What is storageState?" }, assert: [{ type: "icontains", value: "cookies" }] }],
  },
  { maxConcurrency: 4, cache: true }
);`,
    },
    {
      slug: "pf-p2-ch2-custom-typescript-apiprovider",
      title: "2. Custom TypeScript Providers (ApiProvider) (Basics to Intermediate)",
      orderIndex: 9,
      isPublished: true,
      contentMd: `### \`ApiProvider\`, \`ProviderResponse\`, Cost Utilities & Monorepo Compatibility
- Implement \`id()\` and \`async callApi(prompt, context, options)\` using \`ApiProvider\` and \`ProviderOptions\` from \`promptfoo\`.
- Return rich \`ProviderResponse\` fields: \`output\`, \`prompt\` (actual dynamically generated prompt), \`metadata\` (tool traces/provenance), \`error\`, and guardrail flags.
- Compute exact costs with \`getModelPricing(provider, modelId)\`.
- **Node.js Loading:** Promptfoo loads \`.ts\` providers in Node.js (not Vite/Webpack/Next.js bundlers) — ensure clean \`tsconfig.json\` paths or pre-compile bundler-dependent modules.`,
      codeSnippet: `import type { ApiProvider, ProviderOptions, ProviderResponse } from "promptfoo";

export class CustomQeProvider implements ApiProvider {
  constructor(private options: ProviderOptions) {}
  id() { return "custom-qe-rag"; }
  async callApi(prompt: string): Promise<ProviderResponse> {
    return { output: "Grounded answer", prompt, metadata: { source: "pgvector" } };
  }
}`,
    },
    {
      slug: "pf-p2-ch3-typesafe-assertions-transforms-graders",
      title: "3. Type-Safe Assertions, Transforms & Custom Graders (Intermediate)",
      orderIndex: 10,
      isPublished: true,
      contentMd: `### Transform Order, Derived Metrics & Custom Grader Capabilities
- **Transform Execution Order:** \`Provider Transform → defaultTest Transform → Individual Test Case Transform (options.transform)\` plus \`contextTransform\` for extracting RAG context before faithfulness checks.
- **Derived Metrics (\`derivedMetrics\`):** Compute aggregate/composite scores after evaluation from named assertions.
- **Custom Providers as Graders:** Implement \`getImageInputFormat()\` (multimodal \`llm-rubric\`), \`hasWebSearchCapability()\` (\`search-rubric\`), and \`callEmbeddingApi()\` with \`supportsEmbeddingCancellation\` & \`abortSignal\`.`,
      codeSnippet: `// Transform strips markdown fences before is-json runs
const transform = (output: string) => output.replace(/^\`\`\`json\\n?|\\n?\`\`\`$/g, "").trim();`,
    },
    {
      slug: "pf-p2-ch4-caching-concurrency-controls",
      title: "4. Caching, Concurrency & Execution Controls (Intermediate to Advanced)",
      orderIndex: 11,
      isPublished: true,
      contentMd: `### Programmatic Cache, \`evaluateOptions\` & Environment Scoping
- **Programmatic Cache:** \`cache.getCache()\`, \`cache.clearCache()\`, \`cache.fetchWithCache()\`, and isolated namespaces via \`cache.withCacheNamespace("v1", ...)\`.
- **Runtime Controls:** Tune \`maxConcurrency\`, \`repeat\`, \`delay\`, \`timeoutMs\`, and \`maxEvalTimeMs\`.
- **Environment Scoping:** The Node API scopes \`.env\` to the invocation; never embed secrets into \`config.env\` templates so they are never serialized into exported result JSON.`,
      codeSnippet: `// Run with strict concurrency, timeout & non-determinism repeat controls
const options = { maxConcurrency: 4, repeat: 3, delay: 200, timeoutMs: 15_000, maxEvalTimeMs: 120_000 };`,
    },
    {
      slug: "pf-p2-ch5-extensions-tracing-agentic-workflows",
      title: "5. Extensions, Tracing & Agentic Workflows (Advanced)",
      orderIndex: 12,
      isPublished: true,
      contentMd: `### Lifecycle Extensions, Multi-Stage Providers & OpenTelemetry
- **Lifecycle Hooks (\`extensions\`):** Implement \`beforeAll\`, \`afterAll\`, \`beforeEach\`, and \`afterEach\` in JS/TS to seed PostgreSQL, manage auth sessions, or persist telemetry.
- **Dynamic & Multi-Stage Providers:** Wrap TypeScript agent frameworks, multi-turn loops, or 2-stage RAG pipelines inside a custom \`ApiProvider\`.
- **OpenTelemetry Tracing (\`tracing\`):** Capture spans, latency, and intermediate tool calls for agent evaluations.`,
      codeSnippet: `export async function extensionHook(hookName: string, context: Record<string, unknown>) {
  if (hookName === "beforeAll") console.log("Seeding test fixtures...");
  if (hookName === "afterAll") console.log("Cleaning up test fixtures...");
}`,
    },
    {
      slug: "pf-p2-ch6-guardrails-redteam-cicd",
      title: "6. Security Guardrails, Red Teaming & CI/CD Integration (Advanced)",
      orderIndex: 13,
      isPublished: true,
      contentMd: `### Programmatic Guardrails, Multimodal Red Teaming & Vitest/Playwright CI Gates
- Invoke Promptfoo security guardrails (PII, harm, moderation) and adversarial red-team suites directly from TypeScript pipelines.
- **Multimodal Red Teaming:** Forward generated image/audio/video payloads in \`context.vars[redteam.injectVar]\` (base64, data URL, or URL) inside custom providers.
- **CI Gates:** Embed \`evaluate()\` in Vitest/Jest/Playwright CI, attach \`tags\` & \`metadata\`, write viewer results via \`writeLatestResults\`, and fail builds when assertion or \`derivedMetrics\` thresholds drop.`,
      codeSnippet: `// Fail CI build inside Vitest/Playwright when any evaluation fails
// expect(summary.stats.failures).toBe(0);`,
      quiz: {
        title: "TypeScript-based AI Evaluation (Promptfoo) Mastery Check",
        questions: [
          {
            question: "What is the exact transform execution order in Promptfoo?",
            options: [
              "Individual Test Case → defaultTest → Provider",
              "Provider Transform → defaultTest Transform → Individual Test Case Transform",
              "Only Provider Transform runs",
              "Transforms run after assertions",
            ],
            correctIndex: 1,
            explanation: "Promptfoo runs Provider Transform first, then defaultTest Transform, then Individual Test Case Transform.",
          },
          {
            question: "How do you isolate disk cache entries across two prompt experiments programmatically in Promptfoo?",
            options: [
              "Use `cache.withCacheNamespace('v1', ...)`",
              "Delete `package-lock.json`",
              "Disable TypeScript strict mode",
              "Hardcode secrets in `config.env`",
            ],
            correctIndex: 0,
            explanation: "`cache.withCacheNamespace()` isolates cached responses cleanly by experiment namespace.",
          },
        ],
      },
    },
  ],
};
