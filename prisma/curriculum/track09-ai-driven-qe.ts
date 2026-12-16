import type { SeedTrack } from "./types";

export const track09AiDrivenQe: SeedTrack = {
  slug: "ai-driven-qe",
  title: "AI-Driven Quality Engineering",
  description:
    "Core concentration track (TypeScript-based): Master Part 1 — AI-Assisted Test Authoring (Prompting, Grounding, IDE Assistants, Playwright MCP vs. CLI, Planner/Generator/Healer Agents & Guardrails) and Part 2 — End-to-End Agentic QA Workflows (n8n + MCP + HITL + Jira → CI/CD Pipeline & Observability) with 4–5 concrete examples per chapter.",
  orderIndex: 10,
  isPublished: true,
  lessons: [
    {
      slug: "ai-p1-ch1-prompt-engineering-context-management",
      title: "1. Prompt Engineering & Context Management for QA (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Structured QA Prompting, Context Grounding & Repo Rules
AI generates brittle, hallucinated tests when given vague 1-line prompts — and **production-ready Playwright TypeScript** when grounded in real context!

### Practical Examples (5 Grounded QA Prompting Patterns)
1. **Example 1 — Role + AC + Constraints Prompt Template:** Enforce TypeScript, POM, \`getByRole\`, and zero \`waitForTimeout()\`.
2. **Example 2 — Grounding with OpenAPI Spec + Zod:** Paste the exact \`/api/tracks\` schema so generated API assertions match real JSON fields.
3. **Example 3 — Grounding with Live Accessibility Tree:** Feed a trimmed ARIA snapshot instead of raw HTML so the LLM never invents fake \`data-testid\`s.
4. **Example 4 — Repo-Level AI Rules (\`CLAUDE.md\` / \`.github/copilot-instructions.md\`):** Encode team fixtures, naming conventions, and auth patterns once.
5. **Example 5 — Structured JSON/Zod Output for Automation Tools:** Force deterministic JSON schemas at \`temperature: 0\`.`,
      codeSnippet: `// Example 4 & 5: Structured Zod schema + Grounded TypeScript prompt builder
import { z } from "zod";

export const GeneratedScenarioSchema = z.object({
  title: z.string(),
  priority: z.enum(["P0", "P1", "P2"]),
  steps: z.array(z.string()).min(2),
  assertions: z.array(z.string()).min(1),
});

export function buildGroundedQaPrompt(story: string, existingFixturePath: string) {
  return [
    "Role: Senior Playwright TypeScript SDET.",
    \`Reuse custom fixtures from \${existingFixturePath}.\`,
    "Rules: Use getByRole/getByLabel only. Never use waitForTimeout().",
    \`User Story & Acceptance Criteria:\\n\${story}\`,
  ].join("\\n");
}`,
    },
    {
      slug: "ai-p1-ch2-ai-coding-assistants-ide",
      title: "2. AI Coding Assistants in the IDE (Basics to Intermediate)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### GitHub Copilot, Cursor, Claude Code & AI-Assisted Debugging
- **Multi-File Authoring:** Generate Page Objects, custom \`test.extend()\` fixtures, data-driven JSON tables, and Zod API validators in minutes.
- **Legacy Migration:** Convert Selenium Java or Cypress specs into idiomatic Playwright TypeScript while preserving assertions.
- **Playwright "Copy prompt" Debugging:** Click **"Copy prompt"** in Playwright HTML Report, Trace Viewer, or UI Mode (alongside \`--debug=cli\` and \`npx playwright trace\`) to hand exact DOM + stack + network failure context to an LLM.

### Practical Examples (4 IDE AI Workflows)
1. **Example 1 — Scaffolding a Page Object + Custom Fixture Together.**
2. **Example 2 — Refactoring Brittle CSS Selectors into \`getByRole()\` + \`.filter()\`.**
3. **Example 3 — Migrating a Cypress \`cy.intercept\` Test to Playwright \`page.route()\`.**
4. **Example 4 — Root-Cause Triage Using Playwright's "Copy prompt" Output.**`,
      codeSnippet: `# Example 3: Migrating Cypress -> Playwright TypeScript
# Before (Cypress):
# cy.intercept('GET', '/api/tracks').as('getTracks');
# cy.visit('/roadmap'); cy.wait('@getTracks');

# After (Playwright TypeScript):
# const resPromise = page.waitForResponse((r) => r.url().includes('/api/tracks'));
# await page.goto('/roadmap');
# await resPromise;`,
    },
    {
      slug: "ai-p1-ch3-playwright-mcp-vs-cli",
      title: "3. Playwright MCP vs. Playwright CLI (Intermediate)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### Choosing \`@playwright/mcp\` vs. \`@playwright/cli\`
| Dimension | Playwright MCP (\`@playwright/mcp\`) | Playwright CLI (\`@playwright/cli\`) |
| :--- | :--- | :--- |
| **How It Works** | Persistent MCP server exposing browser tools + ARIA snapshots | Shell commands paired with agent skills (\`playwright-cli install --skills\`) |
| **Token Efficiency** | Streams snapshots in tool responses | Saves snapshots to files and reads on demand (very low token use) |
| **Best Use Case** | Interactive exploratory testing, multi-MCP workflows (Jira + Playwright + Postgres) | Fast, token-efficient coding-agent tasks inside terminal loops |

### Practical Examples (4 MCP & CLI Configurations)
1. **Example 1 — Starting Playwright MCP Headless with Testing Tools (\`--caps=testing\`).**
2. **Example 2 — Reducing Context Bloat with \`--snapshot-mode none\`.**
3. **Example 3 — Attaching to an Authenticated Session via \`--extension\`.**
4. **Example 4 — Installing Agent Skills for \`@playwright/cli\`.**`,
      codeSnippet: `# Example 1: Playwright MCP with verification & locator tools
npx @playwright/mcp@latest --headless --caps=testing

# Example 2: Trim snapshot bloat on large SPAs
npx @playwright/mcp@latest --headless --snapshot-mode none

# Example 3: Attach to existing authenticated browser session
npx @playwright/mcp@latest --extension

# Example 4: Install Playwright CLI agent skills
npx @playwright/cli install --skills`,
    },
    {
      slug: "ai-p1-ch4-playwright-test-agents",
      title: "4. Playwright Test Agents: Planner, Generator & Healer (Intermediate to Advanced)",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### The 3-Stage Playwright Agentic Loop
\`\`\`mermaid
flowchart LR
  Seed["Seed Test<br/>(storageState + Fixtures)"] --> Planner["1. Planner Agent<br/>Explores live app -> specs/*.md"]
  Planner -->|"Human Review"| Gen["2. Generator Agent<br/>Verifies live locators -> tests/*.spec.ts"]
  Gen --> Healer["3. Healer Agent<br/>Replays failures -> patches locator/wait"]
\`\`\`

### Practical Examples (4 Test Agent Patterns)
1. **Example 1 — Bootstrapping Agents with \`npx playwright init-agents --loop=vscode\`.**
2. **Example 2 — Writing a Foundational Seed Test (\`e2e/seed.spec.ts\`) with Auth State.**
3. **Example 3 — Reviewing a Planner Markdown Spec (\`specs/curriculum.plan.md\`) Before Codegen.**
4. **Example 4 — Auditing a Healer Diff (Locator Fix vs. Genuine Product Bug \`test.skip\`).**`,
      codeSnippet: `# Example 1: Initialize Planner, Generator & Healer agent definitions
npx playwright init-agents --loop=vscode

# Example 2: e2e/seed.spec.ts (gives agents an authenticated starting point)
# import { test } from "./fixtures";
# test("seed authenticated learner session", async ({ page }) => {
#   await page.goto("/roadmap");
# });`,
    },
    {
      slug: "ai-p1-ch5-review-discipline-guardrails-security",
      title: "5. Review Discipline, Guardrails & Security (Advanced)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Keeping AI-Generated Tests Honest, Safe & Bug-Catching
- **Never Auto-Merge Healer Commits:** A "healed" locator or \`test.skip\` can silently hide a real P0 bug!
- **Mutation Sanity Checks:** Deliberately break a feature (or invert an assertion) to prove the AI-generated test actually fails when the app regresses.
- **AI Security Hygiene:** Never point autonomous agents at production data; isolate ephemeral \`storageState\` credentials and defend against prompt injection hidden inside untrusted web pages.

### Practical Examples (4 Guardrail & Security Patterns)
1. **Example 1 — Catching a Tautological AI Assertion (\`expect(true).toBe(true)\`).**
2. **Example 2 — Running a 30-Second Mutation Sanity Check Before PR Approval.**
3. **Example 3 — Blocking Prod URLs Inside Autonomous Agent Configs.**
4. **Example 4 — Sanitizing Untrusted DOM Text Before Sending to an LLM.**`,
      codeSnippet: `// Example 3: Hard guardrail preventing autonomous agents from hitting production
export function assertNonProdTarget(url: string): void {
  const host = new URL(url).hostname;
  if (host === "nextgenqe.nirmal-thanga.com" || host.includes("prod")) {
    throw new Error(\`BLOCKED: Autonomous agent cannot target production host: \${host}\`);
  }
}`,
    },
    {
      slug: "ai-p2-ch1-n8n-agentic-orchestration-fundamentals",
      title: "1. Agentic Orchestration Fundamentals in n8n (Basics)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### Core n8n Agent Anatomy, \`$fromAI()\` & Model Routing
- **Building Blocks:** Triggers (Webhooks, Jira, GitHub, Cron) + AI Agent Nodes (LLM + System Prompt + Memory + Tools) + Deterministic Logic (\`IF\`, \`Switch\`, \`Loop\`, \`Merge\`).
- **Dynamic Tool Inputs & Structured Outputs:** Populate tool parameters with \`$fromAI("issueKey", "Jira issue key")\` and enforce strict JSON Schema via **Structured Output Parsers**.
- **Model Routing:** Use fast/cheap models (Gemini Flash / GPT-4o-mini) for log triage & formatting, and reasoning models for test-case design & codegen.

### Practical Examples (4 n8n Orchestration Patterns)
1. **Example 1 — GitHub Actions Failure Webhook Trigger → n8n.**
2. **Example 2 — Structured Output Parser Classifying \`LOCATOR_DRIFT\` vs. \`PRODUCT_BUG\`.**
3. **Example 3 — Dynamic \`$fromAI()\` Jira Ticket Lookup Tool.**
4. **Example 4 — Tiered Model Routing (Flash for Triage, Pro for Codegen).**`,
      codeSnippet: `// Example 2: JSON Schema enforced on n8n Structured Output Parser
{
  "type": "object",
  "required": ["category", "confidence", "summary", "suggestedFix"],
  "properties": {
    "category": { "type": "string", "enum": ["LOCATOR_DRIFT", "PRODUCT_BUG", "ENV_FLAKE"] },
    "confidence": { "type": "number", "minimum": 0, "maximum": 1 },
    "summary": { "type": "string" },
    "suggestedFix": { "type": "string" }
  }
}`,
    },
    {
      slug: "ai-p2-ch2-connecting-qa-toolchain-mcp-apis",
      title: "2. Connecting the QA Toolchain via MCP & APIs (Intermediate)",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### n8n as MCP Client/Server & Credential Hygiene
- Connect n8n AI Agents directly to **Jira MCP, GitHub MCP, Playwright MCP, Slack MCP, and PostgreSQL MCP** through one standardized protocol.
- **Credential Hygiene:** Store all tokens in encrypted n8n credentials, require HMAC/Bearer auth on webhook triggers, and grant least-privilege scopes (e.g., \`pull_requests: write\`, never admin repo delete).

### Practical Examples (4 Toolchain Integration Patterns)
1. **Example 1 — Jira MCP Reading Story AC & Linked Specs.**
2. **Example 2 — Playwright MCP Inspecting Live Staging Accessibility Tree.**
3. **Example 3 — GitHub MCP Opening a Draft PR with New \`.spec.ts\` Diff.**
4. **Example 4 — Webhook HMAC Signature Verification Before Running Agent.**`,
      codeSnippet: `// Example 4: Verify GitHub/CI webhook HMAC signature before triggering agent
import { createHmac, timingSafeEqual } from "node:crypto";

export function verifyWebhookSignature(body: string, signature: string, secret: string): boolean {
  const expected = "sha256=" + createHmac("sha256", secret).update(body).digest("hex");
  return timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}`,
    },
    {
      slug: "ai-p2-ch3-human-in-the-loop-patterns",
      title: "3. Human-in-the-Loop (HITL) Patterns (Intermediate to Advanced)",
      orderIndex: 8,
      isPublished: true,
      contentMd: `### The 3 Core HITL Gates in n8n
1. **Approval:** Mandatory human sign-off before high-impact actions (merging PRs, filing production bugs).
2. **Review:** QA Engineer validates AI-generated manual test cases or automation code before advancing.
3. **Escalation:** Route low-confidence (\`< 0.75\`) triage results directly to a human SDET on Slack.

### Practical Examples (4 HITL Implementation Patterns)
1. **Example 1 — n8n Wait Node (Slack Interactive Approve / Reject Buttons).**
2. **Example 2 — Confidence-Threshold Branch (\`IF confidence < 0.75 → Escalate\`).**
3. **Example 3 — Jira Workflow Transition Approval Gate.**
4. **Example 4 — Timeout Reminder + Safe Auto-Cancel If Unapproved in 24h.**`,
      codeSnippet: `// Example 2: Confidence routing rule inside n8n IF node
const shouldEscalateToHuman = triageResult.confidence < 0.75 || triageResult.category === "PRODUCT_BUG";`,
    },
    {
      slug: "ai-p2-ch4-end-to-end-sdlc-agent-pipeline",
      title: "4. End-to-End SDLC Agent Pipeline Architecture (Advanced)",
      orderIndex: 9,
      isPublished: true,
      contentMd: `### Complete Jira → Manual Cases → Playwright PR → CI Triage → Deduplicated Bug Pipeline
\`\`\`mermaid
flowchart LR
  S1["1. Jira Ready for QA"] --> S2["2. Manual Cases<br/>(HITL Review #1)"]
  S2 --> S3["3. Playwright Draft PR<br/>(HITL Review #2)"]
  S3 --> S4["4. GitHub Actions Docker<br/>+ Triage / Healer"]
  S4 --> S5["5. Human PR Merge"]
  S4 --> S6["6. Deduplicated Jira Bug"]
\`\`\`

### Practical Examples (5 End-to-End Pipeline Stages)
1. **Example 1 — Stage 1 (Requirement Ingestion):** Jira webhook fetches story AC + Confluence/Swagger links and comments missing edge cases.
2. **Example 2 — Stage 2 (Manual Test Cases + HITL #1):** Generates happy/negative/boundary cases, upserts by Test Case ID, and waits for QA Slack approval.
3. **Example 3 — Stage 3 (Playwright Codegen + HITL #2):** Reads approved cases + repo POMs + Playwright MCP DOM and opens a Draft PR.
4. **Example 4 — Stage 4 (CI Execution + Triage/Healer):** GitHub Actions runs Dockerized Playwright; failure webhook classifies locator drift vs. product bug.
5. **Example 5 — Stage 5 (Human Merge + Bug Deduplication):** Searches existing open Jira bugs before filing a structured defect with trace/screenshot links.`,
      codeSnippet: `// Example 5: Idempotent Jira bug deduplication before filing
async function fileBugIfNotDuplicate(signature: string, summary: string) {
  const jql = \`project = QE AND status != Done AND text ~ "\${signature}"\`;
  // 1. Search existing open bugs matching error signature
  // 2. If found -> add comment with latest CI run URL
  // 3. If not found -> create structured Jira Bug with trace & screenshot links
  return { jql, summary };
}`,
    },
    {
      slug: "ai-p2-ch5-observability-evaluation-reliability",
      title: "5. Observability, Evaluation & Reliability of QA Agents (Advanced)",
      orderIndex: 10,
      isPublished: true,
      contentMd: `### Error Workflows, Idempotency, Agent KPIs & Audit Trails
- **Error Handling & Idempotency:** Configure n8n Error Workflows, dead-letter Slack alerts, and idempotency keys (\`jiraKey + commitSha\`) so retries never create duplicate bugs or PRs.
- **Evaluating QA Agents:** Measure **manual test approval rate**, **PR rework rate**, **false-positive bug rate**, **token cost per story**, and **cycle time saved**.
- **Audit Trails:** Log prompt version, model name, tool calls, and approver ID back to Jira/PR for compliance.

### Practical Examples (4 Reliability & Governance Patterns)
1. **Example 1 — Idempotency Key Guard (\`\${jiraKey}:\${commitSha}\`).**
2. **Example 2 — n8n Error Workflow Dead-Letter Notification.**
3. **Example 3 — Weekly Agent Quality KPIs Calculation.**
4. **Example 4 — Audit Trail Footer Comment Posted on Every AI PR.**`,
      codeSnippet: `// Example 1 & 3: Idempotency key + Weekly QA Agent KPIs
export interface QaAgentRunMetric {
  idempotencyKey: string; // e.g. "QE-412:943160b"
  approvedWithoutEdits: boolean;
  falsePositiveBug: boolean;
  tokenCostUsd: number;
}

export function summarizeAgentKpis(runs: QaAgentRunMetric[]) {
  const total = runs.length || 1;
  return {
    approvalRate: runs.filter((r) => r.approvedWithoutEdits).length / total,
    falsePositiveRate: runs.filter((r) => r.falsePositiveBug).length / total,
    avgCostUsd: runs.reduce((s, r) => s + r.tokenCostUsd, 0) / total,
  };
}`,
    },
  ],
};
