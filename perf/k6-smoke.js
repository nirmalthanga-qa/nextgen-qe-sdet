import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = __ENV.BASE_URL || "http://127.0.0.1:3000";

export const options = {
  vus: 3,
  duration: "20s",
  thresholds: {
    http_req_duration: ["p(95)<500"],
    http_req_failed: ["rate<0.01"],
    checks: ["rate>0.99"],
  },
};

export default function () {
  const health = http.get(`${BASE_URL}/api/health`);
  check(health, { "health 200": (r) => r.status === 200 });

  const tracks = http.get(`${BASE_URL}/api/tracks`);
  check(tracks, {
    "tracks 200": (r) => r.status === 200,
    "tracks has 9 items": (r) => r.json("count") >= 9,
  });

  const search = http.get(`${BASE_URL}/api/search?q=Playwright`);
  check(search, {
    "search 200": (r) => r.status === 200,
    "search returns results": (r) => r.json("total") > 0,
  });

  const iq = http.get(`${BASE_URL}/api/interview-questions?difficulty=SENIOR`);
  check(iq, { "interview questions 200": (r) => r.status === 200 });

  sleep(0.5);
}
