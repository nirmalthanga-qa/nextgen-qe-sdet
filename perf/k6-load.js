import http from "k6/http";
import { check, sleep } from "k6";
import { SharedArray } from "k6/data";
import { Trend } from "k6/metrics";

const BASE_URL = __ENV.BASE_URL || "http://127.0.0.1:3000";
const searchLatency = new Trend("search_api_duration", true);
const revisionLatency = new Trend("revision_api_duration", true);

const keywords = new SharedArray("search_keywords", () => [
  "Playwright",
  "TypeScript",
  "Postman",
  "k6",
  "WCAG",
  "PostgreSQL",
  "Docker",
  "AWS",
  "RAG",
  "Scrum",
]);

export const options = {
  stages: [
    { duration: "30s", target: 15 }, // ramp up
    { duration: "1m", target: 30 },  // sustained load
    { duration: "20s", target: 0 },  // ramp down
  ],
  thresholds: {
    http_req_duration: ["p(95)<500", "p(99)<900"],
    search_api_duration: ["p(95)<450"],
    revision_api_duration: ["p(95)<400"],
    http_req_failed: ["rate<0.01"],
    checks: ["rate>0.99"],
  },
};

export default function () {
  const kw = keywords[Math.floor(Math.random() * keywords.length)];

  const searchRes = http.get(
    `${BASE_URL}/api/search?q=${encodeURIComponent(kw)}`
  );
  searchLatency.add(searchRes.timings.duration);
  check(searchRes, { "search returns 200": (r) => r.status === 200 });

  const revRes = http.get(
    `${BASE_URL}/api/revision-items?q=${encodeURIComponent(kw)}`
  );
  revisionLatency.add(revRes.timings.duration);
  check(revRes, { "revision returns 200": (r) => r.status === 200 });

  sleep(0.5);
}
