import React from "react";
import { useLocation } from "react-router-dom";
import { BLOG_POST_BY_SLUG } from "../constants/blogPosts";
import { PAGES as PAGES_DATA, SITE_URL, BRAND } from "../constants/seo";

/**
 * Seo — sets the <title>, meta description, canonical URL and social tags for
 * the current route. index.html carries the home-page values as the default
 * (what crawlers see before JS runs); this keeps every other page distinct so
 * Google can show proper titles for the sitelinks under the main result.
 */
type PageSeo = { title: string; description: string };
const SITE = SITE_URL;
const PAGES = PAGES_DATA as Record<string, PageSeo & { name: string }>;

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function resolve(pathname: string): PageSeo {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (PAGES[path]) return PAGES[path];
  const blog = path.match(/^\/blog\/([^/]+)$/);
  const post = blog ? BLOG_POST_BY_SLUG[blog[1]] : undefined;
  if (post) return { title: `${post.title} | ${BRAND}`, description: post.excerpt };
  return PAGES["/"];
}

export default function Seo() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    const { title, description } = resolve(pathname);
    const url = SITE + (pathname === "/" ? "/" : pathname.replace(/\/+$/, ""));
    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setCanonical(url);
  }, [pathname]);

  return null;
}
