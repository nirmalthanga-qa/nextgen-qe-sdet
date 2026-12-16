import type { SeedTrack } from "./types";

export const track04ApiPostmanSwagger: SeedTrack = {
  slug: "api-validation-postman-swagger",
  title: "API Validation and Documentation",
  description:
    "Complete 2-part API syllabus: Part 1 (Postman: Fundamentals, Scripting/Chaining/Ajv, Mocking/Debugging & Newman/Monitors/Flows) and Part 2 (Swagger UI / OpenAPI: Spec Anatomy, Interactive Exploration & Spec-Driven Drift Testing).",
  orderIndex: 5,
  isPublished: true,
  lessons: [
    {
      slug: "api-p1-ch1-postman-fundamentals",
      title: "1. API & Postman Fundamentals (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### HTTP Protocol Basics
- **Methods:** \`GET\`, \`POST\`, \`PUT\`, \`PATCH\`, \`DELETE\`, \`HEAD\`, \`OPTIONS\`.
- **Status Code Families:** \`2xx\` (Success), \`3xx\` (Redirection), \`4xx\` (Client Error: 400/401/403/404/409/422/429), \`5xx\` (Server Error).
- **Headers, Params & Payloads:** \`Content-Type\`, \`Accept\`, \`Authorization\`, \`Cache-Control\`; query vs. path params; JSON, XML, \`form-data\`, \`x-www-form-urlencoded\`, and GraphQL payloads.

### Workspace Organization, Variable Scopes & Auth
- Structure Workspaces, Collections, Folders, and Requests by **business domain / user flow** rather than raw paths.
- **Variable Precedence (lowest → highest):** \`Global → Collection → Environment → Data → Local\`.
- **Authentication:** API Keys, Bearer JWT, Basic Auth, OAuth 2.0 (Auth Code, Client Credentials, PKCE), AWS Signature — inherited cleanly at the collection/folder level.`,
      codeSnippet: `// Postman Environment Variables: dev / staging / prod
// {{baseUrl}}/api/tracks?published=true
// Authorization header inherited from Collection: Bearer {{accessToken}}`,
    },
    {
      slug: "api-p1-ch2-scripting-assertions-chaining",
      title: "2. Scripting, Assertions & Request Chaining (Intermediate)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### Execution Lifecycle
\`Collection Pre-request → Folder Pre-request → Request Pre-request → Request → Collection Post-response → Folder Post-response → Request Post-response\`.

### Post-Response Tests, JSON Schema, Chaining & Data-Driven Runs
- **\`pm.test\` & \`pm.expect\` (Chai):** Assert status codes, headers, body values, types, and response-time SLAs.
- **JSON Schema Validation (Ajv):** \`pm.response.to.have.jsonSchema(schema)\` catches missing fields and type regressions automatically.
- **Pre-Request Scripts & Faker:** \`{{$randomEmail}}\`, \`{{$timestamp}}\`, \`{{$guid}}\` or custom JS signatures.
- **Request Chaining:** Extract IDs (\`pm.environment.set("userId", res.id)\`) and control flow via \`pm.execution.setNextRequest()\`.
- **Data-Driven Testing:** Iterate CSV/JSON files in Collection Runner via \`pm.iterationData.get("email")\`.`,
      codeSnippet: `// Postman Post-response script: Chai assertions + Ajv schema + Chaining
pm.test("Status is 201 Created within 500ms", () => {
  pm.response.to.have.status(201);
  pm.expect(pm.response.responseTime).to.be.below(500);
});

const body = pm.response.json();
pm.environment.set("createdTrackId", body.track.id);`,
    },
    {
      slug: "api-p1-ch3-mocking-debugging-and-capture",
      title: "3. Mocking, Debugging & Traffic Capture (Intermediate to Advanced)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### Mock Servers, Console & Traffic Capture
- **Mock Servers:** Back mock endpoints with saved request **Examples** so QA and frontend engineers test API contracts before backend implementation finishes.
- **Postman Console:** Inspect raw wire-level HTTP requests, resolved \`{{variables}}\`, TLS certificates, and \`console.log()\` outputs.
- **Interceptor & Proxy:** Capture live API traffic from desktop browsers or mobile devices to reverse-engineer requests into reusable collections.`,
      codeSnippet: `// Log resolved URL and correlation ID in Postman Console
console.log("Request URL:", pm.request.url.toString());
console.log("X-Request-Id:", pm.response.headers.get("x-request-id"));`,
    },
    {
      slug: "api-p1-ch4-automation-cicd-and-modern-postman",
      title: "4. Automation, CI/CD & Modern Postman Ecosystem (Advanced)",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### CLI Execution, Monitors, Performance & Flows
- **Postman CLI & Newman:** Run collections headlessly in GitHub Actions, GitLab CI, or Jenkins with JUnit/HTML reports and non-zero exit codes on failures.
- **Synthetic Monitoring:** Schedule Postman Monitors to verify staging/production health continuously.
- **Lightweight Performance Testing:** Run fixed, ramp-up, or spike profiles in Postman for early signals (hand off heavy load/soak testing to **k6**).
- **Contract Governance, Flows & AI:** Validate collections against OpenAPI specs, orchestrate visual workflows with **Postman Flows**, and accelerate test generation with Postman AI / Agent Mode.`,
      codeSnippet: `# Run Postman collection headlessly in CI with JUnit + HTML reporting
npx newman run collections/nextgenqe.postman_collection.json \\
  -e environments/ci.postman_environment.json \\
  --reporters cli,junit,htmlextra \\
  --reporter-junit-export reports/newman-junit.xml`,
    },
    {
      slug: "api-p2-ch1-openapi-specification-fundamentals",
      title: "1. OpenAPI Specification Fundamentals (Basics)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Swagger vs. OpenAPI
- **OpenAPI (OAS 3.0 / 3.1):** The machine-readable YAML/JSON specification defining an API contract.
- **Swagger UI:** The interactive web interface that renders that OpenAPI spec (like our live \`/api/docs\`).

### Core Spec Anatomy & OpenAPI 3.1
- Navigate \`openapi\`, \`info\`, \`servers\`, \`paths\`, operations (\`get\`, \`post\`), \`parameters\` (\`query\`, \`path\`, \`header\`, \`cookie\`), \`requestBody\`, \`responses\`, and \`components\` (\`schemas\`, \`securitySchemes\`, \`examples\`).
- **OpenAPI 3.1:** Aligns 100% with **JSON Schema Draft 2020-12** and adds top-level \`webhooks\`.`,
      codeSnippet: `openapi: 3.1.0
info:
  title: NextGen QE Learning Platform API
  version: 1.0.0
paths:
  /api/health:
    get:
      responses:
        "200":
          description: Healthy service status`,
    },
    {
      slug: "api-p2-ch2-interactive-swagger-ui",
      title: "2. Interactive Exploration with Swagger UI (Basics to Intermediate)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### "Try It Out", Schemas & Error Contracts
- **Authorize & Execute:** Authenticate via Swagger UI's **Authorize** modal (Bearer JWT, API Key, OAuth 2.0), execute live requests, and copy generated \`curl\` commands.
- **Reading Schemas & Models:** Inspect required vs. optional fields, types, enums, \`nullable\` / type arrays, \`oneOf / anyOf / allOf\`, and \`$ref\` pointers to design positive and negative test cases.
- **Validating Error Contracts:** Verify documented \`400\`, \`401\`, \`403\`, \`404\`, \`422\`, and \`429\` error schemas against actual server responses.`,
      codeSnippet: `# Example cURL exported from Swagger UI Try It Out
curl -X GET "https://nextgenqe.nirmal-thanga.com/api/health" \\
  -H "Accept: application/json"`,
    },
    {
      slug: "api-p2-ch3-spec-driven-testing-and-governance",
      title: "3. Spec-Driven Testing & Automation (Intermediate to Advanced)",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### Contract & Drift Testing, Linting & Production Security
- **Importing Specs:** Import OpenAPI YAML/JSON directly into Postman or Playwright generators to auto-scaffold collections and baseline tests.
- **Automated Drift Detection:** Validate live API responses against the OpenAPI schema in CI so documentation never silently drifts from production behavior.
- **Spec Linting & Security:** Lint for broken \`$ref\` pointers, missing descriptions, or insecure auth (e.g., Spectral), and ensure Swagger UI is appropriately restricted in sensitive production environments.`,
      codeSnippet: `# Lint OpenAPI spec in CI before merge
npx @stoplight/spectral-cli lint openapi.yaml`,
      quiz: {
        title: "API Validation & Documentation Mastery Check",
        questions: [
          {
            question: "What is the exact Postman variable precedence from lowest to highest priority?",
            options: [
              "Local → Data → Environment → Collection → Global",
              "Global → Collection → Environment → Data → Local",
              "Environment → Global → Local",
              "Collection → Local → Global",
            ],
            correctIndex: 1,
            explanation:
              "Local variables override Data, which override Environment, Collection, and Global variables.",
          },
          {
            question: "What is the difference between OpenAPI and Swagger UI?",
            options: [
              "OpenAPI is the machine-readable YAML/JSON specification; Swagger UI is the interactive web viewer that renders it",
              "Swagger UI is a database; OpenAPI is a browser",
              "They are unrelated protocols",
              "OpenAPI only works with GraphQL",
            ],
            correctIndex: 0,
            explanation:
              "OpenAPI (OAS 3.0/3.1) defines the API contract; Swagger UI renders interactive documentation from it.",
          },
        ],
      },
    },
  ],
};
