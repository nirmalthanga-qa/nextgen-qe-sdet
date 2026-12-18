export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "NextGen QE Learning Platform API",
    version: "1.0.0",
    description:
      "REST API for the NextGen QE & SDET Learning Platform, Admin CMS, and QA Automation AUT (Playwright, Postman, k6, Swagger).",
  },
  servers: [
    {
      url: "/",
      description: "Current Server",
    },
  ],
  tags: [
    { name: "System", description: "Health and service status checks" },
    { name: "Auth", description: "Registration, login, logout, and session profile" },
    { name: "Learning", description: "Tracks, lessons, and searchable revision guide" },
    { name: "Admin", description: "ADMIN-only endpoints protected by RBAC" },
    { name: "AI-Driven QE Lab", description: "pgvector RAG search, Grounded Test Generator & n8n CI Failure Triage" },
  ],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        description:
          "Paste the `token` returned by POST /api/auth/login (without the `Bearer ` prefix).",
      },
      CookieAuth: {
        type: "apiKey",
        in: "cookie",
        name: "nextgen_qe_session",
        description: "HttpOnly session cookie automatically set by login/register.",
      },
    },
    schemas: {
      User: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          email: { type: "string", format: "email" },
          name: { type: "string" },
          role: { type: "string", enum: ["ADMIN", "LEARNER"] },
          createdAt: { type: "string", format: "date-time" },
        },
      },
      ErrorResponse: {
        type: "object",
        properties: {
          error: { type: "string" },
          details: { type: "object", nullable: true },
        },
      },
    },
  },
  paths: {
    "/api/health": {
      get: {
        tags: ["System"],
        summary: "Health check & PostgreSQL connectivity",
        responses: {
          "200": {
            description: "Service and PostgreSQL are healthy",
          },
          "503": {
            description: "Database unreachable",
          },
        },
      },
    },
    "/api/auth/register": {
      post: {
        tags: ["Auth"],
        summary: "Register a new LEARNER account",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "email", "password"],
                properties: {
                  name: { type: "string", example: "Nirmal QE" },
                  email: { type: "string", format: "email", example: "nirmal@example.com" },
                  password: { type: "string", minLength: 8, example: "SecurePass@123" },
                },
              },
            },
          },
        },
        responses: {
          "201": { description: "Account created; returns user and JWT token + sets HttpOnly cookie" },
          "400": { description: "Validation error" },
          "409": { description: "Email already registered" },
        },
      },
    },
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Sign in with email & password",
        description:
          "Demo learner account: `learner@nextgenqe.dev` / `Learner@1234` (LEARNER). Admin accounts sign in with configured credentials.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password"],
                properties: {
                  email: { type: "string", format: "email", example: "learner@nextgenqe.dev" },
                  password: { type: "string", example: "Learner@1234" },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Authenticated; returns user and JWT token + sets HttpOnly cookie" },
          "400": { description: "Validation error" },
          "401": { description: "Invalid email or password" },
        },
      },
    },
    "/api/auth/logout": {
      post: {
        tags: ["Auth"],
        summary: "Sign out and clear HttpOnly session cookie",
        responses: {
          "200": { description: "Logged out successfully" },
        },
      },
    },
    "/api/auth/me": {
      get: {
        tags: ["Auth"],
        summary: "Get currently authenticated user profile",
        security: [{ BearerAuth: [] }, { CookieAuth: [] }],
        responses: {
          "200": { description: "Authenticated user profile" },
          "401": { description: "Missing or invalid authentication token" },
        },
      },
    },
    "/api/tracks": {
      get: {
        tags: ["Learning"],
        summary: "List learning tracks with their lessons",
        parameters: [
          {
            name: "includeUnpublished",
            in: "query",
            required: false,
            schema: { type: "boolean" },
            description: "ADMIN only: include unpublished draft tracks and lessons",
          },
        ],
        responses: {
          "200": { description: "List of tracks ordered by orderIndex" },
        },
      },
    },
    "/api/search": {
      get: {
        tags: ["Learning"],
        summary: "Centralized search across tracks, lessons, 218 revision concepts & 150 interview Q&As",
        parameters: [
          {
            name: "q",
            in: "query",
            required: true,
            schema: { type: "string" },
            description: "Search keyword (e.g., 'Playwright', 'Cypress', 'Mobilewright', 'WCAG', 'RAG')",
          },
          {
            name: "limit",
            in: "query",
            required: false,
            schema: { type: "integer", default: 8 },
            description: "Max items per category (1–25)",
          },
        ],
        responses: {
          "200": { description: "Grouped search results across tracks, lessons, revision items, and interview questions" },
        },
      },
    },
    "/api/revision-items": {
      get: {
        tags: ["Learning"],
        summary: "Search and filter the 16-section Revision Guide",
        parameters: [
          {
            name: "q",
            in: "query",
            required: false,
            schema: { type: "string" },
            description: "Case-insensitive search across concept, definition, example, and section",
          },
          {
            name: "section",
            in: "query",
            required: false,
            schema: { type: "string" },
            description: "Filter by exact or partial section name (e.g., 'Playwright')",
          },
        ],
        responses: {
          "200": { description: "Matching revision items and available sections" },
        },
      },
    },
    "/api/interview-questions": {
      get: {
        tags: ["Learning"],
        summary: "Search and filter QA/SDET/AI interview questions",
        parameters: [
          {
            name: "q",
            in: "query",
            required: false,
            schema: { type: "string" },
            description: "Keyword search across questions, answers, and tips",
          },
          {
            name: "category",
            in: "query",
            required: false,
            schema: { type: "string" },
            description: "Filter by category (e.g., 'Playwright', 'Cypress E2E Automation', 'Mobile Testing & Mobilewright', 'Database & PostgreSQL')",
          },
          {
            name: "difficulty",
            in: "query",
            required: false,
            schema: { type: "string", enum: ["FOUNDATIONAL", "SENIOR", "LEAD"] },
          },
        ],
        responses: {
          "200": { description: "Matching interview questions and categories" },
        },
      },
    },
    "/api/admin/interview-questions": {
      post: {
        tags: ["Admin"],
        summary: "Add a new interview question (ADMIN)",
        security: [{ BearerAuth: [] }, { CookieAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["category", "question", "answerMd"],
                properties: {
                  category: { type: "string", example: "Cypress E2E Automation" },
                  difficulty: { type: "string", enum: ["FOUNDATIONAL", "SENIOR", "LEAD"], default: "SENIOR" },
                  question: { type: "string", minLength: 10, example: "What is the difference between cy.request() and cy.intercept()?" },
                  answerMd: { type: "string", minLength: 10, example: "`cy.request()` sends a direct HTTP request from Cypress Node; `cy.intercept()` spies on or stubs the browser's outgoing traffic." },
                  followUpTip: { type: "string", nullable: true, example: "Use cy.request() for fast auth/seeding and cy.intercept() for deterministic UI waits." },
                  codeExample: { type: "string", nullable: true, example: "cy.intercept('GET', '/api/tracks').as('tracks');" },
                  orderIndex: { type: "integer", example: 151 },
                },
              },
            },
          },
        },
        responses: {
          "201": { description: "Interview question created" },
          "400": { description: "Validation error" },
          "401": { description: "Authentication required" },
          "403": { description: "Forbidden (ADMIN role required)" },
        },
      },
    },
    "/api/admin/interview-questions/{id}": {
      patch: {
        tags: ["Admin"],
        summary: "Update an interview question (ADMIN)",
        security: [{ BearerAuth: [] }, { CookieAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  category: { type: "string", example: "Cypress E2E Automation" },
                  difficulty: { type: "string", enum: ["FOUNDATIONAL", "SENIOR", "LEAD"] },
                  question: { type: "string", example: "Updated Senior SDET interview question?" },
                  answerMd: { type: "string", example: "Updated structured markdown answer." },
                  followUpTip: { type: "string", nullable: true },
                  codeExample: { type: "string", nullable: true },
                  orderIndex: { type: "integer" },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Interview question updated" },
          "400": { description: "Validation error" },
          "404": { description: "Not found" },
        },
      },
      delete: {
        tags: ["Admin"],
        summary: "Delete an interview question (ADMIN)",
        security: [{ BearerAuth: [] }, { CookieAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        responses: {
          "200": { description: "Interview question deleted" },
          "404": { description: "Not found" },
        },
      },
    },
    "/api/ai/rag": {
      post: {
        tags: ["AI-Driven QE Lab"],
        summary: "Semantic RAG retrieval over lessons, revision guide & interview Q&As using PostgreSQL pgvector",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["query"],
                properties: {
                  query: { type: "string", example: "How do I prevent flaky Playwright tests in CI?" },
                  topK: { type: "integer", default: 5 },
                  sourceType: { type: "string", enum: ["ALL", "LESSON", "REVISION", "INTERVIEW"] },
                  provider: { type: "string", enum: ["local", "auto", "gemini", "openai"], default: "local" },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Ranked pgvector cosine-similarity matches and grounded answer" },
          "400": { description: "Validation error" },
        },
      },
    },
    "/api/ai/generate-tests": {
      post: {
        tags: ["AI-Driven QE Lab"],
        summary: "Generate Zod-validated test scenarios and a grounded Playwright TS spec from a User Story (Local, Gemini, or OpenAI)",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["story"],
                properties: {
                  story: {
                    type: "string",
                    minLength: 15,
                    example: "As an Admin, I can create a published learning track via /admin so learners immediately see it on /roadmap, while Learners receive HTTP 403.",
                  },
                  targetRoute: { type: "string", default: "/", example: "/admin" },
                  includeRbac: { type: "boolean", default: true },
                  includeA11y: { type: "boolean", default: true },
                  provider: { type: "string", enum: ["local", "auto", "gemini", "openai"], default: "local" },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Structured test scenarios, Playwright TS spec & pgvector references" },
          "400": { description: "Validation error" },
        },
      },
    },
    "/api/ai/triage": {
      post: {
        tags: ["AI-Driven QE Lab"],
        summary: "Classify a CI/Playwright failure into strict Zod Triage JSON and build an n8n webhook payload",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["specName", "errorLog"],
                properties: {
                  specName: { type: "string", example: "e2e/tests/a11y/wcag-aa.spec.ts" },
                  errorLog: {
                    type: "string",
                    example: "WCAG 2.1 AA violation: color-contrast ratio 3.65 < 4.5:1 on .bg-emerald-600 badge",
                  },
                  branch: { type: "string", default: "main", example: "feat/cypress-stream" },
                  forwardToN8n: { type: "boolean", default: false },
                  provider: { type: "string", enum: ["local", "auto", "gemini", "openai"], default: "local" },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Structured triage classification + n8n webhook payload" },
          "400": { description: "Validation error" },
        },
      },
    },
    "/api/ai/n8n-workflow": {
      get: {
        tags: ["AI-Driven QE Lab"],
        summary: "Download the ready-to-import n8n CI Failure Triage Router workflow JSON",
        responses: {
          "200": { description: "Importable n8n workflow JSON attachment" },
          "404": { description: "Workflow template not found" },
        },
      },
    },
    "/api/graphql": {
      get: {
        tags: ["GraphQL"],
        summary: "Interactive GraphiQL IDE for exploring the Prisma-backed GraphQL schema",
        responses: {
          "200": { description: "GraphiQL HTML Explorer" },
        },
      },
      post: {
        tags: ["GraphQL"],
        summary: "Execute GraphQL queries, nested Track/Lesson relations, introspection & RBAC mutations",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["query"],
                properties: {
                  query: {
                    type: "string",
                    example:
                      'query { track(slug: "playwright-e2e-automation") { title lessonCount lessons { slug title } } }',
                  },
                  variables: { type: "object" },
                  operationName: { type: "string" },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "GraphQL response ({ data, errors })" },
        },
      },
    },
    "/api/admin/overview": {
      get: {
        tags: ["Admin"],
        summary: "Admin platform overview metrics (ADMIN role required)",
        security: [{ BearerAuth: [] }, { CookieAuth: [] }],
        responses: {
          "200": { description: "Platform counts for Admin dashboard" },
          "401": { description: "Authentication required" },
          "403": { description: "Forbidden: ADMIN role required (e.g., called as LEARNER)" },
        },
      },
    },
    "/api/admin/tracks": {
      get: {
        tags: ["Admin"],
        summary: "List all tracks including drafts (ADMIN)",
        security: [{ BearerAuth: [] }, { CookieAuth: [] }],
        responses: {
          "200": { description: "All tracks with lessons" },
          "401": { description: "Authentication required" },
          "403": { description: "Forbidden" },
        },
      },
      post: {
        tags: ["Admin"],
        summary: "Create a new learning track (ADMIN)",
        security: [{ BearerAuth: [] }, { CookieAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["slug", "title", "description"],
                properties: {
                  slug: { type: "string", example: "mobile-automation" },
                  title: { type: "string", example: "Mobile Automation & PWA Testing" },
                  description: { type: "string", example: "End-to-end mobile web and PWA testing workflows." },
                  orderIndex: { type: "integer", example: 6 },
                  isPublished: { type: "boolean", example: true },
                },
              },
            },
          },
        },
        responses: {
          "201": { description: "Track created" },
          "400": { description: "Validation error" },
          "401": { description: "Authentication required" },
          "403": { description: "Forbidden" },
          "409": { description: "Slug already exists" },
        },
      },
    },
    "/api/admin/tracks/{id}": {
      patch: {
        tags: ["Admin"],
        summary: "Update or publish/unpublish a track (ADMIN)",
        security: [{ BearerAuth: [] }, { CookieAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  slug: { type: "string", example: "mobile-testing-mobilewright" },
                  title: { type: "string", example: "Mobile Testing & Native App Automation (Mobilewright)" },
                  description: { type: "string", example: "Updated track description." },
                  orderIndex: { type: "integer", example: 4 },
                  isPublished: { type: "boolean", example: true },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Track updated" },
          "400": { description: "Validation error" },
          "404": { description: "Track not found" },
        },
      },
      delete: {
        tags: ["Admin"],
        summary: "Delete a track and cascade its lessons (ADMIN)",
        security: [{ BearerAuth: [] }, { CookieAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        responses: {
          "200": { description: "Track deleted" },
          "404": { description: "Track not found" },
        },
      },
    },
    "/api/admin/lessons": {
      post: {
        tags: ["Admin"],
        summary: "Create a new lesson inside a track (ADMIN)",
        security: [{ BearerAuth: [] }, { CookieAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["trackId", "slug", "title", "contentMd"],
                properties: {
                  trackId: { type: "string", format: "uuid" },
                  slug: { type: "string", example: "api-contract-testing" },
                  title: { type: "string", example: "OpenAPI Contract Testing with Zod" },
                  contentMd: { type: "string", example: "### Overview\nValidate API responses deterministically with Zod schemas." },
                  codeSnippet: { type: "string", nullable: true, example: "const schema = z.object({ ok: z.boolean() });" },
                  orderIndex: { type: "integer", default: 1 },
                  isPublished: { type: "boolean", default: false },
                },
              },
            },
          },
        },
        responses: {
          "201": { description: "Lesson created" },
          "400": { description: "Validation error" },
          "404": { description: "Track not found" },
          "409": { description: "Lesson slug already exists in this track" },
        },
      },
    },
    "/api/admin/lessons/{id}": {
      patch: {
        tags: ["Admin"],
        summary: "Update or publish/unpublish a lesson (ADMIN)",
        security: [{ BearerAuth: [] }, { CookieAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  slug: { type: "string" },
                  title: { type: "string", example: "Updated Lesson Title" },
                  contentMd: { type: "string", example: "Updated markdown body." },
                  codeSnippet: { type: "string", nullable: true },
                  orderIndex: { type: "integer" },
                  isPublished: { type: "boolean", example: true },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Lesson updated" },
          "400": { description: "Validation error" },
          "404": { description: "Lesson not found" },
        },
      },
      delete: {
        tags: ["Admin"],
        summary: "Delete a lesson (ADMIN)",
        security: [{ BearerAuth: [] }, { CookieAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        responses: {
          "200": { description: "Lesson deleted" },
          "404": { description: "Lesson not found" },
        },
      },
    },
    "/api/admin/revision-items": {
      post: {
        tags: ["Admin"],
        summary: "Add a new concept to the Revision Guide (ADMIN)",
        security: [{ BearerAuth: [] }, { CookieAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["section", "concept", "definition", "example"],
                properties: {
                  section: { type: "string", example: "4. Playwright Automation Concepts" },
                  concept: { type: "string", example: "storageState" },
                  definition: { type: "string", example: "A JSON snapshot of authenticated browser cookies and localStorage reused across parallel tests." },
                  example: { type: "string", example: "test.use({ storageState: 'playwright/.auth/admin.json' });" },
                  orderIndex: { type: "integer", example: 219 },
                },
              },
            },
          },
        },
        responses: {
          "201": { description: "Revision item created" },
          "400": { description: "Validation error" },
        },
      },
    },
    "/api/admin/revision-items/{id}": {
      patch: {
        tags: ["Admin"],
        summary: "Update a Revision Guide concept (ADMIN)",
        security: [{ BearerAuth: [] }, { CookieAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  section: { type: "string" },
                  concept: { type: "string", example: "Updated Concept" },
                  definition: { type: "string", example: "Updated plain-English definition." },
                  example: { type: "string", example: "Updated real-world example." },
                  orderIndex: { type: "integer" },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Revision item updated" },
          "400": { description: "Validation error" },
          "404": { description: "Revision item not found" },
        },
      },
      delete: {
        tags: ["Admin"],
        summary: "Delete a Revision Guide concept (ADMIN)",
        security: [{ BearerAuth: [] }, { CookieAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        responses: {
          "200": { description: "Revision item deleted" },
          "404": { description: "Revision item not found" },
        },
      },
    },
    "/api/progress": {
      get: {
        tags: ["Learning"],
        summary: "Get authenticated learner's lesson progress & quiz scores",
        security: [{ BearerAuth: [] }, { CookieAuth: [] }],
        responses: {
          "200": { description: "List of user_progress rows" },
          "401": { description: "Authentication required" },
        },
      },
      post: {
        tags: ["Learning"],
        summary: "Upsert lesson completion status and/or quiz score",
        security: [{ BearerAuth: [] }, { CookieAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["lessonId"],
                properties: {
                  lessonId: { type: "string", format: "uuid" },
                  completed: { type: "boolean", example: true },
                  quizScore: { type: "integer", minimum: 0, maximum: 100, example: 100 },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Saved progress row" },
          "400": { description: "Validation error" },
          "401": { description: "Authentication required" },
          "404": { description: "Lesson not found" },
        },
      },
    },
  },
} as const;
