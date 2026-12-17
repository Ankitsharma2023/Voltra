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
 *  brand. Keep titles ≤ 60 chars and descriptions ≤ 155 chars (Google truncates beyond).
 * ============================================================================
 */
export const SITE_URL = "https://www.voltra.in";
export const BRAND = "Voltra Energy";

export const PAGES = {
  "/": {
    name: "Home",
    title: "Lithium Battery & Solar Inverter Manufacturer India | Voltra",
    description:
      "Voltra Energy makes LiFePO4 lithium batteries, hybrid solar inverters (3–125 kW) and BESS in India for homes, businesses and industry.",
  },
  "/products": {
    name: "Products",
    title: "Hybrid Inverters, Lithium Batteries & BESS | Voltra",
    description:
      "All Voltra products: VOLT TITAN and NEXA hybrid solar inverters (3–125 kW), LiFePO4 lithium batteries, and VOLT-LINK / VOLT-MAX energy storage.",
  },
  "/hybrid-inverters": {
    name: "Hybrid Inverters",
    title: "Hybrid Solar Inverter Manufacturer India, 3–125 kW | Voltra",
    description:
      "Single- and three-phase hybrid solar inverters from 3 kW to 125 kW. IP54–IP66, up to 98% efficiency, under 10 ms backup. Made in India.",
  },
  "/lithium-batteries": {
    name: "Lithium Batteries",
    title: "LiFePO4 Lithium Battery Manufacturer in India | Voltra",
    description:
      "LiFePO4 lithium batteries for home inverters, solar and business backup. 1.28 to 256 kWh, up to 8,000+ cycles, non-flammable. Made in India.",
  },
  "/grid-scale-bess": {
    name: "Grid-Scale BESS",
    title: "BESS Manufacturer in India: Battery Energy Storage | Voltra",
    description:
      "Battery energy storage systems from 25 kWh cabinets to 20 MWh containers for C&I, utilities and renewables. LFP 314 Ah cells, air or liquid cooled.",
  },
  "/energy-advisor": {
    name: "Energy Advisor",
    title: "Inverter & Battery Size Calculator | Voltra Energy Advisor",
    description:
      "Answer a few questions about your appliances and backup needs to get the right Voltra hybrid inverter and lithium battery size for your home or business.",
  },
  "/about": {
    name: "About",
    title: "About Voltra: Make in India Energy Storage Company",
    description:
      "Voltra Technologies builds lithium batteries, hybrid solar inverters and energy storage systems in India. Our mission, gigafactory and team.",
  },
  "/blog": {
    name: "Blog",
    title: "Solar, Lithium Battery & Inverter Guides | Voltra Blog",
    description:
      "Practical guides on hybrid inverters, lithium battery sizing, IP ratings and BESS for Indian homes and businesses, from the Voltra Energy team.",
  },
  "/contact": {
    name: "Contact",
    title: "Contact Voltra Energy: Sales & Service Support",
    description:
      "Sales: +91 74969 62203. Service: +91 74969 64539. Email info@voltra.in. Orchid Center, Golf Course Road, Sector-53, Gurugram.",
  },
  "/technology": {
    name: "Technology",
    title: "LiFePO4 Cells, BMS & Inverter Technology | Voltra",
    description:
      "How Voltra builds safer, longer-lasting energy storage: LiFePO4 chemistry, smart BMS, hybrid inverter design and quality testing.",
  },
  "/solutions/island-mode": {
    name: "Island Mode",
    title: "Off-Grid Solar & Battery Systems (Island Mode) | Voltra",
    description:
      "Off-grid island-mode power with Voltra lithium batteries and hybrid inverters for sites with no reliable grid supply.",
  },
  "/solutions/hybrid-mode": {
    name: "Hybrid Mode",
    title: "Hybrid Solar + Battery Backup Systems | Voltra",
    description:
      "Hybrid mode combines grid, solar and battery storage for uninterrupted, lower-cost power with Voltra inverters and batteries.",
  },
  "/solutions/microgrid-mode": {
    name: "Microgrid Mode",
    title: "Microgrid Energy Storage Solutions | Voltra",
    description:
      "Microgrid solutions combining solar, battery storage and smart control for campuses, industry and communities.",
  },
};
