import { useContext } from "solid-js";
import { asset, links } from "./home-content";
import { SitePath } from "./site-location";

export const secondaryLinks = links.filter((link) => link.target !== "/#spaces" && link.target !== "/studio-policy");

export function NavLink(props: { link: (typeof links)[number]; close?: () => void }) {
  const path = useContext(SitePath);
  const active = () => path === props.link.target
    || (props.link.label === "Spaces" && path.startsWith("/spaces/"));
  return (
    <a href={props.link.target} aria-current={active() ? "page" : undefined} onClick={props.close}>
      {props.link.label}
    </a>
  );
}

export function SiteHeader(props: { backTo?: "/" | "/#spaces" }) {
  return (
    <header class="site-header">
      <div class="site-header-inner">
        {props.backTo && (
          <a class="site-header-back" href={props.backTo}
            aria-label={props.backTo === "/#spaces" ? "Back to spaces" : "Back to Home"}>←</a>
        )}
        <a class="site-brand" href="/">
          <img src={asset("nkb-logo.webp")} width="640" height="148" alt="NKB Shot Fifty home" />
        </a>
        <nav class="site-nav" aria-label="Main navigation">
          {links.map((link) => <NavLink link={link} />)}
        </nav>
        <Menu />
      </div>
    </header>
  );
}

function Menu() {
  let menu!: HTMLDialogElement;
  const path = useContext(SitePath);

  return (
    <>
      <button
        class="menu-toggle" type="button"
        aria-haspopup="dialog" aria-controls="site-menu" onClick={() => menu.showModal()}
      >
        Menu <span class="hamburger" aria-hidden="true" />
      </button>
      <dialog class="mobile-menu" id="site-menu" aria-label="Main navigation" ref={menu}>
        <div class="menu-inner">
          <button class="menu-close" type="button" onClick={() => menu.close()}>
            <span>Close</span>
            <span class="menu-close-icon" aria-hidden="true" />
          </button>
          <p class="eyebrow">Menu</p>
          <nav aria-label="Main navigation">
            {links.map((link) => (
              <div class={["menu-row", { "current-row": path === link.target }]}>
                <NavLink link={link} close={() => menu.close()} />
                <span aria-hidden="true">{path === link.target ? "●" : "→"}</span>
              </div>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}
