/// <reference types="vite/client" />

export const asset = (file: string) => `${import.meta.env.BASE_URL}figma/${file}`;
export const whatsapp = "https://wa.me/918904752123";
export const email = "team@nkbshotfifty.com";
export const phone = "8904752123";
export const addressLines = ["4th Floor, No. 692, 22nd Main, 17th Cross,", "2nd Sector, HSR Layout,", "Bangalore – 560102."];
const mapAddress = encodeURIComponent(`NKB Shot Fifty, ${addressLines.join(" ")}`);
export const studioMap = `https://www.google.com/maps/search/?api=1&query=${mapAddress}`;
export const studioDirections = `https://www.google.com/maps/dir/?api=1&destination=${mapAddress}`;

export const links = [
  { label: "Home", target: "/" },
  { label: "Spaces", target: "/#spaces" },
  { label: "Services", target: "/services" },
  { label: "Shot Here", target: "/portfolio" },
  { label: "Studio Love", target: "/testimonials" },
  { label: "FAQs", target: "/faqs" },
  { label: "Studio Policy", target: "/studio-policy" },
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
  {
    slug: "pod-room",
    title: "Pod Room",
    description: "An acoustically treated video podcast studio in HSR Layout, Bengaluru.",
    summary: "An acoustically treated podcast studio with modular backdrops, flexible seating, and curated props for podcasts and interviews.",
    photo: "studio-pod-01.jpg",
  },
  {
    slug: "shoot-lounge",
    title: "Shoot Lounge",
    description: "Design-led open photo & video shoot area",
    summary: "An open photo and video space with terracotta walls and built-in seating for lookbooks, brand shoots, and workshops.",
    photo: "studio-lounge-01.jpg",
  },
  {
    slug: "fluid-canvas",
    title: "Fluid Canvas",
    description: "One space, six different moods",
    summary: "Rolling modular backdrops, from rich burgundy to classic blue, can be arranged for product shoots, reels, and styled portraits.",
    photo: "studio-fluid-02.jpg",
  },
  {
    slug: "prep-room",
    title: "The Prep Room",
    description: "Makeup, styling & changing room",
    summary: "A dedicated makeup, styling, and changing room with an illuminated vanity mirror for getting ready between takes.",
    photo: "studio-prep-01.jpg",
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

export type AccordionItem = {
  title: string;
  id?: string;
  answer?: readonly (string | readonly string[])[];
};

export const services: AccordionItem[] = [
  { title: "Video Podcasts", answer: ["Record professional video podcasts in our acoustically treated studio with multiple backdrops, multi-camera setups and high-quality audio equipment."] },
  { title: "UGC Ads", answer: ["Create authentic video ads with relatable storytelling, product demonstrations and engaging hooks for performance marketing campaigns."] },
  { title: "Personal Branding Shoots", answer: ["Build your personal brand through professionally shot videos and portraits that showcase your expertise, personality and point of view."] },
  { title: "Photoshoots", answer: ["From professional headshots to creative portraits and brand photography, explore multiple aesthetics with our curated sets, furniture and props."] },
  { title: "Social Media Content", answer: ["Create Instagram Reels, YouTube Shorts, LinkedIn videos and other short-form content across multiple studio setups."] },
  { title: "Founder & Leadership Videos", answer: ["Bring your business vision, entrepreneurial journey and industry perspectives to life through professionally produced leadership videos."] },
  { title: "Meta Ads", answer: ["Produce performance marketing creatives for Facebook and Instagram, experimenting with multiple hooks, formats, backdrops and messaging variations."] },
  { title: "Interviews & Talk Shows", answer: ["Host engaging one-on-one interviews, expert conversations and talk shows in thoughtfully designed, acoustically treated settings."] },
  { title: "Product Shoots", answer: ["Showcase your products through carefully styled photography and videos that highlight their design, features and functionality."] },
  { title: "Fashion & Editorial Shoots", answer: ["Bring fashion collections and creative concepts to life with versatile backdrops, curated furniture and distinctive visual settings."] },
  { title: "Lifestyle Shoots", answer: ["Create relatable, real-life scenarios that showcase your products and services in aesthetically designed everyday settings."] },
  { title: "E-commerce & Catalogue Shoots", answer: ["Capture clean, consistent and detailed product imagery for online marketplaces, e-commerce websites, lookbooks and catalogues."] },
  { title: "Brand Films & Digital Commercials", answer: ["Tell your brand story through compelling visual narratives, thoughtfully designed sets and professional video production."] },
  { title: "Product Launch Videos", answer: ["Introduce new products through engaging reveal videos, feature demonstrations and launch creatives designed to build curiosity and excitement."] },
  { title: "Testimonials & Customer Stories", answer: ["Capture genuine customer experiences, success stories and recommendations that help build trust and credibility for your brand."] },
  { title: "Educational & Explainer Videos", answer: ["Simplify complex topics through engaging tutorials, online courses, training modules and expert-led, talking-to-camera videos."] },
  { title: "Influencer & Brand Collaborations", answer: ["Create branded content, sponsored videos, product reviews and collaborative campaigns with creators and influencers."] },
  { title: "Corporate Communication Videos", answer: ["Produce leadership messages, employee communications, recruitment videos and company updates in professional, office-style settings."] },
];
