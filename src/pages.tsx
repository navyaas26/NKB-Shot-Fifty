import { createMemo, createSignal, For, onCleanup, Show, type Element } from "solid-js";
import { Accordion, asset, ResponsiveImage } from "./home";
import { email, links, phone, services, spaces, whatsapp } from "./home-content";
import { faqCategories } from "./faq-content";
import { Menu, NavLink } from "./navigation";
import "./pages.css";
import "./spaces.css";

const serviceOrder = [0, 5, 1, 6, 7, 8, 2, 3, 9, 4, 10, 11, 12, 13, 14, 15, 16];
const fullServices = serviceOrder.map((index) => services[index]);

function Page(props: { theme: string; children: Element; space?: boolean }) {
  return (
    <div class={`inner-page ${props.theme}`} id="page-top">
      <a class="skip-link" href="#page-main">Skip to content</a>
      <header class={["sub-header", "page-wrap", { "space-header": props.space }]}>
        <a class="back-link" href={props.space || props.theme === "fluid-page" ? "/#spaces" : "/"} aria-label={props.space || props.theme === "fluid-page" ? "Back to spaces" : "Back to Home"}>
          <img
            src={asset(props.theme === "faqs-page" ? "e6e26bbeabcff056.svg" : "8522fe5fb50a6ef1.svg")}
            alt=""
          />
        </a>
        <Show when={props.theme === "space-page pod-room-page"}>
          <a class="pod-room-brand" href="/">
            <img src={asset("f1d3ae50d4dc66a8.png")} alt="NKB Shot Fifty home" />
          </a>
        </Show>
        <Show when={props.space}>
          <nav aria-label="Main navigation">{links.map((link) => <NavLink link={link} />)}</nav>
        </Show>
        <Menu page links={links} />
      </header>
      <main class="page-wrap" id="page-main">{props.children}</main>
    </div>
  );
}

function Heading(props: { eyebrow: string; first: string; second?: string; subtitle?: Element }) {
  return (
    <div class="page-heading">
      <p class="eyebrow">{props.eyebrow}</p>
      <h1>{props.first}<Show when={props.second}><br /><em>{props.second}</em></Show></h1>
      <Show when={props.subtitle}><p class="page-subtitle">{props.subtitle}</p></Show>
    </div>
  );
}

function WhatsAppButton() {
  return (
    <a class="contact-button" href={whatsapp}>
      <ResponsiveImage desktop="d08bc49ec418d5c6.png" mobile="66d55fe7d9622031.svg" alt="" />
      Enquire on WhatsApp
      <ResponsiveImage
        class="contact-arrow" desktop="92a204e3c5632f49.svg" mobile="94da35e27f92129b.svg" alt=""
      />
    </a>
  );
}

export function ServicesPage() {
  return (
    <Page theme="services-page">
      <div class="page-lead">
        <Heading eyebrow="Services" first="So, what can" second="you create here?" subtitle="Think it. Shoot it." />
        <p class="service-count"><strong>{fullServices.length}</strong><span>Services</span></p>
      </div>
      <div class="page-accordion service-directory">
        <Accordion id="service-directory" items={fullServices} start={0} initial={2} enquiry />
      </div>
    </Page>
  );
}

export function FaqsPage() {
  const [query, setQuery] = createSignal("");
  const [fragment, setFragment] = createSignal(window.location.hash.slice(1));
  const groups = createMemo(() => {
    const terms = query().trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return faqCategories;
    return faqCategories.map((group) => ({
      ...group,
      items: group.items.filter((item) => {
        const copy = [item.title, ...item.answer.flat()].join(" ").toLowerCase();
        return terms.every((term) => copy.includes(term));
      }),
    })).filter((group) => group.items.length);
  });
  const activeCategory = () => groups().find((group) =>
    group.id === fragment() || group.items.some((item) => item.id === fragment())
  )?.id ?? "";
  let search!: HTMLInputElement;
  let scrollFrame = 0;
  const scrollToFragment = (id: string) => {
    cancelAnimationFrame(scrollFrame);
    if (id) scrollFrame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  };
  const syncFragment = () => {
    const id = window.location.hash.slice(1);
    if (id && !document.getElementById(id)) setQuery("");
    setFragment(id);
    scrollToFragment(id);
  };
  window.addEventListener("hashchange", syncFragment);
  scrollToFragment(fragment());
  onCleanup(() => {
    window.removeEventListener("hashchange", syncFragment);
    cancelAnimationFrame(scrollFrame);
  });

  return (
    <Page theme="faqs-page">
      <Heading
        eyebrow="FAQs" first="Curious about something?" second="Let’s clear it up."
        subtitle="From your first podcast to your next brand campaign, here’s what you need to know about shooting at NKB Shot Fifty."
      />
      <div class="faq-search" role="search">
        <input type="search" ref={search} aria-label="Search FAQs" placeholder="Search FAQs"
          value={query()} onInput={(event) => setQuery(event.currentTarget.value)} />
        <Show when={query()}>
          <button type="button" onClick={() => { setQuery(""); search.focus(); }}>Clear</button>
        </Show>
      </div>
      <Show when={groups().length} fallback={
        <p class="faq-empty" role="status">No matching FAQs. Try another keyword or <a href={whatsapp}>chat with us on WhatsApp</a>.</p>
      }>
        <div class="faq-directory">
          <nav class="faq-category-links" aria-label="FAQ categories">
            <For each={groups()}>
              {(group) => <a href={`#${group.id}`} aria-current={activeCategory() === group.id ? "location" : undefined}>{group.title}</a>}
            </For>
          </nav>
          <label class="faq-category-select">
            <span>Jump to a category</span>
            <select value={activeCategory()} onChange={(event) => {
              const id = event.currentTarget.value;
              if (id) window.location.hash = id;
            }}>
              <option value="">Choose a category</option>
              <For each={groups()}>{(group) => <option value={group.id}>{group.title}</option>}</For>
            </select>
          </label>
          <div class="faq-groups">
            <For each={groups()}>
              {(group) => (
                <section id={group.id} aria-labelledby={`${group.id}-title`}>
                  <h2 id={`${group.id}-title`}>{group.title}</h2>
                  <Accordion id={group.id} items={group.items} initial={null} linkedQuestion={fragment()} />
                </section>
              )}
            </For>
          </div>
        </div>
      </Show>
      <div class="faq-closing">
        <h2>Still have a question?</h2>
        <a class="light-button" href={whatsapp}>Chat on WhatsApp</a>
      </div>
    </Page>
  );
}

export function ContactPage() {
  return (
    <Page theme="contact-page">
      <div class="contact-page-lead">
        <div class="contact-arch" aria-hidden="true">
          <img class="desktop-arch" src={asset("80c7f4f530088c14.svg")} alt="" />
          <img class="mobile-arch" src={asset("9b66943a4cda4a6b.svg")} alt="" />
          <img class="mobile-arch inner-arch" src={asset("4d3bdf113b480256.svg")} alt="" />
        </div>
        <Heading
          eyebrow="Contact" first="So, when are" second="you coming over?"
          subtitle={<>You’ve seen the spaces.<br />Now come experience them.</>}
        />
        <WhatsAppButton />
        <p class="contact-note">Enquiries are handled on WhatsApp.</p>
        <p class="contact-caption">A space to create, connect &amp; experience.</p>
      </div>
      <div class="contact-details">
        <section><h2>WhatsApp</h2><a href={whatsapp}>{phone}</a></section>
        <section><h2>Studio</h2><p>NKB Shot Fifty</p><p>A Content Creation &amp; Podcast Studio</p><a class="contact-email" href={`mailto:${email}`}>{email}</a></section>
        <section><h2>Address</h2><address>HSR Layout, Sector 2,<br />Bengaluru – 560102</address></section>
      </div>
      <p class="contact-copyright">© 2026 NKB Shot Fifty</p>
    </Page>
  );
}

const filters = ["All", "Podcasts", "Reels & Shorts", "Brand Films", "Photography", "Personal Branding"];
const projects = [
  { category: "Podcasts", tone: "clay", height: 480 },
  { category: "Reels & Shorts", tone: "sand", height: 330 },
  { category: "Photography", tone: "green", height: 390 },
  { category: "Brand Films", tone: "sand", height: 360 },
  { category: "Photography", tone: "green", height: 390 },
  { category: "Podcasts", tone: "clay", height: 420 },
  { category: "Personal Branding", tone: "green", height: 330 },
  { category: "Brand Films", tone: "sand", height: 360 },
];

function PlaceholderMark(props: { photo?: boolean; light?: boolean }) {
  return (
    <span class={`placeholder-mark ${props.photo ? "photo-mark" : "play-mark"}`} aria-hidden="true">
      <Show when={props.photo} fallback={
        <>
          <img src={asset(props.light ? "0a4d07ce07cdf658.svg" : "e784e9e570f17bae.svg")} alt="" />
          <img src={asset(props.light ? "55fe3e830a9f3bbf.svg" : "12fe7653683a8208.svg")} alt="" />
        </>
      }>
        <img src={asset("ada282952667af20.svg")} alt="" />
        <img src={asset("0d4a903cd5964db8.svg")} alt="" />
        <img src={asset("fff356ca2ef1a723.svg")} alt="" />
      </Show>
    </span>
  );
}

export function PortfolioPage() {
  const [category, setCategory] = createSignal("All");
  const [all, setAll] = createSignal(false);
  const visible = () => category() === "All"
    ? projects.slice(0, all() ? projects.length : 6)
    : projects.filter((project) => project.category === category());
  const column = (index: number) => visible().filter((_, item) => item % 3 === index);

  return (
    <Page theme="portfolio-page">
      <div class="page-lead">
        <div>
          <Heading eyebrow="Portfolio" first="Selected work," second="shot here." subtitle="Portfolio coming soon. Layout preview." />
          <p class="preview-badge">Sample layout · Placeholder content</p>
        </div>
        <aside class="editorial-note">
          <p>A collection of</p>
          <h2>Stories, spaces<br />&amp; moments.</h2>
          <span>Podcasts · Reels · Brand films</span>
        </aside>
      </div>
      <div class="portfolio-filters" aria-label="Filter projects">
        {filters.map((label) => (
          <button type="button" aria-pressed={category() === label ? "true" : "false"} onClick={() => setCategory(label)}>
            {label}
          </button>
        ))}
      </div>
      <div class="portfolio-masonry" id="work-grid">
        {[0, 1, 2].map((index) => (
          <div class="portfolio-column">
            <For each={column(index)}>
              {(project) => (
                <article class={`placeholder-project tone-${project.tone}`} style={{ "--project-height": String(project.height) }}>
                  <PlaceholderMark photo={project.tone === "green"} light={project.tone === "sand"} />
                  <h2>Project title</h2>
                  <p>{project.category}</p>
                </article>
              )}
            </For>
          </div>
        ))}
      </div>
      <Show when={category() === "All" && !all()}>
        <button class="outline-button" type="button" aria-controls="work-grid" onClick={() => setAll(true)}>Load more work</button>
      </Show>
      <footer class="portfolio-footer">
        <div><a href="/">NKB Shot Fifty</a><p>A Content Creation &amp; Podcast Studio</p></div>
        <a href="#page-top">Back to top</a>
      </footer>
    </Page>
  );
}

const videos = ["0:45", "1:12", "0:58"];

export function TestimonialsPage() {
  let carousel!: HTMLDivElement;
  const [slide, setSlide] = createSignal(0);
  const goTo = (index: number) => {
    const target = (index + videos.length) % videos.length;
    const card = carousel.children.item(target);
    if (card) {
      carousel.scrollTo({ left: (card as HTMLElement).offsetLeft });
      setSlide(target);
    }
  };

  return (
    <Page theme="testimonials-page">
      <div class="page-lead">
        <div>
          <Heading eyebrow="Testimonials" first="Kind words," second="on camera." subtitle="Video testimonials and reviews, coming soon." />
          <p class="preview-badge">Sample layout · Placeholder content</p>
        </div>
        <aside class="editorial-note">
          <p>Real stories</p>
          <h2>A little love from<br />the people we work with.</h2>
          <span>A collection of client experiences, shared in their own words and on their own terms.</span>
        </aside>
      </div>
      <div class="video-grid" ref={carousel} onScroll={() => {
        const offsets = Array.from(carousel.children, (card) => Math.abs((card as HTMLElement).offsetLeft - carousel.scrollLeft));
        setSlide(offsets.indexOf(Math.min(...offsets)));
      }}>
        {videos.map((duration) => (
          <article>
            <div class="video-preview">
              <div><span>Video testimonial</span><span>{duration}</span></div>
              <PlaceholderMark />
              <span>Video placeholder · 9:16</span>
            </div>
            <h2>Client name</h2><p>Role · Company</p>
          </article>
        ))}
      </div>
      <div class="carousel-controls" aria-label="Testimonial slides">
        <button type="button" aria-label="Previous slide" onClick={() => goTo(slide() - 1)}>←</button>
        <span>{slide() + 1} / {videos.length}</span>
        <button type="button" aria-label="Next slide" onClick={() => goTo(slide() + 1)}>→</button>
      </div>
      <section class="written-reviews" aria-labelledby="reviews-title">
        <h2 id="reviews-title" class="eyebrow">Written reviews</h2>
        <div>
          {[0, 1].map(() => (
            <figure>
              <span aria-hidden="true">“</span>
              <blockquote>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</blockquote>
              <figcaption><strong>A</strong><div>Client name<small>Role · Company</small></div></figcaption>
            </figure>
          ))}
        </div>
      </section>
    </Page>
  );
}

const uses: Record<string, string[]> = {
  "shoot-lounge": ["Photo & video shoots", "Lookbooks", "Workshops"],
  "fluid-canvas": ["Modular backdrops", "Slide · Stack · Shoot"],
  "prep-room": ["Makeup", "Styling", "Changing"],
};

const roomCopy = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.";
const roomDetails: Record<string, {
  about: string;
  caption: [string, string];
  gallery: string[];
}> = {
  "pod-room": {
    about: "Conversations, brought into focus.",
    caption: ["Lights on.", "Let’s roll."],
    gallery: ["studio-pod-02.jpg", "studio-pod-03.jpg"],
  },
  "shoot-lounge": {
    about: "A design-led open photo & video shoot area.",
    caption: ["Fit check.", "Frame it."],
    gallery: ["studio-lounge-02.jpg", "studio-lounge-03.jpg", "studio-lounge-04.jpg", "studio-lounge-05.jpg", "studio-lounge-06.jpg", "studio-lounge-07.jpg"],
  },
  "prep-room": {
    about: "Makeup, styling & changing room.",
    caption: ["Prep. Style.", "Shine."],
    gallery: [],
  },
};

const looks = [
  { name: "The Muse", mood: "Bold. Moody. Dramatic.", photo: "studio-fluid-01.jpg" },
  { name: "The Blue Edit", mood: "Cool. Classic. Confident.", photo: "studio-fluid-02.jpg" },
  { name: "Look 03", mood: "Checked backdrop", photo: "studio-fluid-03.jpg" },
  { name: "Look 04", mood: "Warm wood backdrop", photo: "studio-fluid-04.jpg" },
  { name: "Look 05", mood: "Green backdrop", photo: "studio-fluid-05.jpg" },
  { name: "Custom look", mood: "Slide them, stack them, shoot them.", photo: "studio-fluid-06.jpg" },
];

const podRoomCopy = [
  "Some conversations deserve a better setting.",
  "Step into our design-led, acoustically treated podcast studio, featuring multiple backdrops, premium furniture, curated props and flexible seating arrangements.",
  "Whether you're recording your first podcast, interviewing an industry leader or building your personal brand, there's a setup for every kind of conversation.",
  "Bring your own crew or let our production team take care of the cameras, lighting and sound.",
];

const podRoomSections = [
  {
    id: "pod-room-ideal-for",
    title: "Ideal for",
    items: [
      "Video Podcasts", "Interviews & Talk Shows", "Founder & Leadership Videos", "Personal Branding Content",
      "Talking Head Videos", "UGC & Meta Ads", "Educational & Explainer Videos", "Customer Testimonials",
    ],
  },
  {
    id: "pod-room-amenities",
    title: "Inside the Pod Room",
    items: [
      "Air conditioning", "Acoustically treated interiors", "High-speed Wi-Fi",
      "Multiple modular backdrops", "Premium furniture and curated props",
      "Flexible seating arrangements", "TV screen for brand integration", "Meeting and office-style desk setup",
      "Power backup",
    ],
  },
  {
    id: "pod-room-production",
    title: "Production Support Available",
    items: [
      "Studio lighting", "Multi-camera setups", "Professional cameras and lenses", "Professional podcast microphones",
      "Teleprompter", "Trained videographers", "Podcast host", "Video editing and post-production",
    ],
    note: "Production equipment and services are available at an additional cost, unless included in your package.",
  },
];

function PodRoomFeatureGroup(props: { section: (typeof podRoomSections)[number] }) {
  const [expanded, setExpanded] = createSignal(false);
  const { id, title, items, note } = props.section;

  return (
    <section class="pod-room-feature">
      <h3>
        <button type="button" aria-controls={id} aria-expanded={expanded() ? "true" : "false"}
          onClick={() => setExpanded(!expanded())}>{title}</button>
      </h3>
      <ul class="pod-room-pills">{items.slice(0, 3).map((item) => <li>{item}</li>)}</ul>
      <div class="pod-room-feature-extra" id={id} hidden={!expanded()}>
        <ul class="pod-room-pills">{items.slice(3).map((item) => <li>{item}</li>)}</ul>
        <Show when={note}><p>{note}</p></Show>
      </div>
    </section>
  );
}

const twoDigits = (value: number) => String(value).padStart(2, "0");

function IdealFor(props: { slug: string }) {
  return (
    <div class="ideal-for">
      <h2>Ideal for</h2>
      <ul>{uses[props.slug].map((label) => <li>{label}</li>)}</ul>
    </div>
  );
}

function RoomGallery(props: { space: (typeof spaces)[number]; details: (typeof roomDetails)[string] }) {
  const slides = [
    { photo: props.space.photo, caption: props.details.caption },
    ...props.details.gallery.map((photo) => ({ photo, caption: undefined })),
  ];
  const [selected, setSelected] = createSignal(0);
  const active = () => slides[selected()];
  const next = () => slides[(selected() + 1) % slides.length];
  const move = (change: number) => setSelected((index) => (index + change + slides.length) % slides.length);
  let touchStart: { x: number; y: number } | undefined;

  return (
    <section class="room-gallery" aria-label={`${props.space.title} photo gallery`}>
      <div
        class={["room-gallery-stage", { "single-photo": slides.length === 1 }]}
        onTouchStart={(event) => {
          const touch = event.changedTouches.item(0);
          if (touch) touchStart = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchCancel={() => { touchStart = undefined; }}
        onTouchEnd={(event) => {
          const touch = event.changedTouches.item(0);
          if (touch && touchStart) {
            const x = touch.clientX - touchStart.x;
            const y = touch.clientY - touchStart.y;
            if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) move(x < 0 ? 1 : -1);
          }
          touchStart = undefined;
        }}
      >
        <figure class={["room-gallery-image", { "is-detail": !active().caption }]}>
          <ResponsiveImage
            desktop={active().photo} mobile={active().photo}
            alt={active().caption ? props.space.title : `${props.space.title} detail`} eager
          />
          <Show when={slides.length > 1}><span class="gallery-count" aria-live="polite">{twoDigits(selected() + 1)} / {twoDigits(slides.length)}</span></Show>
          <Show when={props.space.slug === "pod-room" ? undefined : active().caption} keyed>
            {(caption) => <figcaption>{caption[0]}<br /><em>{caption[1]}</em></figcaption>}
          </Show>
        </figure>
        <Show when={slides.length > 1}>
          <button class={["room-gallery-peek", { "is-detail": !next().caption }]} type="button" aria-label="Show next photo" onClick={() => move(1)}>
            <ResponsiveImage desktop={next().photo} mobile={next().photo} alt="" eager />
          </button>
        </Show>
      </div>
      <Show when={slides.length > 1}><div class="room-gallery-controls">
        <div class="gallery-progress" aria-label="Choose a photo">
          {slides.map((_, index) => (
            <button type="button" aria-label={`Photo ${index + 1}`}
              aria-current={selected() === index ? "true" : undefined} onClick={() => setSelected(index)} />
          ))}
        </div>
        <div class="gallery-arrows">
          <button type="button" aria-label="Previous photo" onClick={() => move(-1)}>←</button>
          <button type="button" aria-label="Next photo" onClick={() => move(1)}>→</button>
        </div>
      </div></Show>
    </section>
  );
}

function FluidCanvas(props: { eyebrow: string }) {
  const [selected, setSelected] = createSignal(0);
  const look = () => looks[selected()];
  const counter = () => twoDigits(selected() + 1);
  return (
    <Page theme="fluid-page">
      <div class="fluid-lead">
        <div>
          <Heading
            eyebrow={props.eyebrow} first="Fluid Canvas"
            subtitle={<>One space, six different moods.<br />Slide them, stack them, shoot them.</>}
          />
          <div class="current-look">
            <p class="eyebrow">Current look</p><h2>{counter()} — {look().name}</h2><p>{look().mood}</p>
          </div>
          <IdealFor slug="fluid-canvas" />
        </div>
        <figure class={["fluid-image", { "fluid-placeholder": !look().photo }]} id="fluid-image">
          <Show when={look().photo} keyed fallback={<span class="custom-look-symbol" aria-hidden="true">+</span>}>
            {(photo) => <img src={asset(photo)} alt={look().name} />}
          </Show>
          <span class="gallery-count">{counter()} / {twoDigits(looks.length)}</span>
          <figcaption aria-live="polite"><strong>{look().name}</strong><em>{look().mood}</em></figcaption>
        </figure>
      </div>
      <section class="fluid-selector" aria-labelledby="looks-title">
        <div class="fluid-selector-title">
          <h2 class="eyebrow" id="looks-title">The six looks</h2><p>Explore each mood</p>
        </div>
        <div class="fluid-thumbnails">
          {looks.map((item, index) => (
            <button
              type="button" class={["fluid-thumbnail", { "custom-look": !item.photo }]}
              aria-label={`Look ${index + 1} — ${item.name}`}
              aria-pressed={selected() === index ? "true" : "false"}
              aria-controls="fluid-image fluid-description" onClick={() => setSelected(index)}
            >
              {item.photo ? <img src={asset(item.photo)} alt="" /> : <span aria-hidden="true">+</span>}
              <strong>{twoDigits(index + 1)}</strong>
            </button>
          ))}
        </div>
      </section>
      <section class="fluid-details" id="fluid-description">
        <div>
          <p class="eyebrow">About this look</p><h2>{look().mood}</h2>
          <p class="details-copy">{selected() === 0 ? "A flexible backdrop for expressive, story-led visual production." : roomCopy}</p>
        </div>
        <div>
          <div class="fluid-mobile-ideal"><IdealFor slug="fluid-canvas" /></div>
          <h2 class="eyebrow fluid-spec-label">Space details</h2>
          <div class="fluid-specs">
            <details><summary>Backdrop details</summary><p>Modular backdrops · Slide · Stack · Shoot</p></details>
            <details><summary>Availability</summary><p><a href={whatsapp}>Enquire on WhatsApp</a></p></details>
          </div>
        </div>
      </section>
    </Page>
  );
}

export function SpacePage(props: { index: number }) {
  const space = spaces[props.index];
  const eyebrow = `Space ${twoDigits(props.index + 1)} / 04`;
  if (space.slug === "fluid-canvas") return <FluidCanvas eyebrow={eyebrow} />;

  const details = roomDetails[space.slug];
  const isPodRoom = space.slug === "pod-room";
  return (
    <Page theme={isPodRoom ? "space-page pod-room-page" : "space-page"} space>
      <Heading eyebrow={eyebrow} first={space.title} subtitle={isPodRoom ? "An acoustically treated video podcast studio in HSR Layout, Bengaluru." : space.description} />
      <RoomGallery space={space} details={details} />
      <section class="room-details">
        <div><p class="eyebrow">About this space</p><h2>{details.about}</h2></div>
        <div>
          <Show when={isPodRoom} fallback={
            <>
              <p class="details-copy">{roomCopy}</p>
              <IdealFor slug={space.slug} />
              <dl class="room-specs"><div><dt>Size</dt><dd>XYZ</dd></div><div><dt>Capacity</dt><dd>XYZ</dd></div></dl>
            </>
          }>
            <div class="details-copy">{podRoomCopy.map((paragraph) => <p>{paragraph}</p>)}</div>
            <div class="pod-room-features">
              <For each={podRoomSections}>{(section) => <PodRoomFeatureGroup section={section} />}</For>
            </div>
            <section class="pod-room-specifications">
              <h3 class="eyebrow">Space Specifications</h3>
              <dl class="room-specs">
                <div><dt>Dimensions</dt><dd>17 ft × 12 ft</dd></div>
                <div><dt>Area</dt><dd>204 sq. ft.</dd></div>
                <div>
                  <dt>Team Capacity</dt>
                  <dd>6–7 people <small>Subject to setup confirmation</small></dd>
                </div>
              </dl>
            </section>
          </Show>
        </div>
      </section>
    </Page>
  );
}

export function MissingPage() {
  return (
    <Page theme="contact-page">
      <Heading eyebrow="NKB Shot Fifty" first="Page not found" />
      <a class="outline-button" href="/">Back to Home</a>
    </Page>
  );
}
