import type { SeedTrack } from "./types";

export const track08CloudAws: SeedTrack = {
  slug: "cloud-qe-aws",
  title: "Cloud Infrastructure for QE / SDET (AWS)",
  description:
    "Test, observe, and troubleshoot cloud-native applications on AWS: IAM least privilege, S3 test report hosting, CloudWatch logs & alarms, RDS PostgreSQL staging environments, Lambda/API Gateway testing, and release verification.",
  orderIndex: 10,
  isPublished: true,
  lessons: [
    {
      slug: "aws-core-architecture-and-iam",
      title: "Core AWS Services for SDETs & IAM Least-Privilege CI Roles",
      orderIndex: 1,
      isPublished: true,
      contentMd: `# Core AWS Services for SDETs & IAM Least Privilege

Most enterprise web applications run on cloud infrastructure (with **AWS** leading the market). Understanding the cloud architecture behind your Application Under Test (AUT) lets you diagnose staging failures **5x faster** than staring at a generic UI error banner.

## Visual Map: Typical AWS Web Application Architecture for SDETs

\`\`\`mermaid
flowchart LR
  User["User / Playwright"] --> CF["CloudFront CDN<br/>(Watch for stale cache!)"]
  CF --> ALB["ALB / API Gateway<br/>(x-amzn-requestid · 429 Throttling)"]
  ALB --> Compute["ECS Containers / Lambda<br/>(Next.js + REST APIs)"]
  Compute --> RDS[("RDS PostgreSQL<br/>Private Subnet")]
  Compute --> SQS["SQS Queue -> Async Worker<br/>+ Dead-Letter Queue (DLQ)"]
  Compute --> CW["CloudWatch Logs & Alarms<br/>(5XX · p95 Latency)"]
  CI["GitHub Actions (OIDC)"] -->|"Assume Short-Lived IAM Role"| S3[("S3 QA Reports Bucket<br/>Shareable HTML URLs")]
\`\`\`

## Core AWS Services & Common QA Bugs to Watch For

| AWS Layer | Services | Classic Production Defects QA Catches |
| :--- | :--- | :--- |
| **Edge & CDN** | **CloudFront**, **Route 53** | Stale cached JS bundles or API responses served right after deployment |
| **Routing & API** | **ALB**, **API Gateway** | 29-second hard API Gateway timeout, CORS preflight stripped, \`429\` throttling |
| **Compute** | **ECS/Fargate**, **EKS**, **Lambda** | Container OOM crashes, Lambda cold-start \`p99\` spikes, missing env vars |
| **Data & Storage** | **RDS PostgreSQL**, **S3** | Connection pool exhaustion, wrong S3 bucket permissions (\`403 AccessDenied\`) |
| **Observability** | **CloudWatch Logs & Alarms** | Silent \`500\` errors or slow SQL queries with zero alerting configured |

## IAM Least Privilege & Keyless GitHub OIDC

> [!CAUTION]
> **Never store permanent \`AWS_ACCESS_KEY_ID\` / \`AWS_SECRET_ACCESS_KEY\` credentials in GitHub Secrets** when OIDC is available! Static keys never expire and are a top cloud breach vector.

Instead, configure **GitHub Actions OIDC** (\`aws-actions/configure-aws-credentials@v4\`):
1. GitHub signs a short-lived JWT proving *"this run came from \`repo:org/nextgen-qe-sdet:ref:refs/heads/main\`"*.
2. AWS STS validates the token and hands back temporary credentials scoped strictly via **Least Privilege** (e.g., \`s3:PutObject\` *only* to \`nextgen-qe-reports/*\` and \`logs:FilterLogEvents\` *only* on staging log groups).`,
      codeSnippet: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "UploadQATestReportsOnly",
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:ListBucket"],
      "Resource": [
        "arn:aws:s3:::nextgen-qe-reports",
        "arn:aws:s3:::nextgen-qe-reports/*"
      ]
    },
    {
      "Sid": "ReadStagingCloudWatchLogsOnly",
      "Effect": "Allow",
      "Action": ["logs:FilterLogEvents", "logs:StartQuery", "logs:GetQueryResults"],
      "Resource": "arn:aws:logs:us-east-1:123456789012:log-group:/nextgen/staging/*"
    }
  ]
}`,
    },
    {
      slug: "aws-observability-and-release-verification",
      title: "CloudWatch Logs Insights, Request-ID Correlation & Release Verification",
      orderIndex: 2,
      isPublished: true,
      contentMd: `# CloudWatch Observability & Cloud Release Verification

When a staging API returns \`500 Internal Server Error\`, a junior tester files: *"Create Track returned 500."*
A **Senior Cloud SDET** attaches the exact **\`x-request-id\`**, **CloudWatch stack trace**, and **timestamped latency graph** so the backend engineer fixes it in 5 minutes!

## Visual Sequence: Correlating a Playwright Failure to CloudWatch Logs

\`\`\`mermaid
sequenceDiagram
  participant PW as Playwright / k6 Test
  participant API as AWS API Gateway + ECS/Lambda
  participant CW as CloudWatch Logs Insights

  PW->>API: POST /api/admin/tracks
  API-->>PW: 500 Internal Server Error (Header: x-amzn-requestid: req-9f8a2)
  Note over PW: Test logs x-amzn-requestid into Playwright testInfo attachment!
  PW->>CW: Query: filter requestId = "req-9f8a2"
  CW-->>PW: Exact Prisma / IAM AccessDeniedException stack trace in 2 seconds!
\`\`\`

## Shift-Right Observability & Post-Deploy Release Verification
Quality doesn't stop at \`git merge\`:
1. **Post-Deploy Synthetic Smoke Suite:** Immediately after Staging or Production deploys, trigger a fast read-only + healthcheck Playwright/API smoke test (\`/api/health\`, \`/api/tracks\`, login check) before routing 100% traffic.
2. **CloudWatch Alarms as Production Quality Gates:** Configure automated alarms on:
   - \`HTTPCode_Target_5XX_Count > 1%\` over 2 consecutive minutes
   - \`TargetResponseTime p95 > 500ms\`
   - \`RDS DatabaseConnections > 80%\`
3. **Automated Rollback:** Link CloudWatch Alarms to ECS/CodeDeploy so a broken deploy automatically rolls back within minutes instead of waiting for customer complaints!`,
      codeSnippet: `# CloudWatch Logs Insights query to pinpoint 5xx errors during a Playwright or k6 run
fields @timestamp, requestId, statusCode, durationMs, @message
| filter statusCode >= 500 or @message like /ERROR|PrismaClient|AccessDenied/
| sort @timestamp desc
| limit 25

# Second query: compute live p95 & p99 API latency per endpoint from structured JSON logs
fields durationMs, route
| stats count() as requests, pct(durationMs, 95) as p95_ms, pct(durationMs, 99) as p99_ms by route
| sort p95_ms desc`,
    },
    {
      slug: "s3-artifacts-and-rds-test-environments",
      title: "Hosting Test Reports on S3 & Testing Against RDS Staging Databases",
      orderIndex: 3,
      isPublished: true,
      contentMd: `# S3 Test Artifact Hosting & RDS PostgreSQL Staging Environments

Downloading and unzipping GitHub Actions artifacts creates friction for Product Owners and Developers. Publishing merged Playwright HTML reports, Newman reports, and k6 summaries to **Amazon S3** gives every PR a **1-click shareable dashboard URL**!

## Visual Network Architecture: Private RDS Staging Access via AWS SSM

\`\`\`mermaid
flowchart LR
  Dev["SDET Laptop / CI Runner<br/>No Public DB Port Exposed!"] -->|"Encrypted AWS SSM Session<br/>localhost:5433"| Bastion["Private VPC Bastion<br/>(No SSH Port 22 Open!)"]
  Bastion -->|"Private Subnet :5432 (TLS)"| RDS[("Amazon RDS PostgreSQL<br/>Anonymized Staging Snapshot")]
\`\`\`

## Best Practices for S3 QA Hosting & RDS Staging Databases

| Area | Enterprise Pattern | Anti-Pattern to Avoid |
| :--- | :--- | :--- |
| **Report URLs** | Sync \`playwright-report/\` to \`s3://nextgen-qe-reports/pr-$PR/\` behind private CloudFront / SSO | Making internal test screenshots publicly readable on the open internet |
| **RDS Network** | Keep RDS strictly inside **Private Subnets**; connect via VPC runners or **AWS SSM Port Forwarding** | Opening RDS Security Group to \`0.0.0.0/0\` on port \`5432\`! |
| **Staging Data** | Restore **anonymized RDS snapshots** (masked PII) so k6 load tests hit realistic 100k+ row tables | Copying unmasked production customer emails/passwords into QA |
| **TLS / SSL** | Enforce encrypted TLS connections (\`ssl: { rejectUnauthorized: true }\`) in Node \`pg\` pools | Disabling SSL verification globally in staging scripts |`,
      codeSnippet: `# 1. Upload merged Playwright HTML report to S3 from GitHub Actions (with PR URL)
aws s3 sync ./playwright-report "s3://nextgen-qe-reports/pr-\${PR_NUMBER}/" \\
  --delete \\
  --cache-control "no-cache"

# 2. Securely port-forward a PRIVATE RDS staging PostgreSQL instance via AWS SSM
# (Zero public IP, zero open SSH port 22!)
aws ssm start-session \\
  --target i-0stagingbastion123 \\
  --document-name AWS-StartPortForwardingSessionToRemoteHost \\
  --parameters '{"host":["staging-db.cluster.us-east-1.rds.amazonaws.com"],"portNumber":["5432"],"localPortNumber":["5433"]}'`,
    },
    {
      slug: "testing-serverless-and-resilience-on-aws",
      title: "Testing AWS API Gateway, Lambda, Async SQS Queues & Canary Rollouts",
      orderIndex: 4,
      isPublished: true,
      contentMd: `# Testing Serverless APIs, Async Queues & Cloud Resilience

Cloud-native apps introduce **eventual consistency**, **cold starts**, and **queue retries** that never happen on a single local server. Testing them explicitly separates Senior Cloud SDETs from UI-only scripters.

## Visual Sequence: Testing an Eventually-Consistent SQS + Lambda Workflow

\`\`\`mermaid
sequenceDiagram
  participant Test as Playwright API Test
  participant API as API Gateway + Producer Lambda
  participant SQS as Amazon SQS Queue
  participant Worker as Consumer Lambda
  participant DLQ as Dead-Letter Queue (DLQ)

  Test->>API: POST /api/exports/revision-guide
  API->>SQS: Enqueue Job { jobId: "job-77" }
  API-->>Test: 202 Accepted { jobId: "job-77" }
  SQS->>Worker: Deliver message
  alt Happy Path
    Worker-->>SQS: Processing succeeds -> Mark DB status = COMPLETED
  else Poison Message (Fails 3x)
    SQS->>DLQ: Move to DLQ (Alerts QA/Ops without infinite loop!)
  end
  Test->>API: expect.poll() GET /api/exports/job-77 until status === "COMPLETED"
\`\`\`

## Cloud-Native Test Scenarios to Include in Your Strategy
1. **Lambda Cold Starts:** Measure \`p99\` latency on the first call after idle periods vs. warm invocations during k6 spike tests.
2. **Async Polling Without Flaky Sleeps:** Whenever an API returns \`202 Accepted\`, never hardcode \`waitForTimeout(10000)\` — use Playwright's **\`expect.poll(..., { timeout: 15_000, intervals: [500, 1000, 2000] })\`** so tests finish the instant the worker completes!
3. **Dead-Letter Queue (DLQ) Verification:** Inject a deliberately malformed event and confirm it lands cleanly in the **DLQ** after \`maxReceiveCount\` retries instead of looping forever and burning Lambda budget.
4. **Canary Rollouts (5% → 25% → 100%):** Route 5% of traffic to the new build, validate CloudWatch \`5XX\` & \`p95\` stay green, then promote safely to 100%.`,
      codeSnippet: `// Polling an eventually-consistent AWS SQS/Lambda workflow cleanly in Playwright
import { test, expect } from '@playwright/test';

test('async export job completes via SQS + Lambda and becomes downloadable', async ({ request }) => {
  // 1. Trigger async job -> expect 202 Accepted
  const trigger = await request.post('/api/exports/revision-guide');
  expect(trigger.status()).toBe(202);
  const { jobId } = await trigger.json();

  // 2. Poll deterministically with backoff intervals (zero waitForTimeout!)
  await expect
    .poll(
      async () => {
        const res = await request.get(\`/api/exports/\${jobId}\`);
        const body = await res.json();
        return body.status;
      },
      { timeout: 15_000, intervals: [500, 1000, 2000] }
    )
    .toBe('COMPLETED');
});`,
      quiz: {
        title: "AWS Cloud Engineering for QE / SDET Check",
        questions: [
          {
            question:
              "Why is GitHub Actions OIDC with a least-privilege IAM Role preferred over storing static AWS Access Keys in CI?",
            options: [
              "Static AWS keys cannot access S3 buckets",
              "OIDC issues short-lived temporary credentials scoped strictly to needed resources, eliminating leaked long-lived secret risk",
              "OIDC makes Playwright tests run on Mac runners",
              "IAM roles automatically disable CloudWatch logs",
            ],
            correctIndex: 1,
            explanation:
              "OIDC exchanges a short-lived signed token for temporary scoped IAM credentials, removing the security risk of permanent static keys.",
          },
          {
            question:
              "An API returns `202 Accepted` and processes an export asynchronously via SQS + Lambda. How should a Playwright API test verify completion?",
            options: [
              "Add a hardcoded `waitForTimeout(10000)`",
              "Immediately fail because the status was not 200",
              "Use `expect.poll(...)` with controlled intervals and a timeout until the job status reaches COMPLETED",
              "Disable SQS retries",
            ],
            correctIndex: 2,
            explanation:
              "`expect.poll` cleanly handles eventually-consistent cloud workflows without flaky arbitrary sleeps.",
          },
          {
            question:
              "What is the purpose of an Amazon SQS Dead-Letter Queue (DLQ) in event-driven architectures?",
            options: [
              "To cache static HTML test reports",
              "To isolate messages that repeatedly fail processing after max retries so they don't loop infinitely or block healthy messages",
              "To speed up PostgreSQL JOIN queries",
              "To replace HTTPS certificates",
            ],
            correctIndex: 1,
            explanation:
              "A DLQ captures unprocessable poison messages after configured retries, allowing engineers to inspect and replay them safely without infinite retry storms.",
          },
        ],
      },
    },
    {
      slug: "aws-vpc-secrets-manager-cloudfront-and-xray",
      title: "AWS Networking & Observability Deep Dive: VPC Subnets, Secrets Manager, CloudFront & X-Ray",
      orderIndex: 5,
      isPublished: true,
      contentMd: `# AWS Networking & Observability Deep Dive: VPC, Secrets Manager, CloudFront & X-Ray

Rounding out official **AWS Well-Architected** fundamentals for Cloud SDETs: understanding **VPC network isolation**, **Secrets management**, **CDN cache invalidation**, and **distributed tracing (X-Ray)** helps you troubleshoot real cloud bugs confidently.

## Visual Map: AWS VPC Public vs. Private Subnet Isolation

\`\`\`mermaid
flowchart LR
  Internet["Internet / Users"] --> CF["CloudFront CDN<br/>(Edge Cache)"]
  CF --> Public["Public Subnet<br/>ALB + NAT Gateway"]
  Public -->|"Security Group: Port 3000 ONLY"| App["Private Subnet (App Tier)<br/>ECS Fargate Containers"]
  App -->|"Security Group: Port 5432 ONLY"| DB[("Private Subnet (Data Tier)<br/>RDS PostgreSQL + pgvector")]
  App --> SM["AWS Secrets Manager<br/>(Auto-Rotated DB & JWT Secrets)"]
  App --> XRay["AWS X-Ray<br/>(End-to-End Service Trace Map)"]
\`\`\`

## 4 Cloud Concepts Every Senior Cloud SDET Tests

| AWS Service | What It Does | Concrete QA / Debugging Scenario |
| :--- | :--- | :--- |
| **VPC Subnets & Security Groups** | Separates internet-facing ALB (Public Subnet) from ECS & RDS (Private Subnets) | Verify RDS has **zero public IP**; if CI cannot reach staging DB, check Security Group inbound rules & SSM tunnel rather than opening \`0.0.0.0/0\` |
| **Secrets Manager vs. SSM Parameter Store** | **Secrets Manager** stores & auto-rotates encrypted DB/JWT secrets; **SSM Parameter Store** stores app config & low-cost encrypted params | Test app resilience during secret rotation and verify zero secrets appear in ECS Task Definitions or CloudWatch logs |
| **CloudFront CDN Caching** | Caches static assets & pages globally at Edge locations | Right after deploying a new UI build, verify cache invalidation (\`/*\`) ran and authenticated \`/api/auth/me\` sends \`Cache-Control: no-store\` so User A never sees User B's cached profile! |
| **AWS X-Ray Distributed Tracing** | Traces a single request across API Gateway → Lambda/ECS → SQS → RDS with per-hop latency | Pinpoint whether a 2.5s slowdown happened inside Next.js, an external LLM call, or an unindexed RDS PostgreSQL query! |`,
      codeSnippet: `# 1. Invalidate CloudFront edge cache right after a Staging/Production UI deploy
aws cloudfront create-invalidation \\
  --distribution-id E12345EXAMPLE \\
  --paths "/index.html" "/tracks/*" "/revision" "/ai-lab"

# 2. Fetch a non-production staging secret securely in CI via OIDC IAM Role (never commit keys!)
aws secretsmanager get-secret-value \\
  --secret-id nextgen-qe/staging/qa-test-credentials \\
  --query SecretString \\
  --output text`,
    },
  ],
};
