import type { SeedTrack } from "./types";

export const track03cDeepEval: SeedTrack = {
  slug: "ai-evaluation-deepeval",
  title: "Python-based AI Evaluation Tool: DeepEval",
  description:
    "Complete 7-chapter DeepEval syllabus: Core Architecture & Fundamentals, Core Built-in Metrics, Custom Metrics & LLM-as-a-Judge, Datasets/Goldens/Synthesizer, Agentic/Multimodal/MCP Evals, LLM Red Teaming & AI Security, and CI/CD, Observability & Scaling.",
  orderIndex: 13,
  isPublished: true,
  lessons: [
    {
      slug: "deepeval-ch1-core-architecture-fundamentals",
      title: "1. Core Architecture & Fundamentals (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Pytest-Style LLM Unit Testing, Test Cases, Scopes & Metric Mechanics
- **Unit Testing LLMs:** Use \`assert_test()\` inside standard Pytest files and run via **\`deepeval test run\`** (parallelization, caching, and cost tracking out of the box).
- **Test Cases:** \`LLMTestCase\` and \`ConversationalTestCase\` capture \`input\`, \`actual_output\`, \`expected_output\`, \`retrieval_context\`, \`context\`, \`tools_called\`, and \`expected_tools\`.
- **Evaluation Scopes:**
  - **End-to-End Evals:** Black-box final input/output testing.
  - **Component-Level Evals:** Individual retrievers, planners, or tool calls.
  - **Trajectory-Based Evals:** Multi-step agent execution paths.
- **Metric Mechanics:** Every metric returns a \`0–1\` score, human-readable \`reason\`, and pass/fail verdict against \`threshold\` (plus \`strict_mode\`, \`verbose_mode\`, and \`flaky\`).`,
      codeSnippet: `from deepeval import assert_test
from deepeval.test_case import LLMTestCase
from deepeval.metrics import AnswerRelevancyMetric

def test_rag_answer():
    case = LLMTestCase(
        input="How does Playwright isolate tests?",
        actual_output="Each test uses an isolated BrowserContext with separate cookies.",
    )
    assert_test(case, [AnswerRelevancyMetric(threshold=0.8)])`,
    },
    {
      slug: "deepeval-ch2-core-builtin-metrics",
      title: "2. Core Built-in Metrics (Basics to Intermediate)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### RAG, Multi-Turn, Safety & Reference vs. Referenceless Metrics
- **RAG Retriever Metrics:** \`ContextualPrecision\`, \`ContextualRecall\`, \`ContextualRelevancy\`.
- **RAG Generator Metrics:** \`Faithfulness\`, \`AnswerRelevancy\`, \`Hallucination\`.
- **Multi-Turn & Chatbot Metrics:** \`KnowledgeRetention\`, \`RoleAdherence\`, \`ConversationCompleteness\`, \`ConversationRelevancy\`.
- **Safety & Quality Metrics:** \`Bias\`, \`Toxicity\`, \`PIILeakage\`, \`Summarization\`, and JSON/structured output compliance.
- **Reference vs. Referenceless:** Know when ground truth (\`expected_output\`) is required (\`ContextualRecall\`, \`ToolCorrectness\`) vs. referenceless production monitoring metrics (\`Faithfulness\`).`,
      codeSnippet: `from deepeval.metrics import FaithfulnessMetric, ContextualRecallMetric, PIILeakageMetric

metrics = [
    FaithfulnessMetric(threshold=0.85),
    ContextualRecallMetric(threshold=0.8),
    PIILeakageMetric(threshold=0.0, strict_mode=True),
]`,
    },
    {
      slug: "deepeval-ch3-custom-metrics-llm-judge",
      title: "3. Custom Metrics & LLM-as-a-Judge (Intermediate)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### G-Eval, DAG Metrics, \`BaseMetric\` & Custom Judge Models
- **G-Eval:** Define custom subjective rubrics (tone, domain accuracy) in plain English with Chain-of-Thought LLM judging.
- **DAG Metrics:** Build deterministic decision-tree metrics (e.g., verify valid JSON first, then grade tone only if valid).
- **\`BaseMetric\` Subclassing:** Write fast deterministic Python/regex metrics with zero LLM token cost.
- **Custom Judge Models (\`DeepEvalBaseLLM\`):** Swap OpenAI for Ollama, vLLM, Hugging Face, Azure OpenAI, Bedrock, or Gemini for cost and privacy control.`,
      codeSnippet: `from deepeval.metrics import GEval
from deepeval.test_case import LLMTestCaseParams

conciseness = GEval(
    name="Fresher Clarity",
    criteria="Explain the QA term clearly in under 3 sentences without jargon.",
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
- **\`Golden\` & \`EvaluationDataset\`:** Separate static inputs/expected outputs from runtime \`LLMTestCase\` objects so datasets stay reusable across prompt and model iterations.
- **Data Loading:** Import from JSON, CSV, or Hugging Face and run with \`@pytest.mark.parametrize\` or \`evaluate()\`.
- **\`Synthesizer\`:** Automatically generate realistic Golden datasets from raw PDFs, Markdown, or knowledge bases using evolution techniques (multi-context, reasoning, hypotheticals).`,
      codeSnippet: `from deepeval.synthesizer import Synthesizer

synthesizer = Synthesizer()
goldens = synthesizer.generate_goldens_from_docs(
    document_paths=["docs/REVISION-GUIDE-SEED-SOURCE.md"],
    max_goldens_per_context=2,
)`,
    },
    {
      slug: "deepeval-ch5-agentic-multimodal-modern-evals",
      title: "5. Agentic, Multimodal & Modern Evals (Intermediate to Advanced)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### \`@observe\` Tracing, Agentic Metrics, Simulation, Voice & MCP Evals
- **Tracing & Spans (\`@observe\`):** Instrument AI agents to capture runtime traces, tool calls, and intermediate spans automatically.
- **Agentic Metrics:** Score both trajectory (\`TaskCompletion\`, execution efficiency, planning, plan adherence) and component steps (tool selection & argument correctness).
- **Multi-Turn Simulation:** Stress-test chatbots with simulated user personas across dynamic multi-turn dialogues.
- **Multimodal, Voice & MCP:** Evaluate images, voice agents (audio, transcripts, latency, turn-taking), and Model Context Protocol (MCP) clients.`,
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
- **4 Pillars:** Vulnerabilities, Adversarial Attacks, Target LLM (\`model_callback\`), and Red Teaming Metrics.
- **Attacks & Vulnerabilities:** Test 40+ vulnerabilities (Bias, PII Leakage, Misinformation, Prompt Leakage) with 10+ attack strategies (Prompt Injection, Jailbreaking, ROT13, Gray Box, Data Extraction).
- **Compliance Frameworks:** OWASP Top 10 for LLMs (2025), OWASP Top 10 for Agents (2026), NIST AI RMF, MITRE ATLAS, EU AI Act, ISO/IEC 42001, BeaverTails & NVIDIA Aegis.
- **YAML Red Teaming:** Define reusable suites in \`config.yaml\` and execute in CI via \`deepeval red-team config.yaml\`.`,
      codeSnippet: `from deepeval.red_teaming import red_team
from deepeval.vulnerability import PIILeakage, PromptLeakage

# risk_assessment = red_team(model_callback=my_app, vulnerabilities=[PIILeakage(), PromptLeakage()])`,
    },
    {
      slug: "deepeval-ch7-cicd-observability-scaling",
      title: "7. CI/CD, Observability & Scaling (Advanced)",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### CI/CD Regression Gating, Optimization & Confident AI
- **CI Regression Gating:** Run \`deepeval test run\` in GitHub Actions / GitLab CI / Jenkins to block merges on metric regressions.
- **Optimization Flags:** \`async_mode\`, concurrency throttling (\`-n 4\`), result caching (\`-c\`), and ignore non-critical errors (\`-i\`) to control judge cost and runtime.
- **Confident AI Feedback Loops:** Sync local eval runs and production traces to compare prompt/model experiments side-by-side and turn failing prod traces into regression Goldens.`,
      codeSnippet: `# Run DeepEval in GitHub Actions with 4 parallel workers and caching
deepeval test run tests/evals/ -n 4 -c`,
      quiz: {
        title: "Python-based AI Evaluation (DeepEval) Mastery Check",
        questions: [
          {
            question: "Which DeepEval metric checks whether every claim in `actual_output` is supported by `retrieval_context`?",
            options: ["ContextualRecall", "FaithfulnessMetric", "PIILeakageMetric", "TaskCompletion"],
            correctIndex: 1,
            explanation: "`FaithfulnessMetric` evaluates generator groundedness strictly against `retrieval_context`.",
          },
          {
            question: "Which DeepEval CLI flags enable parallel evaluation workers and result caching in CI?",
            options: ["`-n 4` and `-c`", "`--headed` and `--shard`", "`--doctor` and `--codegen`", "`--no-cache`"],
            correctIndex: 0,
            explanation: "`-n` sets concurrent workers and `-c` reuses cached metric evaluations.",
          },
        ],
      },
    },
  ],
};
