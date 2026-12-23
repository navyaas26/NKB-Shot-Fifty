/// <reference types="vite/client" />

import home from "../content/home.json";
import portfolio from "../content/portfolio.json";
import testimonials from "../content/testimonials.json";
import contact from "../content/site.json";
import serviceContent from "../content/services.json";
import spacesContent from "../content/spaces.json";

export const asset = (file: string) => `${import.meta.env.BASE_URL}${file.startsWith("/figma/") ? file.slice(1) : `figma/${file}`}`;
export const { email, phone, addressLines } = contact;
export const whatsapp = `https://wa.me/${contact.whatsappNumber}`;
const mapAddress = encodeURIComponent(`NKB Shot Fifty, ${addressLines.join(", ")}`);
export const studioMap = `https://www.google.com/maps/search/?api=1&query=${mapAddress}`;
export const studioDirections = `https://www.google.com/maps/dir/?api=1&destination=${mapAddress}`;

// Pages the CMS has switched off are left out of the menu, the build and the sitemap.
export const hiddenPaths = new Set<string>([
  ...(portfolio.published ? [] : ["/portfolio"]),
  ...(testimonials.published ? [] : ["/testimonials"]),
]);

export const links = [
  { label: "Home", target: "/" },
  { label: "Spaces", target: "/#spaces" },
  { label: "Services", target: "/services" },
  { label: "Shot Here", target: "/portfolio" },
  { label: "Studio Love", target: "/testimonials" },
  { label: "FAQs", target: "/faqs" },
  { label: "Studio Policy", target: "/studio-policy" },
  { label: "Contact", target: "/contact" },
].filter((link) => !hiddenPaths.has(link.target));

export const { heroPhotos, about, pillars, booking } = home;

export const spaces = [
  { slug: "pod-room", ...spacesContent.podRoom },
  { slug: "shoot-lounge", ...spacesContent.shootLounge },
  { slug: "fluid-canvas", ...spacesContent.fluidCanvas },
  { slug: "prep-room", ...spacesContent.prepRoom },
] as const;

export const amenities = [
  { title: "Acoustic Treatment", desktop: "26f302c5420fcdc8.svg", mobile: "15ca0c779a85bb37.svg" },
  { title: "Modular Backdrops", desktop: "0925f932435c0d65.svg", mobile: "90be41c7089618df.svg" },
  { title: "Professional Equipment", desktop: "98fc63fbd99b433e.svg", mobile: "3d8ec2ba6d78a162.svg" },
  { title: "Curated Props", desktop: "e832c3fd949e8e11.svg", mobile: "78b8c8a87b161ca2.svg" },
  { title: "Makeup & Changing", desktop: "c212fffa9ba67566.svg", mobile: "ca710c213a40558b.svg" },
  { title: "Wi-Fi", desktop: "e974927b7aca5821.svg", mobile: "7ddec0633d098140.svg" },
  { title: "Air Conditioning", desktop: "d06cf3fe8d60c94c.svg", mobile: "5ea3be02e91c3490.svg" },
  { title: "Power Backup", desktop: "0d8aecdf1743e419.svg", mobile: "2bb7315d763b081e.svg" },
  { title: "Mini Pantry", desktop: "dc524ac5d821f7ab.svg", mobile: "407e5d0adfb92d73.svg" },
  { title: "TV & Seating", desktop: "2a5bee15776f59fa.svg", mobile: "9a2f02edd3ef789d.svg" },
  { title: "Separate Washrooms", desktop: "0530032ad5bf6b67.svg", mobile: "94b5f70b6c12df13.svg" },
  { title: "CCTV Surveillance", desktop: "9703c89ce6c00881.svg", mobile: "5afcca23ed899993.svg" },
];

export type AccordionItem = {
  title: string;
  id?: string;
  answer?: readonly (string | readonly string[])[];
};

export const services: AccordionItem[] = serviceContent.items.map(({ title, description }) => ({
  title, answer: [description],
}));
