import { randomBytes } from "node:crypto";
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { hashPassword, localAdminDirectory } from "./admin-auth.mjs";

const directory = localAdminDirectory(process.cwd());
const password = randomBytes(24).toString("base64url");
const passwordHash = await hashPassword(password);
const sessionKey = randomBytes(32).toString("hex");
mkdirSync(directory, { recursive: true, mode: 0o700 });
writeFileSync(join(directory, "password.txt"), `${password}\n`, { mode: 0o600 });
writeFileSync(join(directory, "credentials.tmp"), JSON.stringify({ passwordHash, sessionKey }), { mode: 0o600 });
renameSync(join(directory, "credentials.tmp"), join(directory, "credentials.json"));
console.log(`New admin password saved to ${join(directory, "password.txt")}`);
