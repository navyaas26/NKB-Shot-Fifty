import { FloatingWhatsApp, Home } from "./home";
import { hiddenPaths, spaces } from "./home-content";
import {
  ContactPage, FaqsPage, MissingPage, PortfolioPage, ServicesPage, SpacePage, StudioPolicyPage, TestimonialsPage,
} from "./pages";
import { SitePath } from "./site-location";

const pages = {
  "/": Home,
  "/services": ServicesPage,
  "/faqs": FaqsPage,
  "/contact": ContactPage,
  "/portfolio": PortfolioPage,
  "/testimonials": TestimonialsPage,
  "/studio-policy": StudioPolicyPage,
} as const;

export function Site(props: { path: string }) {
  const path = props.path;
  const spaceIndex = spaces.findIndex((space) => path === `/spaces/${space.slug}`);
  const Page = Object.hasOwn(pages, path) && !hiddenPaths.has(path) ? pages[path as keyof typeof pages] : MissingPage;
  return (
    <SitePath value={path}>
      {spaceIndex >= 0 ? <SpacePage index={spaceIndex} /> : <Page />}
      <FloatingWhatsApp />
    </SitePath>
  );
}
