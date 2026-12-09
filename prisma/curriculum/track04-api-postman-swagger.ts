import type { SeedTrack } from "./types";

export const track04ApiPostmanSwagger: SeedTrack = {
  slug: "api-validation-postman-swagger",
  title: "API Validation & Documentation (Postman & Swagger UI)",
  description:
    "Master REST & HTTP internals, headers/caching/pagination/CORS, OpenAPI 3.0 / Swagger contracts, Postman CRUD chaining & negative testing, AuthN/AuthZ (API Keys, JWT, OAuth 2.0, Cookies), JSON Schema validation, GraphQL/Webhooks, and Newman CI.",
  orderIndex: 5,
  isPublished: true,
  lessons: [
    {
      slug: "rest-http-status-and-idempotency",
      title: "REST Fundamentals, HTTP Verbs, Status Codes, Idempotency & Params",
      orderIndex: 1,
      isPublished: true,
      contentMd: `# REST Fundamentals, HTTP Verbs, Status Codes & Idempotency

API tests execute **10–50x faster** than browser tests and validate backend business rules, input validation, database persistence, and security boundaries directly without UI flakiness.

## Visual Anatomy of a REST HTTP Exchange

\`\`\`mermaid
flowchart LR
  Client["Client / Postman<br/>Method + URL + Headers + JSON Body"] -->|"HTTP Request"| Gateway["API Router & Auth Guard<br/>Validate JWT / Role / Zod Schema"]
  Gateway -->|"Query / Mutate"| DB[("PostgreSQL<br/>Database")]
  DB -->|"Rows / Constraint Result"| Gateway
  Gateway -->|"Status Code + Headers + JSON"| Client
\`\`\`

## HTTP Verbs, Safety & Idempotency Matrix

> [!IMPORTANT]
> **Idempotent** means sending the *exact same request* 1 time or 5 times leaves the server in the **exact same final state**. Network retries happen constantly on mobile and cloud systems—knowing which verbs are safe to retry prevents duplicate payments and corrupted data!

| HTTP Method | Purpose | Safe (Read-Only)? | Idempotent? | Typical Success Code | QA Focus |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **\`GET\`** | Read resource(s) | Yes | Yes | \`200 OK\` | Verify filtering, sorting, no state mutation, no sensitive fields leaked |
| **\`POST\`** | Create a new resource | No | **No** | \`201 Created\` | Test duplicate creation (\`409\`), Zod schema boundaries (\`400\`), \`Location\` / \`id\` returned |
| **\`PUT\`** | Full replacement of resource | No | Yes | \`200 OK\` | Verify missing fields reset/fail as designed; repeating call keeps identical state |
| **\`PATCH\`** | Partial update of specific fields | No | Usually (when setting fixed values) | \`200 OK\` | Update only \`title\` and verify untouched fields (\`slug\`, \`orderIndex\`) remain unchanged |
| **\`DELETE\`** | Remove a resource | No | Yes (final state: deleted) | \`200 OK\` / \`204 No Content\` | Repeat \`DELETE\` on same ID and assert clean \`404 Not Found\` (never \`500\`) |

## Essential HTTP Status Code Families

| Code | Meaning | Real-World QA Meaning on Our Platform |
| :--- | :--- | :--- |
| **\`200 OK\`** | Request succeeded | \`GET /api/tracks\`, \`PATCH /api/admin/tracks/{id}\` |
| **\`201 Created\`** | New resource persisted | \`POST /api/admin/tracks\`, \`POST /api/auth/register\` |
| **\`202 Accepted\`** | Queued for async worker | Background export / SQS job (poll status until completed) |
| **\`204 No Content\`** | Succeeded with empty body | Common on \`DELETE\` endpoints (assert empty body, don't call \`res.json()\`) |
| **\`400 Bad Request\`** | Malformed JSON or schema error | Missing required \`title\`, invalid slug format, wrong data type |
| **\`401 Unauthorized\`** | **AuthN failed** — who are you? | Missing, malformed, or expired JWT / session cookie |
| **\`403 Forbidden\`** | **AuthZ failed** — no permission | Signed-in \`LEARNER\` calling an \`ADMIN\`-only endpoint |
| **\`404 Not Found\`** | Unknown route or resource ID | \`PATCH /api/admin/tracks/non-existent-uuid\` |
| **\`409 Conflict\`** | Unique constraint collision | Registering an already-taken email or creating a duplicate track \`slug\` |
| **\`429 Too Many Requests\`** | Rate limit exceeded | Brute-force login protection; check \`Retry-After\` header |
| **\`500 / 502 / 503\`** | Server or DB crash | Unhandled exception or PostgreSQL down — **always a P1 defect** |

## Parameter Types: Where Does Data Live?
1. **Path Params (\`/api/admin/tracks/:id\`):** Identify a specific resource. Test invalid UUIDs and non-existent IDs.
2. **Query Params (\`/api/revision-items?q=Playwright&section=9\`):** Filter, search, sort, or paginate collections. Test URL encoding (\`%20\`, \`&\`), empty values, and extreme limits.
3. **Headers (\`Authorization\`, \`Content-Type\`, \`Accept\`):** Carry metadata, auth credentials, and correlation IDs.
4. **JSON Body:** Carries creation/update payloads on \`POST\`, \`PUT\`, and \`PATCH\`.`,
      codeSnippet: `// Core REST Test Matrix for POST {{baseUrl}}/api/admin/tracks
// Run each case in Postman and assert BOTH status code and response JSON shape:
/*
Test Case                              | Expected HTTP | Key Assertion
---------------------------------------|---------------|-----------------------------------------
1. No token / cookie                   | 401           | error: "Authentication required"
2. Learner Bearer JWT                  | 403           | error: "Forbidden — Admin role required"
3. Admin JWT + malformed JSON body     | 400           | error: "Invalid JSON request body"
4. Admin JWT + invalid slug "Bad Slug" | 400           | details.slug contains validation message
5. Admin JWT + duplicate existing slug | 409           | error mentions "already exists"
6. Admin JWT + valid unique payload    | 201           | track.id is UUID & track.slug matches
*/

// Postman Post-response script verifying 201 Created response
pm.test('POST /api/admin/tracks creates resource with 201 Created', () => {
  pm.response.to.have.status(201);
  pm.expect(pm.response.headers.get('Content-Type')).to.include('application/json');
  const { track } = pm.response.json();
  pm.expect(track.id).to.be.a('string').and.not.be.empty;
  pm.expect(track.slug).to.eql(pm.environment.get('testTrackSlug'));
});`,
    },
    {
      slug: "http-headers-caching-pagination-and-cors",
      title: "HTTP Deep Dive: Headers, Content-Type, Caching, Pagination, Rate Limits & CORS",
      orderIndex: 2,
      isPublished: true,
      contentMd: `# HTTP Deep Dive: Headers, Caching, Pagination, Rate Limits & CORS

Many production bugs hide **outside the JSON body**—inside HTTP response headers, browser CORS rules, pagination edge cases, and cache directives.

## Visual Flow: Browser CORS Preflight & Conditional Caching (\`ETag\`)

\`\`\`mermaid
sequenceDiagram
  participant B as Browser (https://app.example.com)
  participant API as API Server (https://api.example.com)

  Note over B,API: 1. Cross-Origin Preflight Check (Browsers enforce CORS, Postman does NOT!)
  B->>API: OPTIONS /api/admin/tracks (Origin + Access-Control-Request-Method: POST)
  API-->>B: 204 No Content (Access-Control-Allow-Origin: https://app.example.com)

  Note over B,API: 2. Conditional Caching with ETag
  B->>API: GET /api/tracks
  API-->>B: 200 OK (ETag: "v42-abc", Cache-Control: public, max-age=60)
  B->>API: GET /api/tracks (If-None-Match: "v42-abc")
  API-->>B: 304 Not Modified (0 bytes body — instant response!)
\`\`\`

> [!WARNING]
> **Classic QA Gotcha:** *"The API works in Postman, why does the browser show a CORS error?"*
> Because **Postman and \`curl\` ignore CORS headers!** CORS is enforced exclusively by web browsers. Always test cross-origin \`OPTIONS\` preflight requests explicitly by passing \`Origin: https://untrusted.evil\` and confirming it is NOT reflected in \`Access-Control-Allow-Origin\`.

## Critical HTTP Headers QA Must Audit

| Header | Security / Functional Check | What Failure Looks Like |
| :--- | :--- | :--- |
| **\`Content-Type\`** | API returns \`application/json; charset=utf-8\` even on \`400\`/\`500\` errors | Returning an HTML error page crashes JSON clients |
| **\`Set-Cookie\`** | Session cookie contains \`HttpOnly; SameSite=Lax; Path=/\` (and \`Secure\` in HTTPS) | Missing \`HttpOnly\` lets XSS steal user sessions |
| **\`Cache-Control\`** | Authenticated routes (\`/api/auth/me\`, \`/api/admin/*\`) use \`no-store\` / \`private\` | CDN caches Admin's response and serves it to a Learner! |
| **\`Retry-After\`** | Returned alongside \`429 Too Many Requests\` | Clients hammer the server blindly during rate-limit bursts |

## Offset vs. Cursor Pagination (What to Test!)

| Strategy | URL Example | Pros | Edge Cases QA Must Test |
| :--- | :--- | :--- | :--- |
| **Offset / Limit** | \`?page=2&limit=20\` | Easy jump to page 5 | \`limit=0\`, \`limit=-5\`, \`limit=99999\` (must clamp safely!), duplicate items if a new row is inserted between page 1 & page 2 |
| **Cursor-Based** | \`?cursor=eyJpZCI6MTJ9&limit=20\` | Stable under live inserts, fast on millions of rows | Invalid/tampered base64 cursor (must return \`400\`, not \`500\`), last page returns \`nextCursor: null\` |

> [!TIP]
> On our platform, test \`GET /api/search?q=a&limit=999\`: the server clamps \`limit\` safely to **25** so a malicious client cannot trigger a massive memory/DB dump.`,
      codeSnippet: `// Postman Post-response checks for headers, limit clamping & cookie security
pm.test('Search API returns JSON and clamps extreme ?limit=999 to <= 25', () => {
  pm.response.to.have.status(200);
  pm.expect(pm.response.headers.get('Content-Type')).to.include('application/json');

  const body = pm.response.json();
  pm.expect(body.tracks.length).to.be.at.most(25);
  pm.expect(body.lessons.length).to.be.at.most(25);
  pm.expect(body.revisionItems.length).to.be.at.most(25);
});

// Run on POST {{baseUrl}}/api/auth/login to verify HttpOnly cookie flag
pm.test('Session Set-Cookie enforces HttpOnly and SameSite protection', () => {
  const setCookie = pm.response.headers.get('Set-Cookie') || '';
  pm.expect(setCookie.toLowerCase()).to.include('httponly');
  pm.expect(setCookie.toLowerCase()).to.include('samesite=lax');
});`,
    },
    {
      slug: "swagger-contracts-and-postman-chaining",
      title: "OpenAPI 3.0 / Swagger Contract Analysis & Postman Environments",
      orderIndex: 3,
      isPublished: true,
      contentMd: `# OpenAPI 3.0 / Swagger Contracts & Postman Environments

Our platform exposes a live **OpenAPI 3.0** specification at \`/api/openapi\` and an interactive **Swagger UI** at \`/api/docs\`. Treat OpenAPI specs as **Shift-Left blueprints**: you can design your entire API test suite *before the frontend even exists*.

## Visual Workflow: Shift-Left OpenAPI → Postman Collection

\`\`\`mermaid
flowchart LR
  Spec["OpenAPI 3.0 Spec<br/>/api/openapi JSON"] -->|"Import directly"| Postman["Postman Collection<br/>Organized Folders"]
  Spec -->|"Extract Constraints"| Matrix["Test Case Matrix<br/>required · minLength · enum · 401/403"]
  Env["Environments<br/>Local · QA · Staging"] --> Postman
  Postman -->|"Export JSON to Git"| Newman["Newman CLI<br/>GitHub Actions Gate"]
\`\`\`

## Auditing an Endpoint in Swagger UI (4-Step Checklist)
1. **Security Schemes:** Check whether the endpoint requires \`BearerAuth\` or \`CookieAuth\` (padlock icon). Every locked endpoint immediately needs \`401\` (no token) and \`403\` (wrong role) tests.
2. **Request Schema Constraints:** Inspect every \`required\` property, \`minLength\`, \`maxLength\`, \`pattern\`, \`format\` (\`email\`, \`uuid\`), and \`enum\`. Each constraint yields **1 positive test + 2 boundary negative tests**.
3. **Response Schemas:** Note exact status codes (\`200\` vs \`201\`, \`400\`, \`409\`) and verify no accidental fields like \`passwordHash\` appear.
4. **Contract Drift Detection:** Compare real runtime responses against Swagger docs—if a developer renames \`trackCount\` to \`totalTracks\` without updating the contract, automated schema tests fail immediately!

## Postman Variable Scope Precedence (Lowest → Highest)

When two variables share the same name (e.g., \`{{baseUrl}}\`), Postman resolves the **narrowest scope**:

| Priority | Scope | Best Used For |
| :--- | :--- | :--- |
| 1 (Lowest) | **Global** | Rarely used — avoid polluting across unrelated projects |
| 2 | **Collection** | Shared defaults like \`apiVersion = v1\` or helper paths |
| 3 | **Environment** | Switching between \`Local\`, \`QA\`, and \`Staging\` (\`{{baseUrl}}\`, \`{{adminToken}}\`) |
| 4 | **Data (CSV/JSON)** | Data-driven iteration rows passed via Collection Runner or Newman \`-d\` |
| 5 (Highest) | **Local (\`pm.variables.set\`)** | Temporary values scoped strictly to a single request execution |

> [!TIP]
> Organize your Postman Collection into clean numbered folders: \`01 - Auth & Session\`, \`02 - Public & Learner Read APIs\`, \`03 - Admin CMS CRUD Chain\`, \`04 - Negative, Boundary & RBAC Security\`, and \`05 - AI QE Lab APIs\`.`,
      codeSnippet: `// Postman Post-response script on POST {{baseUrl}}/api/auth/login
// Automatically captures JWT into Environment for all downstream Admin requests
pm.test('Login succeeds (200 OK) under 500ms', () => {
  pm.response.to.have.status(200);
  pm.expect(pm.response.responseTime).to.be.below(500);
});

pm.test('Response exposes safe user fields (never passwordHash) & saves adminToken', () => {
  const body = pm.response.json();
  pm.expect(body.user).to.have.all.keys('id', 'email', 'name', 'role', 'createdAt');
  pm.expect(body.user).to.not.have.property('passwordHash');
  pm.expect(body.token).to.be.a('string').and.not.be.empty;

  // Store token dynamically so subsequent requests use Authorization: Bearer {{adminToken}}
  pm.environment.set('adminToken', body.token);
  pm.environment.set('adminUserId', body.user.id);
});`,
    },
    {
      slug: "postman-crud-chaining-and-negative-testing",
      title: "Full CRUD Lifecycle Chaining, Dynamic Variables & Negative Payloads",
      orderIndex: 4,
      isPublished: true,
      contentMd: `# Full CRUD Lifecycle Chaining & Negative Payload Testing

Testing \`GET\` or \`POST\` in isolation leaves stray test data behind and misses persistence bugs. Enterprise QA teams chain a **complete self-cleaning CRUD lifecycle** in a single folder so every test run creates, verifies, updates, deletes, and proves deletion automatically.

## Visual Sequence: Self-Cleaning CRUD Chain in Postman

\`\`\`mermaid
sequenceDiagram
  participant PM as Postman Runner
  participant API as NextGen QE API
  participant DB as PostgreSQL

  Note over PM: Pre-request: testTrackSlug = "postman-track-" + Date.now()
  PM->>API: 1. POST /api/admin/tracks (Bearer {{adminToken}})
  API->>DB: INSERT INTO tracks
  API-->>PM: 201 Created { track: { id: "uuid-1" } }
  Note over PM: Post-response: pm.environment.set("createdTrackId", "uuid-1")

  PM->>API: 2. GET /api/tracks
  API-->>PM: 200 OK (Verify uuid-1 appears in public list!)

  PM->>API: 3. PATCH /api/admin/tracks/{{createdTrackId}} { title: "Updated" }
  API->>DB: UPDATE tracks SET title = 'Updated'
  API-->>PM: 200 OK (Assert title === "Updated")

  PM->>API: 4. DELETE /api/admin/tracks/{{createdTrackId}}
  API->>DB: DELETE FROM tracks
  API-->>PM: 200 OK (Cleaned up!)

  PM->>API: 5. DELETE /api/admin/tracks/{{createdTrackId}} (Idempotency / 404 Check)
  API-->>PM: 404 Not Found (Confirmed gone!)
\`\`\`

## Postman Request Execution Pipeline

\`\`\`mermaid
flowchart LR
  Pre["Collection / Folder<br/>Pre-request Script"] --> ReqPre["Request<br/>Pre-request Script"]
  ReqPre --> Send["HTTP Request<br/>Sent to Server"]
  Send --> Res["HTTP Response<br/>Received"]
  Res --> ColTest["Collection / Folder<br/>Post-response Tests"]
  ColTest --> ReqTest["Request<br/>Post-response Tests"]
\`\`\`

## Essential Negative & Boundary Payload Checklist

| Attack / Edge Category | Sample Payload Sent | Expected Status | Why It Matters |
| :--- | :--- | :--- | :--- |
| **Empty Object** | \`{}\` | \`400 Bad Request\` | Verifies all required fields return helpful \`details\` |
| **Malformed JSON** | \`{"slug": "broken"\` | \`400 Bad Request\` | Ensures JSON parse errors never bubble up as \`500\` |
| **Type Mismatch** | \`{ "orderIndex": "ten", "isPublished": "yes" }\` | \`400 Bad Request\` | Confirms strict Zod type coercion/validation |
| **Boundary Lengths** | 1-char title (below \`min\`) or 500-char slug (above \`max\`) | \`400 Bad Request\` | Guards DB \`VARCHAR\` limits and UI layout overflow |
| **Duplicate Unique Key** | Existing \`slug: "qa-foundations"\` | \`409 Conflict\` | Verifies Prisma \`P2002\` maps cleanly to \`409\` |
| **Mass Assignment** | \`POST /api/auth/register\` with \`"role": "ADMIN"\` | \`201 Created\` with \`role: "LEARNER"\` | Prevents privilege escalation! |`,
      codeSnippet: `// 1. Pre-request Script on POST {{baseUrl}}/api/admin/tracks
// Generates a collision-free slug for parallel / repeated CI runs
const uniqueSlug = \`postman-track-\${Date.now()}\`;
pm.environment.set('testTrackSlug', uniqueSlug);

// Request Body uses {{testTrackSlug}}:
// {
//   "slug": "{{testTrackSlug}}",
//   "title": "Postman Chained Track",
//   "description": "Created and cleaned up automatically by Postman CRUD chain",
//   "orderIndex": 99,
//   "isPublished": true
// }

// 2. Post-response Script on POST {{baseUrl}}/api/admin/tracks
pm.test('Creates track (201) and chains createdTrackId to PATCH/DELETE', () => {
  pm.response.to.have.status(201);
  const { track } = pm.response.json();
  pm.expect(track.slug).to.eql(pm.environment.get('testTrackSlug'));
  pm.environment.set('createdTrackId', track.id);
});`,
    },
    {
      slug: "api-authentication-deep-dive",
      title: "API Authentication Patterns: API Keys, Basic Auth, JWT, OAuth 2.0 & Cookies",
      orderIndex: 5,
      isPublished: true,
      contentMd: `# API Authentication Patterns Every QA Engineer Must Know

Authentication mistakes are among the **OWASP API Security Top 10** highest-severity bugs. Understanding how each mechanism works on the wire makes you dramatically better at testing auth flows.

## Visual 1: Anatomy of a JWT (JSON Web Token)

\`\`\`mermaid
flowchart LR
  H["1. Header (Base64URL)<br/>alg: HS256, typ: JWT"] --- D1(("."))
  D1 --- P["2. Payload / Claims (Base64URL)<br/>sub, email, role: ADMIN, exp"]
  P --- D2(("."))
  D2 --- S["3. Cryptographic Signature<br/>HMAC-SHA256(Header + Payload, JWT_SECRET)"]
\`\`\`

> [!CAUTION]
> **JWT is SIGNED, NOT ENCRYPTED!** Anyone who copies a JWT can Base64-decode the payload in 2 seconds. QA must always verify: (1) **Zero secrets/passwords** appear inside JWT claims, (2) modifying even 1 character of the payload (e.g., changing \`LEARNER\` → \`ADMIN\`) is **rejected with \`401\`** because the signature breaks, and (3) expired \`exp\` tokens are rejected!

## Visual 2: OAuth 2.0 Authorization Code + PKCE Flow (Modern Web & Mobile SSO)

\`\`\`mermaid
sequenceDiagram
  participant App as Web / Mobile App
  participant IdP as Identity Provider (Google / Okta)
  participant API as Backend Resource API

  App->>App: Generate random code_verifier & SHA-256 code_challenge
  App->>IdP: 1. Redirect /authorize (client_id + code_challenge)
  IdP-->>App: 2. User logs in -> Redirect with short-lived auth_code
  App->>IdP: 3. POST /token (auth_code + original code_verifier)
  IdP-->>App: 4. Returns Access Token (15m) + Refresh Token (7d)
  App->>API: 5. GET /api/tracks (Authorization: Bearer access_token)
  API-->>App: 6. 200 OK
\`\`\`

## Comparing the 5 Core API Auth Mechanisms

| Mechanism | Transport | Best Used For | Key QA Security Tests |
| :--- | :--- | :--- | :--- |
| **API Key** | \`x-api-key\` header | Service-to-service / public developer APIs | Missing key (\`401\`), revoked key (\`401\`), never leaked in query string logs |
| **Basic Auth** | \`Authorization: Basic base64(u:p)\` | Legacy/internal tools over **HTTPS only** | Reject over plain HTTP; wrong password returns \`401\` |
| **Bearer JWT** | \`Authorization: Bearer <jwt>\` | Stateless mobile apps, Postman, SPAs | Tampered signature (\`401\`), expired \`exp\` (\`401\`), wrong \`role\` (\`403\`) |
| **HttpOnly Cookie** | \`Cookie: nextgen_qe_session=...\` | Web & PWA apps (protects against XSS) | \`HttpOnly\` + \`SameSite\` flags, logout clears cookie immediately |
| **OAuth 2.0 / OIDC** | Access + Refresh Tokens | Enterprise SSO (Google, Microsoft, Okta) | PKCE mismatch rejected, refresh token rotation, scope enforcement (\`403\`) |`,
      codeSnippet: `// Postman Post-response helper: Decode & verify JWT claims safely (no external lib needed)
function decodeJwtPayload(token) {
  const parts = token.split('.');
  pm.expect(parts.length, 'JWT must have 3 dot-separated segments').to.eql(3);

  // Convert base64url -> standard base64 and decode JSON
  const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
  const jsonText = atob(base64);
  return JSON.parse(jsonText);
}

pm.test('JWT claims contain valid role, subject, and future expiration', () => {
  const { token } = pm.response.json();
  const claims = decodeJwtPayload(token);

  pm.expect(claims.role).to.be.oneOf(['ADMIN', 'LEARNER']);
  pm.expect(claims.sub).to.be.a('string');
  pm.expect(claims).to.not.have.property('password');
  pm.expect(claims.exp).to.be.above(Math.floor(Date.now() / 1000));
});`,
    },
    {
      slug: "authn-authz-and-schema-validation",
      title: "AuthN vs. AuthZ RBAC Security Checks & JSON Schema Validation",
      orderIndex: 6,
      isPublished: true,
      contentMd: `# AuthN vs. AuthZ Security Testing & JSON Schema Validation

Checking \`status === 200\` only confirms the server didn't crash. Enterprise API automation combines **layered RBAC security checks** with **strict JSON Schema contract validation**.

## Visual Decision Flow: Server Request Security & Validation Pipeline

\`\`\`mermaid
flowchart TD
  Req["Incoming Request<br/>POST /api/admin/tracks"] --> AuthN{"1. Valid JWT / Cookie?<br/>(Authentication)"}
  AuthN -->|"No / Expired / Tampered"| R401["401 Unauthorized"]
  AuthN -->|"Yes"| AuthZ{"2. Role === ADMIN?<br/>(Authorization / RBAC)"}
  AuthZ -->|"LEARNER Role"| R403["403 Forbidden"]
  AuthZ -->|"ADMIN Role"| Zod{"3. Valid JSON & Zod Schema?<br/>(Input Validation)"}
  Zod -->|"Missing / Invalid Fields"| R400["400 Bad Request + details"]
  Zod -->|"Valid"| Unique{"4. Unique Slug Available?"}
  Unique -->|"Already Exists"| R409["409 Conflict"]
  Unique -->|"Unique"| R201["201 Created + Persisted Row"]
\`\`\`

## Security Boundaries Every SDET Must Automate
- **Broken Authentication (\`401\`):** Missing header, \`Bearer garbage\`, tampered JWT payload, logged-out session cookie.
- **Broken Function Level Authorization (\`403\`):** Sign in as a real \`LEARNER\` and call **every** \`ADMIN\` route (\`GET /api/admin/overview\`, \`POST /api/admin/tracks\`, \`DELETE /api/admin/lessons/{id}\`, \`POST /api/admin/interview-questions\`) — **every single one must return \`403\`!**
- **BOLA / IDOR (Broken Object Level Authorization):** Sign in as Learner A and attempt to read or modify Learner B's private progress or account ID — must return \`403\` or \`404\`.
- **Mass Assignment:** Send \`"role": "ADMIN"\` inside \`POST /api/auth/register\` — assert the server ignores it and creates a \`LEARNER\`.

## Why JSON Schema (Ajv) Beats Hand-Written Field Checks
Instead of writing 15 separate \`expect()\` lines, one **JSON Schema** validates:
- Every required field is present
- Every primitive type (\`string\`, \`number\`, \`boolean\`, \`array\`) matches strictly
- Enum values match allowed options (\`["ADMIN", "LEARNER"]\`)
- \`additionalProperties: false\` catches accidental leaks like \`passwordHash\` or internal DB columns!`,
      codeSnippet: `// Postman JSON Schema validation using Postman's built-in Ajv engine
const loginResponseSchema = {
  type: 'object',
  required: ['user', 'token'],
  additionalProperties: false,
  properties: {
    token: { type: 'string', minLength: 20 },
    user: {
      type: 'object',
      required: ['id', 'email', 'name', 'role'],
      additionalProperties: false,
      properties: {
        id: { type: 'string', minLength: 10 },
        email: { type: 'string', format: 'email' },
        name: { type: 'string', minLength: 2 },
        role: { type: 'string', enum: ['ADMIN', 'LEARNER'] },
        createdAt: { type: 'string' },
      },
    },
  },
};

pm.test('Login response strictly matches OpenAPI JSON Schema (zero extra leaked fields)', () => {
  pm.response.to.have.status(200);
  pm.response.to.have.jsonSchema(loginResponseSchema);
});`,
      quiz: {
        title: "REST, Auth & Contract Validation Check",
        questions: [
          {
            question:
              "A logged-in LEARNER sends a valid JWT Bearer token to `POST /api/admin/tracks`. Which HTTP status code MUST the API return?",
            options: [
              "400 Bad Request",
              "401 Unauthorized",
              "403 Forbidden",
              "404 Not Found",
            ],
            correctIndex: 2,
            explanation:
              "The user is authenticated (valid JWT passes AuthN), but lacks ADMIN permission (AuthZ fails), so the correct status code is 403 Forbidden.",
          },
          {
            question:
              "Why is `POST` generally considered non-idempotent compared to `PUT` or `DELETE`?",
            options: [
              "POST cannot carry JSON bodies",
              "Sending the exact same POST request twice can create duplicate resources on the server",
              "POST requests are always cached by browsers",
              "POST only works with query parameters",
            ],
            correctIndex: 1,
            explanation:
              "Retrying an identical POST call typically creates multiple new rows/orders unless explicitly protected by an idempotency key or unique constraint.",
          },
          {
            question:
              "What does setting `additionalProperties: false` in a JSON Schema contract catch?",
            options: [
              "Slow network latency above 500ms",
              "Unexpected or accidentally leaked response fields such as `passwordHash` or debug columns",
              "CORS preflight errors in Chrome",
              "Missing PostgreSQL foreign keys",
            ],
            correctIndex: 1,
            explanation:
              "`additionalProperties: false` fails validation immediately if the API returns any undeclared property outside the contract.",
          },
        ],
      },
    },
    {
      slug: "graphql-and-webhooks-for-qa",
      title: "Beyond REST: Testing GraphQL APIs & Event Webhooks",
      orderIndex: 7,
      isPublished: true,
      contentMd: `# Beyond REST: Testing GraphQL APIs & Event Webhooks

Even when your primary API is REST, real production ecosystems routinely integrate **GraphQL** frontends and **Event Webhooks** (Stripe payments, GitHub Actions events, Slack bots, and our **n8n CI Triage** workflow!).

## REST vs. GraphQL — Key Differences for QA

| Dimension | REST API | GraphQL API |
| :--- | :--- | :--- |
| **Endpoints** | Resource URLs (\`/api/tracks\`, \`/api/lessons\`) | Single endpoint (\`POST /graphql\`) |
| **Operations** | HTTP Verbs (\`GET\`, \`POST\`, \`PATCH\`, \`DELETE\`) | \`query\` (read), \`mutation\` (write), \`subscription\` (realtime) |
| **Payload Shape** | Server decides fixed JSON shape | Client requests exact fields needed (no over/under-fetching) |
| **Error Signaling** | HTTP \`4xx\` / \`5xx\` status codes | Often **HTTP \`200 OK\`** with a populated \`body.errors[]\` array! |

> [!WARNING]
> **The #1 GraphQL Testing Trap:** A GraphQL test that only asserts \`pm.response.to.have.status(200)\` can pass **even when authorization failed**! Always assert **BOTH** \`status === 200\` **AND** \`body.errors\` is undefined/empty on happy paths.

## Visual Flow: Secure & Idempotent Webhook Testing (Stripe / GitHub / n8n)

\`\`\`mermaid
sequenceDiagram
  participant Prov as Provider (GitHub / Stripe / CI)
  participant Hook as Your Webhook Receiver (/api/webhooks)
  participant DB as PostgreSQL (processed_events)

  Prov->>Hook: POST event_id="evt_991" + X-Hub-Signature-256 (HMAC)
  Hook->>Hook: 1. Recompute HMAC-SHA256 using shared webhook secret
  alt Invalid or Missing Signature
    Hook-->>Prov: 401 Unauthorized (Reject spoofed request!)
  else Valid Signature
    Hook->>DB: 2. Check if evt_991 already processed
    alt First Delivery
      Hook->>DB: INSERT evt_991 & run business action once
      Hook-->>Prov: 200 OK (Processed)
    else Duplicate Retry Delivery
      Hook-->>Prov: 200 OK (Already processed — zero duplicate side effects!)
    end
  end
\`\`\`

## Webhook QA Checklist
1. **HMAC Signature Verification:** Tamper with 1 character of the body or omit the signature header → must return \`401\`/\`403\`.
2. **Idempotency (Duplicate Delivery):** Send the **exact same \`event_id\` twice** → verify only **1** database row / email / Jira ticket is created!
3. **Fast Acknowledgement:** Verify the webhook responds quickly (\`< 2s\`) and offloads heavy processing asynchronously so providers don't time out and retry infinitely.`,
      codeSnippet: `// Postman Post-response script for a GraphQL query on POST {{baseUrl}}/graphql
// Request body:
// {
//   "query": "query GetTrack($slug: String!) { track(slug: $slug) { id title } }",
//   "variables": { "slug": "qa-foundations" }
// }

pm.test('GraphQL returns HTTP 200 with ZERO errors[] and valid data', () => {
  pm.response.to.have.status(200);
  const body = pm.response.json();

  // Critical GraphQL check: never rely on HTTP 200 alone!
  pm.expect(body.errors, 'GraphQL errors array should be absent').to.be.undefined;
  pm.expect(body.data.track.title).to.eql('Software QA Foundations & ISTQB');
});`,
    },
    {
      slug: "newman-cli-and-ci-reporting",
      title: "Headless Postman Automation with Newman CLI, CSV Iterations & CI Reports",
      orderIndex: 8,
      isPublished: true,
      contentMd: `# Headless Postman Automation with Newman CLI & CI Reporting

Clicking "Send" inside the Postman desktop app doesn't protect your \`main\` branch at 2:00 AM. Exporting your Postman Collection & Environment into Git and running it with **Newman CLI** turns your API suite into an automated **CI Quality Gate**.

## Visual Pipeline: Postman → Git → Newman → CI Quality Gate

\`\`\`mermaid
flowchart LR
  Export["Export Collection + Env JSON<br/>(Zero Plaintext Secrets!)"] --> Git["Commit to Git<br/>postman/ folder"]
  Git --> CI["GitHub Actions Runner<br/>npx newman run ..."]
  Secrets["GitHub Secrets<br/>--env-var adminPassword=$SECRET"] --> CI
  Data["Data-Driven File<br/>-d negative-cases.csv"] --> CI
  CI --> HTML["htmlextra Report<br/>Visual Executive Artifact"]
  CI --> JUnit["JUnit XML<br/>PR Check Annotations & Zephyr Sync"]
\`\`\`

## Production Rules for Running Newman in CI/CD
1. **Zero Plaintext Secrets in Git:** Keep \`postman/ci.env.json\` with empty strings for passwords/keys, and inject secrets dynamically at runtime via \`--env-var "adminPassword=$ADMIN_TEST_PASSWORD"\`.
2. **Data-Driven Iterations (\`-d\`):** Pass a CSV or JSON array of test cases (\`-d postman/boundary-cases.json\`) to execute the same request across 20 edge cases automatically—referencing columns via \`{{inputSlug}}\` and \`{{expectedStatus}}\`.
3. **Fail Fast vs. Full Evidence:** Avoid \`--bail\` on nightly regressions so every failing endpoint is captured in one \`htmlextra\` report, while using \`--bail\` only if login itself fails.
4. **Rich Reporters:** Pair \`cli\` (readable terminal logs) + \`htmlextra\` (searchable visual HTML report uploaded via \`actions/upload-artifact\`) + \`junit\` (parsed by GitHub PR checks and test management tools).`,
      codeSnippet: `# Run Postman collection headlessly with Newman + secret injection + CSV/JSON data + reports
npx newman run postman/nextgen-api.collection.json \\
  -e postman/ci.env.json \\
  -d postman/negative-cases.json \\
  --env-var "baseUrl=http://127.0.0.1:3000" \\
  --env-var "adminPassword=$ADMIN_TEST_PASSWORD" \\
  --reporters cli,htmlextra,junit \\
  --reporter-htmlextra-export reports/newman-report.html \\
  --reporter-junit-export reports/newman-junit.xml`,
      quiz: {
        title: "Postman, GraphQL & Newman CI Check",
        questions: [
          {
            question:
              "What is the most common mistake QA engineers make when testing a GraphQL endpoint?",
            options: [
              "Using POST instead of GET",
              "Only checking HTTP status 200 without verifying that `body.errors` is absent",
              "Sending JSON variables",
              "Testing mutations with authentication headers",
            ],
            correctIndex: 1,
            explanation:
              "GraphQL often returns HTTP 200 OK even when a query fails authorization or validation, reporting failures inside the `errors` array.",
          },
          {
            question:
              "When testing an incoming payment or CI webhook receiver, why should you send the exact same `event_id` payload twice?",
            options: [
              "To verify the webhook uses GraphQL",
              "To verify idempotency—ensuring duplicate webhook deliveries do not create duplicate records or side effects",
              "To bypass HMAC signature checks",
              "To increase HTTP caching duration",
            ],
            correctIndex: 1,
            explanation:
              "Webhook providers retry on network hiccups; idempotent receivers deduplicate by event_id so retries never double-charge or double-create rows.",
          },
          {
            question:
              "How should sensitive test credentials (like `adminPassword`) be passed to Newman inside GitHub Actions?",
            options: [
              "Hardcoded directly inside `postman/ci.env.json` committed to Git",
              "Injected at runtime from GitHub Secrets using `--env-var \"adminPassword=$ADMIN_TEST_PASSWORD\"`",
              "Written inside the URL query string",
              "Stored in `README.md`",
            ],
            correctIndex: 1,
            explanation:
              "Never commit plaintext secrets to Git; inject them at CI runtime via `--env-var` from masked GitHub Secrets.",
          },
        ],
      },
    },
    {
      slug: "postman-mocks-monitors-sendrequest-and-cli",
      title: "Postman Platform Deep Dive: Workspaces, Mock Servers, Monitors, pm.sendRequest & Postman CLI",
      orderIndex: 9,
      isPublished: true,
      contentMd: `# Postman Platform Deep Dive: Mock Servers, Monitors, \`pm.sendRequest\` & Postman CLI

Beyond manual request execution, the official **Postman Documentation (\`learning.postman.com\`)** provides four powerful platform capabilities that senior API QEs use across the entire API lifecycle.

## Visual Architecture: Postman Full API Lifecycle

\`\`\`mermaid
flowchart LR
  Spec["OpenAPI 3.0 Spec<br/>/api/openapi"] --> Mock["1. Postman Mock Server<br/>Shift-Left UI & Contract Dev<br/>(Before Backend Exists!)"]
  Spec --> Col["2. Postman Collection<br/>Pre-request pm.sendRequest()<br/>+ Ajv JSON Schema Tests"]
  Col --> CLI["3. Postman CLI / Newman<br/>GitHub Actions PR Gate"]
  Col --> Mon["4. Postman Monitors<br/>Scheduled Cloud Synthetic Checks<br/>(Alerts Slack/Webhook on Failure)"]
\`\`\`

## Core Official Postman Features Every QE Should Know

| Feature | Official Purpose | Practical QA Use Case |
| :--- | :--- | :--- |
| **Workspaces** | Personal, Private Team & Public collaborative spaces synced with Git (\`postman init\`) | Keep QA, Dev, and Docs aligned on one single source of truth |
| **Mock Servers** | Serve realistic HTTP responses from saved Collection Examples | Test frontend edge cases (\`429\`, \`503\`, empty lists) and Shift-Left QA before backend code merges |
| **Monitors** | Scheduled cloud execution (every 5m / hourly / daily) | Shift-Right synthetic uptime & SLA monitoring on Staging/Production with Slack alerts |
| **\`pm.sendRequest()\`** | Execute async HTTP calls *inside* Pre-request or Post-response scripts | Refresh an expired OAuth/JWT token automatically before a request runs, or clean up a created row in teardown |
| **Postman CLI vs. Newman** | \`postman collection run\` (official signed-in/API-key CLI syncing results to Postman Cloud) vs. \`newman\` (open-source Node CLI) | Use **Newman** for zero-account offline CI or **Postman CLI** when pushing run dashboards directly to Postman Cloud |`,
      codeSnippet: `// Pre-request Script using async pm.sendRequest() to fetch a fresh Admin JWT automatically
const baseUrl = pm.environment.get('baseUrl') || 'http://localhost:3000';

if (!pm.environment.get('adminToken')) {
  const loginRes = await pm.sendRequest({
    url: \`\${baseUrl}/api/auth/login\`,
    method: 'POST',
    header: { 'Content-Type': 'application/json' },
    body: {
      mode: 'raw',
      raw: JSON.stringify({
        email: pm.environment.get('adminEmail'),
        password: pm.environment.get('adminPassword'),
      }),
    },
  });

  if (loginRes.code === 200) {
    pm.environment.set('adminToken', loginRes.json().token);
  }
}

// Official Postman CLI CI execution command (alternative to Newman):
// postman login --with-api-key $POSTMAN_API_KEY
// postman collection run postman/nextgen-api.collection.json -e postman/ci.env.json`,
    },
  ],
};
