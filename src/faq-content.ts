import faqContent from "../content/faqs.json";
import type { AccordionItem } from "./home-content";

type Faq = AccordionItem & { id: string; answer: readonly (string | readonly string[])[] };
type FaqCategory = { id: string; title: string; items: readonly Faq[] };
type ContentBlock = { _block: string; text?: string; items?: readonly string[] };
type Question = { id: string; title: string; homeOrder?: number; answer: readonly ContentBlock[] };
const categories: readonly { id: string; title: string; items: readonly Question[] }[] = faqContent.categories;

function formatQuestion({ id, title, answer }: Question): Faq {
  return { id, title, answer: answer.map((block) => block._block === "list" ? (block.items ?? []) : (block.text ?? "")) };
}

export const faqCategories: readonly FaqCategory[] = categories.map(({ id, title, items }) => ({
  id, title, items: items.map(formatQuestion),
}));

export const homeFaqs = categories
  .flatMap(({ items }) => items)
  .flatMap((item) => item.homeOrder ? [{ order: item.homeOrder, item }] : [])
  .sort((first, second) => first.order - second.order)
  .map(({ item }) => formatQuestion(item));
