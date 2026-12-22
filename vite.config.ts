import { resolve } from "node:path";
import solid from "@solidjs/vite-plugin";
import tailwind from "@tailwindcss/vite";
import { defineConfig, normalizePath, type Plugin } from "vite";
import { localCredentials } from "./server/admin-auth.mjs";
import { cmsHandler } from "./server/cms-handler.mjs";
import { localStore } from "./server/cms-store.mjs";
import { imageSizes } from "./server/image-sizes.mjs";

const localAdmin = cmsHandler({ store: localStore(process.cwd()), credentials: () => localCredentials(process.cwd()) });
const contentDirectory = `${normalizePath(resolve("content"))}/`;
const imageDirectory = normalizePath(resolve("public/figma"));
const imageSizesId = "virtual:image-sizes";

/** Exposes each public image's dimensions so galleries can reserve space before photos load. */
function imageSizesPlugin(): Plugin {
  return {
    name: "nkb-image-sizes",
    resolveId: (id) => id === imageSizesId ? `\0${imageSizesId}` : undefined,
    load: (id) => id === `\0${imageSizesId}` ? `export default ${JSON.stringify(imageSizes(imageDirectory))};` : undefined,
    configureServer(server) {
      const refresh = (file: string) => {
        if (!normalizePath(file).startsWith(`${imageDirectory}/`)) return;
        const module = server.moduleGraph.getModuleById(`\0${imageSizesId}`);
        if (module) server.moduleGraph.invalidateModule(module);
      };
      server.watcher.on("add", refresh).on("change", refresh);
    },
  };
}

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? "mpa" : "spa",
  plugins: [solid({ ssr: true }), tailwind(), imageSizesPlugin(), {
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
