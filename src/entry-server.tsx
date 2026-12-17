/**
 * Server entry for build-time prerendering (see scripts/seo-pages.mjs).
 * Renders the app for one URL to an HTML string so every route ships with its
 * real content (H1, text, links) in the HTML — readable by Google without
 * running JS, and by Bing / AI crawlers that never run JS.
 */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { HYBRID_PAGE, LITHIUM_PAGE, BESS_PAGE } from "./constants/site";

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
}

// Data the post-build script needs for structured data (FAQPage JSON-LD).
// Exported from here because site.js uses Vite-style extensionless imports
// that plain Node can't load.

export const PAGE_FAQS: Record<string, { q: string; a: string }[]> = {
  "/hybrid-inverters": HYBRID_PAGE.faqs,
  "/lithium-batteries": LITHIUM_PAGE.faqs,
  "/grid-scale-bess": BESS_PAGE.faqs,
};
