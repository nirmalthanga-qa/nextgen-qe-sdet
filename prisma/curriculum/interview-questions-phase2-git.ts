import type { SeedInterviewQuestion } from "./interview-questions";

export const interviewQuestionsPhase2AndGit: SeedInterviewQuestion[] = [
  // Git Commands for Quality Engineers (Phase 01)
  {
    category: "Git Commands for Quality Engineers",
    difficulty: "FOUNDATIONAL",
    question: "What is the difference between `git fetch` and `git pull`, and why is `git switch -c` preferred over `git checkout -b`?",
    answerMd: `- **\`git fetch\`:** Downloads new commits and remote branch refs safely into \`origin/*\` without modifying your working directory or current branch — letting you inspect \`git diff main..origin/main\` first.
- **\`git pull\`:** Runs \`git fetch\` followed immediately by \`git merge\` (or \`rebase\`), which can cause unexpected merge commits or conflicts if you have uncommitted work.
- **\`git switch -c <branch>\`:** Modern, single-purpose command exclusively for creating/switching branches (whereas legacy \`git checkout\` overloaded branch switching and file restoration).`,
    codeExample: `git fetch --prune
git diff main..origin/main
git switch -c test/playwright-a11y-fix`,
  },
  {
    category: "Git Commands for Quality Engineers",
    difficulty: "SENIOR",
    question: "How do you use `git bisect run` with Playwright to find the exact commit that broke a test?",
    answerMd: `\`git bisect\` performs an automated **O(log n) binary search** between a known bad commit (\`HEAD\`) and a known good commit (e.g., \`v1.2.0\`):
1. Start bisecting: \`git bisect start HEAD v1.2.0\`.
2. Run your Playwright spec automatically at each midpoint: \`git bisect run npx playwright test e2e/tests/ui/checkout.spec.ts\`.
3. Git checks exit code \`0\` (good) vs. non-zero (bad) and prints the exact offending commit SHA. Always run \`git bisect reset\` afterward.`,
    codeExample: `git bisect start HEAD v1.2.0
git bisect run npx playwright test e2e/tests/ui/learner-journey.spec.ts
git bisect reset`,
  },
  {
    category: "Git Commands for Quality Engineers",
    difficulty: "SENIOR",
    question: "When should you use `git revert` vs. `git reset`, and why `--force-with-lease` instead of `--force`?",
    answerMd: `- **\`git reset\` (\`--soft / --mixed / --hard\`):** Rewrites local **unpushed** commit history. Never use it on shared branches like \`main\`.
- **\`git revert <sha>\`:** Creates a **new inverse commit** that safely undoes a pushed commit without rewriting team history.
- **\`git push --force-with-lease\`:** After rebasing your own feature branch (\`git rebase main\`), refuses to push if someone else pushed new commits to that remote branch — preventing accidental overwrites.`,
  },
  {
    category: "Git Commands for Quality Engineers",
    difficulty: "SENIOR",
    question: "How do `git worktree` and `.gitignore` hygiene help SDETs working on large test suites?",
    answerMd: `- **\`git worktree add ../repo-main main\`:** Checks out \`main\` into a second folder simultaneously so you can run a 20-minute regression suite on \`main\` while authoring new Playwright specs on your feature branch.
- **\`.gitignore\` Discipline:** Never commit generated artifacts (\`playwright-report/\`, \`test-results/\`, \`blob-report/\`, \`e2e/.auth/\`, \`.env\`) — keeping PR diffs clean and preventing secret leaks.`,
  },

  // ISTQB AI Testing (CT-AI v2.0) (Phase 02)
  {
    category: "ISTQB AI Testing (CT-AI v2.0)",
    difficulty: "FOUNDATIONAL",
    question: "Why can't traditional deterministic assertions (`expect(res).toBe(exactString)`) test GenAI / LLM outputs reliably?",
    answerMd: `- LLMs are **probabilistic / non-deterministic** — two valid answers to the same prompt can use completely different wording.
- Instead of brittle exact string matching, **ISTQB CT-AI v2.0** recommends:
  1. **Structural / Contract Assertions:** Validating JSON Schema (Zod / Pydantic) and required citations.
  2. **Metamorphic Testing:** Checking invariant relationships (e.g., paraphrasing a question should preserve the same core answer).
  3. **Semantic & Groundedness Metrics:** Scoring Faithfulness, Answer Relevancy, and Hallucination against retrieved context.`,
  },
  {
    category: "ISTQB AI Testing (CT-AI v2.0)",
    difficulty: "SENIOR",
    question: "Explain Precision, Recall, and F1-Score, and when you prioritize Recall over Precision in AI testing.",
    answerMd: `- **Precision:** Out of all positive predictions the model made, how many were actually positive (\`TP / (TP + FP)\`) — *low false alarms*.
- **Recall:** Out of all actual positives in the real world, how many did the model catch (\`TP / (TP + FN)\`) — *low missed detections*.
- **F1-Score:** Harmonic mean balancing both Precision and Recall.
- **When Recall Matters Most:** High-risk safety/defect/fraud detection (e.g., PII leakage detector or cancer screening) — missing a real positive (False Negative) is far worse than flagging an extra item for human review.`,
  },
  {
    category: "ISTQB AI Testing (CT-AI v2.0)",
    difficulty: "SENIOR",
    question: "What is the difference between Data Drift and Concept Drift, and how do you test for them?",
    answerMd: `- **Data Drift:** Input distributions shift over time while the underlying target logic stays the same (e.g., new user slang or seasonal shopping spikes).
- **Concept Drift:** The relationship between input features and the true label itself changes (e.g., a word that used to be neutral becomes a support escalation trigger).
- **Testing Strategy:** Monitor production input distributions vs. training/golden baselines, run scheduled evaluation suites on fresh production samples, and trigger retraining/prompt updates when F1 or Faithfulness drops below threshold.`,
  },

  // Python for AI Evaluation (Phase 02)
  {
    category: "Python for AI Evaluation",
    difficulty: "FOUNDATIONAL",
    question: "Why do Pytest fixtures use `yield` instead of `return`, and how do fixture scopes work?",
    answerMd: `- In Pytest, code **before \`yield\`** runs as **setup**, the yielded object is injected into the test, and code **after \`yield\`** runs as guaranteed **teardown** — even if an assertion inside the test fails.
- **Scopes (\`function\`, \`class\`, \`module\`, \`session\`):** Use \`function\` (default) for isolated test data and \`session\` in \`conftest.py\` for expensive shared resources like an \`httpx.Client\` or DB connection pool.`,
    codeExample: `@pytest.fixture(scope="session")
def api_client():
    with httpx.Client(base_url="http://localhost:3000") as client:
        yield client  # setup before yield, guaranteed close after yield`,
  },
  {
    category: "Python for AI Evaluation",
    difficulty: "SENIOR",
    question: "How do Pydantic, `copy.deepcopy()`, and `asyncio.gather()` make Python AI evaluation suites faster and safer?",
    answerMd: `- **Pydantic (\`BaseModel\`):** Enforces strict runtime schema & range validation on LLM JSON outputs (Python's equivalent to Zod in TypeScript) before semantic judges run.
- **\`copy.deepcopy()\`:** Prevents mutating nested dicts/lists inside shared test payload templates across parametrized test cases.
- **\`asyncio.gather()\`:** Runs independent async LLM judge calls or \`httpx.AsyncClient\` requests concurrently on Python's event loop instead of blocking sequentially.`,
  },

  // AI Evaluation: DeepEval & Promptfoo (Phase 02)
  {
    category: "AI Evaluation: DeepEval & Promptfoo",
    difficulty: "SENIOR",
    question: "In DeepEval, how do you tell whether a bad RAG answer was caused by the Retriever or by the LLM Generator?",
    answerMd: `Compare **Retriever metrics** vs. **Generator metrics** on the same \`LLMTestCase\`:
- **Retriever Quality (\`ContextualPrecision\`, \`ContextualRecall\`, \`ContextualRelevancy\`):** Measures whether the vector DB actually fetched the right chunks for \`input\`.
- **Generator Quality (\`Faithfulness\`, \`AnswerRelevancy\`, \`Hallucination\`):** Measures whether the LLM stayed grounded in \`retrieval_context\`.
- **Diagnosis:** High \`ContextualRecall\` + low \`Faithfulness\` = **Retriever worked, LLM hallucinated**. Low \`ContextualRecall\` = **Vector search / chunking failed** to fetch the right context.`,
    codeExample: `from deepeval import assert_test
from deepeval.test_case import LLMTestCase
from deepeval.metrics import ContextualRecallMetric, FaithfulnessMetric

assert_test(case, [ContextualRecallMetric(threshold=0.8), FaithfulnessMetric(threshold=0.85)])`,
  },
  {
    category: "AI Evaluation: DeepEval & Promptfoo",
    difficulty: "SENIOR",
    question: "Compare DeepEval `GEval` vs. `DAGMetric`, and how does `Synthesizer` help when you lack labeled data?",
    answerMd: `- **\`GEval\`:** Uses Chain-of-Thought LLM-as-a-Judge to score subjective plain-English rubrics (tone, clarity, domain accuracy).
- **\`DAGMetric\`:** Models a deterministic decision tree combining fast rule checks and LLM judges (e.g., verify valid JSON first → grade tone only if JSON is valid, saving judge tokens on broken outputs).
- **\`Synthesizer\`:** Automatically generates realistic \`Golden\` test datasets from raw PDFs, Markdown docs, and knowledge bases using multi-context and reasoning evolution.`,
  },
  {
    category: "AI Evaluation: DeepEval & Promptfoo",
    difficulty: "SENIOR",
    question: "When would you choose Promptfoo (TypeScript) over DeepEval (Python), and how does Promptfoo's `ApiProvider` work?",
    answerMd: `- **Promptfoo (Node.js / TypeScript):** Best for TypeScript/Next.js/Playwright repos, side-by-side **Prompts × Providers × Tests** comparison matrices (\`promptfooconfig.yaml\`), disk caching, and programmatic Vitest/Playwright CI gates via \`promptfoo.evaluate()\`.
- **DeepEval (Python / Pytest):** Best for Python ML/AI codebases, component-level \`@observe\` agent tracing, and Pytest CI pipelines.
- **Custom \`ApiProvider\`:** Implement \`id()\` and \`callApi(prompt, context, options)\` in TypeScript to evaluate your company's own \`/api/ai/rag\` endpoint and return \`output\`, \`prompt\`, \`tokenUsage\`, and \`metadata\` in \`ProviderResponse\`.`,
    codeExample: `import promptfoo from "promptfoo";

const summary = await promptfoo.evaluate({
  prompts: ["Answer using context: {{context}}\\nQ: {{q}}"],
  providers: ["google:gemini-2.5-flash"],
  tests: [{ vars: { q: "What is storageState?", context: "Saves cookies." }, assert: [{ type: "icontains", value: "cookies" }] }],
});`,
  },
  {
    category: "AI Evaluation: DeepEval & Promptfoo",
    difficulty: "LEAD",
    question: "How do you automate OWASP LLM Red Teaming and prevent judge costs from exploding in CI/CD?",
    answerMd: `- **Automated Red Teaming:** Run \`deepeval red-team config.yaml\` or \`npx promptfoo redteam run\` against **OWASP Top 10 for LLMs** plugins (\`prompt-injection\`, \`jailbreak\`, \`pii:direct\`, \`contracts\`) with multi-turn/encoding strategies before release.
- **Controlling CI Cost & Speed:**
  1. Run fast, free **deterministic checks first** (\`is-json\`, \`regex\`, \`latency\`) before calling paid LLM judges.
  2. Enable **result caching** (\`-c\` in DeepEval, \`cache: true\` / \`withCacheNamespace\` in Promptfoo) + parallel workers (\`-n 4\` / \`maxConcurrency: 4\`).
  3. Trigger full LLM evals only on PRs touching \`prompts/\`, \`src/lib/ai/\`, or \`evals/\`.`,
  },
];
