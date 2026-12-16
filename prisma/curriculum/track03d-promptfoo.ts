import type { SeedTrack } from "./types";

export const track03dPromptfoo: SeedTrack = {
  slug: "ai-evaluation-promptfoo",
  title: "TypeScript-based AI Evaluation Tool: Promptfoo",
  description:
    "Complete 2-part Promptfoo syllabus — Part 1: Declarative YAML & CLI Evaluation (7 chapters) and Part 2: Programmatic Node.js / TypeScript API (6 chapters) — with 4–5 practical examples per chapter.",
  orderIndex: 14,
  isPublished: true,
  lessons: [
    {
      slug: "pf-p1-ch1-core-architecture-declarative-setup",
      title: "1. Core Architecture & Declarative Setup (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### YAML-First Matrix Evaluation & Developer QoL
Evaluate the cartesian product of **prompts × providers × tests** via \`promptfooconfig.yaml\`, inspect side-by-side results in \`promptfoo view\`, and use local caching, \`--no-cache\`, \`--watch\`, and \`--repeat\`.

### Practical Examples (4 Declarative CLI Patterns)
1. **Example 1 — 2 Prompts × 2 Providers Side-by-Side Comparison Matrix.**
2. **Example 2 — Measuring Non-Determinism with \`--repeat 5\`.**
3. **Example 3 — Live Prompt Iteration with \`promptfoo eval --watch\`.**
4. **Example 4 — Clearing Disk Cache with \`promptfoo cache clear\`.**`,
      codeSnippet: `prompts: ["Explain {{topic}} simply for a QA fresher."]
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
      contentMd: `### Built-in Models, Custom HTTP/Agent Targets & Rate Controls
Compare OpenAI, Anthropic, Google, Azure, Hugging Face, and Ollama models, or point Promptfoo at your own HTTP API / LangGraph / CrewAI endpoint with \`temperature\`, \`delay\`, and \`--max-concurrency\`.

### Practical Examples (4 Provider Configs)
1. **Example 1 — Comparing Cloud Gemini vs. Local Ollama Model.**
2. **Example 2 — Targeting Your Own Next.js \`POST /api/ai/rag\` Endpoint.**
3. **Example 3 — Pinning \`temperature: 0\` & \`max_tokens: 512\`.**
4. **Example 4 — Avoiding 429 Rate Limits with \`delay: 250\` & \`--max-concurrency 4\`.**`,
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
      contentMd: `### Deterministic, Model-Graded, SLA, Custom Code & Weighted Assertions
Combine zero-cost checks (\`contains\`, \`regex\`, \`is-json\`), LLM judges (\`llm-rubric\`, \`factuality\`, \`answer-relevance\`), SLAs (\`latency\`, \`cost\`), custom \`javascript\` graders, and \`weight\` / \`threshold\`.

### Practical Examples (5 Layered Assertion Examples)
1. **Example 1 — Strict \`is-json\` Contract Check with Weight 2.**
2. **Example 2 — Latency (< 2500ms) & Cost (< \$0.01) SLA Assertions.**
3. **Example 3 — Inline \`javascript\` Business-Rule Grader.**
4. **Example 4 — Semantic \`llm-rubric\` Groundedness Check.**
5. **Example 5 — Embedding Cosine Similarity (\`similar\`) Against Golden Answer.**`,
      codeSnippet: `assert:
  - { type: is-json, weight: 2 }
  - { type: latency, threshold: 2500 }
  - { type: llm-rubric, value: "Accurate and grounded without invented APIs." }`,
    },
    {
      slug: "pf-p1-ch4-datasets-prompts-organization",
      title: "4. Datasets, Prompts & Test Organization (Intermediate)",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### External CSV/JSONL Datasets, Prompt Versioning & RAG Evals
Load \`vars\` from \`file://tests.csv\` or \`file://tests.jsonl\`, version prompt files in Git, and evaluate multi-step RAG chains for hallucination rates.

### Practical Examples (4 Organization Patterns)
1. **Example 1 — Loading 50 Test Cases from \`file://datasets/rag-cases.csv\`.**
2. **Example 2 — Comparing \`prompts/v1.txt\` vs. \`prompts/v2.txt\` in One Run.**
3. **Example 3 — Evaluating RAG \`context-faithfulness\` Against Retrieved Chunks.**
4. **Example 4 — Sharing \`defaultTest\` Assertions Across All Rows.**`,
      codeSnippet: `prompts: [file://prompts/v1.txt, file://prompts/v2.txt]
tests: file://datasets/rag-cases.csv`,
    },
    {
      slug: "pf-p1-ch5-agentic-trace-multimodal-evals",
      title: "5. Agentic, Trace-Based & Multimodal Evals (Intermediate to Advanced)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### OpenTelemetry Spans, Specialized Workflows & Guardrail Benchmarking
Assert on tool-call order and per-step latency via OpenTelemetry spans, test Text-to-SQL / coding / voice / multimodal outputs, and measure guardrail catch rates vs. false-positive rates.

### Practical Examples (4 Advanced Eval Patterns)
1. **Example 1 — Enabling Local OTLP Trace Receiver on Port 4318.**
2. **Example 2 — Asserting Agent Called \`search_docs\` Before \`generate_spec\`.**
3. **Example 3 — Measuring Text-to-SQL Execution Accuracy.**
4. **Example 4 — Benchmarking Guardrail True-Positive vs. False-Positive Rate.**`,
      codeSnippet: `tracing:
  enabled: true
  otlp: { http: { enabled: true, port: 4318 } }`,
    },
    {
      slug: "pf-p1-ch6-automated-red-teaming-security",
      title: "6. Automated Red Teaming & AI Security (Advanced)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### \`promptfoo redteam\`, Plugins, Strategies & OWASP Compliance
Generate tailored adversarial probes (\`prompt-injection\`, \`jailbreak\`, \`pii-leak\`, \`contracts\`) with \`jailbreak:meta\` / \`jailbreak:composite\` strategies, custom \`graderExamples\`, and OWASP LLM/RAG/MCP compliance reports.

### Practical Examples (4 Red-Team Configs)
1. **Example 1 — Scaffolding a Suite via \`npx promptfoo redteam init\`.**
2. **Example 2 — Combining \`pii:direct\` + \`prompt-extraction\` with \`base64\` Strategy.**
3. **Example 3 — Domain-Specific \`testGenerationInstructions\` for Finance/Healthcare.**
4. **Example 4 — Mapping Findings to OWASP LLM & MCP Security Categories.**`,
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
      contentMd: `### Pipeline Gating, Tagged Artifacts & Enterprise Secret Stripping
Gate PRs with \`--fail-on-error\`, export JSON/HTML/JUnit artifacts tagged with \`git.sha\`, and strip sensitive payloads using \`PROMPTFOO_STRIP_RESPONSE_OUTPUT\` & \`PROMPTFOO_STRIP_TEST_VARS\`.

### Practical Examples (4 CI Governance Patterns)
1. **Example 1 — Running Promptfoo in GitHub Actions with \`--ci\` & JUnit XML.**
2. **Example 2 — Tagging Every Run with \`--tag git.sha=$GITHUB_SHA\`.**
3. **Example 3 — Stripping PII from Stored CI Artifacts via Env Vars.**
4. **Example 4 — Enforcing Minimum 95% Pass-Rate Gate in CI.**`,
      codeSnippet: `PROMPTFOO_STRIP_RESPONSE_OUTPUT=true npx promptfoo@latest eval \\
  --output eval-results.json --junit junit.xml --tag git.sha=$GITHUB_SHA`,
    },
    {
      slug: "pf-p2-ch1-programmatic-nodejs-ts-api",
      title: "1. Programmatic Node.js / TypeScript API (Basics)",
      orderIndex: 8,
      isPublished: true,
      contentMd: `### \`promptfoo.evaluate()\`, Typed Configs, Native Hooks & Provider Loaders
Run Promptfoo inside Vitest, Jest, or Playwright via \`evaluate()\`, author typed \`TestSuite / TestCase / EvaluateOptions\`, pass native TS functions into \`transform / transformVars / contextTransform\`, and resolve providers with \`loadApiProviders\` + \`cleanup?.()\` in \`finally\`.

### Practical Examples (4 Programmatic SDK Patterns)
1. **Example 1 — Running \`promptfoo.evaluate()\` Inside a Vitest Spec.**
2. **Example 2 — Passing a Native TypeScript \`transform\` Function.**
3. **Example 3 — Loading Multiple Providers with \`loadApiProviders()\` + \`finally { cleanup?.() }\`.**
4. **Example 4 — Asserting \`summary.stats.failures === 0\` in CI.**`,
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
      contentMd: `### \`ApiProvider\`, Rich \`ProviderResponse\`, Pricing & Monorepo Compatibility
Implement \`id()\` and \`callApi()\`, return \`output\`, \`prompt\`, \`metadata\`, \`error\`, and guardrail flags, compute exact cost with \`getModelPricing()\`, and keep Node.js \`.ts\` loading clean from Vite/Next.js bundler-only globals.

### Practical Examples (4 Custom Provider Patterns)
1. **Example 1 — Wrapping Your Next.js \`/api/ai/rag\` Route in \`ApiProvider\`.**
2. **Example 2 — Returning Dynamic \`prompt\` & \`metadata.retrievedChunks\` in \`ProviderResponse\`.**
3. **Example 3 — Computing Exact USD Cost via \`getModelPricing()\`.**
4. **Example 4 — Pre-Compiling Monorepo Providers That Depend on Bundler Aliases.**`,
      codeSnippet: `import type { ApiProvider, ProviderOptions, ProviderResponse } from "promptfoo";
export class NextGenQeProvider implements ApiProvider {
  constructor(private options: ProviderOptions) {}
  id() { return "nextgen-qe-rag"; }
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
      contentMd: `### Transform Pipeline Order, \`derivedMetrics\` & Custom Grader Providers
- **Order:** \`Provider Transform → defaultTest Transform → Individual Test Case Transform\` + \`contextTransform\`.
- Compute composite \`derivedMetrics\` and implement \`getImageInputFormat()\`, \`hasWebSearchCapability()\`, and \`callEmbeddingApi()\` with \`abortSignal\`.

### Practical Examples (4 Transform & Grader Patterns)
1. **Example 1 — Stripping \`\\\`\\\`\\\`json\` Fences Before \`is-json\` Assertion.**
2. **Example 2 — Extracting RAG Context via \`contextTransform\` for Faithfulness Checks.**
3. **Example 3 — Computing a Composite \`derivedMetrics\` Pass Score.**
4. **Example 4 — Custom Multimodal Image Grader Implementing \`getImageInputFormat()\`.**`,
      codeSnippet: `const stripFences = (output: string) => output.replace(/^\`\`\`json\\n?|\\n?\`\`\`$/g, "").trim();`,
    },
    {
      slug: "pf-p2-ch4-caching-concurrency-controls",
      title: "4. Caching, Concurrency & Execution Controls (Intermediate to Advanced)",
      orderIndex: 11,
      isPublished: true,
      contentMd: `### Programmatic Cache Namespaces, \`evaluateOptions\` & Env Scoping
Use \`cache.getCache()\`, \`cache.clearCache()\`, \`cache.fetchWithCache()\`, and \`cache.withCacheNamespace("v1", ...)\`; tune \`maxConcurrency\`, \`repeat\`, \`delay\`, \`timeoutMs\`, \`maxEvalTimeMs\`; and keep secrets out of \`config.env\`.

### Practical Examples (4 Caching & Control Patterns)
1. **Example 1 — Isolating A/B Experiments with \`cache.withCacheNamespace("prompt-v2", ...)\`.**
2. **Example 2 — Enforcing Suite Cap with \`maxEvalTimeMs: 120_000\`.**
3. **Example 3 — Checking Flakiness with \`repeat: 3\` & \`delay: 200\`.**
4. **Example 4 — Keeping Secrets Scoped to Invocation \`.env\` (Never Serialized).**`,
      codeSnippet: `const evaluateOptions = { maxConcurrency: 4, repeat: 3, delay: 200, timeoutMs: 15_000, maxEvalTimeMs: 120_000 };`,
    },
    {
      slug: "pf-p2-ch5-extensions-tracing-agentic-workflows",
      title: "5. Extensions, Tracing & Agentic Workflows (Advanced)",
      orderIndex: 12,
      isPublished: true,
      contentMd: `### Lifecycle Extensions, Multi-Stage Providers & OpenTelemetry Tracing
Use \`beforeAll / afterAll / beforeEach / afterEach\` extensions for DB seeding/auth, wrap multi-turn/2-stage RAG agents in \`ApiProvider\`, and enable OpenTelemetry \`tracing\`.

### Practical Examples (4 Extension & Tracing Patterns)
1. **Example 1 — Seeding & Cleaning PostgreSQL in \`beforeAll\` / \`afterAll\` Extensions.**
2. **Example 2 — Two-Stage Retriever → Generator \`ApiProvider\`.**
3. **Example 3 — Multi-Turn Conversation Loop Inside Custom Provider.**
4. **Example 4 — Capturing OpenTelemetry Spans for Agent Latency Audits.**`,
      codeSnippet: `export async function extensionHook(hookName: string) {
  if (hookName === "beforeAll") console.log("Seeding PostgreSQL eval fixtures...");
  if (hookName === "afterAll") console.log("Cleaning up eval fixtures...");
}`,
    },
    {
      slug: "pf-p2-ch6-guardrails-redteam-cicd",
      title: "6. Security Guardrails, Red Teaming & CI/CD Integration (Advanced)",
      orderIndex: 13,
      isPublished: true,
      contentMd: `### Programmatic Guardrails, Multimodal Red Teaming & Vitest/Playwright CI Gates
Invoke PII/harm/moderation guardrails programmatically, forward multimodal red-team payloads via \`context.vars[redteam.injectVar]\`, write viewer results via \`writeLatestResults\`, and fail CI when thresholds drop.

### Practical Examples (4 Programmatic Security & CI Patterns)
1. **Example 1 — Embedding \`promptfoo.evaluate()\` Inside a Playwright CI Spec.**
2. **Example 2 — Forwarding Base64 Multimodal Red-Team Payloads in \`ApiProvider\`.**
3. **Example 3 — Tagging Programmatic Runs with \`tags\` & \`metadata\`.**
4. **Example 4 — Saving Results to Local Viewer with \`writeLatestResults: true\`.**`,
      codeSnippet: `// Vitest / Playwright CI assertion:
// expect(summary.stats.failures).toBe(0);`,
    },
  ],
};
