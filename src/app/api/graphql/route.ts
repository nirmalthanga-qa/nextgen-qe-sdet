import { createYoga } from "graphql-yoga";
import { schema } from "@/lib/graphql/schema";

const DEFAULT_QUERY = `# Welcome to NextGen QE GraphiQL IDE!
# Practice GraphQL queries, nested relations, variables, and RBAC mutations.

query GetPlaywrightTrack {
  track(slug: "playwright-e2e-automation") {
    slug
    title
    lessonCount
    lessons {
      slug
      title
    }
  }
}
`;

const { handleRequest } = createYoga({
  schema,
  graphqlEndpoint: "/api/graphql",
  graphiql: {
    title: "NextGen QE GraphQL IDE",
    defaultQuery: DEFAULT_QUERY,
  },
  fetchAPI: { Response },
});

export async function GET(request: Request) {
  return handleRequest(request, {});
}

export async function POST(request: Request) {
  return handleRequest(request, {});
}
