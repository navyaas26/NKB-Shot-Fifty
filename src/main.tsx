import { hydrate, render } from "@solidjs/web";
import { adminPage, missingPage, publicPages } from "./search";
import { Site } from "./site";
import "./style.css";

if (import.meta.env.DEV) {
  const pairing = new URLSearchParams(window.location.search).get("type");
  if (pairing === "tenor-quicksand" || pairing === "tenor-inter") {
    document.documentElement.dataset.typePreview = pairing;
    void import("./typography-preview/styles.css");
  }
}

const root = document.getElementById("app");

if (!root) {
  throw new Error("Missing application root");
}

const path = window.location.pathname.replace(/\/+$/, "") || "/";
if (path === "/admin") {
  document.title = adminPage.title;
  void import("./cms/admin").then(({ Admin }) => render(() => <Admin />, root));
} else {
  import.meta.hot?.on("nkb:content-updated", () => window.location.reload());
  document.title = (publicPages[path] ?? missingPage).title;
  if (root.hasAttribute("data-prerendered")) hydrate(() => <Site path={path} />, root);
  else render(() => <Site path={path} />, root);
}
