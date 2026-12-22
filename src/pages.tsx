import { createMemo, createSignal, For, onCleanup, onSettled, Show, type Element } from "solid-js";
import portfolio from "../content/portfolio.json";
import testimonials from "../content/testimonials.json";
import { Accordion, ResponsiveImage, StudioAddress } from "./home";
import { asset, email, phone, services, spaces, whatsapp } from "./home-content";
import { faqCategories } from "./faq-content";
import { SiteHeader } from "./navigation";
import { policyClosing, policyIntro, policySections } from "./studio-policy";
import imageSizes from "virtual:image-sizes";
import "./pages.css";
import "./spaces.css";

function Page(props: { theme: string; children: Element; space?: boolean }) {
  return (
    <div class={`inner-page ${props.theme}`} id="page-top">
      <a class="skip-link" href="#page-main">Skip to content</a>
      <SiteHeader backTo={props.space ? "/#spaces" : "/"} />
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
      <ResponsiveImage desktop="d08bc49ec418d5c6.webp" mobile="66d55fe7d9622031.svg" alt="" />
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
        <p class="service-count"><strong>{services.length}</strong><span>Services</span></p>
      </div>
      <div class="page-accordion service-directory">
        <Accordion id="service-directory" items={services} start={0} enquiry />
      </div>
    </Page>
  );
}

export function FaqsPage() {
  const [query, setQuery] = createSignal("");
  const [fragment, setFragment] = createSignal("");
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
  onSettled(() => {
    window.addEventListener("hashchange", syncFragment);
    syncFragment();
    onCleanup(() => {
      window.removeEventListener("hashchange", syncFragment);
      cancelAnimationFrame(scrollFrame);
    });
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
        <section><h2>Address</h2><StudioAddress /></section>
      </div>
      <p class="contact-copyright"><a href="/studio-policy">Studio Policy</a> · © 2026 NKB Shot Fifty</p>
    </Page>
  );
}

export function StudioPolicyPage() {
  return (
    <Page theme="policy-page">
      <Heading eyebrow="NKB Shot Fifty" first="Studio Policy & Terms of Use" subtitle={policyIntro} />
      <div class="policy-copy">
        <For each={policySections}>
          {(section) => (
            <section>
              <h2>{section.title}</h2>
              <Show when={section.intro}><p>{section.intro}</p></Show>
              <ul>
                <For each={section.items}>
                  {(item) => (
                    <li>
                      {item.text}
                      <Show when={item.conditions}>{(conditions) => <ul>{conditions().map((line) => <li>{line}</li>)}</ul>}</Show>
                    </li>
                  )}
                </For>
              </ul>
            </section>
          )}
        </For>
        <p>{policyClosing}</p>
      </div>
    </Page>
  );
}

const filters = ["All", "Podcasts", "Reels & Shorts", "Brand Films", "Photography", "Personal Branding"];
const projects: readonly {
  title: string; category: string; tone: string; height: number; photo?: string; url?: string;
}[] = portfolio.projects;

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
          <Heading eyebrow="Shot Here" first="Selected work," second="shot here." subtitle={portfolio.subtitle} />
          <Show when={portfolio.showPreviewNotice}><p class="preview-badge">Sample layout · Placeholder content</p></Show>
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
                <article class={[`placeholder-project tone-${project.tone}`, { "has-cover": !!project.photo }]}
                  style={{ "--project-height": String(project.height) }}>
                  <Show when={project.photo} fallback={<PlaceholderMark photo={project.tone === "green"} light={project.tone === "sand"} />}>
                    {(photo) => <img class="cms-cover" src={asset(photo())} alt="" loading="lazy" />}
                  </Show>
                  <h2>{project.title}</h2>
                  <p>{project.category}</p>
                  <Show when={project.url?.startsWith("https://")}>
                    <a class="cms-media-link" href={project.url} aria-label={`View ${project.title}`}>View project</a>
                  </Show>
                </article>
              )}
            </For>
          </div>
        ))}
      </div>
      <Show when={category() === "All" && !all() && projects.length > 6}>
        <button class="outline-button" type="button" aria-controls="work-grid" onClick={() => setAll(true)}>Load more work</button>
      </Show>
      <footer class="portfolio-footer">
        <div><a href="/">NKB Shot Fifty</a><p>A Content Creation &amp; Podcast Studio</p></div>
        <a href="#page-top">Back to top</a>
      </footer>
    </Page>
  );
}

const videos: readonly { client: string; role: string; duration: string; poster?: string; url?: string }[] = testimonials.videos;
const reviews: readonly { quote: string; client: string; role: string; initial?: string }[] = testimonials.reviews;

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
          <Heading eyebrow="Studio Love" first="Kind words," second="on camera." subtitle={testimonials.subtitle} />
          <Show when={testimonials.showPreviewNotice}><p class="preview-badge">Sample layout · Placeholder content</p></Show>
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
        {videos.map((video) => (
          <article>
            <Show when={video.poster} fallback={
              <div class="video-preview">
                <div><span>Video testimonial</span><span>{video.duration}</span></div>
                <PlaceholderMark />
                <Show when={!video.url?.startsWith("https://")}><span>Video placeholder · 9:16</span></Show>
              </div>
            }>
              {(poster) => <img class="video-poster" src={asset(poster())} alt="" loading="lazy" />}
            </Show>
            <h2>{video.client}</h2><p>{video.role}</p>
            <Show when={video.url?.startsWith("https://")}>
              <a class="cms-media-link" href={video.url} aria-label={`Watch ${video.client}’s testimonial`}>Watch testimonial · {video.duration}</a>
            </Show>
          </article>
        ))}
      </div>
      <Show when={videos.length > 1}>
        <div class="carousel-controls" aria-label="Testimonial slides">
          <button type="button" aria-label="Previous slide" onClick={() => goTo(slide() - 1)}>←</button>
          <span>{slide() + 1} / {videos.length}</span>
          <button type="button" aria-label="Next slide" onClick={() => goTo(slide() + 1)}>→</button>
        </div>
      </Show>
      <section class="written-reviews" aria-labelledby="reviews-title">
        <h2 id="reviews-title" class="eyebrow">Written reviews</h2>
        <div>
          {reviews.map((review) => (
            <figure>
              <span aria-hidden="true">“</span>
              <blockquote>{review.quote}</blockquote>
              <figcaption><strong>{review.initial || review.client.charAt(0)}</strong><div>{review.client}<small>{review.role}</small></div></figcaption>
            </figure>
          ))}
        </div>
      </section>
    </Page>
  );
}

function PodRoomFeatureGroup(props: { id: string; section: { title: string; items: readonly string[]; note?: string } }) {
  const [expanded, setExpanded] = createSignal(false);
  const { title, items, note } = props.section;

  return (
    <section class="pod-room-feature">
      <h3>
        <button type="button" aria-controls={props.id} aria-expanded={expanded() ? "true" : "false"}
          onClick={() => setExpanded(!expanded())}>{title}</button>
      </h3>
      <ul class="pod-room-pills">{items.slice(0, 3).map((item) => <li>{item}</li>)}</ul>
      <div class="pod-room-feature-extra" id={props.id} hidden={!expanded()}>
        <ul class="pod-room-pills">{items.slice(3).map((item) => <li>{item}</li>)}</ul>
        <Show when={note}><p>{note}</p></Show>
      </div>
    </section>
  );
}

const twoDigits = (value: number) => String(value).padStart(2, "0");

function IdealFor(props: { items: readonly string[] }) {
  return (
    <div class="ideal-for">
      <h2>Ideal for</h2>
      <ul>{props.items.map((label) => <li>{label}</li>)}</ul>
    </div>
  );
}

type GallerySlide = { photo: string; caption?: string };

function RoomGallery(props: { title: string; slides: readonly GallerySlide[] }) {
  const slides = props.slides;
  const [selected, setSelected] = createSignal(0);
  let track!: HTMLDivElement;
  let frame = 0;
  // While a button-driven glide is running, keep its target selected instead of the photos it passes.
  let gliding = false;
  let glideTimer = 0;
  const endGlide = () => { gliding = false; window.clearTimeout(glideTimer); };
  // The track scrolls smoothly (CSS scroll-behavior), so arrows, dots and swipes all glide between photos.
  const goTo = (index: number) => {
    const target = (index + slides.length) % slides.length;
    const slide = track.children.item(target) as HTMLElement | null;
    if (!slide) return;
    gliding = true;
    window.clearTimeout(glideTimer);
    glideTimer = window.setTimeout(endGlide, 1000);
    track.scrollTo({ left: slide.offsetLeft - (track.firstElementChild as HTMLElement).offsetLeft });
    setSelected(target);
  };
  const syncSelected = () => {
    cancelAnimationFrame(frame);
    if (gliding) return;
    frame = requestAnimationFrame(() => {
      const start = (track.firstElementChild as HTMLElement).offsetLeft;
      if (track.scrollLeft >= track.scrollWidth - track.clientWidth - 2) return setSelected(slides.length - 1);
      const distances = Array.from(track.children, (slide) => Math.abs((slide as HTMLElement).offsetLeft - start - track.scrollLeft));
      setSelected(distances.indexOf(Math.min(...distances)));
    });
  };
  onCleanup(() => {
    if (frame) cancelAnimationFrame(frame);
    if (glideTimer) window.clearTimeout(glideTimer);
  });

  return (
    <section class="room-gallery" aria-label={`${props.title} photo gallery`}>
      <div class={["room-track", { "single-photo": slides.length === 1 }]} ref={track} onScroll={syncSelected} onScrollEnd={endGlide}>
        {slides.map((slide, index) => {
          const [width, height] = imageSizes[slide.photo] ?? [3, 2];
          return (
            <figure class="room-slide" style={{ "--ratio": String(width / height) }}>
              <img src={asset(slide.photo)} width={width} height={height}
                alt={slide.caption ? `${props.title}: ${slide.caption}` : `${props.title} view ${index + 1}`}
                loading={index < 2 ? "eager" : "lazy"} fetchpriority={index === 0 ? "high" : undefined} />
              <Show when={slide.caption}><figcaption>{slide.caption}</figcaption></Show>
            </figure>
          );
        })}
      </div>
      <Show when={slides.length > 1}><div class="room-gallery-controls">
        <span class="gallery-count" aria-live="polite">{twoDigits(selected() + 1)} / {twoDigits(slides.length)}</span>
        <div class="gallery-progress" aria-label="Choose a photo">
          {slides.map((_, index) => (
            <button type="button" aria-label={`Photo ${index + 1}`}
              aria-current={selected() === index ? "true" : undefined} onClick={() => goTo(index)} />
          ))}
        </div>
        <div class="gallery-arrows">
          <button type="button" aria-label="Previous photo" onClick={() => goTo(selected() - 1)}>←</button>
          <button type="button" aria-label="Next photo" onClick={() => goTo(selected() + 1)}>→</button>
        </div>
      </div></Show>
    </section>
  );
}

function FluidCanvas(props: { eyebrow: string; space: (typeof spaces)[2] }) {
  const { title, description, tagline, idealFor } = props.space;
  const looks: readonly { name: string; mood: string; photo: string; description?: string }[] = props.space.looks;
  const [selected, setSelected] = createSignal(0);
  const look = () => looks[selected()];
  const counter = () => twoDigits(selected() + 1);
  return (
    <Page theme="fluid-page" space>
      <div class="fluid-lead">
        <div>
          <Heading
            eyebrow={props.eyebrow} first={title}
            subtitle={<>{description}<br />{tagline}</>}
          />
          <IdealFor items={idealFor} />
        </div>
        <figure class="fluid-image" id="fluid-image">
          <div class="fluid-image-stack">
            {looks.map((item, index) => (
              <img class={{ "is-current": selected() === index }} src={asset(item.photo)}
                alt={selected() === index ? item.name : ""} aria-hidden={selected() === index ? undefined : "true"}
                loading={index === 0 ? "eager" : "lazy"} fetchpriority={index === 0 ? "high" : undefined} />
            ))}
          </div>
          <figcaption aria-live="polite"><strong>{look().name}</strong><span class="gallery-count">{counter()} / {twoDigits(looks.length)}</span></figcaption>
        </figure>
      </div>
      <section class="fluid-selector" aria-labelledby="looks-title">
        <div class="fluid-selector-title">
          <h2 class="eyebrow" id="looks-title">The six looks</h2><p>Explore each mood</p>
        </div>
        <div class="fluid-thumbnails">
          {looks.map((item, index) => (
            <button
              type="button" class="fluid-thumbnail"
              aria-label={`Look ${index + 1} — ${item.name}`}
              aria-pressed={selected() === index ? "true" : "false"}
              aria-controls="fluid-image fluid-description" onClick={() => setSelected(index)}
            >
              <img src={asset(item.photo)} alt="" />
              <strong>{item.name}</strong>
            </button>
          ))}
        </div>
      </section>
      <section class="fluid-details" id="fluid-description">
        <div>
          <p class="eyebrow">About this look</p><h2>{look().mood}</h2>
          <Show when={look().description}><p class="details-copy">{look().description}</p></Show>
        </div>
        <div>
          <div class="fluid-mobile-ideal"><IdealFor items={idealFor} /></div>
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
  if (space.slug === "fluid-canvas") return <FluidCanvas eyebrow={eyebrow} space={space} />;

  const podRoom = space.slug === "pod-room" ? space : undefined;
  return (
    <Page theme={podRoom ? "space-page pod-room-page" : "space-page"} space>
      <Heading eyebrow={eyebrow} first={space.title} subtitle={space.description} />
      <RoomGallery title={space.title} slides={space.gallery} />
      <section class="room-details">
        <div><p class="eyebrow">About this space</p><h2>{space.about}</h2></div>
        <div>
          <div class="details-copy">{space.paragraphs.map((paragraph) => <p>{paragraph}</p>)}</div>
          <Show when={podRoom} keyed fallback={<IdealFor items={"idealFor" in space ? space.idealFor : []} />}>
            {({ features, specifications }) => (
              <>
                <div class="pod-room-features">
                  <For each={features}>{(section, index) => <PodRoomFeatureGroup id={`pod-room-feature-${index()}`} section={section} />}</For>
                </div>
                <section class="pod-room-specifications">
                  <h3 class="eyebrow">Space Specifications</h3>
                  <dl class="room-specs">
                    <div><dt>Dimensions</dt><dd>{specifications.dimensions}</dd></div>
                    <div><dt>Area</dt><dd>{specifications.area}</dd></div>
                    <div>
                      <dt>Team Capacity</dt>
                      <dd>{specifications.capacity} <small>{specifications.capacityNote}</small></dd>
                    </div>
                  </dl>
                </section>
              </>
            )}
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
