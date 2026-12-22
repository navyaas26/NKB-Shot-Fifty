import { createHash, createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const deriveKey = promisify(scrypt);
const sessionSeconds = 4 * 60 * 60;

export const localAdminDirectory = (root) => join(tmpdir(), "nkb-shot-fifty-admin", createHash("sha256").update(root).digest("hex").slice(0, 12));

export function localCredentials(root) {
  try {
    return JSON.parse(readFileSync(join(localAdminDirectory(root), "credentials.json"), "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

export async function hashPassword(password, salt = randomBytes(16).toString("hex")) {
  const key = await deriveKey(password, salt, 64);
  return `${salt}:${key.toString("hex")}`;
}

export const credentialsReady = (credentials) => credentials &&
  /^[0-9a-f]{32}:[0-9a-f]{128}$/.test(credentials.passwordHash) && /^[0-9a-f]{64}$/.test(credentials.sessionKey);

export async function verifyPassword(password, stored) {
  if (typeof password !== "string" || !password || password.length > 256) return false;
  const salt = stored.split(":", 1)[0];
  return timingSafeEqual(Buffer.from(await hashPassword(password, salt)), Buffer.from(stored));
}

const sign = (value, secret) => createHmac("sha256", Buffer.from(secret, "hex")).update(value).digest("hex");
const name = (secure) => secure ? "__Host-nkb_admin" : "nkb_admin";

export function hasSession(request, credentials, secure) {
  const prefix = `${name(secure)}=`;
  const cookie = request.headers.cookie?.split(/;\s*/).find((entry) => entry.startsWith(prefix))?.slice(prefix.length);
  if (!cookie || !/^\d{10,13}\.[0-9a-f]{64}$/.test(cookie)) return false;
  const [expiry, signature] = cookie.split(".");
  return Number(expiry) > Date.now() && timingSafeEqual(Buffer.from(signature, "hex"), Buffer.from(sign(expiry, credentials.sessionKey), "hex"));
}

export function sessionCookie(credentials, secure) {
  const expiry = String(Date.now() + sessionSeconds * 1000);
  const value = credentials ? `${expiry}.${sign(expiry, credentials.sessionKey)}` : "";
  return `${name(secure)}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${credentials ? sessionSeconds : 0}${secure ? "; Secure" : ""}`;
}
