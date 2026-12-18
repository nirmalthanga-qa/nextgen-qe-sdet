import { expect, test } from "../../fixtures";

test.describe("GraphQL API (/api/graphql) @api @rbac", () => {
  test("GET /api/graphql serves GraphiQL IDE when Accept: text/html", async ({
    request,
  }) => {
    const res = await request.get("/api/graphql", {
      headers: { Accept: "text/html" },
    });
    expect(res.status()).toBe(200);
    const html = await res.text();
    expect(html).toContain("NextGen QE GraphQL IDE");
  });

  test("POST /api/graphql resolves nested track -> lessons & schema introspection", async ({
    request,
  }) => {
    const trackRes = await request.post("/api/graphql", {
      data: {
        query: `
          query GetTrack($slug: String!) {
            track(slug: $slug) {
              slug
              title
              lessonCount
              lessons {
                slug
                title
              }
            }
          }
        `,
        variables: { slug: "playwright-e2e-automation" },
      },
    });
    expect(trackRes.status()).toBe(200);
    const trackJson = await trackRes.json();
    expect(trackJson.errors).toBeUndefined();
    expect(trackJson.data.track.slug).toBe("playwright-e2e-automation");
    expect(trackJson.data.track.lessonCount).toBe(8);
    expect(trackJson.data.track.lessons).toHaveLength(8);

    const introspectRes = await request.post("/api/graphql", {
      data: {
        query: `{ __schema { queryType { name } mutationType { name } } }`,
      },
    });
    expect(introspectRes.status()).toBe(200);
    const introspectJson = await introspectRes.json();
    expect(introspectJson.data.__schema.queryType.name).toBe("Query");
    expect(introspectJson.data.__schema.mutationType.name).toBe("Mutation");
  });

  test("POST /api/graphql rejects invalid queries with schema errors", async ({
    request,
  }) => {
    const res = await request.post("/api/graphql", {
      data: {
        query: `{ nonExistentField }`,
      },
    });
    const body = await res.json();
    expect(Array.isArray(body.errors)).toBe(true);
    expect(body.errors.length).toBeGreaterThan(0);
  });

  test("POST /api/graphql enforces RBAC & persists create/delete InterviewQuestion mutations", async ({
    request,
    playwright,
  }) => {
    const baseURL = process.env.BASE_URL ?? "http://127.0.0.1:3005";
    const learnerApi = await playwright.request.newContext({ baseURL });
    const adminApi = await playwright.request.newContext({ baseURL });
    try {
      await learnerApi.post("/api/auth/login", {
        data: {
          email: "learner@nextgenqe.dev",
          password: process.env.LEARNER_PASSWORD ?? "Learner@1234",
        },
      });
      await adminApi.post("/api/auth/login", {
        data: {
          email: "admin@nextgenqe.dev",
          password: process.env.ADMIN_PASSWORD ?? "123Admin@",
        },
      });

      const mutation = `
      mutation CreateQ($input: CreateInterviewQuestionInput!) {
        createInterviewQuestion(input: $input) {
          id
          category
          difficulty
          question
        }
      }
    `;
      const variables = {
        input: {
          category: "API Validation & Documentation",
          difficulty: "SENIOR",
          question: "E2E GraphQL Mutation Verification Question?",
          answerMd: "Verified via real Prisma-backed GraphQL mutation test.",
        },
      };

      // 1. Unauthenticated -> UNAUTHENTICATED
      const anonRes = await request.post("/api/graphql", {
        data: { query: mutation, variables },
      });
      const anonJson = await anonRes.json();
      expect(anonJson.errors?.[0]?.extensions?.code).toBe("UNAUTHENTICATED");

      // 2. LEARNER -> FORBIDDEN
      const learnerRes = await learnerApi.post("/api/graphql", {
        data: { query: mutation, variables },
      });
      const learnerJson = await learnerRes.json();
      expect(learnerJson.errors?.[0]?.extensions?.code).toBe("FORBIDDEN");

      // 3. ADMIN -> creates record, queries it, then deletes it cleanly
      const createRes = await adminApi.post("/api/graphql", {
        data: { query: mutation, variables },
      });
      expect(createRes.status()).toBe(200);
      const createJson = await createRes.json();
      expect(createJson.errors).toBeUndefined();
      const createdId = createJson.data.createInterviewQuestion.id;
      expect(createdId).toBeTruthy();

      const queryRes = await adminApi.post("/api/graphql", {
        data: {
          query: `{ interviewQuestions(search: "E2E GraphQL Mutation Verification") { id question } }`,
        },
      });
      const queryJson = await queryRes.json();
      expect(
        queryJson.data.interviewQuestions.some(
          (q: { id: string }) => q.id === createdId
        )
      ).toBe(true);

      const deleteRes = await adminApi.post("/api/graphql", {
        data: {
          query: `mutation Del($id: ID!) { deleteInterviewQuestion(id: $id) }`,
          variables: { id: createdId },
        },
      });
      const deleteJson = await deleteRes.json();
      expect(deleteJson.errors).toBeUndefined();
      expect(deleteJson.data.deleteInterviewQuestion).toBe(true);
    } finally {
      await learnerApi.dispose();
      await adminApi.dispose();
    }
  });
});
