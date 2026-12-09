import type { z } from "zod";

export type LlmProviderName = "local" | "gemini" | "openai";

export interface LlmConfigStatus {
  geminiConfigured: boolean;
  openaiConfigured: boolean;
  defaultLiveProvider: Exclude<LlmProviderName, "local"> | null;
  geminiModel: string;
  openaiModel: string;
}

export function getLlmConfigStatus(): LlmConfigStatus {
  const geminiConfigured = Boolean(process.env.GEMINI_API_KEY?.trim());
  const openaiConfigured = Boolean(process.env.OPENAI_API_KEY?.trim());
  const defaultLiveProvider = geminiConfigured
    ? "gemini"
    : openaiConfigured
      ? "openai"
      : null;

  return {
    geminiConfigured,
    openaiConfigured,
    defaultLiveProvider,
    geminiModel: process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash",
    openaiModel: process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini",
  };
}

function stripJsonFences(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("```")) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();
  }
  return trimmed;
}

async function callGemini(
  systemPrompt: string,
  userPrompt: string,
  expectJson: boolean
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) throw new Error("GEMINI_API_KEY is not configured");
  const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature: 0,
        ...(expectJson ? { responseMimeType: "application/json" } : {}),
      },
    }),
    signal: AbortSignal.timeout(20_000),
  });

  if (!res.ok) {
    throw new Error(`Gemini API returned HTTP ${res.status}`);
  }

  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Gemini returned empty response text");
  return text.trim();
}

async function callOpenAI(
  systemPrompt: string,
  userPrompt: string,
  expectJson: boolean
): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) throw new Error("OPENAI_API_KEY is not configured");
  const model = process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0,
      ...(expectJson ? { response_format: { type: "json_object" } } : {}),
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    }),
    signal: AbortSignal.timeout(20_000),
  });

  if (!res.ok) {
    throw new Error(`OpenAI API returned HTTP ${res.status}`);
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const text = data.choices?.[0]?.message?.content;
  if (!text) throw new Error("OpenAI returned empty completion");
  return text.trim();
}

export interface LlmAttemptResult<T> {
  data: T | null;
  providerUsed: LlmProviderName;
  note: string;
}

/**
 * Calls the requested live LLM (Gemini or OpenAI) at temperature=0 and validates
 * the JSON output strictly against the provided Zod schema. If no key is configured
 * or the provider fails/violates the schema, returns data=null so callers gracefully
 * fall back to the deterministic local engine.
 */
export async function generateStructuredWithLlm<T>(options: {
  requestedProvider: "local" | "auto" | "gemini" | "openai";
  systemPrompt: string;
  userPrompt: string;
  schema: z.ZodType<T>;
}): Promise<LlmAttemptResult<T>> {
  const { requestedProvider, systemPrompt, userPrompt, schema } = options;
  if (requestedProvider === "local") {
    return {
      data: null,
      providerUsed: "local",
      note: "Local deterministic engine (100% free & offline)",
    };
  }

  const status = getLlmConfigStatus();
  const target: Exclude<LlmProviderName, "local"> | null =
    requestedProvider === "auto"
      ? status.defaultLiveProvider
      : requestedProvider === "gemini"
        ? status.geminiConfigured
          ? "gemini"
          : null
        : status.openaiConfigured
          ? "openai"
          : null;

  if (!target) {
    const missingKey =
      requestedProvider === "openai"
        ? "OPENAI_API_KEY"
        : requestedProvider === "gemini"
          ? "GEMINI_API_KEY"
          : "GEMINI_API_KEY or OPENAI_API_KEY";
    return {
      data: null,
      providerUsed: "local",
      note: `${missingKey} not set in .env — fell back cleanly to local deterministic engine`,
    };
  }

  try {
    const raw =
      target === "gemini"
        ? await callGemini(systemPrompt, userPrompt, true)
        : await callOpenAI(systemPrompt, userPrompt, true);

    const parsedJson: unknown = JSON.parse(stripJsonFences(raw));
    const validated = schema.safeParse(parsedJson);
    if (!validated.success) {
      return {
        data: null,
        providerUsed: "local",
        note: `Live ${target} output failed Zod guardrail — fell back to local deterministic engine`,
      };
    }

    return {
      data: validated.data,
      providerUsed: target,
      note: `Live ${target === "gemini" ? `Gemini (${status.geminiModel})` : `OpenAI (${status.openaiModel})`} · temperature=0 · Zod validated`,
    };
  } catch (err) {
    const reason = err instanceof Error ? err.message : "Provider error";
    return {
      data: null,
      providerUsed: "local",
      note: `${reason} — fell back cleanly to local deterministic engine`,
    };
  }
}

export async function generateTextWithLlm(options: {
  requestedProvider: "local" | "auto" | "gemini" | "openai";
  systemPrompt: string;
  userPrompt: string;
}): Promise<LlmAttemptResult<string>> {
  const { requestedProvider, systemPrompt, userPrompt } = options;
  if (requestedProvider === "local") {
    return {
      data: null,
      providerUsed: "local",
      note: "Local deterministic engine (100% free & offline)",
    };
  }

  const status = getLlmConfigStatus();
  const target: Exclude<LlmProviderName, "local"> | null =
    requestedProvider === "auto"
      ? status.defaultLiveProvider
      : requestedProvider === "gemini"
        ? status.geminiConfigured
          ? "gemini"
          : null
        : status.openaiConfigured
          ? "openai"
          : null;

  if (!target) {
    const missingKey =
      requestedProvider === "openai"
        ? "OPENAI_API_KEY"
        : requestedProvider === "gemini"
          ? "GEMINI_API_KEY"
          : "GEMINI_API_KEY or OPENAI_API_KEY";
    return {
      data: null,
      providerUsed: "local",
      note: `${missingKey} not set in .env — fell back cleanly to local deterministic engine`,
    };
  }

  try {
    const text =
      target === "gemini"
        ? await callGemini(systemPrompt, userPrompt, false)
        : await callOpenAI(systemPrompt, userPrompt, false);
    return {
      data: text,
      providerUsed: target,
      note: `Live ${target === "gemini" ? `Gemini (${status.geminiModel})` : `OpenAI (${status.openaiModel})`} · temperature=0`,
    };
  } catch (err) {
    const reason = err instanceof Error ? err.message : "Provider error";
    return {
      data: null,
      providerUsed: "local",
      note: `${reason} — fell back cleanly to local deterministic engine`,
    };
  }
}
