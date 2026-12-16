import type { SeedTrack } from "./types";

export const track04ApiPostmanSwagger: SeedTrack = {
  slug: "api-validation-postman-swagger",
  title: "API Validation and Documentation",
  description:
    "Complete 2-part API syllabus — Part 1: API Validation (Postman) and Part 2: API Documentation & Specs (Swagger UI / OpenAPI) — with 4–5 practical examples in every chapter.",
  orderIndex: 5,
  isPublished: true,
  lessons: [
    {
      slug: "api-p1-ch1-postman-fundamentals",
      title: "1. API & Postman Fundamentals (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### HTTP Protocol, Workspaces, Variable Precedence & Authentication
- **HTTP:** Methods (\`GET/POST/PUT/PATCH/DELETE/HEAD/OPTIONS\`), status families (\`2xx/3xx/4xx/5xx\`), headers, query vs. path params, JSON/XML/form-data/GraphQL.
- **Variable Precedence:** \`Global → Collection → Environment → Data → Local\`.
- **Auth Inheritance:** Configure API Keys, Bearer JWT, Basic Auth, OAuth 2.0 (Auth Code/Client Credentials/PKCE), or AWS Signature at the Collection/Folder level.

### Practical Examples (4 API & Postman Basics)
1. **Example 1 — Organizing Collections by User Flow (\`Auth → Tracks → Admin CRUD\`).**
2. **Example 2 — Switching \`{{baseUrl}}\` Across \`dev\`, \`staging\`, and \`prod\` Environments.**
3. **Example 3 — Inheriting Bearer JWT Auth Across All Admin Folder Requests.**
4. **Example 4 — Query Param Filtering (\`?q=Playwright\`) vs. Path Param Lookup (\`/api/tracks/:slug\`).**`,
      codeSnippet: `// Example 2 & 4: Environment-driven URL + inherited Bearer token
// GET {{baseUrl}}/api/search?q=Playwright
// Authorization: Bearer {{adminJwt}}`,
    },
    {
      slug: "api-p1-ch2-scripting-assertions-chaining",
      title: "2. Scripting, Assertions & Request Chaining (Intermediate)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### Lifecycle Order, Chai Assertions, Ajv JSON Schema & Data-Driven Runs
- **Order:** Collection Pre → Folder Pre → Request Pre → Request → Collection Post → Folder Post → Request Post.
- **Chai Tests (\`pm.test\` / \`pm.expect\`):** Assert status, headers, body values, types, and SLA latency.
- **Ajv Schema:** \`pm.response.to.have.jsonSchema(schema)\`.
- **Chaining & Data-Driven:** \`pm.environment.set()\`, \`pm.execution.setNextRequest()\`, \`pm.iterationData.get()\`, and built-in \`{{$randomEmail}}\` / \`{{$guid}}\`.

### Practical Examples (5 Postman Scripting Patterns)
1. **Example 1 — Status + Response Time SLA Assertion (\`< 500ms\`).**
2. **Example 2 — Ajv JSON Schema Contract Validation.**
3. **Example 3 — Pre-Request Dynamic Faker Email & Timestamp.**
4. **Example 4 — CRUD Chaining (\`POST → save ID → PATCH → DELETE\`).**
5. **Example 5 — Data-Driven Negative Login Loop from CSV (\`pm.iterationData.get\`).**`,
      codeSnippet: `// Example 1, 2 & 4: Status, SLA, JSON Schema & Chaining
pm.test("201 Created within 500ms", () => {
  pm.response.to.have.status(201);
  pm.expect(pm.response.responseTime).to.be.below(500);
});
const schema = { type: "object", required: ["id", "slug"], properties: { id: { type: "string" }, slug: { type: "string" } } };
pm.test("Matches JSON Schema", () => pm.response.to.have.jsonSchema(schema));
pm.environment.set("createdId", pm.response.json().id);`,
    },
    {
      slug: "api-p1-ch3-mocking-debugging-and-capture",
      title: "3. Mocking, Debugging & Traffic Capture (Intermediate to Advanced)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### Mock Servers, Postman Console & Traffic Capture
- **Mock Servers:** Serve saved request Examples so frontend and QA test contracts before backend endpoints exist.
- **Postman Console:** Inspect raw wire HTTP requests, resolved variables, certificates, and \`console.log()\`.
- **Interceptor & Proxy:** Capture live browser or mobile API traffic directly into Postman Collections.

### Practical Examples (4 Mocking & Debugging Workflows)
1. **Example 1 — Creating a \`200 OK\` + \`429 Rate Limit\` Mock Example Pair.**
2. **Example 2 — Debugging Unresolved \`{{variables}}\` in Postman Console.**
3. **Example 3 — Capturing Mobile App Requests Through Postman Proxy.**
4. **Example 4 — Logging Correlation Headers (\`x-request-id\`) on Every Failed Test.**`,
      codeSnippet: `console.log("Resolved URL:", pm.request.url.toString());
console.log("Correlation ID:", pm.response.headers.get("x-request-id"));`,
    },
    {
      slug: "api-p1-ch4-automation-cicd-and-modern-postman",
      title: "4. Automation, CI/CD & Modern Postman Ecosystem (Advanced)",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### Newman / Postman CLI, Monitors, Lightweight Load & Flows
- Run collections headlessly in GitHub Actions with **Newman** or **Postman CLI** exporting JUnit + HTML reports.
- Schedule synthetic checks with **Postman Monitors**, run lightweight fixed/ramp-up/spike profiles (hand off heavy load to **k6**), validate against OpenAPI contracts, and orchestrate visual **Postman Flows**.

### Practical Examples (4 Automation Patterns)
1. **Example 1 — Running Newman in GitHub Actions with JUnit + HTML Reports.**
2. **Example 2 — Passing CSV Iteration Data via \`-d users.csv\`.**
3. **Example 3 — Hourly Production Health Monitor Alerting Slack.**
4. **Example 4 — Visual Multi-Step API Orchestration in Postman Flows.**`,
      codeSnippet: `npx newman run collections/nextgenqe.postman_collection.json \\
  -e environments/ci.postman_environment.json \\
  -d data/negative-cases.csv \\
  --reporters cli,junit,htmlextra \\
  --reporter-junit-export reports/newman-junit.xml`,
    },
    {
      slug: "api-p2-ch1-openapi-specification-fundamentals",
      title: "1. OpenAPI Specification Fundamentals (Basics)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Swagger vs. OpenAPI & OAS 3.0 / 3.1 Anatomy
- **OpenAPI** is the machine-readable YAML/JSON contract; **Swagger UI** is the interactive viewer rendering it (like \`/api/docs\`).
- Navigate \`openapi\`, \`info\`, \`servers\`, \`paths\`, operations, \`parameters\`, \`requestBody\`, \`responses\`, and \`components\`.
- **OpenAPI 3.1** aligns 100% with JSON Schema Draft 2020-12 and adds top-level \`webhooks\`.

### Practical Examples (4 OpenAPI Contract Patterns)
1. **Example 1 — Reading \`paths\` + \`parameters\` (query/path/header/cookie).**
2. **Example 2 — Reusable \`components.schemas\` Referenced via \`$ref\`.**
3. **Example 3 — Defining \`bearerAuth\` in \`components.securitySchemes\`.**
4. **Example 4 — Documenting Top-Level \`webhooks\` in OpenAPI 3.1.**`,
      codeSnippet: `openapi: 3.1.0
info: { title: NextGen QE Learning Platform API, version: 1.0.0 }
components:
  securitySchemes:
    bearerAuth: { type: http, scheme: bearer, bearerFormat: JWT }
paths:
  /api/tracks:
    get:
      responses: { "200": { description: List of published tracks } }`,
    },
    {
      slug: "api-p2-ch2-interactive-swagger-ui",
      title: "2. Interactive Exploration with Swagger UI (Basics to Intermediate)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### "Try It Out", Schema Inspection & Error Contract Verification
- Authenticate via **Authorize** modal, fire live requests, and copy generated \`curl\` commands.
- Read \`required\` fields, enums, \`nullable\`, \`oneOf / anyOf / allOf\`, and \`$ref\` models to design positive and negative test cases.
- Verify documented \`400\`, \`401\`, \`403\`, \`404\`, \`422\`, and \`429\` error payloads against actual server responses.

### Practical Examples (4 Swagger UI QA Workflows)
1. **Example 1 — Authorizing Bearer JWT and Testing \`GET /api/admin/overview\`.**
2. **Example 2 — Designing Negative \`400/422\` Cases from \`required\` & \`enum\` Constraints.**
3. **Example 3 — Exporting \`curl\` to Attach Exact Repro Steps in Jira Bugs.**
4. **Example 4 — Catching Undocumented \`500\` Responses That Violate Error Schemas.**`,
      codeSnippet: `curl -X GET "https://nextgenqe.nirmal-thanga.com/api/admin/overview" \\
  -H "Authorization: Bearer <token>" -H "Accept: application/json"`,
    },
    {
      slug: "api-p2-ch3-spec-driven-testing-and-governance",
      title: "3. Spec-Driven Testing & Automation (Intermediate to Advanced)",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### Spec Import, Drift Testing, Linting & Production Exposure
- Import OpenAPI YAML/JSON directly into Postman or Playwright generators to auto-scaffold baseline suites.
- Detect **documentation drift** in CI by validating live API responses against the OpenAPI spec.
- Lint specs with Spectral for broken \`$ref\`s or insecure auth, and verify Swagger UI is appropriately protected in sensitive production environments.

### Practical Examples (4 Spec-Driven Governance Patterns)
1. **Example 1 — Linting \`openapi.yaml\` in CI with Spectral.**
2. **Example 2 — Auto-Importing \`/api/openapi\` into a Postman Collection.**
3. **Example 3 — Failing CI When a Live Endpoint Returns an Undocumented Field.**
4. **Example 4 — Verifying Production Swagger Access Controls.**`,
      codeSnippet: `npx @stoplight/spectral-cli lint openapi.yaml`,
    },
  ],
};
