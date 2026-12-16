import type { SeedTrack } from "./types";

export const track09AiDrivenQe: SeedTrack = {
  slug: "ai-driven-qe",
  title: "AI-Driven Quality Engineering",
  description:
    "Complete 2-part AI-Driven QE syllabus: Part 1 — AI-Assisted Test Authoring & Maintenance (5 chapters: Prompting/Grounding, IDE Assistants, Playwright MCP vs. CLI, Planner/Generator/Healer Agents & Review Guardrails) and Part 2 — End-to-End Agentic QA Workflows with n8n + MCP + LLMs (5 chapters: n8n Anatomy, MCP Toolchain, HITL Gates, End-to-End SDLC Pipeline & Observability).",
  orderIndex: 10,
  isPublished: true,
  lessons: [
    {
      slug: "ai-p1-ch1-prompt-engineering-context-management",
      title: "1. Prompt Engineering & Context Management for QA (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Structured QA Prompting, Context Grounding & Project Rules
- **Structured QA Prompting:** Specify role, app context, acceptance criteria, edge cases, and explicit output constraints (TypeScript, Page Object Model, user-facing locators only).
- **Context Grounding:** Feed PRDs, OpenAPI specs, DOM snapshots, and existing seed tests into the LLM so generated specs follow your repo conventions instead of hallucinating locators or imports.
- **Project Rules & Custom Instructions:** Maintain repo-level AI guidelines (\`.github/copilot-instructions.md\`, \`CLAUDE.md\`, \`.cursorrules\`, or Agent Skills) to enforce fixture and assertion standards team-wide.`,
      codeSnippet: `// Example repo rule snippet (CLAUDE.md / copilot-instructions.md)
// 1. Always use getByRole / getByLabel — never brittle CSS classes.
// 2. Reuse storageState fixtures from e2e/fixtures.ts.
// 3. Never use page.waitForTimeout().`,
    },
    {
      slug: "ai-p1-ch2-ai-coding-assistants-ide",
      title: "2. AI Coding Assistants in the IDE (Basics to Intermediate)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### Copilot, Cursor, Claude Code, Migration & AI-Assisted Debugging
- **Multi-File Agent Modes:** Scaffold Page Objects, refactor brittle selectors, generate data-driven test tables, and write Zod/Ajv API contract assertions.
- **Test Migration:** Convert legacy Selenium/Cypress scripts into Playwright TypeScript or extract duplicated steps into custom \`test.extend()\` fixtures.
- **AI-Assisted Debugging:** Use Playwright's **"Copy prompt"** button in HTML Report, Trace Viewer, and UI Mode — alongside \`--debug=cli\` and \`npx playwright trace\` — to feed rich failure context straight to an LLM.`,
      codeSnippet: `# Capture structured failure trace and inspect via Playwright CLI
npx playwright test --trace on
npx playwright show-report`,
    },
    {
      slug: "ai-p1-ch3-playwright-mcp-vs-cli",
      title: "3. Playwright MCP vs. Playwright CLI (Intermediate)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### \`@playwright/mcp\` vs. \`@playwright/cli\`
- **Playwright MCP (\`@playwright/mcp\`):** Exposes a live browser to MCP clients (VS Code, Claude Code, Cursor) using **structured accessibility snapshots** instead of fragile pixel screenshots.
  - Key flags: \`--headless\`, \`--caps=testing\` (verification/locator tools), \`--snapshot-mode none\` (reduces token bloat), \`--extension\` (attach to authenticated sessions).
- **Playwright CLI (\`@playwright/cli\`):** Drives the browser via shell commands paired with agent skills (\`playwright-cli install --skills\`).
- **Choosing MCP vs. CLI:** Use **Playwright CLI** for token-efficient coding-agent tasks (snapshots saved to files and read on demand), and **Playwright MCP** for interactive, introspection-heavy exploration or multi-MCP workflows.`,
      codeSnippet: `# Start Playwright MCP with testing capabilities enabled
npx @playwright/mcp@latest --headless --caps=testing`,
    },
    {
      slug: "ai-p1-ch4-playwright-test-agents",
      title: "4. Playwright Test Agents: Planner, Generator & Healer (Intermediate to Advanced)",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### \`npx playwright init-agents\`, Seed Tests & The 3-Stage Loop
- **Bootstrap:** \`npx playwright init-agents --loop=vscode|claude|copilot|codex|opencode\` backed by \`playwright run-test-mcp-server\`.
- **Seed Tests:** Provide a foundational seed test (with \`storageState\` auth & fixtures) so agents start in an authenticated, ready-to-test state.
- **Three-Stage Agentic Loop:**
  1. **Planner:** Explores the live app (read-only on test code) and writes a human-readable Markdown test plan in \`specs/\`.
  2. **Generator (Executor):** Reads the approved plan, runs each step live to verify locators/assertions, and emits runnable \`.spec.ts\` files.
  3. **Healer:** Replays failing steps, inspects UI/console/network, patches broken locators or waits, and re-runs until green (or marks \`test.skip\` if the product feature is genuinely broken).`,
      codeSnippet: `# Initialize Playwright Planner, Generator, and Healer agent definitions
npx playwright init-agents --loop=vscode`,
    },
    {
      slug: "ai-p1-ch5-review-discipline-guardrails-security",
      title: "5. Review Discipline, Guardrails & Security (Advanced)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Preventing False Passes, Mutation Checks & AI Security Hygiene
- **Never Auto-Merge Healer Commits:** Review every diff to ensure a "healed" locator or \`test.skip\` did not silently mask a real product bug.
- **Mutation Sanity Checks:** Deliberately break the feature or assertion to verify AI-generated tests actually fail when regressions occur.
- **AI Security Hygiene:** Never point autonomous browser agents at production customer data; isolate credentials via ephemeral \`storageState\` and defend against prompt injection from untrusted web content.`,
      codeSnippet: `// Always verify AI-generated assertions fail when expected behavior breaks
// Reject tautological assertions like expect(true).toBe(true) in PR reviews.`,
    },
    {
      slug: "ai-p2-ch1-n8n-agentic-orchestration-fundamentals",
      title: "1. Agentic Orchestration Fundamentals in n8n (Basics)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### Core n8n Agent Anatomy, Tool Calling & Model Routing
- **Anatomy:** Combine **Triggers** (Webhooks, Jira, GitHub, Cron), **AI Agent Nodes** (LLM + System Prompt + Memory + Tools), and deterministic logic nodes (\`IF\`, \`Switch\`, \`Loop\`, \`Merge\`).
- **Tool Calling & Structured Outputs:** Use n8n's \`$fromAI()\` expressions for dynamic tool inputs and constrain outputs with **Structured Output Parsers (JSON Schema)** so downstream nodes never break.
- **Model Routing & Cost Control:** Route fast/cheap models for triage & formatting and stronger reasoning models for test-case design and code generation.`,
      codeSnippet: `// Structured JSON Schema enforced on n8n AI Agent output
{
  "category": "LOCATOR_DRIFT | PRODUCT_BUG | ENV_FLAKE",
  "confidence": 0.92,
  "recommendedAction": "Open draft fix PR"
}`,
    },
    {
      slug: "ai-p2-ch2-connecting-qa-toolchain-mcp-apis",
      title: "2. Connecting the QA Toolchain via MCP & APIs (Intermediate)",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### n8n as MCP Client/Server & Secret Hygiene
- Connect n8n agents to **Jira MCP, GitHub MCP, Playwright MCP, Slack MCP, and PostgreSQL MCP** so agents read stories, inspect live DOMs, open draft PRs, and query databases through one standard protocol.
- **Credential Hygiene:** Store all Jira/GitHub/Slack/LLM keys in encrypted n8n credentials, disable unauthenticated public webhook triggers, and enforce least-privilege tokens.`,
      codeSnippet: `# Standard MCP toolchain connected to n8n AI Agent:
# Jira MCP -> Playwright MCP -> GitHub MCP -> Slack MCP`,
    },
    {
      slug: "ai-p2-ch3-human-in-the-loop-patterns",
      title: "3. Human-in-the-Loop (HITL) Patterns (Intermediate to Advanced)",
      orderIndex: 8,
      isPublished: true,
      contentMd: `### Three Core HITL Gates & Implementing Them in n8n
1. **Approval:** Sign-off before irreversible/high-impact actions (merging PRs, creating prod bugs).
2. **Review:** Validating AI-generated manual test cases or automation diffs before the next stage runs.
3. **Escalation:** Routing low-confidence or ambiguous triage decisions to a human QA engineer.
- Implement gates using n8n's **Wait (Webhook / Form / Slack Interactive Approval)** nodes or native Jira workflow approval transitions.`,
      codeSnippet: `// n8n HITL Gate: Wait for Slack interactive "Approve" / "Request Changes" callback
// before advancing from Manual Test Case Generation to Playwright Codegen.`,
    },
    {
      slug: "ai-p2-ch4-end-to-end-sdlc-agent-pipeline",
      title: "4. End-to-End SDLC Agent Pipeline Architecture (Advanced)",
      orderIndex: 9,
      isPublished: true,
      contentMd: `### Full Jira → CI/CD Multi-Agent Pipeline with Human Checkpoints
\`\`\`mermaid
flowchart LR
  Jira["1. Jira Ready for QA"] --> Manual["2. Manual Test Cases<br/>(HITL Review #1)"]
  Manual --> Auto["3. Playwright .spec.ts<br/>Draft PR (HITL Review #2)"]
  Auto --> CI["4. GitHub Actions Docker<br/>+ Triage / Healer"]
  CI --> Merge["5. Human PR Merge"]
  CI --> Bug["6. Deduplicated Jira Bug"]
\`\`\`
1. **Requirement Ingestion:** Jira webhook fetches story, AC, Confluence/Figma/API specs and flags ambiguities.
2. **Manual Test Case Generation → Human Review #1:** Generates happy/negative/boundary cases and upserts by Test Case ID, pausing at Slack/Jira HITL approval.
3. **Automation Script Generation → Human Review #2:** Pulls approved cases + repo POM/fixtures + Playwright MCP DOM inspection and opens a draft PR.
4. **CI/CD Execution & Self-Healing Loop:** GitHub Actions runs Dockerized Playwright; Triage/Healer classifies locator issue vs. real product defect.
5. **Human PR Review & Merge:** Branch protection enforces human approval before merge.
6. **Automated Bug Logging & Deduplication:** Searches existing Jira issues first, then files a structured bug with steps, logs, CI link, and trace/screenshot attachments.`,
      codeSnippet: `// Deduplication check before filing a Jira bug from CI triage
const existing = await jira.search(\`project = QE AND status != Done AND text ~ "\${errorSignature}"\`);
if (existing.total === 0) await jira.createBug(structuredBugPayload);`,
    },
    {
      slug: "ai-p2-ch5-observability-evaluation-reliability",
      title: "5. Observability, Evaluation & Reliability of QA Agents (Advanced)",
      orderIndex: 10,
      isPublished: true,
      contentMd: `### Error Handling, Idempotency, Agent KPIs & Audit Trails
- **Error Handling & Idempotency:** Configure n8n error workflows, dead-letter alerts, and idempotent upserts so retrying a failed workflow never creates duplicate Jira bugs or duplicate PRs.
- **Evaluating QA Agents:** Track manual test approval rate, PR rework rate, false-positive bug rate, token cost per story, and cycle time saved.
- **Audit Trails:** Log every agent decision, prompt version, tool call, and human approval back to the Jira ticket or PR for full governance traceability.`,
      codeSnippet: `// Key QA Agent KPIs logged per workflow execution
// { approvalRate: 0.91, falsePositiveBugRate: 0.03, tokenCostUsd: 0.14 }`,
      quiz: {
        title: "AI-Driven Quality Engineering Mastery Check",
        questions: [
          {
            question: "In Playwright's 3-stage Test Agent loop, what is the exact role of the Planner agent?",
            options: [
              "Auto-merging PRs into main",
              "Exploring the live app (read-only on test code) and writing a human-readable Markdown test plan in `specs/`",
              "Deleting flaky tests",
              "Replacing GitHub Actions",
            ],
            correctIndex: 1,
            explanation: "The Planner explores the live application and produces a reviewable Markdown plan before any `.spec.ts` code is generated.",
          },
          {
            question: "Why must Human-in-the-Loop (HITL) gates be enforced on Healer commits and n8n SDLC pipelines?",
            options: [
              "To prevent a 'healed' locator or `test.skip` from silently masking a genuine application regression",
              "Because Playwright cannot run in Docker",
              "Because n8n does not support webhooks",
              "To increase token costs",
            ],
            correctIndex: 0,
            explanation: "Human review ensures AI fixes never hide real product bugs or merge unverified changes blindly.",
          },
        ],
      },
    },
  ],
};
