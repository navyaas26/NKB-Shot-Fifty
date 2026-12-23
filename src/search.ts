import portfolio from "../content/portfolio.json";
import testimonials from "../content/testimonials.json";
import { faqCategories } from "./faq-content";
import { addressLines, asset, email, hiddenPaths, phone, spaces, studioMap } from "./home-content";

export type PageMetadata = { title: string; description: string; image: string; indexable: boolean };
const brand = "NKB Shot Fifty";
// A JPEG keeps link previews working in apps that do not show WebP.
const cover = asset("og-cover.jpg");

function page(title: string, description: string, image = cover, indexable = true): PageMetadata {
  return { title: `${title} | ${brand}`, description, image, indexable };
}

const allPages: Record<string, PageMetadata> = {
  "/": page("Podcast & Content Studio in HSR Layout, Bengaluru", "NKB Shot Fifty is a content creation and podcast studio in HSR Layout, Bengaluru, for video podcasts, photoshoots, brand content and small events."),
  "/services": page("Podcast, Photo & Video Production Services", "Explore NKB Shot Fifty’s studio and production services in Bengaluru, including video podcasts, product photography, UGC ads and brand films."),
  "/faqs": page("Studio Rental & Booking FAQs", "Find answers about booking NKB Shot Fifty in HSR Layout, Bengaluru, including studio facilities, equipment, production support and rental policies."),
  "/contact": page("Contact Our Studio in HSR Layout, Bengaluru", "Contact NKB Shot Fifty to enquire about a shoot or get directions to our content creation and podcast studio in HSR Layout, Bengaluru."),
  "/portfolio": page("Shot Here – Studio Portfolio", portfolio.subtitle, cover, !portfolio.showPreviewNotice),
  "/testimonials": page("Studio Love – Client Testimonials", testimonials.subtitle, cover, !testimonials.showPreviewNotice),
  "/studio-policy": page("Studio Policy & Terms of Use", "Read NKB Shot Fifty’s studio booking, payment, rental and usage policies before reserving a shoot in Bengaluru."),
  ...Object.fromEntries(spaces.map((space) => [
    `/spaces/${space.slug}`,
    page(`${space.title} – ${space.slug === "pod-room" ? "Podcast Studio" : "Studio Space"} in Bengaluru`, space.summary),
  ])),
};

export const publicPages = Object.fromEntries(Object.entries(allPages).filter(([path]) => !hiddenPaths.has(path)));

export const adminPage = page("Studio CMS", "Sign in to the NKB Shot Fifty content editor.", cover, false);
export const missingPage = page("Page Not Found", "This page on NKB Shot Fifty could not be found.", cover, false);

export function studioSchema(origin: string) {
  const streetLines = addressLines.length > 1 ? addressLines.slice(0, -1) : addressLines;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${origin}/#website`, name: brand, url: `${origin}/` },
      {
        "@type": "LocalBusiness",
        "@id": `${origin}/#studio`,
        name: brand,
        description: publicPages["/"].description,
        url: `${origin}/`,
        image: new URL(cover, origin).href,
        telephone: `+91${phone}`,
        email,
        address: {
          "@type": "PostalAddress",
          streetAddress: streetLines.map((line) => line.replace(/[,.]\s*$/, "")).join(", "),
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          postalCode: addressLines.join(" ").match(/\b[1-9][0-9]{5}\b/)?.[0],
          addressCountry: "IN",
        },
        hasMap: studioMap,
      },
    ],
  };
}

const escapeHtml = (text: string) => text.replace(/[&<>"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character]!);

// Google reads FAQ answers as limited HTML, so paragraphs and bullet lists keep their shape.
export function faqSchema(origin: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${origin}/faqs#faq`,
    url: `${origin}/faqs`,
    name: publicPages["/faqs"].title,
    mainEntity: faqCategories.flatMap((category) => category.items.map((item) => ({
      "@type": "Question",
      name: item.title,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.map((block) => typeof block === "string"
          ? `<p>${escapeHtml(block)}</p>`
          : `<ul>${block.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>`).join(""),
      },
    }))),
  };
}

export function pageSchema(path: string, origin: string) {
  if (path === "/") return studioSchema(origin);
  if (path === "/faqs") return faqSchema(origin);
  return undefined;
}
