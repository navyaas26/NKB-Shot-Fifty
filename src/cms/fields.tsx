import { createSignal, For, onCleanup, Show } from "solid-js";

export type Content = Record<string, unknown>;
type Limits = { min?: number; max?: number; collapsible?: { summary?: string } };
export type Field = {
  name: string;
  label: string;
  type: string;
  required?: boolean;
  description?: string;
  pattern?: string;
  default?: string | number | boolean;
  list?: boolean | Limits;
  fields?: Field[];
  options?: { min?: number; max?: number; multiple?: boolean; values?: string[] };
  blocks?: { name: string; label: string; fields: Field[] }[];
};

type InputProps = { field: Field; value: unknown; change: (value: unknown) => void; media: readonly string[]; upload: (file: File) => Promise<string> };
const record = (value: unknown): Content => value && typeof value === "object" && !Array.isArray(value) ? value as Content : {};
const string = (value: unknown) => typeof value === "string" ? value : "";

function isList(field: Field) {
  return field.list || field.options?.multiple;
}

function emptyValue(field: Field): unknown {
  if (isList(field)) return [];
  if (field.type === "object") return Object.fromEntries((field.fields ?? []).map((entry) => [entry.name, emptyValue(entry)]));
  if (field.type === "block") return { _block: field.blocks?.[0]?.name };
  return field.default ?? field.options?.values?.[0] ?? (field.type === "boolean" ? false : undefined);
}

export function Fields(props: { fields: Field[]; data: Content; change: (value: Content) => void; media: readonly string[]; upload: InputProps["upload"] }) {
  return <div class="admin-fields">
    <For each={props.fields}>{(field) => (
      <Input field={field} value={props.data[field.name]} media={props.media} upload={props.upload}
        change={(value) => props.change({ ...props.data, [field.name]: value })} />
    )}</For>
  </div>;
}

function Input(props: InputProps) {
  const field = props.field;
  return isList(field) ? <ListInput {...props} /> : <FieldInput {...props} />;
}

function ListInput(props: InputProps) {
  const field = props.field;
  const limits = typeof field.list === "object" ? field.list : undefined;
  const items = () => Array.isArray(props.value) ? props.value : [];
  const itemField = { ...field, list: undefined, options: { ...field.options, multiple: undefined } };
  const changeAt = (index: number, value: unknown) => props.change(items().map((item, position) => position === index ? value : item));
  const swap = (first: number, second: number) => {
    const next = items().slice();
    [next[first], next[second]] = [next[second], next[first]];
    props.change(next);
  };
  const summary = (index: number) => {
    const value = record(items()[index]);
    const template = limits?.collapsible?.summary;
    return (template?.replace(/\{([^}]+)\}/g, (_, key) => key === "index" ? String(index + 1) : string(value[key])) || `Item ${index + 1}`);
  };

  return <fieldset class="admin-group">
    <legend>{field.label}</legend>
    <Show when={field.description}><p class="admin-help">{field.description}</p></Show>
    <For each={items().map((_, index) => index)}>{(index) => {
      const editor = () => <>
        <FieldInput field={itemField} value={items()[index]} media={props.media} upload={props.upload} change={(value) => changeAt(index, value)} />
        <div class="admin-row-actions">
          <button type="button" disabled={index === 0} onClick={() => swap(index, index - 1)}>Move up</button>
          <button type="button" disabled={index === items().length - 1} onClick={() => swap(index, index + 1)}>Move down</button>
          <button type="button" disabled={items().length <= (limits?.min ?? 0)}
            onClick={() => props.change(items().filter((_, position) => position !== index))}>Remove</button>
        </div>
      </>;
      return limits?.collapsible ? <details class="admin-item"><summary>{summary(index)}</summary>{editor()}</details>
        : <div class="admin-item">{editor()}</div>;
    }}</For>
    <Show when={items().length < (limits?.max ?? Infinity)}>
      <button class="admin-secondary" type="button" onClick={() => props.change([...items(), emptyValue(itemField)])}>Add item</button>
    </Show>
  </fieldset>;
}

function ImageInput(props: InputProps) {
  const [busy, setBusy] = createSignal(false);
  const [error, setError] = createSignal("");
  const [preview, setPreview] = createSignal<{ path: string; url: string }>();
  onCleanup(() => { if (preview()) URL.revokeObjectURL(preview()!.url); });

  async function selectFile(input: HTMLInputElement) {
    const file = input.files?.[0];
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const path = await props.upload(file);
      const previous = preview();
      if (previous) URL.revokeObjectURL(previous.url);
      setPreview({ path, url: URL.createObjectURL(file) });
      props.change(path);
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      input.value = "";
      setBusy(false);
    }
  }

  return <div class="admin-image-field">
    <Show when={string(props.value)}>
      <img class="admin-image-preview" src={preview()?.path === props.value ? preview()?.url : string(props.value)} alt="" loading="lazy" />
    </Show>
    <div class="admin-fields">
      <label>{props.field.label}
        <select value={string(props.value)} required={props.field.required} onChange={(event) => props.change(event.currentTarget.value || undefined)}>
          <option value="">Choose an image</option>
          <For each={props.media}>{(path) => <option value={path}>{path.split("/").at(-1)}</option>}</For>
        </select>
      </label>
      <label>{busy() ? "Uploading…" : "Upload a JPEG, PNG, or WebP"}
        <input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy()} onChange={(event) => void selectFile(event.currentTarget)} />
      </label>
      <Show when={error()}><p class="admin-error" role="alert">{error()}</p></Show>
    </div>
  </div>;
}

function FieldInput(props: InputProps) {
  const field = props.field;
  const value = () => string(props.value);

  if (field.type === "object") return <fieldset class="admin-group">
    <legend>{field.label}</legend>
    <Fields fields={field.fields ?? []} data={record(props.value)} change={props.change} media={props.media} upload={props.upload} />
  </fieldset>;

  if (field.type === "block") {
    const block = () => field.blocks?.find((option) => option.name === record(props.value)._block);
    return <div class="admin-fields">
      <label>Answer format
        <select value={block()?.name ?? ""} required onChange={(event) => props.change({ _block: event.currentTarget.value })}>
          <option value="">Choose a format</option>
          <For each={field.blocks}>{(option) => <option value={option.name}>{option.label}</option>}</For>
        </select>
      </label>
      <Show when={block()} keyed>{(active) => <Fields fields={active.fields} data={record(props.value)}
        change={props.change} media={props.media} upload={props.upload} />}</Show>
    </div>;
  }

  if (field.type === "image") return <ImageInput {...props} />;
  if (field.type === "boolean") return <label class="admin-checkbox">
    <input type="checkbox" checked={props.value === true} onChange={(event) => props.change(event.currentTarget.checked)} />{field.label}
  </label>;

  return <label>{field.label}
    <Show when={field.description}><small>{field.description}</small></Show>
    {field.type === "text" ? (
      <textarea rows={3} value={value()} required={field.required} onInput={(event) => props.change(event.currentTarget.value)} />
    ) : field.type === "select" ? (
      <select value={value()} required={field.required} onChange={(event) => props.change(event.currentTarget.value)}>
        <option value="">Choose an option</option>
        <For each={field.options?.values}>{(option) => <option value={option}>{option}</option>}</For>
      </select>
    ) : field.type === "number" ? (
      <input type="number" min={field.options?.min} max={field.options?.max}
        value={typeof props.value === "number" ? props.value : ""} required={field.required}
        onInput={(event) => props.change(event.currentTarget.value === "" ? undefined : event.currentTarget.valueAsNumber)} />
    ) : (
      <input type="text" value={value()} required={field.required} pattern={field.pattern} onInput={(event) => props.change(event.currentTarget.value)} />
    )}
  </label>;
}
