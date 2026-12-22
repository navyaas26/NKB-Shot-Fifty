import sections from "../cms/schema.json" with { type: "json" };
import { credentialsReady, hasSession, sessionCookie, verifyPassword } from "./admin-auth.mjs";
import { cmsError } from "./cms-store.mjs";

const maxImageBytes = 4 * 1024 * 1024;

function validate(fields, data, prefix = "") {
  if (!data || typeof data !== "object" || Array.isArray(data)) throw cmsError(422, `${prefix || "Content"} must be an object.`);
  if (Object.keys(data).some((key) => !fields.some((field) => field.name === key))) throw cmsError(422, "The content contains an unknown field.");

  for (const field of fields) {
    const label = prefix ? `${prefix} › ${field.label}` : field.label;
    const value = data[field.name];
    if (value === undefined || value === null || value === "") {
      if (field.required) throw cmsError(422, `${label} is required.`);
      continue;
    }
    const list = field.list || field.options?.multiple;
    const values = list ? value : [value];
    if (!Array.isArray(values) || values.length < (list?.min ?? 0) || values.length > (list?.max ?? Infinity)) {
      throw cmsError(422, `Check the number of items in ${label}.`);
    }
    for (const [index, item] of values.entries()) {
      validateValue(field, item, list ? `${label} ${index + 1}` : label);
    }
  }
}

function validateValue(field, value, label) {
  if (field.type === "object") return validate(field.fields, value, label);
  if (field.type === "block") {
    const block = field.blocks.find((option) => option.name === value?._block);
    if (!block) throw cmsError(422, `Choose a valid block type for ${label}.`);
    const { _block, ...data } = value;
    return validate(block.fields, data, label);
  }
  if (field.type === "number") {
    if (Number.isFinite(value) && value >= (field.options?.min ?? -Infinity) && value <= (field.options?.max ?? Infinity)) return;
  } else if (field.type === "boolean") {
    if (typeof value === "boolean") return;
  } else if (field.type === "select") {
    if (field.options.values.includes(value)) return;
  } else if (field.type === "image") {
    if (typeof value === "string" && /^\/figma\/[a-z0-9_. -]+\.(?:jpe?g|png|webp|avif)$/i.test(value)) return;
  } else if (typeof value === "string" && value.trim() && (!field.pattern || new RegExp(field.pattern).test(value))) {
    return;
  }
  throw cmsError(422, `Enter a valid value for ${label}.`);
}

function send(response, status, body) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff",
  });
  response.end(JSON.stringify(body));
}

async function readBytes(request, limit) {
  if (request.body !== undefined) {
    const body = Buffer.isBuffer(request.body) ? request.body : Buffer.from(
      typeof request.body === "string" ? request.body : JSON.stringify(request.body),
    );
    if (body.length > limit) throw cmsError(413, "This upload or edit is too large.");
    return body;
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > limit) {
      request.resume();
      throw cmsError(413, "This upload or edit is too large.");
    }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

async function readJson(request, limit) {
  if (!request.headers["content-type"]?.startsWith("application/json")) throw cmsError(415, "This action requires JSON.");
  const bytes = await readBytes(request, limit);
  try {
    return JSON.parse(bytes.toString());
  } catch {
    throw cmsError(400, "The request was not valid JSON.");
  }
}

function imageExtension(bytes) {
  if (bytes.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex"))) return "png";
  if (bytes.subarray(0, 3).equals(Buffer.from("ffd8ff", "hex"))) return "jpg";
  if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") return "webp";
  throw cmsError(415, "Choose a JPEG, PNG, or WebP image.");
}

export function cmsHandler({ store, credentials, secure = false }) {
  let nextLogin = 0;

  return async (request, response) => {
    try {
      const url = new URL(request.url, "http://localhost");
      const method = request.method;
      const action = url.searchParams.get("action");
      if (method !== "GET" && request.headers.origin !== `${secure ? "https" : "http"}://${request.headers.host}`) {
        throw cmsError(403, "Open /admin directly on this site to make changes.");
      }

      const settings = credentials();
      const configured = Boolean(store && credentialsReady(settings));
      const authorized = configured && hasSession(request, settings, secure);
      if (action === "session") {
        if (method === "GET") return send(response, 200, { configured, authorized, publishes: secure });
        if (method === "DELETE") {
          response.setHeader("Set-Cookie", sessionCookie(null, secure));
          return send(response, 200, { configured, authorized: false, publishes: secure });
        }
        if (method === "POST") {
          if (!configured) throw cmsError(503, "The CMS credentials and content storage must be configured first.");
          if (Date.now() < nextLogin) throw cmsError(429, "Wait a moment before trying again.");
          nextLogin = Date.now() + 1000;
          const login = await readJson(request, 4096);
          if (!await verifyPassword(login?.password, settings.passwordHash)) throw cmsError(401, "That password didn’t match.");
          response.setHeader("Set-Cookie", sessionCookie(settings, secure));
          return send(response, 200, { configured, authorized: true, publishes: secure });
        }
      }

      if (!authorized) throw cmsError(401, "Sign in to continue.");
      if (action === "media" && method === "GET") return send(response, 200, await store.images());
      if (action === "media" && method === "POST") {
        const bytes = await readBytes(request, maxImageBytes);
        return send(response, 201, { path: await store.upload(bytes, imageExtension(bytes)) });
      }
      if (action === "content") {
        const section = sections.find(({ name }) => name === url.searchParams.get("section"));
        if (!section) throw cmsError(404, "This section does not exist.");
        if (method === "GET") return send(response, 200, await store.read(section.name));
        if (method === "PUT") {
          const edit = await readJson(request, 1024 * 1024);
          if (typeof edit?.version !== "string" || !/^[0-9a-f]{40,64}$/.test(edit.version)) {
            throw cmsError(400, "Reload this section before saving.");
          }
          validate(section.fields, edit.data);
          if (section.name === "faqs") {
            const ids = edit.data.categories.flatMap(({ id, items }) => [id, ...items.map((item) => item.id)]);
            if (ids.length !== new Set(ids).size) throw cmsError(422, "Each FAQ category and question needs a unique ID.");
          }
          return send(response, 200, await store.write(section.name, edit.data, edit.version));
        }
      }
      throw cmsError(404, "This action does not exist.");
    } catch (error) {
      send(response, error.status || 500, { error: error.status ? error.message : "The CMS couldn’t complete the request." });
    }
  };
}
