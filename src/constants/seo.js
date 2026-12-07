/**
 * ============================================================================
 *  SEO — per-route <title> + meta description (single source of truth)
 * ============================================================================
 *  Used in two places:
 *   1. src/Components/Seo.tsx — updates the tags at runtime on navigation.
 *   2. scripts/seo-pages.mjs  — after `vite build`, writes a static
 *      dist/<route>/index.html per route with these tags baked in, so Google
 *      sees the right title/description/canonical in the raw HTML (before JS).
 *  Plain JS (no imports) so Node can load it without the Vite toolchain.
 *
 *  Titles lead with the search phrase people actually type ("hybrid solar
 *  inverter", "lithium battery", "BESS") + "manufacturer in India", then the
 *  brand. Keep titles ≲ 65 chars and descriptions ≲ 160 chars.
 * ============================================================================
 */
export const SITE_URL = "https://www.voltra.in";
export const BRAND = "Voltra Energy";

export const PAGES = {
  "/": {
    name: "Home",
    title: "Voltra Energy – Lithium Battery & Hybrid Solar Inverter Manufacturer in India",
    description:
      "Voltra Energy is a Make in India manufacturer of LiFePO4 lithium batteries, hybrid solar inverters (3–125 kW) and grid-scale BESS for homes, businesses and industry. 10-year warranty.",
  },
  "/products": {
    name: "Products",
    title: "Solar Inverters, Lithium Batteries & BESS – All Products | Voltra Energy",
    description:
      "Explore the full Voltra range: VOLT TITAN and NEXA hybrid solar inverters (3–125 kW), LiFePO4 lithium batteries for home and business, and VOLT LINK / MAX energy storage systems.",
  },
  "/hybrid-inverters": {
    name: "Hybrid Inverters",
    title: "Hybrid Solar Inverter Manufacturer in India – 3 kW to 125 kW | Voltra",
    description:
      "Hybrid solar inverters from 3 kW to 125 kW — single-phase and three-phase, IP54 to IP66, up to 98% efficiency, <10 ms backup. Made in India for homes, shops and industry.",
  },
  "/lithium-batteries": {
    name: "Lithium Batteries",
    title: "Lithium Battery Manufacturer in India – LiFePO4 for Home & Solar | Voltra",
    description:
      "LiFePO4 lithium batteries for home inverters, solar and business backup — 1.28 KWH to 256 KWH, 8,000+ cycles, non-flammable, IP65. Made in India by Voltra Energy.",
  },
  "/grid-scale-bess": {
    name: "Grid-Scale BESS",
    title: "BESS Manufacturer in India – Battery Energy Storage System | Voltra",
    description:
      "Battery energy storage systems (BESS) from 25 KWH cabinets to MWh-scale containers for C&I, utilities and renewable developers — LFP 314 Ah cells, air and liquid cooling.",
  },
  "/energy-advisor": {
    name: "Energy Advisor",
    title: "Inverter & Battery Size Calculator for Home – Energy Advisor | Voltra",
    description:
      "Answer a few questions about your load and backup needs and get a recommended Voltra hybrid inverter and lithium battery size for your home or business.",
  },
  "/about": {
    name: "About",
    title: "About Voltra – Make in India Energy Storage Company | Voltra Energy",
    description:
      "Voltra Technologies builds lithium batteries, hybrid inverters and energy storage systems in India. Learn about our mission, gigafactory and team.",
  },
  "/blog": {
    name: "Blog",
    title: "Blog – Solar, Battery & Inverter Guides | Voltra Energy",
    description:
      "Practical guides on hybrid inverters, lithium battery sizing, IP ratings and BESS for Indian homes and businesses, from the Voltra Energy team.",
  },
  "/contact": {
    name: "Contact",
    title: "Contact Voltra Energy – Sales & Service Support",
    description:
      "Talk to Voltra Energy. Sales: +91 74969 62203 · Service: +91 74969 64539 · info@voltra.in. 3rd Floor, Orchid Center, Golf Course Road, Sector-53, Gurugram.",
  },
  "/technology": {
    name: "Technology",
    title: "Our Technology – LiFePO4 Cells, BMS & Hybrid Inverters | Voltra Energy",
    description:
      "How Voltra builds safer, longer-lasting energy storage: LiFePO4 chemistry, smart BMS, hybrid inverter design and quality testing.",
  },
  "/solutions/island-mode": {
    name: "Island Mode",
    title: "Off-Grid Solar & Battery Solutions (Island Mode) | Voltra Energy",
    description: "Off-grid island-mode power with Voltra lithium batteries and hybrid inverters for sites with no reliable grid.",
  },
  "/solutions/hybrid-mode": {
    name: "Hybrid Mode",
    title: "Hybrid Solar + Battery Backup Solutions | Voltra Energy",
    description: "Hybrid mode combines grid, solar and battery storage for uninterrupted, lower-cost power with Voltra systems.",
  },
  "/solutions/microgrid-mode": {
    name: "Microgrid Mode",
    title: "Microgrid Energy Storage Solutions | Voltra Energy",
    description: "Microgrid solutions that combine solar, storage and smart control for campuses, industry and communities.",
  },
};
