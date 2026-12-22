import { resolve } from "node:path";
import solid from "@solidjs/vite-plugin";
import tailwind from "@tailwindcss/vite";
import { defineConfig, normalizePath } from "vite";
import { localCredentials } from "./server/admin-auth.mjs";
import { cmsHandler } from "./server/cms-handler.mjs";
import { localStore } from "./server/cms-store.mjs";

const localAdmin = cmsHandler({ store: localStore(process.cwd()), credentials: () => localCredentials(process.cwd()) });
const contentDirectory = `${normalizePath(resolve("content"))}/`;

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? "mpa" : "spa",
  plugins: [solid({ ssr: true }), tailwind(), {
    name: "nkb-local-admin",
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        if (request.url?.split("?", 1)[0] !== "/api/admin") return next();
        void localAdmin(request, response);
      });
    },
    handleHotUpdate({ file, server, modules, timestamp }) {
      if (!normalizePath(file).startsWith(contentDirectory) || !file.endsWith(".json")) return;
      const invalidated = new Set<(typeof modules)[number]>();
      for (const module of modules) server.moduleGraph.invalidateModule(module, invalidated, timestamp, true);
      server.ws.send({ type: "custom", event: "nkb:content-updated" });
      return [];
    },
  }],
}));
