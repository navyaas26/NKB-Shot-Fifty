import { createHash, randomUUID } from "node:crypto";
import { readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const repository = "https://api.github.com/repos/navyaas26/NKB-Shot-Fifty/contents";
const imageDirectory = "public/figma";
const isImageName = (file) => /\.(?:jpg|jpeg|png|webp|avif)$/i.test(file);
const imagePath = (file) => `/figma/${file}`;
const hash = (data) => createHash("sha256").update(data).digest("hex");
const contentPath = (name) => `content/${name}.json`;
const serialize = (data) => `${JSON.stringify(data, null, 2)}\n`;

export function cmsError(status, message) {
  return Object.assign(new Error(message), { status });
}

const conflict = () => cmsError(409, "This section was updated elsewhere. Reload it before saving.");

export function localStore(root) {
  return {
    read(section) {
      const raw = readFileSync(join(root, contentPath(section)), "utf8");
      return { data: JSON.parse(raw), version: hash(raw) };
    },
    write(section, data, version) {
      if (this.read(section).version !== version) throw conflict();
      const file = join(root, contentPath(section));
      const temporary = `${file}.${randomUUID()}.tmp`;
      const raw = serialize(data);
      writeFileSync(temporary, raw, { flag: "wx" });
      try {
        renameSync(temporary, file);
      } catch (error) {
        rmSync(temporary, { force: true });
        throw error;
      }
      return { data, version: hash(raw) };
    },
    images() {
      return readdirSync(join(root, imageDirectory), { withFileTypes: true })
        .filter((file) => file.isFile() && isImageName(file.name)).map((file) => imagePath(file.name));
    },
    upload(bytes, extension) {
      const file = `upload-${randomUUID()}.${extension}`;
      writeFileSync(join(root, imageDirectory, file), bytes, { flag: "wx" });
      return imagePath(file);
    },
  };
}

export function githubStore(token) {
  async function request(path, method = "GET", body) {
    const response = await fetch(`${repository}/${path}${method === "GET" ? "?ref=main" : ""}`, {
      method,
      headers: {
        "Accept": "application/vnd.github+json", "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json", "X-GitHub-Api-Version": "2022-11-28",
      },
      body: body && JSON.stringify(body),
      signal: AbortSignal.timeout(12000),
    });
    if (response.status === 409 || response.status === 422) throw conflict();
    if (!response.ok) throw cmsError(502, "GitHub could not complete the edit. Check repository access and try again.");
    return response.json();
  }

  return {
    async read(section) {
      const { content, sha } = await request(contentPath(section));
      return { data: JSON.parse(Buffer.from(content, "base64").toString("utf8")), version: sha };
    },
    async write(section, data, version) {
      const { content } = await request(contentPath(section), "PUT", {
        branch: "main", sha: version, message: `Update ${section} content via CMS`,
        content: Buffer.from(serialize(data)).toString("base64"),
      });
      return { data, version: content.sha };
    },
    async images() {
      const files = await request(imageDirectory);
      return files.filter((file) => file.type === "file" && isImageName(file.name)).map((file) => imagePath(file.name));
    },
    async upload(bytes, extension) {
      const file = `upload-${randomUUID()}.${extension}`;
      await request(`${imageDirectory}/${file}`, "PUT", {
        branch: "main", message: "Upload studio image via CMS", content: bytes.toString("base64"),
      });
      return imagePath(file);
    },
  };
}
