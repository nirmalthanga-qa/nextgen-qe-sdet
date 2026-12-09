export const EMBEDDING_DIM = 128;

// Domain synonyms so semantic queries like "flaky" connect to "auto-wait",
// "rbAC" connects to "403 forbidden", "a11y" connects to "wcag pour", etc.
const DOMAIN_EXPANSIONS = new Map<string, string[]>([
  ["a11y", ["accessibility", "wcag", "pour", "aria", "contrast", "axe"]],
  ["accessibility", ["a11y", "wcag", "pour", "aria", "screen", "keyboard"]],
  ["flaky", ["retry", "wait", "trace", "isolation", "timeout", "deterministic"]],
  ["rbac", ["403", "forbidden", "role", "admin", "learner", "authorization"]],
  ["auth", ["login", "jwt", "cookie", "httponly", "401", "token", "session"]],
  ["perf", ["performance", "k6", "p95", "load", "stress", "spike", "vu"]],
  ["performance", ["k6", "p95", "p99", "load", "thresholds", "latency"]],
  ["db", ["database", "postgresql", "postgres", "sql", "join", "pool", "acid"]],
  ["postgres", ["postgresql", "sql", "pg", "join", "cte", "index"]],
  ["ci", ["github", "actions", "pipeline", "shard", "docker", "gate"]],
  ["ai", ["llm", "rag", "mcp", "pgvector", "agent", "n8n", "evals", "prompt"]],
  ["scrum", ["agile", "sprint", "standup", "retro", "velocity", "safe"]],
  ["safe", ["pi", "planning", "art", "scrum", "iteration", "roam"]],
  ["jira", ["kanban", "wip", "jql", "story", "epic", "zephyr", "points"]],
]);

const STOP_WORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "that",
  "this",
  "from",
  "how",
  "what",
  "when",
  "where",
  "does",
  "are",
  "can",
  "you",
  "your",
  "into",
  "about",
  "using",
]);

function fnv1aHash(token: string, seed = 2166136261): number {
  let hash = seed;
  for (let i = 0; i < token.length; i += 1) {
    hash ^= token.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function tokenize(text: string): string[] {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));

  const expanded: string[] = [];
  for (const token of base) {
    expanded.push(token);
    // Add character 3-gram prefix for morphological similarity (e.g. "automate" <-> "automation")
    if (token.length >= 5) {
      expanded.push(token.slice(0, 5));
    }
    const synonyms = DOMAIN_EXPANSIONS.get(token);
    if (synonyms) {
      for (const syn of synonyms) {
        expanded.push(syn);
      }
    }
  }

  return expanded;
}

/**
 * Produces a normalized 128-dimensional semantic feature vector compatible with
 * PostgreSQL pgvector cosine similarity (<=>), working 100% locally & deterministically.
 */
export function computeLocalEmbedding(text: string): number[] {
  const vector = new Array<number>(EMBEDDING_DIM).fill(0);
  const tokens = tokenize(text);

  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i];
    const h1 = fnv1aHash(token, 2166136261);
    const h2 = fnv1aHash(token, 1469598103);
    const idx1 = h1 % EMBEDDING_DIM;
    const idx2 = h2 % EMBEDDING_DIM;
    const sign1 = (h1 & 1) === 0 ? 1 : -1;
    const sign2 = (h2 & 1) === 0 ? 1 : -1;

    vector[idx1] += sign1 * 1.0;
    vector[idx2] += sign2 * 0.5;

    // Bigram feature for phrase matching (e.g., "pi planning", "story points")
    if (i + 1 < tokens.length) {
      const bigram = `${token}_${tokens[i + 1]}`;
      const hb = fnv1aHash(bigram, 33554467);
      vector[hb % EMBEDDING_DIM] += ((hb & 1) === 0 ? 1 : -1) * 0.75;
    }
  }

  const magnitude = Math.sqrt(vector.reduce((sum, v) => sum + v * v, 0));
  if (magnitude === 0) {
    vector[0] = 1;
    return vector;
  }

  return vector.map((v) => Number((v / magnitude).toFixed(6)));
}

export function toPgVectorLiteral(vector: number[]): string {
  return `[${vector.join(",")}]`;
}
