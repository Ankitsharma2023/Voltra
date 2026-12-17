/**
 * Post-build prerender: write one static HTML file per route
 * (dist/index.html for "/", dist/<route>/index.html for the rest) containing
 *   - the page's real content, rendered by the SSR bundle (dist-ssr), so the
 *     H1, text and links are in the HTML itself — Google indexes faster, and
 *     Bing / ChatGPT / Perplexity (which mostly don't run JS) see the page;
 *   - that page's <title>, meta description, canonical and social tags;
 *   - structured data: BreadcrumbList, plus FAQPage (product pages) and
 *     BlogPosting (blog posts).
 * The browser then hydrates the markup (src/main.jsx). Vercel serves these
 * files before the SPA rewrite in vercel.json.
 *
 * Run by `npm run build` after the client and SSR builds (see package.json).
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { PAGES, SITE_URL, BRAND } from "../src/constants/seo.js";
import { BLOG_POSTS } from "../src/constants/blogPosts.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");
const { render, PAGE_FAQS } = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);
const template = readFileSync(join(dist, "index.html"), "utf8");

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** JSON for a <script> tag: escape "<" so text can never close the tag. */
const ldJson = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

/** Replace the content="" of the first tag matching `attr="key"`. */
function setTag(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`seo-pages: <meta ${attr}="${key}"> not found in dist/index.html`);
  return html.replace(re, `$1${esc(value)}$2`);
}

/** "18 Jun 2026" → "2026-06-18" */
function isoDate(d) {
  const t = new Date(`${d} UTC`);
  return Number.isNaN(t.getTime()) ? undefined : t.toISOString().slice(0, 10);
}

function write({ path, title, description, crumbs, extraLd = [] }) {
  const url = SITE_URL + (path === "/" ? "/" : path);
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  html = setTag(html, "name", "description", description);
  html = setTag(html, "property", "og:title", title);
  html = setTag(html, "property", "og:description", description);
  html = setTag(html, "property", "og:url", url);
  html = setTag(html, "name", "twitter:title", title);
  html = setTag(html, "name", "twitter:description", description);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);

  const ld = [...extraLd];
  if (crumbs.length) {
    ld.unshift({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: SITE_URL + c.path,
      })),
    });
  }
  if (ld.length) html = html.replace("</head>", `    ${ld.map(ldJson).join("\n    ")}\n  </head>`);

  const body = render(path);
  if (!html.includes('<div id="root"></div>')) throw new Error("seo-pages: empty #root not found in template");
  html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);

  const out = path === "/" ? join(dist, "index.html") : join(dist, path.slice(1), "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}

const faqLd = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

let count = 0;
for (const [path, page] of Object.entries(PAGES)) {
  const faqs = PAGE_FAQS[path];
  write({
    path,
    title: page.title,
    description: page.description,
    crumbs: path === "/" ? [] : [{ name: page.name, path }],
    extraLd: faqs?.length ? [faqLd(faqs)] : [],
  });
  count++;
}

for (const post of BLOG_POSTS) {
  const path = `/blog/${post.slug}`;
  const published = isoDate(post.date);
  const extraLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: SITE_URL + path,
      mainEntityOfPage: SITE_URL + path,
      ...(published && { datePublished: published, dateModified: published }),
      image: `${SITE_URL}/og-image.jpg`,
      author: { "@type": "Organization", name: BRAND, url: SITE_URL + "/" },
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
    },
  ];
  if (post.faqs?.length) extraLd.push(faqLd(post.faqs));
  write({
    path,
    title: post.seoTitle ?? `${post.title} | Voltra`,
    description: post.seoDescription ?? post.excerpt,
    crumbs: [
      { name: "Blog", path: "/blog" },
      { name: post.title, path },
    ],
    extraLd,
  });
  count++;
}

// The SSR bundle is a build tool only — don't ship it.
rmSync(ssrDir, { recursive: true, force: true });
console.log(`seo-pages: prerendered ${count} routes`);
