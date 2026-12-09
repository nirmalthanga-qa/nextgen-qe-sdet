import { NextResponse } from "next/server";
import { z } from "zod";
import { generateStructuredWithLlm } from "@/lib/llm";

const triageRequestSchema = z.object({
  specName: z.string().trim().min(3, "Spec file name is required").max(200),
  errorLog: z.string().trim().min(10, "Paste a failure error log").max(4000),
  branch: z.string().trim().default("main"),
  forwardToN8n: z.boolean().default(false),
  provider: z.enum(["local", "auto", "gemini", "openai"]).default("local"),
});

const FailureTriageSchema = z.object({
  rootCause: z.enum([
    "locator_changed",
    "backend_regression",
    "flaky_network",
    "rbac_auth_failure",
    "test_data_issue",
    "a11y_violation",
  ]),
  confidence: z.number().min(0).max(1),
  summary: z.string(),
  suggestedFix: z.string(),
  shouldBlockRelease: z.boolean(),
  hitlAction: z.string(),
});

function classifyFailure(
  errorLog: string
): z.infer<typeof FailureTriageSchema> {
  const lower = errorLog.toLowerCase();

  if (lower.includes("color-contrast") || lower.includes("axe") || lower.includes("wcag")) {
    return FailureTriageSchema.parse({
      rootCause: "a11y_violation",
      confidence: 0.96,
      summary:
        "Automated WCAG 2.1 AA scan detected an accessibility violation (e.g., color contrast below 4.5:1 or missing ARIA/label).",
      suggestedFix:
        "Inspect attached axe JSON report for offending HTML nodes and raise text/background contrast to >= 4.5:1 in both Light and Dark themes.",
      shouldBlockRelease: true,
      hitlAction: "Post summary to #qa-a11y Slack & open Draft Jira Bug for UI owner",
    });
  }

  if (lower.includes("401") || lower.includes("403") || lower.includes("unauthorized") || lower.includes("forbidden")) {
    return FailureTriageSchema.parse({
      rootCause: "rbac_auth_failure",
      confidence: 0.94,
      summary:
        "Authentication or Role-Based Access Control (401/403) mismatch detected during test execution.",
      suggestedFix:
        "Verify auth.setup.ts storageState expiry, JWT_SECRET match, and RBAC requireAuth(req, Role.ADMIN) guard expectations.",
      shouldBlockRelease: true,
      hitlAction: "Alert Security/QA Lead via n8n Slack workflow & attach failing HTTP headers",
    });
  }

  if (lower.includes("500") || lower.includes("503") || lower.includes("p1001") || lower.includes("prismaclient")) {
    return FailureTriageSchema.parse({
      rootCause: "backend_regression",
      confidence: 0.93,
      summary:
        "Backend server returned 5xx error or PostgreSQL connection/query failure — likely a real product or environment defect.",
      suggestedFix:
        "Correlate x-request-id in server/CloudWatch logs, check Prisma migrations & Postgres healthcheck, and do NOT heal the test.",
      shouldBlockRelease: true,
      hitlAction: "Open High-Priority Draft Jira Bug via n8n with trace.zip + server error snippet",
    });
  }

  if (lower.includes("strict mode violation") || lower.includes("waiting for getby") || lower.includes("locator resolved to")) {
    return FailureTriageSchema.parse({
      rootCause: "locator_changed",
      confidence: 0.91,
      summary:
        "UI locator timed out or matched multiple elements (Strict Mode) — likely caused by an intentional UI copy or layout update.",
      suggestedFix:
        "Inspect live accessibility tree via Playwright MCP (@playwright/mcp) and scope locator with .filter({ hasText }) or updated getByRole() name.",
      shouldBlockRelease: false,
      hitlAction: "Trigger Healer Agent to open a Draft PR (human SDET review required before merge)",
    });
  }

  if (lower.includes("p2002") || lower.includes("already exists") || lower.includes("409") || lower.includes("duplicate")) {
    return FailureTriageSchema.parse({
      rootCause: "test_data_issue",
      confidence: 0.9,
      summary:
        "Unique constraint collision (409 / P2002) indicates shared mutable test data across parallel workers or missed teardown.",
      suggestedFix:
        "Generate unique per-worker slugs/emails (`${Date.now()}`) and ensure cleanup runs inside a `finally` block.",
      shouldBlockRelease: false,
      hitlAction: "Tag spec as test-data-debt in Jira via n8n webhook",
    });
  }

  return FailureTriageSchema.parse({
    rootCause: "flaky_network",
    confidence: 0.82,
    summary:
      "Intermittent timeout or transient network latency detected without a clear 5xx backend crash.",
    suggestedFix:
      "Inspect trace.zip Network tab, replace any static waits with web-first assertions or expect.poll(), and track CI flakiness rate.",
    shouldBlockRelease: false,
    hitlAction: "Log flake event in PostgreSQL/Slack via n8n; open Draft Jira task if flake recurs > 2x",
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body" },
      { status: 400 }
    );
  }

  const parsed = triageRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { specName, errorLog, branch, forwardToN8n, provider } = parsed.data;
  const llmAttempt = await generateStructuredWithLlm({
    requestedProvider: provider,
    systemPrompt:
      "You are a Senior SDET CI Failure Triage Agent. Return ONLY valid JSON matching { rootCause: 'locator_changed'|'backend_regression'|'flaky_network'|'rbac_auth_failure'|'test_data_issue'|'a11y_violation', confidence: number (0..1), summary: string, suggestedFix: string, shouldBlockRelease: boolean, hitlAction: string }. Block release for backend_regression, rbac_auth_failure, and a11y_violation.",
    userPrompt: `Branch: ${branch}\nSpec: ${specName}\nError Log:\n${errorLog}`,
    schema: FailureTriageSchema,
  });

  const triage = llmAttempt.data ?? classifyFailure(errorLog);

  const n8nPayload = {
    event: "ci.playwright.failure_triaged",
    timestamp: new Date().toISOString(),
    branch,
    specName,
    triage,
  };

  let n8nDelivery: { forwarded: boolean; status: string } = {
    forwarded: false,
    status: "Simulated locally (set N8N_TRIAGE_WEBHOOK_URL in .env to live-forward)",
  };

  const webhookUrl = process.env.N8N_TRIAGE_WEBHOOK_URL;
  if (forwardToN8n && webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(n8nPayload),
      });
      n8nDelivery = {
        forwarded: res.ok,
        status: res.ok
          ? `Delivered to n8n webhook (HTTP ${res.status})`
          : `n8n webhook returned HTTP ${res.status}`,
      };
    } catch {
      n8nDelivery = {
        forwarded: false,
        status: "Could not reach N8N_TRIAGE_WEBHOOK_URL",
      };
    }
  }

  return NextResponse.json(
    {
      triage,
      providerUsed: llmAttempt.providerUsed,
      providerNote: llmAttempt.note,
      n8nPayload,
      n8nDelivery,
    },
    { status: 200 }
  );
}
