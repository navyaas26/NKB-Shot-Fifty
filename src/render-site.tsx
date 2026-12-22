import { generateHydrationScript, renderToString } from "@solidjs/web";
import { Site } from "./site";

export { adminPage, missingPage, pageSchema, publicPages } from "./search";

export function renderSite(path: string) {
  return renderToString(() => <Site path={path} />);
}

export const hydrationScript = generateHydrationScript();
