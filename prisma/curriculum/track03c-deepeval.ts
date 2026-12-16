import type { SeedTrack } from "./types";

export const track03cDeepEval: SeedTrack = {
  slug: "ai-evaluation-deepeval",
  title: "Python-based AI Evaluation Tool: DeepEval",
  description:
    "Complete 7-chapter DeepEval syllabus for unit-testing LLMs, RAG pipelines & agents in Python/Pytest with 4–5 practical examples per chapter.",
  orderIndex: 13,
  isPublished: true,
  lessons: [
    {
      slug: "deepeval-ch1-core-architecture-fundamentals",
      title: "1. Core Architecture & Fundamentals (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Pytest LLM Unit Testing, Test Cases, Evaluation Scopes & Metric Mechanics
- Use \`assert_test()\` inside standard Pytest files and run via \`deepeval test run\`.
- Capture \`LLMTestCase\` / \`ConversationalTestCase\`, choose **End-to-End vs. Component-Level vs. Trajectory-Based** scopes, and tune \`threshold\`, \`strict_mode\`, \`verbose_mode\`, and \`flaky\`.

### Practical Examples (4 Core DeepEval Patterns)
1. **Example 1 — Single-Turn \`LLMTestCase\` with \`AnswerRelevancyMetric\`.**
2. **Example 2 — Binary Pass/Fail Enforcement with \`strict_mode=True\`.**
3. **Example 3 — Debugging Judge Reasoning with \`verbose_mode=True\`.**
4. **Example 4 — Multi-Turn \`ConversationalTestCase\` Setup.**`,
      codeSnippet: `from deepeval import assert_test
from deepeval.test_case import LLMTestCase
from deepeval.metrics import AnswerRelevancyMetric

def test_browser_context_answer():
    case = LLMTestCase(input="How does Playwright isolate tests?", actual_output="Each test uses an isolated BrowserContext.")
    assert_test(case, [AnswerRelevancyMetric(threshold=0.8, verbose_mode=True)])`,
    },
    {
      slug: "deepeval-ch2-core-builtin-metrics",
      title: "2. Core Built-in Metrics (Basics to Intermediate)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### RAG Retriever vs. Generator, Multi-Turn, Safety & Referenceless Metrics
- **Retriever:** \`ContextualPrecision\`, \`ContextualRecall\`, \`ContextualRelevancy\`.
- **Generator:** \`Faithfulness\`, \`AnswerRelevancy\`, \`Hallucination\`.
- **Multi-Turn & Safety:** \`KnowledgeRetention\`, \`RoleAdherence\`, \`ConversationCompleteness\`, \`Bias\`, \`Toxicity\`, \`PIILeakage\`, JSON compliance.

### Practical Examples (4 Built-In Metric Suites)
1. **Example 1 — Separating Retriever Bugs (\`ContextualRecall\`) from Generator Hallucinations (\`Faithfulness\`).**
2. **Example 2 — Zero-Tolerance \`PIILeakageMetric(threshold=0.0, strict_mode=True)\`.**
3. **Example 3 — Chatbot \`RoleAdherence\` & \`KnowledgeRetention\` Check.**
4. **Example 4 — Referenceless Production Monitoring Without \`expected_output\`.**`,
      codeSnippet: `from deepeval.metrics import FaithfulnessMetric, ContextualRecallMetric, PIILeakageMetric
metrics = [FaithfulnessMetric(threshold=0.85), ContextualRecallMetric(threshold=0.8), PIILeakageMetric(threshold=0.0, strict_mode=True)]`,
    },
    {
      slug: "deepeval-ch3-custom-metrics-llm-judge",
      title: "3. Custom Metrics & LLM-as-a-Judge (Intermediate)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### G-Eval, DAG Metrics, \`BaseMetric\` & Custom Judge Models (\`DeepEvalBaseLLM\`)
Define plain-English rubrics with \`GEval\`, build deterministic + LLM decision trees with \`DAGMetric\`, subclass \`BaseMetric\` for zero-cost regex/JSON rules, and swap judge models (Ollama, Gemini, Azure, Bedrock) via \`DeepEvalBaseLLM\`.

### Practical Examples (4 Custom Judge Patterns)
1. **Example 1 — Plain-English Fresher-Clarity Rubric with \`GEval\`.**
2. **Example 2 — \`DAGMetric\`: Check Valid JSON First → Grade Tone Only If Valid.**
3. **Example 3 — Zero-Cost Deterministic \`BaseMetric\` Checking Required Citation Format.**
4. **Example 4 — Local Ollama / Gemini Judge via \`DeepEvalBaseLLM\`.**`,
      codeSnippet: `from deepeval.metrics import GEval
from deepeval.test_case import LLMTestCaseParams
clarity = GEval(
    name="Fresher Clarity",
    criteria="Explains the QA concept clearly in under 3 sentences with a concrete example.",
    evaluation_params=[LLMTestCaseParams.INPUT, LLMTestCaseParams.ACTUAL_OUTPUT],
    threshold=0.8,
)`,
    },
    {
      slug: "deepeval-ch4-datasets-goldens-synthesizer",
      title: "4. Datasets, Goldens & Synthetic Data (Intermediate)",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### \`Golden\`, \`EvaluationDataset\`, Data Loading & \`Synthesizer\`
Decouple static \`Golden\` inputs from runtime \`LLMTestCase\` outputs, load datasets from JSON/CSV/Hugging Face, and synthesize realistic multi-context/reasoning Goldens from raw docs when labeled data is scarce.

### Practical Examples (4 Dataset & Synthesizer Patterns)
1. **Example 1 — Generating Goldens from Markdown Docs via \`Synthesizer\`.**
2. **Example 2 — Loading \`EvaluationDataset\` from JSON & Iterating in Pytest.**
3. **Example 3 — Reusing the Same Golden Set Across Gemini vs. GPT-4o.**
4. **Example 4 — Applying Multi-Context & Reasoning Evolution Filters.**`,
      codeSnippet: `from deepeval.synthesizer import Synthesizer
goldens = Synthesizer().generate_goldens_from_docs(document_paths=["docs/REVISION-GUIDE-SEED-SOURCE.md"], max_goldens_per_context=2)`,
    },
    {
      slug: "deepeval-ch5-agentic-multimodal-modern-evals",
      title: "5. Agentic, Multimodal & Modern Evals (Intermediate to Advanced)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### \`@observe\` Tracing, Agentic Trajectory Metrics, Simulation, Voice & MCP Evals
Instrument agents with \`@observe\`, score \`TaskCompletion\` and tool-call correctness, run simulated user personas, and evaluate multimodal/voice/MCP clients.

### Practical Examples (4 Agentic & Modern Eval Patterns)
1. **Example 1 — Capturing Agent Tool Spans with \`@observe(type="agent")\`.**
2. **Example 2 — Asserting \`ToolCorrectnessMetric\` on Expected Tool Arguments.**
3. **Example 3 — Stress-Testing a Support Bot with Simulated User Personas.**
4. **Example 4 — Evaluating MCP Client Tool Selection Accuracy.**`,
      codeSnippet: `from deepeval.tracing import observe
@observe(type="agent")
def triage_agent(ci_log: str) -> str:
    return "Classified as LOCATOR_DRIFT"`,
    },
    {
      slug: "deepeval-ch6-llm-red-teaming-ai-security",
      title: "6. LLM Red Teaming & AI Security (Advanced)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### \`red_team()\`, 40+ Vulnerabilities, Governance Frameworks & YAML Suites
Automate adversarial testing across OWASP Top 10 for LLMs (2025), OWASP Top 10 for Agents (2026), NIST AI RMF, MITRE ATLAS, EU AI Act, ISO/IEC 42001, and run reusable YAML suites in CI via \`deepeval red-team config.yaml\`.

### Practical Examples (4 Red Teaming Workflows)
1. **Example 1 — Probing \`PIILeakage\` & \`PromptLeakage\` via \`red_team()\`.**
2. **Example 2 — Enabling ROT13, Jailbreak & Prompt Injection Attack Weights.**
3. **Example 3 — Running an OWASP LLM Top 10 Compliance Scan.**
4. **Example 4 — Version-Controlled \`config.yaml\` Red-Team CI Gate.**`,
      codeSnippet: `# Run YAML-driven adversarial security suite in CI
deepeval red-team config.yaml`,
    },
    {
      slug: "deepeval-ch7-cicd-observability-scaling",
      title: "7. CI/CD, Observability & Scaling (Advanced)",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### CI/CD Regression Gating, Optimization Flags & Confident AI Feedback Loops
Block PR merges on metric regressions, keep judge costs low with \`-n 4\` (parallelism), \`-c\` (caching), and \`-i\` (ignore non-critical errors), and turn failing production traces into regression Goldens via Confident AI.

### Practical Examples (4 CI Scaling Patterns)
1. **Example 1 — Parallel Cached CI Command (\`deepeval test run -n 4 -c\`).**
2. **Example 2 — Triggering Evals Only on \`prompts/**\` & \`src/ai/**\` PR Changes.**
3. **Example 3 — Syncing Experiment Runs to Confident AI for Model Comparison.**
4. **Example 4 — Promoting a Production Hallucination Trace into a Regression Test.**`,
      codeSnippet: `deepeval test run tests/evals/ -n 4 -c`,
    },
  ],
};
