import path from "node:path";

export const AUTH_DIR = path.resolve(process.cwd(), ".auth");
export const ADMIN_AUTH_FILE = path.join(AUTH_DIR, "admin.json");
export const LEARNER_AUTH_FILE = path.join(AUTH_DIR, "learner.json");
