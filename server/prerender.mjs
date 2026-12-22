import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { adminPage, hydrationScript, missingPage, pageSchema, publicPages, renderSite } from "../.ssr/render-site.js";

const siteUrl = new URL(process.env.VITE_SITE_URL || "https://nkb-shot-fifty.vercel.app");
if (siteUrl.protocol !== "https:" || siteUrl.pathname !== "/" || siteUrl.search || siteUrl.hash || siteUrl.username || siteUrl.password) {
  throw new Error("VITE_SITE_URL must be the site's HTTPS origin.");
}
const { origin } = siteUrl;
const template = await readFile("dist/index.html", "utf8");
const templateRoot = '<div id="app"></div>';
if (!template.includes(templateRoot) || !/<title>[^<]*<\/title>/.test(template)) throw new Error("The Vite HTML template has changed.");

const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);

async function writePage(path, metadata, { render = true, canonical = true } = {}) {
  const url = new URL(path, origin).href;
  const meta = (name, content, attribute = "name") => `<meta ${attribute}="${name}" content="${escape(content)}">`;
  const head = [`<title>${escape(metadata.title)}</title>`, meta("description", metadata.description)];

  if (canonical) {
    head.push(`<link rel="canonical" href="${escape(url)}">`);
    const image = new URL(metadata.image, origin).href;
    for (const [name, value] of Object.entries({
      type: "website", title: metadata.title, description: metadata.description, url, image, site_name: "NKB Shot Fifty", locale: "en_IN",
    })) head.push(meta(`og:${name}`, value, "property"));
    head.push(meta("twitter:card", "summary_large_image"), meta("twitter:title", metadata.title),
      meta("twitter:description", metadata.description), meta("twitter:image", image));
  }
  if (!metadata.indexable) head.push(meta("robots", path === "/admin" ? "noindex, nofollow" : "noindex, follow"));
  const schema = pageSchema(path, origin);
  if (schema) head.push(`<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`);
  if (render) head.push(hydrationScript);

  const html = template.replace(/<title>[^<]*<\/title>/, () => head.join("\n    "))
    .replace(templateRoot, () => render ? `<div id="app" data-prerendered>${renderSite(path)}</div>` : templateRoot);
  const file = join("dist", path === "/" ? "index.html" : `${path.slice(1)}.html`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

await Promise.all(Object.entries(publicPages).map(([path, metadata]) => writePage(path, metadata)));
await writePage("/admin", adminPage, { render: false, canonical: false });
await writePage("/404", missingPage, { canonical: false });

const indexablePaths = Object.entries(publicPages).filter(([, metadata]) => metadata.indexable).map(([path]) => path);
const sitemap = indexablePaths.map((path) => `  <url><loc>${escape(new URL(path, origin).href)}</loc></url>`).join("\n");
await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`);
await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
console.log(`Rendered ${Object.keys(publicPages).length} public pages and generated a sitemap for ${indexablePaths.length} indexable URLs.`);
