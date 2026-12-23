import { Icon } from "./icons";
import { createSignal, For, onCleanup, onSettled, Show } from "solid-js";
import {
  about, addressLines, amenities, asset, booking, email, heroPhotos, phone, pillars, services, spaces, studioDirections, studioMap, whatsapp,
  type AccordionItem,
} from "./home-content";
import { NavLink, secondaryLinks, SiteHeader } from "./navigation";
import { homeFaqs } from "./faq-content";

const mobile = "(max-width: 700px)";
const number = (index: number) => String(index + 1).padStart(2, "0");
const formattedPhone = `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`;
const contactPattern = new RegExp(`(${[email, formattedPhone].map((value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");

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
  const [slide, setSlide] = createSignal(0);
  const [manual, setManual] = createSignal(false);
  const advance = () => setSlide((index) => (index + 1) % heroPhotos.length);
  // Dots and swipes take over from auto-rotation.
  const show = (index: number) => {
    setManual(true);
    setSlide((index + heroPhotos.length) % heroPhotos.length);
  };
  const move = (change: number) => show(slide() + change);
  let touchStart: { x: number; y: number } | undefined;
  if (heroPhotos.length > 1) {
    onSettled(() => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const timer = window.setInterval(() => {
        if (!manual() && !document.hidden && !reducedMotion.matches) advance();
      }, 3000);
      onCleanup(() => window.clearInterval(timer));
    });
  }

  return (
    <div class="hero" id="home">
      <section class="hero-gallery" aria-label="Studio photo carousel"
        onTouchStart={(event) => {
          const touch = event.changedTouches.item(0);
          touchStart = touch ? { x: touch.clientX, y: touch.clientY } : undefined;
        }}
        onTouchCancel={() => { touchStart = undefined; }}
        onTouchEnd={(event) => {
          const touch = event.changedTouches.item(0);
          if (touch && touchStart && heroPhotos.length > 1) {
            const x = touch.clientX - touchStart.x;
            if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(touch.clientY - touchStart.y)) move(x < 0 ? 1 : -1);
          }
          touchStart = undefined;
        }}>
        <h1 class="sr-only">NKB Shot Fifty</h1>
        <For each={heroPhotos}>
          {(image, index) => (
            <picture class={["hero-photo", { "is-current": slide() === index() }]}
              aria-hidden={slide() === index() ? undefined : "true"}>
              {/* Phones get a portrait photo so the tall hero is not a narrow crop of a wide shot. */}
              <Show when={"mobilePhoto" in image && image.mobilePhoto}>
                {(photo) => <source media={mobile} srcset={asset(photo())} />}
              </Show>
              <img src={asset(image.photo)} alt={image.alt}
                loading={index() === 0 ? "eager" : "lazy"} fetchpriority={index() === 0 ? "high" : undefined} />
            </picture>
          )}
        </For>
        <Show when={heroPhotos.length > 1}>
          <div class="hero-dots" role="group" aria-label="Choose a studio photo">
            <For each={heroPhotos}>
              {(image, index) => (
                <button class="hero-dot" type="button" aria-label={`Photo ${index() + 1}: ${image.alt}`}
                  aria-current={slide() === index() ? "true" : undefined} onClick={() => show(index())} />
              )}
            </For>
          </div>
          <p class="sr-only" role="status">
            {manual() ? `Photo ${slide() + 1} of ${heroPhotos.length}. ${heroPhotos[slide()].alt}` : ""}
          </p>
        </Show>
      </section>
    </div>
  );
}

export function StudioAddress() {
  return (
    <>
      <address class="studio-address">
        <a class="studio-address-link" href={studioMap}>
          <span>NKB Shot Fifty</span>
          {addressLines.map((line) => <span>{line}</span>)}
        </a>
      </address>
      <a class="studio-directions" href={studioDirections}><span class="location-pin" aria-hidden="true" />Get Directions</a>
    </>
  );
}

export function FloatingWhatsApp() {
  return (
    <a class="hero-whatsapp" href={whatsapp} aria-label="Enquire on WhatsApp">
      <ResponsiveImage desktop="d08bc49ec418d5c6.webp" mobile="b619d55cd214d0ba.webp" alt="" eager />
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
                  <span class="accordion-icon"><Icon name={expanded() ? "minus" : "plus"} /></span>
                </button>
              </h3>
              <div class="accordion-answer" id={panelId()} aria-labelledby={triggerId()} hidden={!expanded()}>
                <Show when={item.answer} fallback={<a href={whatsapp}>Ask us on WhatsApp</a>}>
                  {(blocks) => (
                    <div class="faq-answer">
                      <For each={blocks()}>
                        {(block) => typeof block === "string"
                          ? <p>{block.split(contactPattern).map((part) =>
                              part === email ? <a href={`mailto:${email}`}>{part}</a>
                              : part === formattedPhone ? <a href={`tel:+91${phone}`}>{part}</a>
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

function Booking() {
  return (
    <section class="booking band" id="booking" aria-labelledby="booking-title">
      <div class="container">
        <p class="eyebrow">Booking</p>
        <h2 id="booking-title">{booking.title} <em>{booking.highlight}</em></h2>
        <p class="subtitle">{booking.subtitle}</p>
        <ul class="booking-options">
          {booking.options.map((option, index) => (
            <li>
              <span class="item-number">{number(index)}</span>
              <h3>{option.title}</h3>
              <ul>{option.lines.map((line) => <li>{line}</li>)}</ul>
            </li>
          ))}
        </ul>
        <a class="booking-enquiry" href={whatsapp}>Enquire on WhatsApp <span aria-hidden="true">→</span></a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer class="footer">
      <div class="footer-logo-band">
        <a class="container" href="#home" aria-label="NKB Shot Fifty home">
          <img src={asset("nkb-logo.webp")} width="640" height="148" alt="NKB Shot Fifty" loading="lazy" />
        </a>
      </div>
      <div class="container">
        <p class="footer-tagline">A Content Creation &amp; Podcast Studio in HSR Layout</p>
        <div class="footer-grid">
          <div>
            <h2>Contact</h2>
            <a href={`mailto:${email}`}>{email}</a>
            <a href={`tel:+91${phone}`}>{phone}</a>
          </div>
          <div>
            <h2>Address</h2>
            <StudioAddress />
          </div>
          <nav aria-label="Footer navigation">
            <h2>Navigation</h2>
            <div class="footer-links" style={{ "--footer-half": Math.ceil(secondaryLinks.length / 2) }}>{secondaryLinks.map((link) => <NavLink link={link} />)}</div>
          </nav>
          <div>
            <h2>Follow us</h2>
            <span>Instagram</span>
            <span>Youtube</span>
          </div>
        </div>
        <div class="footer-bottom">
          <small>© 2026 NKB Shot Fifty</small>
          <a href="/studio-policy">Studio Policy</a>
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
      <SiteHeader />
      <Hero />
      <main id="main-content">
        <section class="intro band" aria-labelledby="about-title">
          <div class="container intro-layout">
            <div>
              <p class="eyebrow" id="about-title">About the studio</p>
              <p class="statement">
                {about.opening} <em>{about.studioName}</em> {about.description}
                {about.location ? <> <em>{about.location}</em></> : null}
                {about.afterLocation ? (/^[,.;:!?]/.test(about.afterLocation) ? "" : " ") + about.afterLocation : null}
                {" "}<em>{about.closing}</em>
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
              {spaces.map((space) => (
                <li class="space-card">
                  <a href={`/spaces/${space.slug}`}>
                    <img class="space-photo" src={asset(space.photo)} alt="" loading="lazy" />
                    <div class="space-description">
                      <h3>
                        {space.title}
                        <span class="space-arrow" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M7 17 17 7M8 7h9v9" />
                          </svg>
                        </span>
                      </h3>
                      <p>{space.summary}</p>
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
        <Booking />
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
            </div>
            <p class="eyebrow">Let’s talk</p>
            <h2 id="contact-title">So, when are<br /><em>you coming over?</em></h2>
            <p class="contact-message">You’ve seen the spaces.<br />Now come experience them.</p>
            <a class="contact-button" href={whatsapp}>
              <ResponsiveImage desktop="d08bc49ec418d5c6.webp" mobile="66d55fe7d9622031.svg" alt="" />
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
