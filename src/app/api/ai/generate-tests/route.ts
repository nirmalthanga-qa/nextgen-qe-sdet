import { NextResponse } from "next/server";
import { z } from "zod";
import { computeLocalEmbedding, toPgVectorLiteral } from "@/lib/embeddings";
import { generateStructuredWithLlm } from "@/lib/llm";
import { prisma } from "@/lib/prisma";

const generateRequestSchema = z.object({
  story: z
    .string()
    .trim()
    .min(15, "Provide a User Story or Acceptance Criteria (min 15 characters)")
    .max(2000),
  targetRoute: z
    .string()
    .trim()
    .regex(/^\//, "Target route must start with / (e.g., /admin)")
    .default("/"),
  includeRbac: z.boolean().default(true),
  includeA11y: z.boolean().default(true),
  provider: z.enum(["local", "auto", "gemini", "openai"]).default("local"),
});

const GeneratedOutputSchema = z.object({
  summary: z.string(),
  scenarios: z.array(
    z.object({
      id: z.string(),
      category: z.enum([
        "HAPPY_PATH",
        "NEGATIVE_BOUNDARY",
        "RBAC_SECURITY",
        "ACCESSIBILITY",
      ]),
      technique: z.string(),
      title: z.string(),
      expectedOutcome: z.string(),
    })
  ),
  playwrightSpec: z.string(),
});

interface VectorRef {
  title: string;
  href: string;
  source_type: string;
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

  const parsed = generateRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { story, targetRoute, includeRbac, includeA11y, provider } = parsed.data;
  const queryVector = toPgVectorLiteral(computeLocalEmbedding(story));

  const groundedSources = await prisma.$queryRaw<VectorRef[]>`
    SELECT title, href, source_type
    FROM knowledge_chunks
    ORDER BY embedding <=> ${queryVector}::vector ASC
    LIMIT 3
  `;

  const cleanTitle = story.split(/\r?\n/)[0].slice(0, 72).replace(/"/g, "'");

  const scenarios: z.infer<typeof GeneratedOutputSchema>["scenarios"] = [
    {
      id: "TC-01",
      category: "HAPPY_PATH",
      technique: "Use Case / Equivalence Partitioning",
      title: `Verify primary flow on ${targetRoute} satisfies acceptance criteria`,
      expectedOutcome:
        "Page renders expected heading and interactive controls; valid submission returns HTTP 200/201 and persists state in PostgreSQL.",
    },
    {
      id: "TC-02",
      category: "NEGATIVE_BOUNDARY",
      technique: "Boundary Value Analysis & Error Guessing",
      title: `Reject empty, malformed, or boundary-violating inputs on ${targetRoute}`,
      expectedOutcome:
        "API returns HTTP 400 with field-level Zod validation details; UI displays an accessible role='alert' banner without crashing.",
    },
  ];

  if (includeRbac) {
    scenarios.push({
      id: "TC-03",
      category: "RBAC_SECURITY",
      technique: "AuthN / AuthZ Security Matrix",
      title: `Enforce authentication (401) and role authorization (403) around ${targetRoute}`,
      expectedOutcome:
        "Unauthenticated guests are redirected/rejected with 401; unauthorized roles receive 403 Forbidden and cannot mutate data.",
    });
  }

  if (includeA11y) {
    scenarios.push({
      id: "TC-04",
      category: "ACCESSIBILITY",
      technique: "WCAG 2.1 AA (POUR + @axe-core/playwright)",
      title: `Scan ${targetRoute} in Light & Dark modes and validate keyboard focus`,
      expectedOutcome:
        "0 Serious/Critical axe-core violations (4.5:1 text contrast, semantic labels) and full Tab/Enter keyboard operability.",
    });
  }

  const playwrightSpec = `import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';

// Grounded Spec Generated for: ${cleanTitle}
test.describe('Generated Suite: ${targetRoute}', () => {
  test('TC-01: happy path renders ${targetRoute} cleanly @smoke', async ({ page }) => {
    await page.goto('${targetRoute}');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
${
  includeRbac
    ? `
  test('TC-03: enforces RBAC protection against unauthorized API calls @rbac', async ({ request }) => {
    const res = await request.get('/api/admin/overview');
    expect(res.status()).toBe(401);
  });`
    : ""
}${
    includeA11y
      ? `
  test('TC-04: passes WCAG 2.1 AA scan on ${targetRoute} @a11y', async ({ page }) => {
    await page.goto('${targetRoute}');
    const scan = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(scan.violations).toEqual([]);
  });`
      : ""
  }
});`;

  const localFallback = GeneratedOutputSchema.parse({
    summary: `Generated ${scenarios.length} structured scenarios + Playwright TypeScript spec grounded in ${groundedSources.length} pgvector knowledge references.`,
    scenarios,
    playwrightSpec,
  });

  const groundedRefsText = groundedSources
    .map((s) => `- [${s.source_type}] ${s.title} (${s.href})`)
    .join("\n");

  const llmAttempt = await generateStructuredWithLlm({
    requestedProvider: provider,
    systemPrompt:
      "You are a Principal SDET. Return ONLY valid JSON matching { summary: string, scenarios: [{ id, category ('HAPPY_PATH'|'NEGATIVE_BOUNDARY'|'RBAC_SECURITY'|'ACCESSIBILITY'), technique, title, expectedOutcome }], playwrightSpec: string }. Use Playwright TypeScript with getByRole/getByLabel only, zero waitForTimeout, and AxeBuilder if includeA11y=true.",
    userPrompt: `User Story:\n${story}\n\nTarget Route: ${targetRoute}\nincludeRbac: ${includeRbac}\nincludeA11y: ${includeA11y}\n\nGrounded pgvector references:\n${groundedRefsText}`,
    schema: GeneratedOutputSchema,
  });

  const validated = llmAttempt.data ?? localFallback;

  return NextResponse.json(
    {
      ...validated,
      providerUsed: llmAttempt.providerUsed,
      providerNote: llmAttempt.note,
      guardrails: [
        "Uses user-facing getByRole() locators only (zero brittle XPath or waitForTimeout)",
        "Validated via strict Zod Structured Output schema",
        "Human-in-the-Loop: review & refine assertions in Draft PR before merging",
      ],
      groundedSources: groundedSources.map((s) => ({
        title: s.title,
        href: s.href,
        sourceType: s.source_type,
      })),
    },
    { status: 200 }
  );
}
