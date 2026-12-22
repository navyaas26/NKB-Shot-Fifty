// Serves the CMS API at /api/admin on the droplet; nginx forwards it here and serves everything else.
import { createServer } from "node:http";
import { cmsHandler } from "./cms-handler.mjs";
import { githubStore } from "./cms-store.mjs";

const {
  NKB_ADMIN_PASSWORD_HASH: passwordHash,
  NKB_ADMIN_SESSION_KEY: sessionKey,
  NKB_CMS_GITHUB_TOKEN: token,
  PORT = "3001",
} = process.env;

const handler = cmsHandler({ store: token ? githubStore(token) : null, credentials: () => ({ passwordHash, sessionKey }), secure: true });

createServer((request, response) => {
  if (new URL(request.url ?? "/", "http://localhost").pathname !== "/api/admin") {
    response.writeHead(404).end();
    return;
  }
  void handler(request, response);
}).listen(Number(PORT), "127.0.0.1", () => {
  console.log(`CMS API listening on 127.0.0.1:${PORT}${token ? "" : " (no GitHub token: saving is disabled)"}`);
});
