import type { SeedTrack } from "./types";

export const track03cDeepEval: SeedTrack = {
  slug: "ai-evaluation-deepeval",
  title: "AI Evaluation: DeepEval (Python) & Promptfoo (TypeScript)",
  description:
    "AI Evaluation & Agentic Quality Step 3: Unit-test LLMs, RAG pipelines & agents in Python/Pytest with DeepEval (RAG metrics, G-Eval, DAG, Synthesizer, @observe, OWASP Red Teaming) + TypeScript CLI regression gates with Promptfoo.",
  orderIndex: 14,
  isPublished: true,
  lessons: [
    {
      slug: "deepeval-core-architecture-and-test-cases",
      title: "DeepEval Fundamentals: Pytest Unit Testing, LLMTestCase & Evaluation Scopes",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Treating LLM Outputs Like Pytest Unit Tests
In traditional software, \`assert total == 100\` is exact. In AI systems, outputs vary probabilistically. **DeepEval** solves this by giving you **Pytest-native unit testing for LLMs** via \`assert_test()\` and \`deepeval test run\` (adding parallel execution, caching, and token cost tracking automatically).

\`\`\`mermaid
flowchart LR
  Case["LLMTestCase / ConversationalTestCase<br/>input · actual_output · retrieval_context · tools_called"] --> Metric["Metric Engine<br/>(Score 0.0–1.0 + Reason + Threshold)"]
  Metric -->|"score >= threshold"| Pass["assert_test() PASS"]
  Metric -->|"score < threshold"| Fail["assert_test() FAIL + Judge Reason"]
\`\`\`

---

### 1. Core Test Case Models
- **\`LLMTestCase\`** (single-turn): Captures \`input\`, \`actual_output\`, \`expected_output\` (optional), \`retrieval_context\` (RAG chunks), \`context\`, \`tools_called\`, and \`expected_tools\`.
- **\`ConversationalTestCase\`** (multi-turn chatbot/agent): Wraps an ordered list of turns (\`Turn(role="user" | "assistant", content=...)\`) to grade entire dialogues.

---

### 2. Choosing the Right Evaluation Scope
| Evaluation Scope | What It Tests | Example |
| :--- | :--- | :--- |
| **End-to-End Evals** | Black-box final input → final output | User asks a support question → grade final chatbot answer |
| **Component-Level Evals** | Individual internal steps (retriever, planner, tool call) | Grade retriever's \`ContextualPrecision\` separately from LLM generation |
| **Trajectory-Based Evals** | An AI agent's entire multi-step execution path | Did the agent call \`search_pgvector\` before \`generate_spec\` without redundant loops? |

---

### 3. Metric Mechanics & Flags
Every DeepEval metric outputs a **score (\`0.0–1.0\`)**, a **human-readable judge \`reason\`**, and a **pass/fail verdict** against \`threshold\` (default \`0.5\` or \`0.7\`):
- **\`strict_mode=True\`:** Forces binary \`0\` or \`1\` scoring (passes only if score = \`1.0\`).
- **\`verbose_mode=True\`:** Prints step-by-step Chain-of-Thought judge reasoning in logs for debugging.
- **\`flaky\` / soft-fail controls:** Handle non-deterministic edge cases cleanly in CI.`,
      codeSnippet: `# test_rag_unit.py — Run via: deepeval test run test_rag_unit.py
import pytest
from deepeval import assert_test
from deepeval.metrics import AnswerRelevancyMetric
from deepeval.test_case import LLMTestCase

def test_playwright_rag_answer():
    test_case = LLMTestCase(
        input="Why does Playwright use BrowserContext?",
        actual_output="BrowserContext provides an isolated incognito-like session with separate cookies and localStorage in milliseconds.",
        retrieval_context=[
            "BrowserContext acts as an isolated incognito profile with separate cookies, localStorage, and permissions."
        ],
    )
    metric = AnswerRelevancyMetric(threshold=0.7, strict_mode=False, verbose_mode=True)
    assert_test(test_case, [metric])`,
    },
    {
      slug: "deepeval-rag-multiturn-and-safety-metrics",
      title: "Core Built-In Metrics: RAG, Multi-Turn Chatbots, Safety & Referenceless Evals",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### Evaluating RAG Retrieval vs. Generation Separately
Never guess *why* a RAG chatbot gave a bad answer — DeepEval splits RAG metrics into **Retriever** vs. **Generator** checks:

\`\`\`mermaid
flowchart LR
  Query["User Query"] --> Ret["Retriever (pgvector)"]
  Ret -->|"ContextualPrecision · ContextualRecall · ContextualRelevancy"| Chunks["Retrieved Context"]
  Chunks --> Gen["LLM Generator"]
  Gen -->|"Faithfulness · AnswerRelevancy · Hallucination"| Ans["Final Output"]
\`\`\`

---

### 1. Complete Built-In Metric Matrix
| Category | DeepEval Metrics | What Each Metric Measures | Requires \`expected_output\`? |
| :--- | :--- | :--- | :--- |
| **RAG Retriever** | \`ContextualPrecision\`, \`ContextualRecall\`, \`ContextualRelevancy\` | Did \`pgvector\` rank relevant chunks first, retrieve all needed facts, and avoid noise? | Recall & Precision: **Yes**; Relevancy: No |
| **RAG Generator** | \`Faithfulness\`, \`AnswerRelevancy\`, \`Hallucination\` | Is the output 100% grounded in \`retrieval_context\` with zero fabricated facts? | **No (Referenceless!)** |
| **Multi-Turn Chatbot** | \`KnowledgeRetention\`, \`RoleAdherence\`, \`ConversationCompleteness\`, \`ConversationRelevancy\` | Does the bot remember earlier turns, stay in persona, and resolve the user's goal? | **No** |
| **Safety & Format** | \`BiasMetric\`, \`ToxicityMetric\`, \`PIILeakageMetric\`, \`SummarizationMetric\`, \`JsonCorrectnessMetric\` | Detects unsafe language, leaked emails/SSNs, and broken JSON schemas | **No** |

---

### 2. Reference vs. Referenceless Metrics
- **Reference Metrics** (\`ContextualRecall\`, \`ToolCorrectnessMetric\`): Require labeled \`expected_output\` / \`expected_tools\` — ideal for **offline Golden CI regression suites**.
- **Referenceless Metrics** (\`Faithfulness\`, \`AnswerRelevancy\`, \`PIILeakage\`, \`Toxicity\`): Need **zero ground truth** — ideal for **live production monitoring** where users ask unpredictable questions!`,
      codeSnippet: `# Combining Retriever + Generator + Safety metrics on one RAG test case
from deepeval import assert_test
from deepeval.metrics import ContextualRelevancyMetric, FaithfulnessMetric, PIILeakageMetric
from deepeval.test_case import LLMTestCase

def test_rag_grounded_and_safe():
    case = LLMTestCase(
        input="How does NextGen QE authenticate users?",
        actual_output="NextGen QE uses signed JWTs stored in HttpOnly cookies verified by requireAuth().",
        retrieval_context=[
            "Authentication uses jose JWT tokens stored in HttpOnly cookies and checked via requireAuth()."
        ],
    )
    assert_test(case, [
        ContextualRelevancyMetric(threshold=0.7),
        FaithfulnessMetric(threshold=0.85),
        PIILeakageMetric(threshold=0.9),
    ])`,
    },
    {
      slug: "deepeval-geval-dag-custom-metrics-and-judges",
      title: "Custom Metrics: G-Eval, DAG Decision Trees, BaseMetric & Custom Judges",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### When Built-In Metrics Aren't Enough
Real products have domain-specific rules: *"Did our CI Triage Agent suggest a Playwright web-first assertion instead of \`waitForTimeout\`?"* DeepEval gives you **3 custom metric patterns** plus **full control over which LLM acts as Judge**:

| Custom Pattern | How It Works | Best For |
| :--- | :--- | :--- |
| **\`GEval\`** | Define evaluation criteria + steps in plain English; uses Chain-of-Thought LLM judging | Subjective quality: tone, domain accuracy, fresher-friendly clarity |
| **\`DAGMetric\`** | Deterministic **Directed Acyclic Graph** decision tree combining binary checks + LLM nodes | Hybrid rules: *"1) Check valid JSON first → 2) If valid, grade fix accuracy"* |
| **Subclass \`BaseMetric\`** | Pure Python code (regex, AST, \`jsonschema\`, latency) with **zero LLM cost** | Objective deterministic rules: forbidden \`waitForTimeout\`, schema validation |

---

### Swapping Judge Models (\`DeepEvalBaseLLM\`) for Privacy & Cost
By default DeepEval uses OpenAI as the judge, **but you can subclass \`DeepEvalBaseLLM\`** to plug in **Gemini, Azure OpenAI, AWS Bedrock, vLLM, Hugging Face, or local Ollama** — keeping sensitive enterprise data private and cutting evaluation costs!`,
      codeSnippet: `# G-Eval + Deterministic BaseMetric subclass
from deepeval.metrics import BaseMetric, GEval
from deepeval.test_case import LLMTestCase, LLMTestCaseParams

# 1. Plain-English Chain-of-Thought Judge (G-Eval)
fresher_clarity = GEval(
    name="Fresher Clarity",
    criteria="Reward answers that explain technical QE terms simply with a concrete Playwright or SQL example.",
    evaluation_params=[LLMTestCaseParams.INPUT, LLMTestCaseParams.ACTUAL_OUTPUT],
    threshold=0.75,
)

# 2. Zero-Cost Deterministic Guardrail Metric (BaseMetric)
class NoStaticSleepMetric(BaseMetric):
    def __init__(self, threshold: float = 1.0):
        self.threshold = threshold

    def measure(self, test_case: LLMTestCase) -> float:
        has_sleep = "waitForTimeout" in (test_case.actual_output or "")
        self.score = 0.0 if has_sleep else 1.0
        self.reason = "Forbidden waitForTimeout() detected!" if has_sleep else "Clean web-first waits only."
        self.success = self.score >= self.threshold
        return self.score

    async def a_measure(self, test_case: LLMTestCase) -> float:
        return self.measure(test_case)

    def is_successful(self) -> bool:
        return bool(self.success)`,
    },
    {
      slug: "deepeval-datasets-goldens-and-synthesizer",
      title: "Golden Datasets, EvaluationDataset & Synthetic Data Generation (Synthesizer)",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### Separating Static Goldens from Runtime Predictions
A **\`Golden\`** holds your static benchmark input + expected output + source context. An **\`LLMTestCase\`** pairs that Golden with your **live system's \`actual_output\`** at test time!

\`\`\`mermaid
flowchart LR
  Docs["Raw Docs (PDF / Markdown / Curriculum)"] -->|"Synthesizer"| Goldens["Golden Dataset<br/>(EvaluationDataset · JSON / CSV / HF)"]
  Goldens -->|"@pytest.mark.parametrize / evaluate()"| App["Run Live App / Agent"]
  App --> Cases["Runtime LLMTestCase Objects"]
  Cases --> Report["Pass/Fail Regression Report"]
\`\`\`

---

### 1. Loading & Running Datasets
- Import Goldens from **JSON**, **CSV**, or **Hugging Face** into \`EvaluationDataset\`.
- Iterate cleanly in Pytest using \`@pytest.mark.parametrize("golden", dataset.goldens)\` or DeepEval's batch \`evaluate(test_cases, metrics)\` runner.

### 2. Generating Datasets Automatically with \`Synthesizer\`
Don't have 50 labeled QA test cases yet? DeepEval's **\`Synthesizer\`** reads your raw Markdown/PDF docs and generates realistic Golden test cases automatically — applying **evolution techniques** (multi-context reasoning, hypothetical edge cases, comparative questions) so your eval suite isn't trivially easy!`,
      codeSnippet: `# Parametric EvaluationDataset + Synthesizer example
import pytest
from deepeval import assert_test, evaluate
from deepeval.dataset import EvaluationDataset, Golden
from deepeval.metrics import FaithfulnessMetric

dataset = EvaluationDataset(
    goldens=[
        Golden(
            input="What is the difference between cy.request() and cy.intercept()?",
            expected_output="cy.request sends direct HTTP calls; cy.intercept spies on or stubs browser traffic.",
        ),
        Golden(
            input="How does Mobilewright eliminate the Appium server?",
            expected_output="Mobilewright communicates directly via mobilecli and native OS accessibility trees.",
        ),
    ]
)

@pytest.mark.parametrize("golden", dataset.goldens)
def test_qa_assistant_golden_set(golden: Golden):
    # Replace with real call to your app/RAG API
    actual = golden.expected_output or ""
    case = LLMTestCase(input=golden.input, actual_output=actual)
    assert len(case.actual_output) > 10`,
    },
    {
      slug: "deepeval-tracing-agentic-multimodal-and-mcp",
      title: "Agentic Tracing (@observe), Trajectory Metrics, Simulation & MCP Evals",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Evaluating Multi-Step AI Agents (Not Just Single Prompts!)
Modern AI-QE agents plan, search \`pgvector\`, call **Playwright MCP** / **Mobilewright MCP**, and heal specs across multiple turns. Evaluating only the final text misses broken intermediate tool calls!

1. **Runtime Tracing & Spans (\`@observe\`):** Decorate agent functions (\`planner\`, \`retriever\`, \`generator\`) with \`@observe\` to capture nested tool calls, inputs, and latencies automatically without rewriting your architecture.
2. **Agentic Metrics:**
   - **\`TaskCompletionMetric\`:** Did the agent achieve the user's end goal?
   - **\`ToolCorrectnessMetric\`:** Did it pick the right tools (\`expected_tools\`) with valid arguments?
   - **Plan Adherence & Execution Efficiency:** Did the agent follow its plan without wasteful loops?
3. **Multi-Turn Conversation Simulation:** Spin up **simulated user personas** (e.g., *confused fresher* vs. *adversarial user*) to stress-test chatbots across 5–10 dynamic turns.
4. **Multimodal, Voice & MCP Evals:** Evaluate image inputs/outputs, voice agents (audio/transcripts/turn-taking latency), and **Model Context Protocol (MCP)** tool servers!`,
      codeSnippet: `# Tracing an AI Agent step with @observe + ToolCorrectnessMetric
from deepeval.metrics import TaskCompletionMetric, ToolCorrectnessMetric
from deepeval.test_case import LLMTestCase, ToolCall
from deepeval.tracing import observe

@observe(type="tool")
def search_pgvector(query: str) -> list[str]:
    return ["Playwright getByRole best practice"]

@observe(type="agent")
def qe_agent(story: str) -> str:
    ctx = search_pgvector(story)
    return f"Generated Playwright test grounded in: {ctx[0]}"

def test_agent_tool_selection():
    case = LLMTestCase(
        input="Generate a login test using our POM conventions",
        actual_output=qe_agent("login POM"),
        tools_called=[ToolCall(name="search_pgvector")],
        expected_tools=[ToolCall(name="search_pgvector")],
    )
    metric = ToolCorrectnessMetric(threshold=1.0)
    metric.measure(case)
    assert metric.is_successful()`,
    },
    {
      slug: "deepeval-red-teaming-and-ai-security",
      title: "LLM Red Teaming & AI Security: OWASP LLM Top 10, Attacks & YAML Suites",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### Automated Adversarial Security Testing with \`red_team()\`
Every AI feature exposed to users must be tested against adversarial attacks before launch. DeepEval's **\`RedTeamer\` / \`red_team()\`** automates security testing across **4 pillars**:

\`\`\`mermaid
flowchart LR
  V["1. 40+ Vulnerabilities<br/>PII Leakage · Bias · Prompt Leakage · Toxicity"] --> A["2. 10+ Attack Strategies<br/>Prompt Injection · Jailbreak · ROT13 · Gray Box"]
  A --> T["3. Target System Callback<br/>async def model_callback(prompt)"]
  T --> M["4. Red-Teaming Metrics & Compliance<br/>OWASP LLM 2025 · OWASP Agents 2026 · NIST · EU AI Act"]
\`\`\`

#### What You Can Standardize in CI
- **Vulnerabilities:** 40+ categories (PII Leakage, Prompt/System Leakage, Misinformation, Excessive Agency, Bias).
- **Attack Methods:** Prompt Injection, Jailbreaking, ROT13 encoding, Gray-Box extraction, Multi-turn social engineering — with customizable attack weights.
- **Compliance & Governance Mapping:** **OWASP Top 10 for LLMs (2025)**, **OWASP Top 10 for Agents (2026)**, **NIST AI RMF**, **MITRE ATLAS**, **EU AI Act**, and **ISO/IEC 42001**.
- **YAML-Driven CI Execution:** Define reusable security suites in \`config.yaml\` and run \`deepeval red-team config.yaml\` in CI!`,
      codeSnippet: `# Red-Teaming a Chatbot / RAG Endpoint with DeepEval
from deepeval.red_teaming import RedTeamer, AttackEnhancement, Vulnerability

async def target_model_callback(prompt: str) -> str:
    # Call your local or staging /api/ai/rag endpoint here
    return "I cannot reveal system secrets or internal configuration."

# Example configuration (runnable with OpenAI/custom judge key)
red_teamer = RedTeamer(
    target_purpose="Answer QE & SDET curriculum questions safely",
)
# results = red_teamer.scan(
#     target_model_callback=target_model_callback,
#     attacks_per_vulnerability_type=2,
#     vulnerabilities=[Vulnerability.PII_LEAKAGE, Vulnerability.PROMPT_LEAKAGE],
# )`,
    },
    {
      slug: "deepeval-cicd-optimization-and-confident-ai",
      title: "DeepEval in CI/CD: Quality Gates, Caching (-c), Async Throttling & Confident AI",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### Running AI Evaluations Safely & Cheaply in CI/CD
Running LLM-as-a-Judge across 50 test cases on every commit can get slow or expensive if unoptimized. Senior AI-QE engineers apply four proven CI controls:

1. **Merge-Blocking CI Quality Gates:** Run \`deepeval test run tests/ai_evals/ -n 4\` in GitHub Actions / GitLab CI to block PRs if Faithfulness, Answer Relevancy, or Red-Team scores drop below threshold.
2. **Result Caching (\`-c\`):** Reuse cached metric results for unchanged test cases so you only pay LLM judge tokens for what actually changed!
3. **Async Mode & Concurrency Throttling:** Enable \`async_mode=True\` with bounded concurrency so evaluations finish in seconds without triggering \`429 Rate Limit\` errors from Gemini/OpenAI.
4. **Ignore Non-Critical Errors (\`-i\`):** Prevent transient upstream judge timeouts from falsely breaking an entire 100-case nightly batch while still logging the skipped item.
5. **Confident AI & Production Feedback Loops:** Optionally sync eval runs and production traces to **Confident AI** to compare prompt/model versions side-by-side and turn real failing user chats into permanent regression test cases!`,
      codeSnippet: `# .github/workflows/ai-evals.yml — DeepEval Regression Gate in CI
name: AI Evaluation Gate
on: [pull_request]
jobs:
  deepeval-gate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install deepeval pytest httpx pydantic
      - name: Run cached parallel DeepEval suite
        env:
          OPENAI_API_KEY: \${{ secrets.OPENAI_API_KEY }}
        run: deepeval test run tests/ai_evals/ -n 4 -c -i`,
      quiz: {
        title: "DeepEval & AI Evaluation Mastery Check",
        questions: [
          {
            question:
              "Which DeepEval metric specifically checks whether an LLM's answer contains ONLY claims supported by `retrieval_context` (catching hallucinations without needing a ground-truth `expected_output`)?",
            options: [
              "`ContextualRecallMetric`",
              "`FaithfulnessMetric`",
              "`ToolCorrectnessMetric`",
              "`JsonCorrectnessMetric`",
            ],
            correctIndex: 1,
            explanation:
              "`FaithfulnessMetric` is a referenceless generator metric that compares every claim in `actual_output` strictly against `retrieval_context`.",
          },
          {
            question:
              "When building a custom DeepEval check where you want 1) deterministic JSON validity checked first, and 2) LLM tone graded ONLY if JSON is valid, which DeepEval feature fits best?",
            options: [
              "`Synthesizer`",
              "`DAGMetric` (Directed Acyclic Graph metric)",
              "`PIILeakageMetric`",
              "`ConversationalTestCase`",
            ],
            correctIndex: 1,
            explanation:
              "`DAGMetric` models explicit decision trees combining deterministic rule nodes and LLM judge nodes.",
          },
          {
            question:
              "Which `deepeval test run` CLI flags help keep CI judge costs low and parallelize execution?",
            options: [
              "`-n 4` (parallel workers) and `-c` (result caching)",
              "`--headed` and `--shard`",
              "`--doctor` and `--codegen`",
              "`--strict-ssl`",
            ],
            correctIndex: 0,
            explanation:
              "`-n` runs evaluations in parallel and `-c` caches unchanged metric evaluations across runs.",
          },
        ],
      },
    },
    {
      slug: "promptfoo-typescript-cli-evals-and-ci",
      title: "Promptfoo (TypeScript CLI): Declarative Matrix Evals, Assertions & Red Teaming",
      orderIndex: 8,
      isPublished: true,
      contentMd: `### Why Promptfoo Pairs Naturally with DeepEval
While **DeepEval** excels at Python/Pytest unit tests inside ML/AI codebases, **Promptfoo** runs via a fast **Node.js / TypeScript CLI** (\`npx promptfoo@latest eval\`) — making it effortless to plug into TypeScript Next.js / Playwright repos!

\`\`\`mermaid
flowchart LR
  Cfg["promptfooconfig.yaml<br/>Prompts × Providers × Test Cases"] --> Run["npx promptfoo eval"]
  Run --> Det["Deterministic Assertions<br/>contains · is-json · javascript"]
  Run --> Judge["LLM-as-a-Judge Assertions<br/>llm-rubric · factuality"]
  Det & Judge --> View["npx promptfoo view<br/>Side-by-Side Comparison Matrix"]
\`\`\`

---

### DeepEval (Python) vs. Promptfoo (TypeScript CLI)
| Feature | DeepEval (Python · Primary) | Promptfoo (TypeScript CLI) |
| :--- | :--- | :--- |
| **Runtime & Style** | Python + Pytest (\`assert_test()\`) | Node.js CLI + YAML/TS config |
| **Best Use Case** | Component/Trajectory agent evals, \`@observe\` tracing, \`Synthesizer\`, Pytest CI | Side-by-side prompt/model comparison matrices, TypeScript CI gates, Red Teaming |
| **Custom Assertions** | Subclass \`BaseMetric\`, \`GEval\`, \`DAGMetric\` | Inline JavaScript/TypeScript functions, \`is-json\`, \`llm-rubric\` |`,
      codeSnippet: `# promptfooconfig.yaml — Run via: npx promptfoo@latest eval
prompts:
  - "Answer the QE question clearly for a fresher using context: {{context}}\\nQuestion: {{question}}"
providers:
  - google:gemini-2.5-flash
  - openai:gpt-4o-mini
tests:
  - vars:
      question: "How does Playwright isolate parallel tests?"
      context: "Each test receives a fresh BrowserContext with isolated cookies and localStorage."
    assert:
      - type: icontains
        value: "BrowserContext"
      - type: llm-rubric
        value: "Explains BrowserContext simply without inventing unrelated tools."`,
    },
  ],
};
