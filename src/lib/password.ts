import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

const KEY_LENGTH = 64;

/**
 * Hashes a plaintext password using Node's native scrypt with a random 16-byte salt.
 * Stored format: `<saltHex>:<derivedKeyHex>`
 */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = scryptSync(password, salt, KEY_LENGTH).toString("hex");
  return `${salt}:${derivedKey}`;
}

/**
 * Verifies a plaintext password against a stored `<saltHex>:<derivedKeyHex>` hash
 * using constant-time comparison to prevent timing attacks.
 */
export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;

  const [salt, expectedKeyHex] = parts;
  const expectedKey = Buffer.from(expectedKeyHex, "hex");
  const actualKey = scryptSync(password, salt, KEY_LENGTH);

  if (expectedKey.length !== actualKey.length) return false;
  return timingSafeEqual(expectedKey, actualKey);
}
