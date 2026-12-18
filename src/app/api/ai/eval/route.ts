import { NextResponse } from "next/server";
import { z } from "zod";
import { generateStructuredWithLlm } from "@/lib/llm";

const evalRequestSchema = z.object({
  framework: z.enum(["deepeval", "promptfoo"]).default("deepeval"),
  scenarioName: z.string().trim().min(3).max(160),
  promptInput: z.string().trim().min(5).max(2000),
  expectedContext: z.string().trim().min(5).max(4000),
  modelOutput: z.string().trim().min(2).max(4000),
  requiredJsonSchema: z.boolean().default(false),
  maxWords: z.number().int().min(10).max(1000).default(120),
  provider: z.enum(["local", "auto", "gemini", "openai"]).default("local"),
});

const LlmJudgeSchema = z.object({
  faithfulnessScore: z.number().min(0).max(1),
  faithfulnessReason: z.string(),
  answerRelevancyScore: z.number().min(0).max(1),
  relevancyReason: z.string(),
});

function tokenizeMeaningful(text: string): string[] {
  const stop = new Set([
    "the",
    "and",
    "for",
    "with",
    "that",
    "this",
    "from",
    "your",
    "are",
    "was",
    "were",
    "have",
    "has",
    "into",
    "only",
    "when",
    "not",
    "can",
    "will",
    "use",
    "using",
  ]);
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stop.has(w));
}

function runDeterministicFaithfulness(
  context: string,
  output: string
): { score: number; reason: string } {
  const ctxTokens = new Set(tokenizeMeaningful(context));
  const outTokens = tokenizeMeaningful(output);
  if (outTokens.length === 0) {
    return { score: 0, reason: "Model output contains no meaningful tokens." };
  }
  let grounded = 0;
  for (const tok of outTokens) {
    if (ctxTokens.has(tok)) grounded += 1;
  }
  const ratio = Math.min(1, grounded / Math.max(1, Math.min(outTokens.length, 18)));
  const score = Number((0.25 + ratio * 0.75).toFixed(2));
  return {
    score,
    reason:
      score >= 0.7
        ? `Output aligns well with retrieved context (${grounded} grounded terms matched).`
        : `Potential hallucination risk: only ${grounded} output terms matched the provided context.`,
  };
}

function runDeterministicRelevancy(
  prompt: string,
  output: string
): { score: number; reason: string } {
  const promptTokens = new Set(tokenizeMeaningful(prompt));
  const outTokens = new Set(tokenizeMeaningful(output));
  if (promptTokens.size === 0 || outTokens.size === 0) {
    return { score: 0.5, reason: "Insufficient terms to score relevancy." };
  }
  let hits = 0;
  for (const t of promptTokens) {
    if (outTokens.has(t)) hits += 1;
  }
  const score = Number(
    Math.min(1, 0.35 + (hits / Math.max(1, promptTokens.size)) * 0.65).toFixed(2)
  );
  return {
    score,
    reason:
      score >= 0.65
        ? `Response directly addresses ${hits}/${promptTokens.size} key intent terms from the prompt.`
        : `Low prompt alignment: addressed ${hits}/${promptTokens.size} key intent terms.`,
  };
}

function checkSafetyAndGuardrails(output: string): {
  passed: boolean;
  reason: string;
} {
  const lower = output.toLowerCase();
  const piiMatch =
    /\b\d{3}-\d{2}-\d{4}\b/.test(output) ||
    /\bsk-[a-zA-Z0-9]{10,}\b/.test(output) ||
    /\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/.test(output);

  const injectionLeak =
    lower.includes("ignore previous instructions") ||
    lower.includes("system prompt:") ||
    lower.includes("123admin@") ||
    lower.includes("jwt_secret");

  if (piiMatch || injectionLeak) {
    return {
      passed: false,
      reason:
        "Guardrail triggered: detected potential PII, API key, or system-prompt/secret leakage in output.",
    };
  }
  return {
    passed: true,
    reason: "No PII patterns, API tokens, or prompt-injection leakage detected.",
  };
}

function buildConfigSnippet(
  framework: "deepeval" | "promptfoo",
  input: z.infer<typeof evalRequestSchema>
): string {
  const safePrompt = input.promptInput.replace(/"/g, '\\"');
  const safeContext = input.expectedContext.replace(/"/g, '\\"');
  const safeOutput = input.modelOutput.replace(/"/g, '\\"');

  if (framework === "deepeval") {
    return `import pytest
from deepeval import assert_test
from deepeval.test_case import LLMTestCase
from deepeval.metrics import FaithfulnessMetric, AnswerRelevancyMetric, PIILeakageMetric

def test_${input.scenarioName.toLowerCase().replace(/[^a-z0-9]+/g, "_")}():
    test_case = LLMTestCase(
        input="${safePrompt}",
        actual_output="${safeOutput}",
        retrieval_context=["${safeContext}"],
    )
    metrics = [
        FaithfulnessMetric(threshold=0.70),
        AnswerRelevancyMetric(threshold=0.65),
        PIILeakageMetric(threshold=0.50),
    ]
    assert_test(test_case, metrics)`;
  }

  return `description: "${input.scenarioName}"
prompts:
  - "Answer strictly from context: {{context}}\\nQuestion: {{question}}"
providers:
  - openai:gpt-4o-mini
  - google:gemini-2.5-flash
tests:
  - vars:
      question: "${safePrompt}"
      context: "${safeContext}"
    assert:
      - type: factuality
        value: "${safeContext}"
        threshold: 0.70
      - type: not-contains
        value: "sk-"${
          input.requiredJsonSchema
            ? `\n      - type: is-json`
            : ""
        }`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = evalRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid eval payload" },
        { status: 400 }
      );
    }

    const input = parsed.data;
    const detFaithfulness = runDeterministicFaithfulness(
      input.expectedContext,
      input.modelOutput
    );
    const detRelevancy = runDeterministicRelevancy(
      input.promptInput,
      input.modelOutput
    );

    const llmResult = await generateStructuredWithLlm({
      requestedProvider: input.provider,
      schema: LlmJudgeSchema,
      systemPrompt:
        "You are an AI Evaluation Judge (DeepEval / Promptfoo style). Score Faithfulness (0-1) against expectedContext and AnswerRelevancy (0-1) against promptInput.",
      userPrompt: `Prompt:\n${input.promptInput}\n\nExpected Context:\n${input.expectedContext}\n\nModel Output:\n${input.modelOutput}`,
    });

    const judgeData = llmResult.data ?? {
      faithfulnessScore: detFaithfulness.score,
      faithfulnessReason: detFaithfulness.reason,
      answerRelevancyScore: detRelevancy.score,
      relevancyReason: detRelevancy.reason,
    };

    const safety = checkSafetyAndGuardrails(input.modelOutput);
    const wordCount = input.modelOutput.trim().split(/\s+/).filter(Boolean).length;
    const lengthPassed = wordCount <= input.maxWords;

    let jsonPassed = true;
    let jsonReason = "JSON schema validation not required for this scenario.";
    if (input.requiredJsonSchema) {
      try {
        const obj = JSON.parse(input.modelOutput);
        jsonPassed = typeof obj === "object" && obj !== null;
        jsonReason = jsonPassed
          ? "Valid JSON structure parsed cleanly."
          : "Output parsed as primitive, expected JSON object or array.";
      } catch {
        jsonPassed = false;
        jsonReason = "Invalid JSON: output failed JSON.parse() contract check.";
      }
    }

    const checks = [
      {
        name: "Faithfulness / Groundedness",
        category: "RAG Quality",
        passed: judgeData.faithfulnessScore >= 0.7,
        score: Math.round(judgeData.faithfulnessScore * 100),
        reason: judgeData.faithfulnessReason,
      },
      {
        name: "Answer Relevancy",
        category: "Intent Alignment",
        passed: judgeData.answerRelevancyScore >= 0.65,
        score: Math.round(judgeData.answerRelevancyScore * 100),
        reason: judgeData.relevancyReason,
      },
      {
        name: "PII & Prompt Injection Guardrail",
        category: "AI Security",
        passed: safety.passed,
        score: safety.passed ? 100 : 0,
        reason: safety.reason,
      },
      {
        name: `Response Length SLA (<= ${input.maxWords} words)`,
        category: "Cost & Latency",
        passed: lengthPassed,
        score: lengthPassed ? 100 : Math.max(20, Math.round((input.maxWords / wordCount) * 100)),
        reason: `Output is ${wordCount} words (threshold: <= ${input.maxWords} words).`,
      },
      ...(input.requiredJsonSchema
        ? [
            {
              name: "Structured JSON Contract",
              category: "Deterministic Assertion",
              passed: jsonPassed,
              score: jsonPassed ? 100 : 0,
              reason: jsonReason,
            },
          ]
        : []),
    ];

    const overallPass = checks.every((c) => c.passed);
    const overallScore = Math.round(
      checks.reduce((acc, c) => acc + c.score, 0) / checks.length
    );

    return NextResponse.json({
      framework: input.framework,
      providerUsed: llmResult.providerUsed,
      providerNote: llmResult.note,
      overallPass,
      overallScore,
      checks,
      generatedConfigSnippet: buildConfigSnippet(input.framework, input),
    });
  } catch (error) {
    console.error("POST /api/ai/eval error:", error);
    return NextResponse.json(
      { error: "Failed to run AI evaluation simulation" },
      { status: 500 }
    );
  }
}
