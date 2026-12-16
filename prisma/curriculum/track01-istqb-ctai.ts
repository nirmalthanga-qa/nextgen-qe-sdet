import type { SeedTrack } from "./types";

export const track01IstqbCtAi: SeedTrack = {
  slug: "istqb-ct-ai",
  title: "ISTQB AI Testing (CT-AI v2.0)",
  description:
    "AI Evaluation & Agentic Quality Step 1: Complete ISTQB Certified Tester AI Testing (CT-AI v2.0) syllabus—AI fundamentals, quality characteristics & acceptance criteria, ML data/metrics/neural networks, testing GenAI/LLMs, input data, model & ML dev testing.",
  orderIndex: 11,
  isPublished: true,
  lessons: [
  {
    slug: "ctai-intro-quality-characteristics-and-acceptance",
    title: "ISTQB CT-AI v2.0 (Ch. 1–2): Intro to AI, Quality Characteristics & Acceptance Criteria",
    orderIndex: 1,
    isPublished: true,
    contentMd: `### ISTQB Certified Tester AI Testing (CT-AI v2.0) — Chapters 1 & 2
Traditional software follows deterministic \`if / else\` rules written by programmers. **AI-based systems** learn statistical patterns from data, which means their behavior can be **probabilistic, self-adapting, and non-deterministic** — creating brand-new quality challenges for Software Quality Engineers.

\`\`\`mermaid
flowchart LR
  Ch1["Ch. 1 · Intro to AI<br/>Narrow vs. General AI · Symbolic vs. ML · Hardware/Frameworks"] --> Ch2A["Ch. 2.1 · AI Quality Characteristics<br/>Flexibility · Autonomy · Bias · Ethics · Transparency"]
  Ch2A --> Ch2B["Ch. 2.2 · Acceptance Criteria for AI<br/>Probabilistic Thresholds · Latency · Human Fallback"]
\`\`\`

---

### Chapter 1: Introduction to Artificial Intelligence (ISTQB CT-AI Syllabus)
- **Symbolic (Rule-Based) AI vs. Machine Learning (ML) vs. Generative AI:**
  - *Symbolic AI:* Explicit human-authored rules and knowledge graphs.
  - *Machine Learning:* Models learn weights from training data (Supervised, Unsupervised, Reinforcement Learning).
  - *Generative AI & LLMs:* Foundation models predicting tokens/images probabilistically from context.
- **Narrow AI vs. General AI (AGI):** All production software today is **Narrow AI** optimized for specific tasks (fraud detection, recommendations, RAG support chat).
- **AI Technologies & Frameworks:** Python ecosystem (PyTorch, TensorFlow, scikit-learn), GPU/TPU compute, vector databases (\`pgvector\`), and LLM APIs.

---

### Chapter 2: Quality Characteristics & Acceptance Criteria for AI-Based Systems
Beyond standard ISO/IEC 25010 software quality, **ISTQB CT-AI** highlights specialized AI quality characteristics:

| AI Quality Characteristic | Plain-English Meaning for QA | Concrete Test Example |
| :--- | :--- | :--- |
| **Flexibility & Adaptability** | Can the model handle slight input variations, accents, or typos without breaking? | Test search queries with typos and slang |
| **Autonomy & Human Oversight** | When does the AI act alone vs. pause for Human-in-the-Loop (HITL) approval? | Auto-triage logs, but require human review before merging Draft PRs |
| **Non-Determinism** | Same prompt can return slightly different valid wording across runs | Assert **semantic thresholds** (e.g., Faithfulness ≥ 0.85) instead of exact string equality |
| **Bias & Fairness** | Does accuracy degrade unfairly across gender, age, region, or language groups? | Evaluate classification metrics separately per demographic slice |
| **Explainability & Transparency** | Can users and auditors see *why* the AI made a decision (citations, confidence)? | Require source citations + cosine similarity scores on RAG answers |
| **Safety, Security & Ethics** | Resistance to prompt injection, PII leakage, toxic output, and hallucination | Automated Red Teaming with OWASP LLM Top 10 checks |

#### Defining Testable Acceptance Criteria for AI Systems
Never write vague AI acceptance criteria like *"The chatbot must be accurate."* Instead, write measurable, risk-based criteria:
- **Functional Accuracy:** Precision ≥ 0.90, Recall ≥ 0.85 on Golden Validation Set (500 labeled examples).
- **Groundedness:** RAG Faithfulness ≥ 0.85 and Hallucination rate ≤ 5%.
- **Operational Guardrails:** \`p95\` response latency ≤ 2.5s; 100% refusal rate on PII/system-prompt extraction attacks; fallback message shown within 3s if upstream LLM returns \`429\`/\`503\`.`,
    codeSnippet: `# Practical ISTQB CT-AI Acceptance Criteria Spec (YAML Example)
feature: "AI Support & RAG Assistant"
model_type: "LLM + PostgreSQL pgvector RAG"
acceptance_criteria:
  functional_accuracy:
    faithfulness_min: 0.85
    answer_relevancy_min: 0.80
    hallucination_max: 0.05
  fairness_and_safety:
    pii_leakage_tolerance: 0
    prompt_injection_block_rate: 1.00
    bias_max_score: 0.10
  non_functional_slos:
    p95_latency_ms: 2500
    fallback_on_provider_outage: "Return local pgvector citations + user notice"`,
  },
  {
    slug: "ctai-machine-learning-data-metrics-and-neural-networks",
    title: "ISTQB CT-AI v2.0 (Ch. 3): Machine Learning, Data Splits, Classification Metrics & Neural Networks",
    orderIndex: 2,
    isPublished: true,
    contentMd: `### Chapter 3: Machine Learning Essentials for Quality Engineers
To test ML-powered features effectively, a QA engineer doesn't need to invent math algorithms — but you **must** understand how data splits, classification metrics, and neural networks behave so you can catch silent accuracy regressions!

\`\`\`mermaid
flowchart LR
  Raw["Raw Dataset"] --> Split["Stratified Split"]
  Split --> Train["Training Set (70%)<br/>Model learns patterns"]
  Split --> Val["Validation Set (15%)<br/>Hyperparameter tuning"]
  Split --> Test["Hold-out Test Set (15%)<br/>Unseen final QA evaluation"]
\`\`\`

---

### 1. Data for Machine Learning (The #1 Source of ML Bugs)
- **Supervised Learning:** Labeled inputs + expected outputs (e.g., classifying support tickets as \`Bug\` vs. \`Billing\`).
- **Unsupervised Learning:** Unlabeled clustering/anomaly detection (e.g., grouping flaky CI logs).
- **Reinforcement Learning:** Agent learns actions via reward signals.
- **Data Leakage (Critical QA Trap):** Never allow test-set rows (or future timestamps) to leak into the training set — otherwise offline metrics look like 99% while production accuracy collapses!
- **Overfitting vs. Underfitting:** Overfitting memorizes training noise (high train accuracy, poor test accuracy); Underfitting fails to learn even training patterns.

---

### 2. ML Functional Performance Metrics for Classification
When testing a classifier (e.g., fraud detector, spam filter, medical triage), **Accuracy alone lies** on imbalanced datasets (if 99% of orders are legitimate, a broken model predicting "Legitimate" every time gets 99% accuracy while missing 100% of fraud!).

| Metric | Formula | When QA Prioritizes It |
| :--- | :--- | :--- |
| **Confusion Matrix** | \`TP\` (True Pos), \`FP\` (False Pos), \`TN\`, \`FN\` (False Neg) | Visualizing exact error types side-by-side |
| **Precision** | \`TP / (TP + FP)\` | When **False Positives are expensive** (e.g., blocking a real customer's valid payment) |
| **Recall (Sensitivity)** | \`TP / (TP + FN)\` | When **False Negatives are dangerous** (e.g., missing cancer detection or security breaches) |
| **F1-Score** | \`2 × (Precision × Recall) / (Precision + Recall)\` | Balanced harmonic mean when both FP and FN matter |

---

### 3. Neural Networks & Deep Learning Basics
- **Perceptron & Layers:** Input layer → Hidden layers (weighted sums + non-linear activation functions like ReLU/Sigmoid) → Output layer.
- **Training Loop:** Forward pass → Loss calculation → Backpropagation + Gradient Descent weight updates across epochs.
- **Why Neural Networks Challenge QA:** Deep networks act as **black boxes** — small imperceptible input perturbations (adversarial noise) can flip predictions unless QA runs robustness & metamorphic tests!`,
    codeSnippet: `# Calculating Confusion Matrix, Precision, Recall & F1 in Python
from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score

# Example: CI Failure Blocker Classifier (1 = Blocker, 0 = Non-Blocker)
y_true = [1, 1, 0, 1, 0, 0, 1, 0]
y_pred = [1, 0, 0, 1, 0, 1, 1, 0]

print("Confusion Matrix:\\n", confusion_matrix(y_true, y_pred))
print(f"Precision: {precision_score(y_true, y_pred):.2f}")
print(f"Recall:    {recall_score(y_true, y_pred):.2f}")
print(f"F1-Score:  {f1_score(y_true, y_pred):.2f}")`,
  },
  {
    slug: "ctai-testing-ai-llms-input-data-model-and-dev",
    title: "ISTQB CT-AI v2.0 (Ch. 4–7): Testing AI/LLMs, Input Data, Model & ML Development Testing",
    orderIndex: 3,
    isPublished: true,
    contentMd: `### Chapters 4–7: Complete AI & ML Testing Lifecycle (ISTQB CT-AI v2.0)

\`\`\`mermaid
flowchart LR
  Ch5["Ch. 5 · Input Data Testing<br/>Schema · Missingness · Drift · Bias"] --> Ch7["Ch. 7 · ML Dev Testing<br/>Reproducibility · Pipeline Unit Tests"]
  Ch7 --> Ch6["Ch. 6 · Model Testing<br/>Hold-out Evals · A/B · Adversarial · Metamorphic"]
  Ch6 --> Ch4["Ch. 4 · System & LLM Testing<br/>RAG · Hallucination · Red Teaming · Prod Monitoring"]
\`\`\`

---

### Chapter 4: Testing AI-Based Systems & Generative AI / LLMs
- **Test Levels for ML Systems:**
  - *Input Data Tests* → *Model Unit/Evaluation Tests* → *Integration Tests* (model + feature store + API + UI) → *System & Acceptance Tests* → *Production Drift Monitoring*.
- **Testing Generative AI & LLMs:**
  - **Metamorphic Testing:** If you ask the same question phrased politely vs. casually, or swap two equivalent entity names, the core factual answer must stay consistent.
  - **RAG & Grounding Checks:** Verify retrieval relevance, citation faithfulness, and zero hallucinated URLs/APIs.
  - **Guardrail & Red-Team Testing:** Prompt injection, jailbreaks, toxicity, PII leakage, and strict JSON schema compliance.

---

### Chapter 5: Input Data Testing for Machine Learning Systems
*"Garbage In, Garbage Out"* — 70% of production ML failures stem from bad or drifted data:
- **Schema & Type Validation:** Missing required columns, wrong units (\`USD\` vs. \`INR\`), out-of-range values (age = \`-5\` or \`999\`).
- **Completeness & Duplicates:** Detecting unexpected \`NULL\` spikes or duplicate records distorting class balance.
- **Data Drift & Concept Drift:** Alerting when live production input distributions shift away from training distributions (e.g., holiday shopping spikes or new slang in user queries).

---

### Chapter 6: Model Testing for Machine Learning Systems
- **Benchmarking Against Baselines:** Always compare a new model against both a **simple heuristic baseline** and the **current production model**.
- **Slice-Based Evaluation:** Verify metrics across critical subsets (new users vs. power users, mobile vs. desktop, minority classes).
- **Adversarial & Robustness Testing:** Inject typos, noisy inputs, edge-case prompts, and boundary values.
- **Shadow Deployment & A/B Testing:** Run the candidate model silently on live traffic (**Shadow Mode**) to compare latency and predictions with zero customer risk before full rollout!

---

### Chapter 7: Machine Learning Development Testing
- **Pipeline Reproducibility:** Pin random seeds, dataset versions (DVC/hashes), dependency versions, and hyperparameter configs so model builds are repeatable.
- **Testing Training & Feature Code:** Unit test feature-engineering transforms (ensuring identical preprocessing during training AND live inference — preventing **training-serving skew**!).`,
    codeSnippet: `# Chapter 5 & 7 Example: Input Data & Preprocessing Skew Test (Pytest)
import math

def normalize_score(raw: float) -> float:
    if math.isnan(raw) or raw < 0 or raw > 100:
        raise ValueError(f"Invalid score input: {raw}")
    return round(raw / 100.0, 4)

def test_input_data_guardrails():
    assert normalize_score(85.0) == 0.85
    for bad in [-1.0, 101.0, float("nan")]:
        try:
            normalize_score(bad)
            assert False, f"Expected ValueError for {bad}"
        except ValueError:
            pass`,
    quiz: {
      title: "ISTQB CT-AI v2.0 Mastery Check",
      questions: [
        {
          question:
            "Why is Accuracy alone misleading when evaluating an ML fraud classifier where 99% of transactions are legitimate?",
          options: [
            "Because Accuracy only works for neural networks",
            "A broken model that predicts 'Legitimate' for every order achieves 99% accuracy while missing 100% of actual fraud — QA must check Precision, Recall, F1, and the Confusion Matrix",
            "Because Accuracy requires unlabeled data",
            "Because Precision and Recall are always identical",
          ],
          correctIndex: 1,
          explanation:
            "On imbalanced datasets, high overall accuracy hides terrible Recall on the minority class. Confusion Matrix, Precision, Recall, and F1 expose real performance.",
        },
        {
          question:
            "What is 'training-serving skew' in ML Development Testing (CT-AI Chapter 7)?",
          options: [
            "Using GPUs instead of CPUs in production",
            "A mismatch between how features are preprocessed during model training vs. during live production inference",
            "Testing an AI system with Playwright instead of Pytest",
            "Running A/B tests with two different UI colors",
          ],
          correctIndex: 1,
          explanation:
            "If training data normalizes inputs one way and live API inference transforms them differently, model accuracy drops silently in production.",
        },
        {
          question:
            "Which ISTQB CT-AI technique verifies that changing an input in a predictable way (e.g., paraphrasing a prompt or changing currency formatting) produces consistent model behavior without needing a fixed string expected output?",
          options: [
            "Decision Table Testing",
            "Metamorphic Testing",
            "White-Box Statement Coverage",
            "Boundary Value Analysis",
          ],
          correctIndex: 1,
          explanation:
            "Metamorphic testing checks consistency relationships across transformed inputs — ideal for non-deterministic AI/LLM systems (the 'oracle problem').",
        },
      ],
    },
  },
  ],
};
