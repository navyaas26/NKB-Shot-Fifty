import { generateHydrationScript, renderToString } from "@solidjs/web";
import { Site } from "./site";

export { adminPage, missingPage, publicPages, studioSchema } from "./search";

export function renderSite(path: string) {
  return renderToString(() => <Site path={path} />);
}

export const hydrationScript = generateHydrationScript();
