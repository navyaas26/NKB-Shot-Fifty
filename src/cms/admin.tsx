import { createSignal, For, onSettled, Show } from "solid-js";
import schema from "../../cms/schema.json";
import { Fields, type Content, type Field } from "./fields";
import "./admin.css";

type Section = { name: string; label: string; fields: Field[] };
type Session = { configured: boolean; authorized: boolean; publishes: boolean };
type SavedContent = { data: Content; version: string };
const sections: Section[] = schema;

async function request<T>(action: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`/api/admin?action=${action}`, { ...init, cache: "no-store" });
  const result = await response.json().catch(() => undefined);
  if (!response.ok || !result) throw new Error(result?.error ?? "The CMS is unavailable right now.");
  return result;
}

const writeJson = (method: string, data: unknown) => ({
  method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
});

function Editor(props: { section: Section; publishes: boolean; media: readonly string[]; upload: (file: File) => Promise<string> }) {
  const [saved, setSaved] = createSignal<SavedContent>();
  const [draft, setDraft] = createSignal<Content>({});
  const [busy, setBusy] = createSignal(false);
  const [uploads, setUploads] = createSignal(0);
  const [dirty, setDirty] = createSignal(false);
  const [error, setError] = createSignal("");
  const [status, setStatus] = createSignal("");
  const action = `content&section=${encodeURIComponent(props.section.name)}`;

  async function load() {
    setBusy(true);
    setError("");
    setStatus("");
    try {
      const content = await request<SavedContent>(action);
      setSaved(content);
      setDraft(content.data);
      setDirty(false);
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      setBusy(false);
    }
  }

  onSettled(() => { void load(); });

  async function save(event: SubmitEvent) {
    event.preventDefault();
    const content = saved();
    if (!content || busy() || uploads()) return;
    setBusy(true);
    setError("");
    setStatus("");
    try {
      const updated = await request<SavedContent>(action, writeJson("PUT", { data: draft(), version: content.version }));
      setSaved(updated);
      setDraft(updated.data);
      setDirty(false);
      setStatus(props.publishes ? "Saved to GitHub. Vercel will build the update." : "Saved locally.");
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function upload(file: File) {
    setUploads((count) => count + 1);
    try {
      return await props.upload(file);
    } finally {
      setUploads((count) => count - 1);
    }
  }

  return <section class="admin-panel">
    <h2>{props.section.label}</h2>
    <Show when={error()}><p class="admin-error" role="alert">{error()}</p></Show>
    <Show when={saved()} fallback={<button type="button" class="admin-secondary" disabled={busy()} onClick={() => void load()}>{busy() ? "Loading…" : "Retry"}</button>}>
      <form onSubmit={save}>
        <fieldset disabled={busy() || uploads() > 0}>
          <Fields fields={props.section.fields} data={draft()} media={props.media} upload={upload}
            change={(next) => { setDraft(next); setDirty(true); setStatus(""); }} />
        </fieldset>
        <div class="admin-save">
          <button type="submit" class="admin-primary" disabled={busy() || uploads() > 0 || !dirty()}>{busy() ? "Saving…" : "Save changes"}</button>
          <Show when={error()}><button type="button" class="admin-secondary" disabled={busy() || uploads() > 0} onClick={() => void load()}>Reload saved content</button></Show>
          <p role="status">{status() || (uploads() ? "Uploading an image…" : dirty() ? "Unsaved changes" : "")}</p>
        </div>
      </form>
    </Show>
  </section>;
}

export function Admin() {
  const [session, setSession] = createSignal<Session>();
  const [password, setPassword] = createSignal("");
  const [busy, setBusy] = createSignal(false);
  const [error, setError] = createSignal("");
  const [media, setMedia] = createSignal<string[]>([]);
  const [selected, setSelected] = createSignal(sections[0]);
  const [opened, setOpened] = createSignal([sections[0]]);

  async function initialize() {
    try {
      const current = await request<Session>("session");
      setSession(current);
      if (current.authorized) setMedia(await request<string[]>("media"));
    } catch (failure) {
      setError((failure as Error).message);
    }
  }

  onSettled(() => { void initialize(); });

  async function signIn(event: SubmitEvent) {
    event.preventDefault();
    if (busy()) return;
    setBusy(true);
    setError("");
    try {
      setSession(await request<Session>("session", writeJson("POST", { password: password() })));
      setPassword("");
      setMedia(await request<string[]>("media"));
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setError("");
    try {
      setSession(await request<Session>("session", { method: "DELETE" }));
      setOpened([sections[0]]);
      setSelected(sections[0]);
      setMedia([]);
    } catch (failure) {
      setError((failure as Error).message);
    }
  }

  async function upload(file: File) {
    if (file.size > 4 * 1024 * 1024) throw new Error("Choose an image smaller than 4 MB.");
    const { path } = await request<{ path: string }>("media", {
      method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: file,
    });
    setMedia((files) => [...files, path]);
    return path;
  }

  return <main class="admin-page">
    <header class="admin-header">
      <div><p class="eyebrow">NKB Shot Fifty</p><h1>Studio CMS</h1></div>
      <div class="admin-header-actions">
        <a href="/">View website</a>
        <Show when={session()?.authorized}><button type="button" class="admin-secondary" onClick={() => void signOut()}>Sign out</button></Show>
      </div>
    </header>
    <Show when={error()}><p class="admin-error" role="alert">{error()}</p></Show>
    <Show when={session()} fallback={<Show when={!error()}><p>Checking sign-in…</p></Show>}>
      <Show when={session()?.authorized} fallback={
        <section class="admin-panel admin-login">
          <h2>Sign in</h2>
          <Show when={session()?.configured} fallback={
            <p>{session()?.publishes ? "Publishing is available after the CMS credentials are configured in Vercel production." : <>Run <code>npm run admin:password</code> to set up the local password, then reload this page.</>}</p>
          }>
            <form class="admin-fields" onSubmit={signIn}>
              <label>Password
                <input type="password" required autocomplete="current-password" value={password()} onInput={(event) => setPassword(event.currentTarget.value)} />
              </label>
              <button type="submit" class="admin-primary" disabled={busy()}>{busy() ? "Signing in…" : "Sign in"}</button>
            </form>
          </Show>
        </section>
      }>
        <div class="admin-layout">
          <nav class="admin-nav" aria-label="Edit content">
            <For each={sections}>{(section) => <button type="button" aria-current={selected() === section ? "page" : undefined}
              onClick={() => { setSelected(section); if (!opened().includes(section)) setOpened((current) => [...current, section]); }}>
              {section.label}
            </button>}</For>
          </nav>
          <For each={opened()}>{(section) => <div hidden={selected() !== section}>
            <Editor section={section} publishes={session()?.publishes === true} media={media()} upload={upload} />
          </div>}</For>
        </div>
      </Show>
    </Show>
  </main>;
}
