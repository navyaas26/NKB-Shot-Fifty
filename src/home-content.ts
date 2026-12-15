export const whatsapp = "https://wa.me/918904752123";
export const email = "nkbstudio@gmail.com";
export const phone = "8904752123";

export const links = [
  { label: "Home", target: "/" },
  { label: "Spaces", target: "/#spaces" },
  { label: "Services", target: "/services" },
  { label: "Portfolio", target: "/portfolio" },
  { label: "Testimonials", target: "/testimonials" },
  { label: "FAQs", target: "/faqs" },
  { label: "Contact", target: "/contact" },
];

export const pillars = [
  {
    title: "Podcasts",
    description: "Conversations, brought into focus",
    desktop: "32b260cfe424b847.png",
    mobile: "97c01e41a615c585.png",
  },
  {
    title: "Photography",
    description: "Fashion, editorial & product shoots, perfectly curated",
    desktop: "888d59cdfd055d22.png",
    mobile: "4585f542c393f013.png",
  },
  {
    title: "Small Events",
    description: "Workshops & intimate gatherings, intentionally designed",
    desktop: "f9d0979f87244ef2.png",
    mobile: "8ad3b25ad94edaa8.png",
  },
];

export const spaces = [
  { slug: "pod-room", title: "Pod Room", description: "The podcast room", photo: "98f5bc9ed8d2a63a.png" },
  {
    slug: "shoot-lounge",
    title: "Shoot Lounge",
    description: "Design-led open photo & video shoot area",
    photo: "0502d02d8e18673d.png",
  },
  {
    slug: "fluid-canvas",
    title: "Fluid Canvas",
    description: "One space, six different moods",
    photo: "7fb4bf68e7411b38.png",
  },
  {
    slug: "prep-room",
    title: "The Prep Room",
    description: "Makeup, styling & changing room",
    photo: "04b393ee1cfb14e5.png",
  },
];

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

export type AccordionItem = { title: string; text?: string };

export const services: AccordionItem[] = [
  {
    title: "Personal Branding Shoots",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.",
  },
  { title: "Video Podcasts" },
  { title: "Instagram Reels / YouTube Shorts" },
  { title: "Fashion & Editorial Shoots" },
  { title: "Product Shoots" },
  { title: "Founder & Leadership Videos" },
  { title: "Interviews & Talk Shows" },
  { title: "Meta Ads" },
  { title: "UGC Ads" },
  { title: "Lifestyle Shoots" },
  { title: "E-commerce & Catalogue Shoots" },
  { title: "Brand Films & Digital Commercials" },
  { title: "Product Launch Videos" },
  { title: "Testimonials & Customer Stories" },
  { title: "Educational & Explainer Videos" },
  { title: "Influencer & Brand Collaborations" },
  { title: "Corporate Communication Videos" },
];

export const faqs: AccordionItem[] = [
  {
    title: "What can I shoot at NKB Shot Fifty?",
    text: "Podcasts, fashion, editorial and product shoots, reels, brand videos, interviews, and small events like workshops and intimate gatherings.",
  },
  { title: "Can I bring my own crew and equipment?" },
  { title: "What are the prices and packages?" },
  { title: "What are the opening hours?" },
];
