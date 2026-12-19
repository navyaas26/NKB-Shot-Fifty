/// <reference types="vite/client" />

import { createSignal, For, Show } from "solid-js";
import {
  amenities, email, links, phone, pillars, services, spaces, whatsapp,
  type AccordionItem,
} from "./home-content";
import { Menu, NavLink, secondaryLinks } from "./navigation";
import { homeFaqs } from "./faq-content";

export const asset = (file: string) => `${import.meta.env.BASE_URL}figma/${file}`;
const mobile = "(max-width: 700px)";
const number = (index: number) => String(index + 1).padStart(2, "0");

export function ResponsiveImage(props: {
  desktop: string;
  mobile: string;
  alt: string;
  eager?: boolean;
  class?: string;
}) {
  return (
    <picture class={props.class}>
      <source media={mobile} srcset={asset(props.mobile)} />
      <img src={asset(props.desktop)} alt={props.alt} loading={props.eager ? "eager" : "lazy"} />
    </picture>
  );
}

function Hero() {
  return (
    <header class="hero" id="home">
      <ResponsiveImage
        class="hero-photo" desktop="studio-pod-01.jpg" mobile="studio-pod-01.jpg"
        alt="The NKB Shot Fifty studio with two armchairs and photography lights" eager
      />
      <nav class="desktop-nav" aria-label="Main navigation">
        {links.map((link) => <NavLink link={link} />)}
      </nav>
      <Menu />
      <p class="hero-intro">
        Not your usual studio. <span>NKB Shot Fifty</span> is a design-led content space
        built for stories, shoots and everything in between
      </p>
      <h1 class="hero-logo">
        <ResponsiveImage desktop="640959670558d650.png" mobile="08d69ebfafadbe4d.png" alt="NKB Shot Fifty" eager />
      </h1>
    </header>
  );
}

export function FloatingWhatsApp() {
  return (
    <a class="hero-whatsapp" href={whatsapp} aria-label="Enquire on WhatsApp">
      <ResponsiveImage desktop="d08bc49ec418d5c6.png" mobile="b619d55cd214d0ba.png" alt="" eager />
    </a>
  );
}

export function Accordion(props: {
  id: string;
  items: readonly AccordionItem[];
  initial?: number | null;
  start?: number;
  enquiry?: boolean;
  linkedQuestion?: string;
}) {
  const [selection, setSelection] = createSignal<{ item?: AccordionItem; fragment?: string }>();
  const open = () => {
    const chosen = selection();
    if (chosen && chosen.fragment === props.linkedQuestion) return chosen.item;
    return props.linkedQuestion
      ? props.items.find((item) => item.id === props.linkedQuestion)
      : props.initial === null ? undefined : props.items[props.initial ?? 0];
  };

  return (
    <div class="accordion">
      <For each={props.items}>
        {(item, index) => {
          const triggerId = () => props.linkedQuestion !== undefined && item.id
            ? item.id
            : `${props.id}-question-${index()}`;
          const panelId = () => props.linkedQuestion !== undefined && item.id
            ? `${item.id}-answer`
            : `${props.id}-answer-${index()}`;
          const expanded = () => open() === item;

          return (
            <div class={["accordion-item", { "is-open": expanded() }]}>
              <h3>
                <button
                  type="button" id={triggerId()} aria-controls={panelId()} aria-expanded={expanded() ? "true" : "false"}
                  onClick={() => setSelection({ item: expanded() ? undefined : item, fragment: props.linkedQuestion })}
                >
                  <Show when={props.start !== undefined}>
                    <span class="accordion-number" aria-hidden="true">{number((props.start ?? 0) + index())}</span>
                  </Show>
                  <span class="accordion-label">{item.title}</span>
                  <span class="accordion-icon" aria-hidden="true">{expanded() ? "−" : "+"}</span>
                </button>
              </h3>
              <div class="accordion-answer" id={panelId()} aria-labelledby={triggerId()} hidden={!expanded()}>
                <Show when={item.answer} fallback={<a href={whatsapp}>Ask us on WhatsApp</a>}>
                  {(blocks) => (
                    <div class="faq-answer">
                      <For each={blocks()}>
                        {(block) => typeof block === "string"
                          ? <p>{block.split(/(team@nkbshotfifty\.com|\+91 89047 52123)/g).map((part) =>
                              part === email ? <a href={`mailto:${email}`}>{part}</a>
                              : part === "+91 89047 52123" ? <a href={`tel:+91${phone}`}>{part}</a>
                              : part
                            )}</p>
                          : <ul>{block.map((line) => <li>{line}</li>)}</ul>}
                      </For>
                    </div>
                  )}
                </Show>
                <Show when={props.enquiry && item.answer}><a class="accordion-enquiry" href={whatsapp}>Enquire on WhatsApp →</a></Show>
              </div>
            </div>
          );
        }}
      </For>
    </div>
  );
}

function Services() {
  return (
    <section class="services band" id="services" aria-labelledby="services-title">
      <div class="container split">
        <div class="section-heading">
          <p class="eyebrow">Services</p>
          <h2 id="services-title">So, what can you<br class="desktop-break" /> create here?</h2>
          <p class="subtitle">Think it. Shoot it.</p>
        </div>
        <div class="section-list" id="service-list">
          <Accordion id="service" items={services.slice(0, 5)} />
        </div>
        <div class="service-actions">
          <p class="subtitle">Showing 5 of {services.length} services</p>
          <a class="light-button" href="/services">View all services <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer class="footer">
      <div class="footer-logo-band">
        <a class="container" href="#home" aria-label="NKB Shot Fifty home">
          <img src={asset("f1d3ae50d4dc66a8.png")} alt="NKB Shot Fifty" loading="lazy" />
        </a>
      </div>
      <div class="container">
        <p class="footer-tagline">A Content Creation &amp; Podcast Studio</p>
        <div class="footer-grid">
          <div>
            <h2>Contact</h2>
            <a href={`mailto:${email}`}>{email}</a>
            <a href={`tel:+91${phone}`}>{phone}</a>
          </div>
          <div>
            <h2>Address</h2>
            <address>NKB Shot Fifty<br />HSR Layout, Sector 2,<br />Bengaluru - 560102</address>
          </div>
          <nav aria-label="Footer navigation">
            <h2>Navigation</h2>
            <div class="footer-links">{secondaryLinks.map((link) => <NavLink link={link} />)}</div>
          </nav>
          <div>
            <h2>Follow us</h2>
            <span>Instagram</span>
            <span>Youtube</span>
          </div>
        </div>
        <div class="footer-bottom">
          <small>© 2026 NKB Shot Fifty</small>
          <a href="#home">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

export function Home() {
  return (
    <>
      <a class="skip-link" href="#main-content">Skip to content</a>
      <Hero />
      <main id="main-content">
        <section class="intro band" aria-labelledby="about-title">
          <div class="container intro-layout">
            <div>
              <p class="eyebrow" id="about-title">About the studio</p>
              <p class="statement">
                Not your usual studio. <em>NKB Shot Fifty</em> is a design-led content space in
                HSR Layout, Bengaluru, built for <em>stories, shoots and everything in between</em>
              </p>
            </div>
            <ul class="pillars">
              {pillars.map((pillar, index) => (
                <li>
                  <ResponsiveImage desktop={pillar.desktop} mobile={pillar.mobile} alt="" />
                  <div>
                    <span class="item-number">{number(index)}</span>
                    <h2>{pillar.title}</h2>
                    <p>{pillar.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section class="spaces band" id="spaces" aria-labelledby="spaces-title">
          <div class="container">
            <p class="eyebrow">The sets</p>
            <h2 id="spaces-title">Come on in.<br /><em>We’ll show you around.</em></h2>
            <p class="subtitle">A little something for every creative mood.</p>
            <ul class="space-grid">
              {spaces.map((space, index) => (
                <li class="space-card">
                  <a href={`/spaces/${space.slug}`}>
                    <img class="space-photo" src={asset(space.photo)} alt="" loading="lazy" />
                    <div class="space-description">
                      <span class="item-number">{number(index)}</span>
                      <h3>{space.title}</h3>
                      <p>{space.description}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section class="amenities band" aria-labelledby="amenities-title">
          <div class="container">
            <p class="eyebrow">Features &amp; amenities</p>
            <h2 id="amenities-title">We’ve thought of<br />the little things, too.</h2>
            <ul class="amenities-grid">
              {amenities.map((item) => (
                <li>
                  <ResponsiveImage desktop={item.desktop} mobile={item.mobile} alt="" />
                  <span>{item.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Services />
        <section class="faqs band" id="faqs" aria-labelledby="faqs-title">
          <div class="container split">
            <div class="section-heading">
              <p class="eyebrow">FAQs</p>
              <h2 id="faqs-title">Questions,<br />answered.</h2>
              <p class="subtitle">Can’t find it here? <a href={whatsapp}>Ask us on WhatsApp.</a></p>
            </div>
            <div class="section-list">
              <Accordion id="faq" items={homeFaqs} />
              <a class="light-button" href="/faqs">View all FAQs</a>
            </div>
          </div>
        </section>
        <section class="contact band" id="contact" aria-labelledby="contact-title">
          <div class="container contact-layout">
            <div class="contact-arch" aria-hidden="true">
              <img class="desktop-arch" src={asset("80c7f4f530088c14.svg")} alt="" loading="lazy" />
              <img class="mobile-arch" src={asset("9b66943a4cda4a6b.svg")} alt="" loading="lazy" />
              <img class="mobile-arch inner-arch" src={asset("4d3bdf113b480256.svg")} alt="" loading="lazy" />
            </div>
            <p class="eyebrow">Let’s talk</p>
            <h2 id="contact-title">So, when are<br /><em>you coming over?</em></h2>
            <p class="contact-message">You’ve seen the spaces.<br />Now come experience them.</p>
            <a class="contact-button" href={whatsapp}>
              <ResponsiveImage desktop="d08bc49ec418d5c6.png" mobile="66d55fe7d9622031.svg" alt="" />
              Enquire on WhatsApp
              <ResponsiveImage
                class="contact-arrow" desktop="92a204e3c5632f49.svg" mobile="94da35e27f92129b.svg" alt=""
              />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
