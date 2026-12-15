import { render } from "@solidjs/web";
import { Home } from "./home";
import { spaces } from "./home-content";
import {
  ContactPage, FaqsPage, MissingPage, PortfolioPage, ServicesPage, SpacePage, TestimonialsPage,
} from "./pages";
import "./style.css";

const root = document.getElementById("app");

if (!root) {
  throw new Error("Missing application root");
}

const path = window.location.pathname.replace(/\/+$/, "") || "/";
const pages = {
  "/": Home,
  "/services": ServicesPage,
  "/faqs": FaqsPage,
  "/contact": ContactPage,
  "/portfolio": PortfolioPage,
  "/testimonials": TestimonialsPage,
} as const;
const titles: Record<string, string> = {
  "/services": "Services", "/faqs": "FAQs", "/contact": "Contact",
  "/portfolio": "Portfolio", "/testimonials": "Testimonials",
};
const spaceIndex = spaces.findIndex((space) => path === `/spaces/${space.slug}`);
const Page = Object.hasOwn(pages, path) ? pages[path as keyof typeof pages] : MissingPage;
const title = spaceIndex >= 0 ? spaces[spaceIndex].title : titles[path];

if (title) document.title = `${title} | NKB Shot Fifty`;

render(() => spaceIndex >= 0 ? <SpacePage index={spaceIndex} /> : <Page />, root);
