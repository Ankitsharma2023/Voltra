import React from "react";
import { useLocation } from "react-router-dom";
import { BLOG_POST_BY_SLUG } from "../constants/blogPosts";

/**
 * Seo — sets the <title>, meta description, canonical URL and social tags for
 * the current route. index.html carries the home-page values as the default
 * (what crawlers see before JS runs); this keeps every other page distinct so
 * Google can show proper titles for the sitelinks under the main result.
 */
const SITE = "https://www.voltra.in";
const BRAND = "Voltra Energy";

type PageSeo = { title: string; description: string };

const PAGES: Record<string, PageSeo> = {
  "/": {
    title: "Voltra Energy – Lithium Battery & Hybrid Solar Inverter Manufacturer in India",
    description:
      "Voltra Energy is a Make in India manufacturer of LiFePO4 lithium batteries, hybrid solar inverters (3–125 kW) and grid-scale BESS for homes, businesses and industry. 10-year warranty.",
  },
  "/products": {
    title: "Our Products – Lithium Batteries, Hybrid Inverters & BESS | Voltra Energy",
    description:
      "Explore the full Voltra range: VOLT TITAN and NEXA hybrid solar inverters (3–125 kW), LiFePO4 home and business batteries, and VOLT LINK / MAX energy storage systems.",
  },
  "/hybrid-inverters": {
    title: "Hybrid Solar Inverters 3 kW to 125 kW – VOLT TITAN & NEXA | Voltra Energy",
    description:
      "Single-phase and three-phase hybrid solar inverters from 3 kW to 125 kW, built for Indian grids and climates. IP65/IP66 rated, dual MPPT, lithium and lead-acid compatible.",
  },
  "/lithium-batteries": {
    title: "LiFePO4 Lithium Batteries for Home & Business | Voltra Energy",
    description:
      "Safe, long-life LiFePO4 lithium batteries from 1.28 KWH to 256 KWH — wall-mounted, stackable and all-in-one backup. Long cycle life, 10-year warranty, made in India.",
  },
  "/grid-scale-bess": {
    title: "Grid-Scale Battery Energy Storage Systems (BESS) | Voltra Energy",
    description:
      "Modular BESS from 25 KWH to 20 MWh for C&I, utilities and renewable developers — liquid and air-cooled cabinets and containers built on LFP 314 Ah cells.",
  },
  "/energy-advisor": {
    title: "Energy Advisor – Find the Right Inverter & Battery Size | Voltra Energy",
    description:
      "Answer a few questions about your load and backup needs and get a recommended Voltra hybrid inverter and lithium battery size for your home or business.",
  },
  "/about": {
    title: "About Voltra – Make in India Energy Storage Company | Voltra Energy",
    description:
      "Voltra Technologies builds lithium batteries, hybrid inverters and energy storage systems in India. Learn about our mission, gigafactory and team.",
  },
  "/blog": {
    title: "Blog – Solar, Battery & Inverter Guides | Voltra Energy",
    description:
      "Practical guides on hybrid inverters, lithium battery sizing, IP ratings and BESS for Indian homes and businesses, from the Voltra Energy team.",
  },
  "/contact": {
    title: "Contact Voltra Energy – Sales & Service Support",
    description:
      "Talk to Voltra Energy. Sales: +91 74969 62203 · Service: +91 74969 64539 · info@voltra.in. 3rd Floor, Orchid Center, Golf Course Road, Sector-53, Gurugram.",
  },
  "/technology": {
    title: "Our Technology – LiFePO4 Cells, BMS & Hybrid Inverters | Voltra Energy",
    description:
      "How Voltra builds safer, longer-lasting energy storage: LiFePO4 chemistry, smart BMS, hybrid inverter design and quality testing.",
  },
  "/solutions/island-mode": {
    title: "Island Mode Energy Solutions | Voltra Energy",
    description: "Off-grid island-mode power with Voltra lithium batteries and hybrid inverters for sites with no reliable grid.",
  },
  "/solutions/hybrid-mode": {
    title: "Hybrid Mode Energy Solutions | Voltra Energy",
    description: "Hybrid mode combines grid, solar and battery storage for uninterrupted, lower-cost power with Voltra systems.",
  },
  "/solutions/microgrid-mode": {
    title: "Microgrid Energy Solutions | Voltra Energy",
    description: "Microgrid solutions that combine solar, storage and smart control for campuses, industry and communities.",
  },
};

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
