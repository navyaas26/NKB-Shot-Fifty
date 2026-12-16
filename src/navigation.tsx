import { links } from "./home-content";

export const secondaryLinks = links.filter((link) => link.label !== "Spaces");

export function NavLink(props: { link: (typeof links)[number]; close?: () => void }) {
  const active = () => window.location.pathname === props.link.target
    || (props.link.label === "Spaces" && window.location.pathname.startsWith("/spaces/"));
  return (
    <a href={props.link.target} aria-current={active() ? "page" : undefined} onClick={props.close}>
      {props.link.label}
    </a>
  );
}

export function Menu(props: { page?: boolean; links?: typeof links }) {
  let menu!: HTMLDialogElement;
  const items = () => props.links ?? secondaryLinks;

  return (
    <>
      <button
        class={props.page ? "page-menu-toggle" : "menu-toggle"} type="button"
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
            {items().map((link, index) => (
              <div class={["menu-row", { "current-row": window.location.pathname === link.target }]}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <NavLink link={link} close={() => menu.close()} />
                <span aria-hidden="true">{window.location.pathname === link.target ? "●" : "→"}</span>
              </div>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}
