import { cookies } from "next/headers";
import {
  SESSION_COOKIE_NAME,
  verifyAuthToken,
  type AuthUser,
} from "@/lib/auth";

/**
 * Reads and verifies the current user's HttpOnly session cookie inside
 * Next.js Server Components. Returns null when unauthenticated.
 */
export async function getServerSession(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAuthToken(token);
}
