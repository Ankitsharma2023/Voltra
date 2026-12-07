/**
 * Post-build: write one static HTML file per route (dist/<route>/index.html)
 * with that page's <title>, meta description, canonical, social tags and a
 * BreadcrumbList baked in.
 *
 * Why: this is a client-rendered SPA, so without this every URL's raw HTML is
 * the home page's (same title, and a canonical pointing at "/"). Google may
 * then treat /hybrid-inverters, /lithium-batteries etc. as duplicates of the
 * home page. Vercel serves these files before the SPA rewrite in vercel.json;
 * the React app still boots normally from each one.
 *
 * Run automatically by `npm run build` (see package.json).
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PAGES, SITE_URL, BRAND } from "../src/constants/seo.js";
import { BLOG_POSTS } from "../src/constants/blogPosts.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Replace the content="" of the first tag matching `attr="key"`. */
function setTag(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`seo-pages: <meta ${attr}="${key}"> not found in dist/index.html`);
  return html.replace(re, `$1${esc(value)}$2`);
}

function render({ path, title, description, crumbs }) {
  const url = SITE_URL + path;
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  html = setTag(html, "name", "description", description);
  html = setTag(html, "property", "og:title", title);
  html = setTag(html, "property", "og:description", description);
  html = setTag(html, "property", "og:url", url);
  html = setTag(html, "name", "twitter:title", title);
  html = setTag(html, "name", "twitter:description", description);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: SITE_URL + c.path,
    })),
  };
  html = html.replace(
    "</head>",
    `    <script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>\n  </head>`
  );

  const out = join(dist, path.replace(/^\//, ""), "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}

let count = 0;
for (const [path, page] of Object.entries(PAGES)) {
  if (path === "/") continue; // dist/index.html already carries the home tags
  render({ path, title: page.title, description: page.description, crumbs: [{ name: page.name, path }] });
  count++;
}
for (const post of BLOG_POSTS) {
  const path = `/blog/${post.slug}`;
  render({
    path,
    title: `${post.title} | ${BRAND}`,
    description: post.excerpt,
    crumbs: [
      { name: "Blog", path: "/blog" },
      { name: post.title, path },
    ],
  });
  count++;
}
console.log(`seo-pages: wrote ${count} route HTML files`);
