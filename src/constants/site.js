/**
 * ============================================================================
 *  SITE CONTENT — SINGLE SOURCE OF TRUTH
 * ============================================================================
 *  All copy (headings, paragraphs, product specs, stats, FAQ, footer…) plus the
 *  ROUTES map live here. Components are presentational and read from this file,
 *  so text/route edits happen in one place.
 *
 *  ROUTES preserve the EXISTING app's navigation targets. Per the brief, button
 *  interactions stay the same — e.g. every primary CTA ("Book a Consultation",
 *  "Order Now", "Contact Us") still points at the current contact route, and
 *  product links still point at the current products route.
 * ============================================================================
 */

/** Existing app routes — the only place URLs are hard-coded. */
import { productsByKey } from "./catalog";

export const ROUTES = {
  home: "/",
  products: "/products",
  about: "/about",
  contact: "/contact",
  technology: "/technology",
  hybridInverters: "/hybrid-inverters",
  lithiumBatteries: "/lithium-batteries",
  gridBess: "/grid-scale-bess",
  energyAdvisor: "/energy-advisor",
  blog: "/blog",
  islandMode: "/solutions/island-mode",
  hybridMode: "/solutions/hybrid-mode",
  microgridMode: "/solutions/microgrid-mode",
};

/** Top navigation. `to` values reuse existing routes. */
export const NAV = {
  links: [
    { label: "About", to: ROUTES.about },
    { label: "Hybrid Inverters", to: ROUTES.hybridInverters },
    { label: "Lithium Batteries", to: ROUTES.lithiumBatteries },
    { label: "BESS", to: ROUTES.gridBess },
    { label: "Energy Advisor", to: ROUTES.energyAdvisor },
    { label: "Blog", to: ROUTES.blog },
  ],
  // Same destination as the existing "BOOK A CALL" / "CONTACT US" buttons.
  secondaryCta: { label: "Book a Consultation", to: ROUTES.contact },
  // Same destination as the existing "PRODUCTS" / "View our products".
  primaryCta: { label: "Our Products", to: ROUTES.products },
};

export const HERO = {
  titleLines: ["Hybrid Inverters", "Lithium Batteries"],
  titleAccent: "Built for Bharat",
  subtitle:
    "Hybrid inverters from 3 kW to 125 kW, LiFePO4 batteries from 1.28 kWh to 256 kWh, and BESS up to 20 MWh. Made in India, built to last 25 years.",
  primaryCta: { label: "Explore Products", to: ROUTES.products },
  secondaryCta: { label: "Talk to an Expert", to: ROUTES.contact },
  warranty: ["10-Year Warranty", "25-Year Design Life"],
  warrantyYears: "10",
};

/** Phrases cycled across the moving ticker ribbon under the hero. */
export const MARQUEE_ITEMS = [
  "Hybrid inverters · 3 kW to 125 kW",
  "LiFePO4 batteries · 1.28 kWh to 256 kWh",
  "Energy storage systems · 25 kWh to 20 MWh",
  "25-year design life",
  "10-year warranty",
  "8,000+ cycle life",
  "Proudly Made in India",
];

export const ABOUT = {
  eyebrow: "About Voltra",
  title: "Shaping India's energy future with indigenized hybrid technology.",
  body:
    "Voltra designs and manufactures hybrid inverters, LiFePO4 batteries and energy storage systems in India. From a 1.28 kWh home battery to a 20 MWh grid-scale BESS, every product is built for Indian grids, Indian heat and 25 years of reliable power.",
  cta: { label: "Learn More", to: ROUTES.about },
};

/**
 * ============================================================================
 *  PRODUCT CATALOG — mirrors the product cards in the Figma "Voltra Website"
 *  file (Lithium Batteries + Hybrid Inverters frames). Names, specs and badges
 *  are taken from Figma; each product uses its official render exported from
 *  Figma into /public/voltra/products.
 *  Card shape: { id, brand, name, badge?, capacities, image, specs[],
 *  primaryCta, secondaryCta } (see ProductCard.tsx).
 * ============================================================================
 */
/* ============================================================================
 *  PRODUCTS — sourced from the generated catalog (constants/catalog.js), which
 *  carries the real product names, capacities, descriptions, benefit features
 *  and full specification tables scraped from the reference catalog. These
 *  exports simply group the catalog for the home page and the individual
 *  product pages; the /products catalogue renders the full CATALOG directly.
 * ============================================================================
 */
// Look up a catalog product by category + id, and clone it with a different
// image (used to drop in the clean Figma product renders from /voltra/figma
// without touching the specs/features sourced from the catalog).
const byId = (key, id) => productsByKey(key).find((p) => p.id === id);
const withImg = (p, image) => (p ? { ...p, image } : p);
const invFig = (key, id) => withImg(byId(key, id), `/voltra/figma/inv-${id === "nexa-4kw" ? "nexa" : id}.webp`);
const batFig = (key, id) => withImg(byId(key, id), `/voltra/figma/bat-${id}.webp`);

// Lithium Batteries page range — 10 products in the Figma order, each with its
// own Figma render. Data (specs/features) still comes from the catalog.
// Standard (non-expandable) LVW 16S — 51.2 V / 100 Ah single module. Sits just
// before the expandable "16S Ultra" in ascending order. Reuses the LVW 16S
// Figma render (same physical unit).
const LVW_16S = {
  id: "volt-lvw-16s",
  brand: "VOLT",
  name: "LVW 16S",
  capacities: "5.12 kWh",
  image: "/voltra/products/lvw-16s.webp",
  description:
    "Wall-mounted 51.2 V LiFePO4 battery with 100 Ah / 5.12 kWh of usable storage for home and small-commercial backup.",
  features: [
    { title: "51.2 V · 100 Ah", detail: "5,120 Wh nominal energy" },
    { title: "Fast Charge / Discharge", detail: "100 A discharge, 50 A charge" },
    { title: "Wide DC Range", detail: "41.6 – 57.6 V operating window" },
  ],
  specs: [
    { label: "Nominal voltage", value: "51.2 V" },
    { label: "Nominal capacity", value: "100 Ah" },
    { label: "Nominal energy", value: "5,120 Wh" },
    { label: "DC voltage range", value: "41.6 – 57.6 V" },
    { label: "Max. discharging current", value: "100 A" },
    { label: "Max. charging current", value: "50 A" },
    { label: "Max. charging voltage", value: "58.4 V" },
    { label: "Operating temperature", value: "0 – 50°C" },
  ],
  primaryCta: { label: "Order Now", to: ROUTES.contact },
  secondaryCta: { label: "Full Specification", to: ROUTES.contact },
};

const FUSION_1600_MAX = {
  id: "volt-fusion-1600-max",
  brand: "VOLT",
  name: "FUSION 1600 Max",
  badge: "SOLAR",
  capacities: "1250 VA · 1000 Wh",
  image: "/voltra/figma/bat-volt-fusion-1600-max.webp",
  description: "Off-grid solar all-in-one with an in-built LiFePO4 battery and a built-in solar charger — solar plus grid backup for homes and shops.",
  features: [
    { title: "Built-in Solar Charger", detail: "1000 Wp off-grid solar, MPPT" },
    { title: "Inbuilt LiFePO4", detail: "3,500+ cycle life" },
    { title: "Solar + Grid Backup", detail: "<10 ms changeover" },
  ],
  specs: [
    { label: "Capacity", value: "1250 VA / 1000 W" },
    { label: "Battery", value: "12.8 V LiFePO4, in-built" },
    { label: "Solar input", value: "1000 Wp off-grid" },
    { label: "SPV Voc range", value: "36–60 V" },
    { label: "Max. solar charge current", value: "50 A (MPPT, >95%)" },
    { label: "Output waveform", value: "Pure sine wave, 220 V" },
    { label: "Transfer time", value: "< 10 ms" },
    { label: "Cycle life", value: "> 3,500 @ 80% DoD" },
    { label: "Design life", value: "10+ years" },
    { label: "Operating temperature", value: "0–45°C" },
  ],
  primaryCta: { label: "Order Now", to: ROUTES.contact },
  secondaryCta: { label: "Full Specification", to: ROUTES.contact },
};

const FUSION_3000 = {
  id: "volt-fusion-3000",
  brand: "VOLT",
  name: "FUSION 3000",
  capacities: "2000 VA · 2560 Wh",
  image: "/voltra/figma/bat-volt-fusion-3000.webp",
  description: "Higher-capacity all-in-one power backup with an in-built LiFePO4 battery — no separate battery needed, for homes and offices.",
  features: [
    { title: "Inbuilt LiFePO4", detail: "25.6 V, 3,500+ cycle life" },
    { title: "Fast Transfer", detail: "<10 ms mains to UPS" },
    { title: "Compact", detail: "Single all-in-one unit" },
  ],
  specs: [
    { label: "Capacity", value: "2000 VA / 1680 W" },
    { label: "Battery", value: "25.6 V 100 Ah LiFePO4" },
    { label: "Energy", value: "2560 Wh" },
    { label: "Output waveform", value: "Pure sine wave, 220 V" },
    { label: "UPS mode input", value: "170–265 V" },
    { label: "Wide UPS mode input", value: "90–290 V" },
    { label: "Mains charging current", value: "20 A" },
    { label: "Cycle life", value: "> 3,500 @ 80% DoD" },
    { label: "Design life", value: "10+ years" },
    { label: "Operating temperature", value: "0–45°C" },
  ],
  primaryCta: { label: "Order Now", to: ROUTES.contact },
  secondaryCta: { label: "Full Specification", to: ROUTES.contact },
};

export const RESIDENTIAL_BATTERIES = [
  batFig("wall", "volt-lvw-4s"),
  batFig("wall", "volt-lvw-4s-pro"),
  batFig("wall", "volt-lvw-8s"),
  batFig("wall", "volt-lvw-8s-pro"),
  LVW_16S,
  batFig("wall", "volt-lvw-16s-ip65"),
  batFig("wall", "lv-50"),
  batFig("floor-stack", "volt-lv200"),
  batFig("floor-stack", "volt-lv314"),
  batFig("floor-stack", "volt-lvs"),
  batFig("all-in-one", "volt-fusion-1600"),
  FUSION_1600_MAX,
  FUSION_3000,
].filter(Boolean);

// Hybrid Inverters page range — 15 products in the Figma order (single-phase
// 3→8 kW, then NEXA, then three-phase 8→20 kW, then high-voltage 30→80 kW; legacy list),
// each with its own Figma render.
export const HYBRID_INVERTERS = [
  invFig("single-phase", "volt-3kw1"),
  invFig("single-phase", "volt-5kw1"),
  invFig("single-phase", "volt-6kw1"),
  invFig("single-phase", "volt-8kw1"),
  invFig("single-phase", "nexa-4kw"),
  invFig("three-phase", "volt-8kw3"),
  invFig("three-phase", "volt-10kw3"),
  invFig("three-phase", "volt-12kw3"),
  invFig("three-phase", "volt-15kw3"),
  invFig("three-phase", "volt-20kw3"),
  invFig("three-phase-hv", "volt-30kw3"),
  invFig("three-phase-hv", "volt-40kw3"),
  invFig("three-phase-hv", "volt-50kw3"),
  invFig("three-phase-hv", "volt-60kw3"),
  invFig("three-phase-hv", "volt-80kw3"),
].filter(Boolean);

// ---- Hybrid Inverters page: Titan + Nexa series --------------------------
// Cards reuse the catalog specs + Figma render but are rebranded "VOLT TITAN …"
// / "VOLT NEXA …" with the IP rating (or HV) shown as the corner badge.
// Every three-phase Titan (8–80 kW, LV and HV) shares the same enclosure, so
// they all use the one Titan three-phase render.
const PHASE_LABEL = {
  "single-phase": "Single Phase",
  "three-phase": "Three Phase",
  "three-phase-hv": "Three Phase · High Voltage",
};
const TITAN_3P_IMG = "/voltra/figma/inv-titan-3p.webp";
const titan = (key, id, name, badge) => {
  const p = invFig(key, id);
  if (!p) return null;
  const image = key === "single-phase" ? p.image : TITAN_3P_IMG;
  return { ...p, brand: "VOLT TITAN", name, badge, image, model: PHASE_LABEL[key] };
};

const TITAN_125K3P = {
  id: "volt-125kw3",
  brand: "VOLT TITAN",
  name: "125K3P",
  badge: "HV",
  model: "Three Phase · High Voltage",
  capacities: "125 kW",
  image: "/voltra/figma/inv-titan-hv.webp",
  description: "Flagship C&I three-phase high-voltage hybrid inverter with six MPPTs, 300 A battery charge/discharge and 100% unbalanced output, for large commercial and industrial sites.",
  features: [
    { title: "HV Battery Input", detail: "300–950 V, dual battery ports" },
    { title: "High PV Oversizing", detail: "200% PV, 48 A per MPPT" },
    { title: "Weatherproof", detail: "IP66 & C4 outdoor rated" },
  ],
  specs: [
    { label: "Max. PV array power", value: "250 kWp" },
    { label: "Max. PV input voltage", value: "1000 V" },
    { label: "MPPT voltage range", value: "160–950 V" },
    { label: "No. of MPPTs / strings", value: "6 / 3 per MPPT" },
    { label: "Max. input current / MPPT", value: "48 A" },
    { label: "Battery voltage range", value: "300–950 V" },
    { label: "No. of battery inputs", value: "1 or 2" },
    { label: "Max. charge / discharge current", value: "300 A (150 A × 2)" },
    { label: "Rated output power", value: "125 kW" },
    { label: "Max. apparent power", value: "125 kVA" },
    { label: "Backup peak power", value: "165 kVA @ 10 s" },
    { label: "On/off-grid switching", value: "< 20 ms" },
    { label: "Max. efficiency", value: "98.0%" },
    { label: "European efficiency", value: "97.8%" },
    { label: "Ingress protection", value: "IP66 / C4" },
  ],
  primaryCta: { label: "Order Now", to: ROUTES.contact },
  secondaryCta: { label: "Full Specification", to: ROUTES.contact },
};

export const TITAN_SERIES = {
  eyebrow: "Titan Series",
  title: "VOLT TITAN Series — hybrid inverters from 3 kW to 125 kW.",
  groups: [
    {
      label: "Single Phase · Low Voltage · 3–8 kW",
      products: [
        titan("single-phase", "volt-3kw1", "3K1P", "IP66"),
        titan("single-phase", "volt-5kw1", "5K1P", "IP66"),
        titan("single-phase", "volt-6kw1", "6K1P", "IP66"),
        titan("single-phase", "volt-8kw1", "8K1P", "IP65"),
      ].filter(Boolean),
    },
    {
      label: "Three Phase · Low Voltage · 8–20 kW",
      products: [
        titan("three-phase", "volt-8kw3", "8K3P", "IP65"),
        titan("three-phase", "volt-10kw3", "10K3P", "IP65"),
        titan("three-phase", "volt-12kw3", "12K3P", "IP65"),
        titan("three-phase", "volt-15kw3", "15K3P", "IP65"),
        titan("three-phase", "volt-20kw3", "20K3P", "IP65"),
      ].filter(Boolean),
    },
    {
      label: "Three Phase · High Voltage · 30–125 kW",
      products: [
        titan("three-phase-hv", "volt-30kw3", "30K3P", "HV"),
        titan("three-phase-hv", "volt-40kw3", "40K3P", "HV"),
        titan("three-phase-hv", "volt-50kw3", "50K3P", "HV"),
        titan("three-phase-hv", "volt-60kw3", "60K3P", "HV"),
        titan("three-phase-hv", "volt-80kw3", "80K3P", "HV"),
        TITAN_125K3P,
      ].filter(Boolean),
    },
  ],
};

const NEXA_6K = {
  id: "nexa-6k",
  brand: "VOLT NEXA",
  name: "6K",
  badge: "IP54",
  model: "Single Phase",
  capacities: "7.5 KVA · 6 kW",
  image: "/voltra/figma/inv-nexa.webp",
  description: "IP54 single-phase hybrid inverter in the NEXA series for larger homes and shops, with MPPT solar charging, Wi-Fi monitoring and CT anti-backflow support.",
  features: [
    { title: "Dust & Splash Proof", detail: "IP54 rated" },
    { title: "MPPT Solar Charging", detail: "8,500 W PV, 60–500 V" },
    { title: "Smart Monitoring", detail: "Wi-Fi + CT anti-backflow" },
  ],
  specs: [
    { label: "Active power", value: "6 kW" },
    { label: "Apparent power", value: "7.5 KVA" },
    { label: "Rated power – battery inverter", value: "6,200 W" },
    { label: "Rated power – PV inverter", value: "6,500 W" },
    { label: "Peak power", value: "12,400 VA" },
    { label: "Max. conversion efficiency", value: "98%" },
    { label: "Battery voltage", value: "48 Vdc" },
    { label: "PV max. input power", value: "8,500 W" },
    { label: "MPPT input voltage range", value: "60–500 Vdc" },
    { label: "Max. PV input current", value: "27 A" },
    { label: "Max. charging current", value: "120 A" },
    { label: "Switching time", value: "10 ms (computers) / 20 ms (appliances)" },
    { label: "Protection", value: "IP54" },
    { label: "Dimensions", value: "660 × 508 × 234 mm" },
    { label: "Weight", value: "20.22 kg" },
  ],
  primaryCta: { label: "Order Now", to: ROUTES.contact },
  secondaryCta: { label: "Full Specification", to: ROUTES.contact },
};

const NEXA_10K = {
  id: "nexa-10k",
  brand: "VOLT NEXA",
  name: "10K",
  badge: "IP54",
  model: "Single Phase",
  capacities: "12.5 KVA · 10 kW",
  image: "/voltra/figma/inv-nexa.webp",
  description: "Dual-MPPT IP54 hybrid inverter in the NEXA series for large homes, shops and small offices, with parallel support up to 11 units.",
  features: [
    { title: "Dust & Splash Proof", detail: "IP54 rated" },
    { title: "Dual MPPT", detail: "2 × 7,500 W PV, 90–500 V" },
    { title: "Parallel Ready", detail: "Up to 11 units" },
  ],
  specs: [
    { label: "Active power", value: "10 kW" },
    { label: "Apparent power", value: "12.5 KVA" },
    { label: "Rated power – battery inverter", value: "10,000 W" },
    { label: "Rated power – PV inverter", value: "15,000 W" },
    { label: "Peak power", value: "22,000 VA" },
    { label: "Max. conversion efficiency", value: "98%" },
    { label: "Battery voltage", value: "48 Vdc" },
    { label: "PV max. input power", value: "2 × 7,500 W" },
    { label: "MPPT input voltage range", value: "90–500 Vdc" },
    { label: "Max. PV input current", value: "27 A / 27 A" },
    { label: "Max. charging current", value: "150 A" },
    { label: "Parallel", value: "Up to 11 units" },
    { label: "Protection", value: "IP54" },
    { label: "Dimensions", value: "790 × 525 × 262 mm" },
    { label: "Weight", value: "30.31 kg" },
  ],
  primaryCta: { label: "Order Now", to: ROUTES.contact },
  secondaryCta: { label: "Full Specification", to: ROUTES.contact },
};

const nexa4 = (() => {
  const p = invFig("single-phase", "nexa-4kw");
  return p ? { ...p, brand: "VOLT NEXA", name: "4K1P", badge: "IP54", model: "Single Phase" } : null;
})();

export const NEXA_SERIES = {
  title: "VOLT NEXA Series — IP54 hybrid inverters for Indian homes.",
  products: [nexa4, NEXA_6K, NEXA_10K].filter(Boolean),
};

// Flat list of every hybrid inverter (Titan + Nexa) in ascending kW order — for
// the "Our Products" catalogue, which groups only by family (no sub-sections).
export const ALL_INVERTERS = [
  titan("single-phase", "volt-3kw1", "3K1P", "IP66"),   // 3 kW
  nexa4,                                                 // 4 kW
  titan("single-phase", "volt-5kw1", "5K1P", "IP66"),   // 5 kW
  titan("single-phase", "volt-6kw1", "6K1P", "IP66"),   // 6 kW
  NEXA_6K,                                               // 6 kW
  titan("single-phase", "volt-8kw1", "8K1P", "IP65"),   // 8 kW
  titan("three-phase", "volt-8kw3", "8K3P", "IP65"),    // 8 kW
  NEXA_10K,                                              // 10 kW
  titan("three-phase", "volt-10kw3", "10K3P", "IP65"),  // 10 kW
  titan("three-phase", "volt-12kw3", "12K3P", "IP65"),  // 12 kW
  titan("three-phase", "volt-15kw3", "15K3P", "IP65"),  // 15 kW
  titan("three-phase", "volt-20kw3", "20K3P", "IP65"),  // 20 kW
  titan("three-phase-hv", "volt-30kw3", "30K3P", "HV"), // 30 kW
  titan("three-phase-hv", "volt-40kw3", "40K3P", "HV"), // 40 kW
  titan("three-phase-hv", "volt-50kw3", "50K3P", "HV"), // 50 kW
  titan("three-phase-hv", "volt-60kw3", "60K3P", "HV"), // 60 kW
  titan("three-phase-hv", "volt-80kw3", "80K3P", "HV"), // 80 kW
  TITAN_125K3P,                                          // 125 kW
].filter(Boolean);

// VOLT-MAX — 20-ft liquid-cooled utility-scale ESS container (MAX Leaflet).
const VOLT_MAX = {
  id: "volt-max",
  brand: "VOLT",
  name: "MAX",
  badge: "IP55",
  capacities: "5 – 20 MWh",
  image: "/voltra/products/volt-max.webp",
  description:
    "20-ft liquid-cooled ESS container integrating PACK, EMS, BMS, HVAC and fire safety in one unit. Liquid cooling keeps the cell temperature difference under 3°C for longer battery life and higher efficiency.",
  features: [
    { title: "Better Temperature Control", detail: "Liquid cooling holds cell temp difference < 3°C" },
    { title: "Higher Protection", detail: "IP55 container (IP65 PACK)" },
    { title: "Higher Energy Density", detail: "Liquid-cooled container saves space and cost" },
    { title: "Lower Power Consumption", detail: "Variable-frequency compressor" },
  ],
  specs: [
    { label: "Cell type", value: "LFP 314 Ah prismatic" },
    { label: "PACK", value: "52.24 kWh / 1P52S" },
    { label: "Battery system", value: "5,015 kWh" },
    { label: "Voltage range", value: "1,165 – 1,498 Vdc" },
    { label: "Rated voltage", value: "1,331.2 Vdc" },
    { label: "Rated power", value: "2.5 MW" },
    { label: "Max. power", value: "2.5 MVA" },
    { label: "THDi", value: "≤ 3%" },
    { label: "Nominal voltage (AC)", value: "690 Vac" },
    { label: "Power factor", value: "-1 lagging ~ 1 leading" },
    { label: "Nominal frequency", value: "50 / 60 Hz" },
    { label: "Efficiency", value: "≥ 94%" },
    { label: "Charge / discharge rate", value: "0.5 P" },
    { label: "DoD", value: "95% (25±2°C)" },
    { label: "Cycle life", value: "≥ 8,000 cycles" },
    { label: "Switching time", value: "100 ms" },
    { label: "Connectivity", value: "Ethernet / RS485" },
    { label: "Ingress rating", value: "IP55" },
    { label: "Cooling", value: "Chiller + liquid cooling" },
    { label: "Operating temperature", value: "-25°C ~ 55°C" },
    { label: "Humidity", value: "0 – 95% RH, non-condensing" },
    { label: "Noise", value: "80 dB" },
    { label: "Altitude", value: "≤ 2,000 m (derating above)" },
    { label: "Fire safety", value: "NOVEC1230 / aerosol + water" },
    { label: "Dimensions (W×D×H)", value: "6,058 × 2,550 × 2,896 mm" },
    { label: "Weight", value: "~40,000 kg" },
  ],
  primaryCta: { label: "Order Now", to: ROUTES.contact },
  secondaryCta: { label: "Full Specification", to: ROUTES.contact },
};

const HVS_16S = {
  id: "volt-hvs-16s",
  brand: "VOLT",
  name: "HVS 16S",
  badge: "OPEN RACK",
  capacities: "5.12 kWh / module",
  image: "/voltra/figma/hv-hvs-16s.webp",
  description: "51.2 V · 100 Ah LFP battery module for open-rack high-voltage strings — up to 16 modules in series, paired with VOLT TITAN HV inverters.",
  features: [
    { title: "Scalable", detail: "Up to 16 modules in series" },
    { title: "High Voltage", detail: "System voltage up to 1000 V DC" },
    { title: "Long Life", detail: "6,000+ cycles, 10-year warranty with Voltra BMU" },
  ],
  specs: [
    { label: "Module", value: "51.2 V · 100 Ah LFP" },
    { label: "Module energy", value: "5.12 kWh" },
    { label: "String", value: "Up to 16 in series" },
    { label: "System voltage", value: "Up to 1000 V DC" },
    { label: "Cycle life", value: "6,000+" },
    { label: "Installation", value: "Rack-mounted, open rack" },
    { label: "Warranty", value: "10 years with Voltra BMU" },
  ],
  primaryCta: { label: "Order Now", to: ROUTES.contact },
  secondaryCta: { label: "Full Specification", to: ROUTES.contact },
};

const HVS_16S_PRO = {
  id: "volt-hvs-16s-pro",
  brand: "VOLT",
  name: "HVS 16S Pro",
  badge: "TOWER",
  capacities: "30.72 – 51.2 kWh",
  image: "/voltra/figma/hv-hvs-16s-pro.webp",
  description: "Ready-to-install high-voltage battery tower with BMU and smart BMS — a complete HV system for villas, farms and small C&I sites.",
  features: [
    { title: "Complete System", detail: "Tower with BMU & smart BMS" },
    { title: "Flexible", detail: "6 / 7 / 8 / 10 modules" },
    { title: "Long Life", detail: "6,000+ cycles, 10-year warranty" },
  ],
  specs: [
    { label: "Modules", value: "6 / 7 / 8 / 10" },
    { label: "System energy", value: "30.72 – 51.2 kWh" },
    { label: "Nominal voltage", value: "256 – 512 V" },
    { label: "Max. output power", value: "30.72 – 51.2 kW" },
    { label: "Cell type", value: "100 Ah LFP" },
    { label: "Cycle life", value: "6,000+" },
    { label: "Warranty", value: "10 years" },
  ],
  primaryCta: { label: "Order Now", to: ROUTES.contact },
  secondaryCta: { label: "Full Specification", to: ROUTES.contact },
};

const LINK_261 = {
  id: "volt-link-261",
  brand: "VOLT",
  name: "LINK 261",
  badge: "IP55",
  capacities: "261 kWh",
  image: "/voltra/figma/hv-link-261.webp",
  description: "All-in-one liquid-cooled ESS cabinet with pack-level liquid cooling that holds cell temperature difference within 3°C — 125 kW / 261 kWh on a 1.4 m² footprint.",
  features: [
    { title: "Compact", detail: "1.4 m² footprint, fast installation" },
    { title: "Long Cycle Life", detail: "Over 8,000 cycles" },
    { title: "Ultimate Safety", detail: "In-PACK fire warning with aerosol protection" },
  ],
  specs: [
    { label: "Cell type", value: "LFP 314 Ah" },
    { label: "System configuration", value: "261 kWh / 1P260S" },
    { label: "Rated DC voltage", value: "832 V" },
    { label: "DC voltage range", value: "728 ~ 936 V" },
    { label: "Rated output power", value: "125 kW" },
    { label: "Rated AC voltage", value: "400 V, 3W+N+PE" },
    { label: "Max. round-trip efficiency", value: "89%" },
    { label: "Cycle life", value: "≥ 8,000" },
    { label: "Cooling", value: "Liquid + forced air" },
    { label: "Ingress rating", value: "IP55, C4 anticorrosion" },
    { label: "Dimensions (W×D×H)", value: "1,050 × 1,350 × 2,400 mm" },
    { label: "Weight", value: "2,600 kg" },
  ],
  primaryCta: { label: "Order Now", to: ROUTES.contact },
  secondaryCta: { label: "Full Specification", to: ROUTES.contact },
};

const HVC = withImg(productsByKey("hv-rack")[0], "/voltra/figma/home-hv-2.webp"); // VOLT-HVC rack
const LINK = withImg(productsByKey("containerized")[0], "/voltra/figma/home-hv-1.webp"); // VOLT-LINK cabinet
const LINK_AIR = withImg(productsByKey("containerized")[1], "/voltra/figma/home-hv-3.webp"); // VOLT-LINK AIR

// Full ESS range — BESS page and the /products catalogue.
export const HIGH_VOLTAGE_PRODUCTS = {
  title: "Energy Storage Systems · 25 kWh to 20 MWh",
  subtitle: "Modular storage for C&I and utility projects.",
  products: [HVC, HVS_16S, HVS_16S_PRO, LINK, LINK_AIR, LINK_261, VOLT_MAX].filter(Boolean),
};

// Home page shows a shorter highlight row of the same range.
export const HOME_HIGH_VOLTAGE_PRODUCTS = {
  ...HIGH_VOLTAGE_PRODUCTS,
  products: [HVC, LINK, LINK_AIR, VOLT_MAX].filter(Boolean),
};

export const BATTERY_SOLUTIONS = {
  title: "LiFePO4 Lithium Batteries for Home & Business",
  products: [
    batFig("floor-stack", "volt-lv314"),
    batFig("floor-stack", "volt-lv200"),
    batFig("wall", "volt-lvw-16s-ip65"),
  ].filter(Boolean),
};

export const INVERTER_SOLUTIONS = {
  title: "Hybrid Inverters · 3 kW to 125 kW",
  subtitle: "Single-phase to three-phase, homes to factories.",
  products: [
    titan("single-phase", "volt-5kw1", "5K1P", "IP66"),
    NEXA_10K,
    TITAN_125K3P,
  ].filter(Boolean),
};

export const OFFERINGS = {
  eyebrow: "Our offerings",
  title: "Storage that scales — from one home to a national grid.",
  // Tabs switch the featured card. Batteries copy is from the design; the
  // others are parallel placeholders — edit freely.
  tabs: [
    {
      id: "inverters",
      label: "Inverters",
      title: "Hybrid Inverters",
      body:
        "Single- and three-phase hybrid inverters with seamless grid, solar and generator switching for homes and C&I sites.",
    },
    {
      id: "batteries",
      label: "Batteries",
      title: "Lithium-ion Batteries",
      body:
        "Safe LFP wall-mount and stackable batteries from 1.25 kWh — 8,000+ cycles, 15-year design life, smart BMS.",
    },
    {
      id: "grids",
      label: "Grids",
      title: "Grid-Scale BESS",
      body:
        "Containerized megawatt-hour systems for utility renewable integration, peak shaving and firm-power delivery.",
    },
  ],
};

export const WHY_VOLTRA = {
  eyebrow: "Why Voltra",
  title: "Engineered for performance, built for India's climate.",
  features: [
    {
      id: "safety",
      title: "Safety-first LFP",
      body:
        "Lithium Iron Phosphate chemistry with multi-layer BMS, NOVEC1230 fire protection and IP55/65 ratings.",
    },
    {
      id: "efficiency",
      title: "94% Round-Trip Efficiency",
      body:
        "Optimized cell-to-pack design delivers industry-leading round-trip efficiency with 95% depth of discharge.",
    },
    {
      id: "cycles",
      title: "8,000+ Cycles",
      body:
        "15-year design lifespan keeps your investment producing decades into the future.",
    },
    {
      id: "gridReady",
      title: "Grid-Ready",
      body:
        "Compatible with 20+ inverter brands. From residential solar to utility renewable integration.",
    },
    {
      id: "madeInIndia",
      title: "Made in India",
      body:
        "Indigenized manufacturing at our Bahadurgarh gigafactory — AI-driven QC and robotic assembly.",
    },
    {
      id: "smartOandM",
      title: "Smart O&M",
      body:
        "Cloud and app-based monitoring, predictive diagnostics and remote service across every install.",
    },
  ],
};

export const MISSION = {
  titleLead: "Powering India's net-zero transition.",
  titleRest:
    " Voltra exists to make clean, reliable and affordable energy a default — not a privilege — for every Indian home, business and grid.",
  stats: [
    { value: "3.2 M T", label: "CO₂ avoided / GWh deployed" },
    { value: "10,000+", label: "Homes powered by 2027" },
    { value: "1,200+", label: "Direct jobs at full ramp" },
    { value: "500 GW", label: "India's 2030 renewables target" },
  ],
  cta: { label: "Our Story", to: ROUTES.about },
};

export const FAQ_CTA = {
  title: "Let's power a better tomorrow, together.",
  body: "Join the Voltra network of installers, distributors and EPC partners.",
  cta: { label: "Contact Us", to: ROUTES.contact },
  items: [
    {
      q: "What is a Battery Energy Storage System (BESS)?",
      a: "A Battery Energy Storage System (BESS) stores energy for later use — capturing power when it is cheap or abundant (e.g. from rooftop solar) and delivering it during peak demand or outages.",
    },
    {
      q: "How does a BESS work?",
      a: "A BESS converts electrical energy into chemical energy stored in battery cells, then converts it back to electricity on demand. A power conversion system and smart controls manage charge and discharge cycles.",
    },
    {
      q: "What are the benefits of using a BESS?",
      a: "Lower energy bills, backup during outages, grid stability, peak-demand reduction, higher renewable self-consumption and a smaller carbon footprint.",
    },
    {
      q: "What types of batteries are used in a BESS?",
      a: "Voltra uses Lithium Iron Phosphate (LFP) chemistry for its safety, long cycle life and thermal stability in India's climate.",
    },
    {
      q: "How long does a typical BESS last?",
      a: "Voltra systems are engineered for 8,000+ cycles and a 15–20 year design life with low degradation.",
    },
  ],
};

export const GIGAFACTORY = {
  eyebrow: "The Voltra Gigafactory",
  title: ["Intelligent manufacturing.", "Uncompromising quality."],
  body:
    "Robotic assembly, in-house cell grading and full traceability — every Voltra battery and inverter is built with the discipline of a world-class production system.",
  cta: { label: "Explore more", to: ROUTES.technology },
};

/**
 * ============================================================================
 *  ABOUT PAGE (Figma frame "About", node 1:612)
 * ============================================================================
 */
export const ABOUT_PAGE = {
  hero: {
    eyebrow: "About Voltra",
    title: "Energy reliability, made in India",
    body:
      "From homes and shops to factories and solar farms, Voltra delivers complete energy storage: 3–125 kW inverters, 1.28–256 kWh batteries and 25 kWh–20 MWh BESS, all backed by a 10-year warranty.",
    cta: { label: "Learn More", to: ROUTES.products },
  },
  stats: [
    { value: "15+", label: "States across India" },
    { value: "8,000+", label: "Cycle life @ 25°C" },
    { value: "20 MWh", label: "Max BESS capacity" },
    { value: "25 yrs", label: "Design life" },
  ],
  mission: {
    eyebrow: "Our mission",
    title: "India's most advanced lithium battery",
    body:
      "Voltra Energy is an Indian Battery Energy Storage System company at the intersection of advanced technology and renewable energy infrastructure. Headquartered in Gurugram and manufacturing in Bahadurgarh, Haryana, we build indigenized storage solutions for a rapidly electrifying India.",
  },
  serve: {
    eyebrow: "Who we serve",
    title: "Three verticals. One mission.",
    // Stepper: each vertical has a label + featured image + description.
    // `imageKey` maps to assets in the WhoWeServe component.
    verticals: [
      {
        id: "residential",
        label: "Residential",
        imageKey: "residential",
        description: "Homes, villas and housing societies going solar with reliable backup.",
      },
      {
        id: "commercial",
        label: "Commercial & Industrial",
        imageKey: "commercial",
        description: "Factories, warehouses, farms, SMEs and commercial properties.",
      },
      {
        id: "utility",
        label: "Utility / Grid-Scale",
        imageKey: "utility",
        description: "Grid operators and IPPs firming renewables at megawatt-hour scale.",
      },
    ],
  },
};

/**
 * ============================================================================
 *  HYBRID INVERTERS PAGE (Figma frame "Hybrid Inverters", node 1:977)
 * ============================================================================
 */
export const HYBRID_PAGE = {
  hero: {
    eyebrow: "Hybrid Inverters",
    title: "Hybrid solar inverters — solar, battery and grid in one box.",
    subtitle:
      "Voltra hybrid inverters intelligently route power between your solar panels, Li-ion battery and the grid — 24×7.",
  },
  why: {
    eyebrow: "Why Voltra Hybrid",
    title: "Built for Indian grids and Indian climates.",
    body:
      "Voltra hybrid inverters run solar, battery and grid together, from 3 kW homes to 125 kW commercial sites. Sealed up to IP66, they handle heat, dust and voltage swings, and switch to backup in under 10 ms.",
    chips: [
      { label: "3 kW – 125 kW", active: true },
      { label: "Single & three-phase" },
      { label: "IP54 – IP66" },
      { label: "Up to 98% efficiency" },
      { label: "<10 ms switchover" },
      { label: "On-grid + Off-grid" },
      { label: "App monitoring" },
      { label: "25-year design life" },
    ],
  },
  range: {
    eyebrow: "Product range",
    title: "Sized for every load.",
    products: HYBRID_INVERTERS,
  },
  features: {
    title: "Engineered for the way India uses energy.",
    subtitle:
      "Every Voltra hybrid inverter is designed around India's grid realities — from voltage swings to monsoon heat — so your power stays clean, safe and always on.",
    // `icon` maps to the exact Figma feature icons in DarkFeatures (node 1:1265).
    items: [
      { icon: "guarantee", title: "Solar-First", body: "Smart MPPTs maximize PV harvest across partial shade & monsoon clouds." },
      { icon: "document", title: "Seamless Backup", body: "Sub-10 ms transfer keeps lights and appliances running through grid outages." },
      { icon: "pin", title: "Peak Shaving", body: "Time-of-day algorithms cut commercial demand charges automatically." },
      { icon: "badge-24h", title: "Cloud + App", body: "Live monitoring, alerts and remote firmware updates from the Voltra app." },
      { icon: "calendar", title: "98% Efficiency", body: "European-design topology delivers premium round-trip efficiency." },
      { icon: "chat", title: "Grid-Code Compliant", body: "CEA / IEC 61727 / 62116 certified for safe grid interconnection in India." },
    ],
  },
  // Visible Q&A aimed at what people type into Google ("best hybrid inverter
  // for home", "which inverter size do I need"...). Facts here must match the
  // product data above — keep them in sync when specs change.
  faqs: [
    {
      q: "What is a hybrid solar inverter?",
      a: "A hybrid solar inverter runs your solar panels, battery and grid connection from one unit. It uses solar power first, stores the extra in your battery, and draws from the grid only when needed. If the grid fails, a Voltra hybrid inverter switches to battery backup in under 10 ms, so lights, computers and appliances keep running.",
    },
    {
      q: "What size hybrid inverter do I need for my home?",
      a: "It depends on your running load and your electricity connection. Homes on a single-phase supply usually choose between 3 kW and 8 kW (VOLT TITAN 3K1P–8K1P or VOLT NEXA 4K1P, 6K and 10K). Larger homes, offices and shops on a three-phase supply use 8 kW to 20 kW three-phase models, and commercial or industrial sites use the 30 kW to 125 kW high-voltage range. Our free Energy Advisor recommends a size from your appliances.",
    },
    {
      q: "Should I choose a single-phase or three-phase hybrid inverter?",
      a: "Match the inverter to your electricity connection. If your meter is single-phase, pick a single-phase model; if you have a three-phase connection (common with multiple ACs, lifts or motors), pick a three-phase model so the load stays balanced across all phases.",
    },
    {
      q: "Which batteries work with Voltra hybrid inverters?",
      a: "Voltra hybrid inverters are designed for lithium-ion batteries, including Voltra LiFePO4 batteries, and the single-phase TITAN models also support lead-acid batteries. Pairing with a Voltra lithium battery gives you app monitoring of the whole system in one place.",
    },
    {
      q: "Can a Voltra hybrid inverter be installed outdoors?",
      a: "Yes — the VOLT TITAN series is rated IP65 to IP66, sealed against dust and heavy rain, so it can be mounted outdoors. The VOLT NEXA series is IP54 and suits indoor or sheltered locations.",
    },
    {
      q: "Are Voltra hybrid inverters made in India?",
      a: "Yes. Voltra hybrid inverters are engineered and built in India for Indian grid conditions — voltage swings, heat and dust — and are designed to CEA / IEC 61727 / IEC 62116 grid-connection requirements.",
    },
  ],
};

/**
 * ============================================================================
 *  LITHIUM BATTERIES PAGE (Figma frame "Lithium Batteries", node 1:1364)
 * ============================================================================
 */
export const LITHIUM_PAGE = {
  hero: {
    eyebrow: "Li-ion Batteries",
    title: "LiFePO4 lithium batteries — safe, long-life storage for every Indian home and business.",
    subtitle:
      "From 1.28 kWh wall-mount units to 256 kWh stackable towers — Voltra Li-ion batteries store solar by day and power your loads by night.",
  },
  why: {
    eyebrow: "Why LFP",
    title: "The safest Li-ion chemistry, engineered for India.",
    body:
      "Voltra LiFePO4 batteries are non-flammable, heat-stable and rated for 8,000+ cycles. Scale from a 1.28 kWh home unit to 256 kWh by connecting up to 16 batteries in parallel.",
    chips: [
      { label: "Non-flammable" },
      { label: "12.8 – 51.2 V" },
      { label: "1.28 – 256 kWh", active: true },
      { label: "8,000+ cycles" },
      { label: "97%+ efficiency" },
      { label: "IP65" },
      { label: "Stackable" },
      { label: "App monitoring" },
    ],
  },
  range: {
    eyebrow: "Product range",
    title: "Modular capacity from 1.28 kWh to 256 kWh.",
    products: RESIDENTIAL_BATTERIES,
  },
  features: {
    title: "Designed for safety. Built to last.",
    subtitle:
      "Every Voltra battery pairs LFP chemistry with a multi-layer BMS and rugged enclosures — engineered to run safely for 15+ years in India's climate.",
    items: [
      { icon: "flame", title: "Non-flammable LFP", body: "Lithium Iron Phosphate stays thermally stable — no thermal runaway, even in Indian heat." },
      { icon: "battery-charging", title: "8,000+ Cycles", body: "A 15-year design life with 8,000+ deep cycles at 25°C." },
      { icon: "cpu", title: "Smart BMS", body: "Multi-layer BMS balances every cell and guards against over/under-voltage." },
      { icon: "layers", title: "Stackable", body: "Modular towers scale from 2.5 kWh to 40 kWh as your needs grow." },
      { icon: "cloud", title: "Cloud + App", body: "Live monitoring, alerts and remote firmware updates from the Voltra app." },
      { icon: "badge-check", title: "Certified Safe", body: "IEC 62619 / UL 1973 tested with IP65 outdoor-rated enclosures." },
    ],
  },
  faqs: [
    {
      q: "What is a LiFePO4 lithium battery?",
      a: "LiFePO4 (lithium iron phosphate, or LFP) is the safest lithium-ion chemistry. It is non-flammable and thermally stable even in Indian summers, and Voltra LiFePO4 batteries are rated for 3,500 to 8,000+ charge cycles depending on the model — far longer than lead-acid batteries.",
    },
    {
      q: "Is a lithium battery better than a lead-acid inverter battery?",
      a: "For most homes and businesses, yes. A LiFePO4 battery lasts many times more cycles, gives you nearly double the usable capacity, charges faster and needs no water top-ups or maintenance. It costs more upfront but usually works out cheaper over its life.",
    },
    {
      q: "Which lithium battery capacity do I need for my home or solar system?",
      a: "Work out the load you want to back up and for how many hours. Voltra batteries start at 1.28 kWh and scale to 256 kWh by connecting up to 16 batteries in parallel, so you can start small and add capacity later. Our Energy Advisor and inverter & battery sizing guide walk you through it.",
    },
    {
      q: "How long does a Voltra lithium battery last?",
      a: "It depends on the model: Voltra LiFePO4 batteries are rated from 3,500 cycles (compact home units) to 8,000+ cycles (VOLT-LV314 and larger systems), with up to a 15-year design life — many years of daily solar charging and discharging.",
    },
    {
      q: "Are Voltra lithium batteries safe for Indian homes?",
      a: "Yes. LFP chemistry does not go into thermal runaway, every pack has a multi-layer BMS that protects each cell, and the batteries are tested to IEC 62619 / UL 1973 with IP65-rated enclosures.",
    },
    {
      q: "Can I use a Voltra lithium battery with a solar inverter?",
      a: "Yes. Voltra batteries are built for solar storage and pair directly with Voltra hybrid inverters, storing solar power by day and running your loads at night or during power cuts.",
    },
  ],
};

/**
 * ============================================================================
 *  GRID-SCALE BESS PAGE (Figma frame "Grid-Scale BESS", node 1:1751)
 * ============================================================================
 */
export const BESS_PAGE = {
  hero: {
    eyebrow: "Grid-Scale BESS",
    title: "Battery energy storage systems (BESS) the Indian grid can rely on.",
    subtitle:
      "Voltra BESS platforms deliver dispatchable energy for IPPs, DISCOMs, industrial parks and renewable developers — built on the safest LFP chemistry and engineered in India.",
  },
  why: {
    eyebrow: "VOLT-LINK platform",
    title: "25 kWh to 5 MWh: one modular platform.",
    body:
      "Volt-Link brings LFP batteries, PCS, BMS, EMS, cooling and fire safety into one cabinet. Start small, add cabinets as you grow, and run C&I or utility projects up to 5 MWh.",
    chips: [
      { label: "25 kWh – 5 MWh", active: true },
      { label: "LFP 314 Ah cells" },
      { label: "8,000+ cycles" },
      { label: "Air & liquid cooling" },
      { label: "IP55" },
      { label: "Built-in fire safety" },
      { label: "94% efficiency" },
      { label: "Smart EMS" },
    ],
  },
  features: {
    title: "From frequency regulation to renewable firming.",
    subtitle:
      "One platform covers the full stack of grid services — so utilities and developers can stack revenue while keeping the network stable.",
    items: [
      { icon: "gauge", title: "Frequency Regulation", body: "Millisecond response injects or absorbs power to hold grid frequency within band." },
      { icon: "sun", title: "Renewable Firming", body: "Smooths solar and wind ramps so intermittent generation becomes dispatchable." },
      { icon: "trending-down", title: "Peak Shaving", body: "Shifts energy from off-peak to peak, cutting demand charges and network stress." },
      { icon: "zap", title: "Black Start", body: "Restarts a de-energised grid or micro-grid without external power." },
      { icon: "cloud", title: "Cloud SCADA", body: "Remote dispatch, telemetry and analytics with utility-grade cybersecurity." },
      { icon: "shield-check", title: "Grid-Code Compliant", body: "CEA / IEC 62933 certified for safe interconnection at substation scale." },
    ],
  },
  faqs: [
    {
      q: "What is a battery energy storage system (BESS)?",
      a: "A BESS stores electricity in large battery banks and releases it when needed. A complete system combines LFP batteries with a power conversion system (PCS), battery management (BMS), energy management (EMS), cooling and fire safety — which Voltra integrates into one cabinet or container.",
    },
    {
      q: "What sizes of BESS does Voltra make?",
      a: "Voltra BESS starts with 25 kWh cabinets and scales to MWh-scale containers by adding units, covering commercial & industrial sites, utilities and renewable developers on one modular platform.",
    },
    {
      q: "Can a BESS replace a diesel generator?",
      a: "In many cases, yes. A BESS takes over instantly with no fuel, noise or emissions, can be charged from solar, and has far lower running costs. Read our BESS vs diesel generator guide for a full comparison.",
    },
    {
      q: "What is a BESS used for?",
      a: "Common uses are peak shaving to cut demand charges, firming solar and wind output, frequency regulation, backup power and black start for grids and micro-grids.",
    },
    {
      q: "Air-cooled or liquid-cooled BESS — which is better?",
      a: "Both work well; Voltra offers air- and liquid-cooled systems on LFP 314 Ah cells. Liquid cooling keeps cell temperatures more even (under 3°C difference) for longer life in large containers, while air cooling suits smaller cabinet installations.",
    },
  ],
};

/**
 * ============================================================================
 *  BLOG PAGE (Figma frame "Blog", node 1:815)
 * ============================================================================
 *  Figma copy was placeholder home-improvement text; replaced with Voltra-
 *  relevant posts. Dates are static strings (no runtime clock).
 */
export const BLOG_PAGE = {
  hero: {
    eyebrow: "Voltra Blog",
    title: "Storage, solar & the Indian energy transition.",
    subtitle:
      "Field notes, technical deep-dives and economic analyses from the team building India's battery infrastructure.",
    cta: { label: "Learn More", to: ROUTES.blog },
  },
  featured: {
    eyebrow: "Featured · Inverters",
    title: "IP21 vs IP65 vs IP66 — Which Inverter Protection Rating Does Your Home Actually Need?",
    body:
      "That little IP code on the spec sheet decides whether your inverter survives five monsoons or fails in the first one. Here's what IP21, IP65 and IP66 really mean for Indian conditions.",
    cta: { label: "Read article", to: "/blog/inverter-ip-rating-ip21-ip65-ip66" },
  },
  list: {
    title: "Explore Insights in Our Blog",
    subtitle: "Field notes and deep-dives on storage, solar and the grid. Explore, learn and get inspired.",
    cta: { label: "View More", to: ROUTES.blog },
    posts: [
      {
        id: "post-sizing",
        slug: "inverter-battery-sizing-guide",
        imageKey: "thumb1",
        date: "02 Jun 2026",
        title: "Inverter and Battery Sizing Guide — Choosing the Right kW and kWh",
        excerpt:
          "The most common mistake in backup power planning isn't the brand — it's the size. Here's the actual math to size a hybrid inverter and battery with confidence.",
        tags: ["Sizing", "Residential", "How-to"],
      },
      {
        id: "post-bess-dg",
        slug: "bess-vs-diesel-generator",
        imageKey: "thumb2",
        date: "20 May 2026",
        title: "BESS as an Alternative to Diesel Generators — Why Businesses Are Switching",
        excerpt:
          "Rising diesel prices, tighter pollution norms and cheaper lithium storage have made battery storage a genuinely competitive alternative to the diesel generator.",
        tags: ["BESS", "Commercial", "Economics"],
      },
      {
        id: "post-himachal",
        slug: "bess-himachal-grid-case-study",
        imageKey: "thumb3",
        date: "06 May 2026",
        title: "BESS Powering Himachal's Grids — A Case Study in Hilly-Terrain Resilience",
        excerpt:
          "Hilly terrain, dispersed populations and seasonal grid stress make Himachal an ideal candidate for storage. A look at a 700kW / 1,254KWH Voltra deployment.",
        tags: ["BESS", "Grid", "Case Study"],
      },
      {
        id: "post-lithium-vs-lead",
        slug: "lithium-vs-lead-acid-batteries",
        imageKey: "thumb1",
        date: "24 Jul 2026",
        title: "Lithium (LiFePO₄) vs Lead-Acid Batteries — Which Should Power Your Inverter?",
        excerpt:
          "LiFePO₄ delivers 8–12× longer cycle life, nearly double the usable capacity, faster charging and zero maintenance vs lead-acid — where the difference matters for your money.",
        tags: ["Batteries", "LFP", "How-to"],
      },
      {
        id: "post-ongrid-offgrid-hybrid",
        slug: "on-grid-vs-off-grid-vs-hybrid-inverter",
        imageKey: "thumb2",
        date: "18 Jul 2026",
        title: "On-Grid vs Off-Grid vs Hybrid Inverter — Which One Do You Actually Need?",
        excerpt:
          "\"Solar inverter\" is really three different products. What separates on-grid, off-grid and hybrid — and why hybrid is the default for most Indian homes and businesses.",
        tags: ["Inverters", "Hybrid", "How-to"],
      },
    ],
  },
};

export const FOOTER = {
  company: "Voltra Technologies Pvt. Ltd.",
  tagline: "The Future of Energy",
  address: ["3rd Floor, Orchid Center", "Golf Course Road", "Sector-53", "Gurugram, India"],
  phones: [
    { label: "Service Support", number: "+91 74969 64539" },
    { label: "Sales Support", number: "+91 74969 62203" },
  ],
  email: "info@voltra.in",
  columns: [
    {
      title: "HOME",
      links: [
        { label: "About Voltra", to: ROUTES.about },
        { label: "Our Products", to: ROUTES.products },
        { label: "Common Queries", to: ROUTES.contact },
      ],
    },
    {
      title: "PRODUCTS",
      links: [
        { label: "Inverters", to: ROUTES.hybridInverters },
        { label: "Batteries", to: ROUTES.lithiumBatteries },
        { label: "BESS", to: ROUTES.gridBess },
      ],
    },
    {
      title: "TECHNOLOGY",
      links: [{ label: "Blog", to: ROUTES.blog }],
    },
  ],
  copyright: "© 2026 Voltra Technologies Pvt. Ltd. All rights reserved.",
};

/**
 * Energy Advisor page (Figma frame "Energy Advisor", node 62:331).
 *
 * Three tools on one page: a guided system configurator, a live load
 * calculator, and a product spec hub. Only copy + data live here; all the
 * arithmetic is done in the components so the numbers stay honest.
 */
export const ENERGY_ADVISOR = {
  hero: {
    eyebrow: "Energy Advisor",
    title: "Build Your Perfect Energy System",
    subtitle:
      "A smart configurator, live load calculator and full product hub — all in one place.",
    cta: { label: "Run Simulation", to: "#configurator" },
  },

  /** Step-by-step configurator. Each step renders one or more choice groups. */
  configurator: {
    steps: [
      {
        title: "Tell us about the site",
        groups: [
          {
            id: "use",
            label: "Specify Use",
            layout: "grid",
            options: [
              { value: "home", label: "Home/Apartment" },
              { value: "shop", label: "Shop/Office" },
              { value: "factory", label: "Factory / Industrial" },
              { value: "epc", label: "Solar Developer / EPC" },
            ],
          },
          {
            id: "rooms",
            label: "Number of Rooms",
            layout: "pills",
            options: [2, 3, 4, 5, 6, 7, 8].map((n) => ({
              value: String(n),
              label: String(n),
            })),
          },
          {
            id: "backup",
            label: "Back Up Needed",
            layout: "row",
            options: [
              { value: "1", label: "1 Hr" },
              { value: "2", label: "2 Hr" },
              { value: "3", label: "3 Hr" },
              { value: "4", label: "4 Hr" },
            ],
          },
          {
            id: "bill",
            label: "Monthly electricity bill",
            layout: "row",
            options: [
              { value: "1000", label: "<1K" },
              { value: "1500", label: "1K-2K" },
              { value: "2500", label: "2K-3K" },
              { value: "3500", label: "3K-4K" },
            ],
          },
        ],
      },
      {
        title: "What do you already have?",
        groups: [
          {
            id: "solar",
            label: "Existing Solar",
            layout: "row",
            options: [
              { value: "none", label: "None" },
              { value: "1-3", label: "1-3 kW" },
              { value: "3-5", label: "3-5 kW" },
              { value: "5+", label: "5 kW+" },
            ],
          },
          {
            id: "grid",
            label: "Grid Reliability",
            layout: "row",
            options: [
              { value: "stable", label: "Stable" },
              { value: "occasional", label: "Occasional cuts" },
              { value: "frequent", label: "Frequent cuts" },
              { value: "offgrid", label: "Off-grid" },
            ],
          },
          {
            id: "priority",
            label: "What matters most?",
            layout: "grid",
            options: [
              { value: "savings", label: "Lower my bill" },
              { value: "backup", label: "Never lose power" },
              { value: "green", label: "Go fully green" },
              { value: "scale", label: "Room to expand" },
            ],
          },
        ],
      },
      {
        title: "Your recommended system",
        groups: [],
      },
    ],
  },

  calculator: {
    eyebrow: "DIY Tool",
    title: "Live Load Calculator",
    subtitle:
      "Know exactly what size system you need. Add your appliances manually.",
    columns: ["Appliance", "Watts", "Qty", "Hrs/day"],
    /** Starting rows — mirrors the Figma mock. */
    defaultRows: [
      { name: "LED Bulb", watts: 70, qty: 4, hours: 8 },
      { name: "Ceiling Fan", watts: 75, qty: 4, hours: 10 },
      { name: "Refrigerator", watts: 200, qty: 1, hours: 24 },
      { name: "Television", watts: 120, qty: 1, hours: 5 },
    ],
    /** Picker for the "add appliance" control. */
    presets: [
      { name: "LED Bulb", watts: 70, qty: 1, hours: 8 },
      { name: "Ceiling Fan", watts: 75, qty: 1, hours: 10 },
      { name: "Refrigerator", watts: 200, qty: 1, hours: 24 },
      { name: "Television", watts: 120, qty: 1, hours: 5 },
      { name: "Air Conditioner", watts: 1500, qty: 1, hours: 6 },
      { name: "Washing Machine", watts: 500, qty: 1, hours: 1 },
      { name: "Water Pump", watts: 750, qty: 1, hours: 2 },
      { name: "Microwave", watts: 1200, qty: 1, hours: 1 },
      { name: "Laptop", watts: 65, qty: 1, hours: 8 },
      { name: "Router", watts: 12, qty: 1, hours: 24 },
    ],
    backupOptions: [4, 6, 8],
    defaultTariff: 10,
  },

  productHub: {
    eyebrow: "Product Hub",
    title: "Understand Every Product",
    subtitle:
      "Deep-dive into Voltra's full range — expand a section to see specs, models and when to choose each system.",
    tabs: [
      {
        id: "inverters",
        label: "Inverters",
        title: "Hybrid Inverters",
        series: "TITAN & NEXA · 3 – 125 kW",
        body: [
          "A hybrid inverter is the brain of your solar-plus-storage system. It uses Maximum Power Point Tracking (MPPT) to extract peak energy from your solar panels — continuously adjusting voltage and current to match panel conditions hundreds of times per second.",
          "Unlike a basic string inverter, it intelligently routes power between solar, battery and grid in milliseconds — charging the battery when solar is abundant, switching to battery during cuts, and exporting surplus when allowed.",
        ],
        cta: { label: "Explore Inverters", to: ROUTES.hybridInverters },
        columns: ["Model", "Phase", "kW", "MPPT", "Eff.", "Best For"],
        rows: [
          ["TITAN-3K1P", "Single", "3 kW", "2", "97%", "Small home"],
          ["TITAN-8K1P", "Single", "8 kW", "2", "97.6%", "Large home"],
          ["NEXA-4K1P", "Single", "4 kW", "1", "98%", "Home · IP54"],
          ["TITAN-20K3P", "Three", "20 kW", "2", "97.6%", "Shop / office"],
          ["TITAN-50K3P", "Three", "50 kW", "4", "97.6%", "Industrial"],
          ["TITAN-80K3P", "Three", "80 kW", "6", "97.6%", "Utility / C&I"],
        ],
      },
      {
        id: "battery",
        label: "Battery",
        title: "Lithium Batteries",
        series: "LVW · LV · LVS · up to 256 kWh",
        body: [
          "Voltra packs use LiFePO₄ (lithium iron phosphate) cells — the safest lithium chemistry available. They tolerate high temperatures without thermal runaway, and hold over 80% of their original capacity after thousands of full cycles.",
          "Every pack ships with a smart BMS that balances cells, tracks state-of-charge to within 2%, and reports live health over Bluetooth — so you know exactly what your storage is doing.",
        ],
        cta: { label: "Explore Batteries", to: ROUTES.lithiumBatteries },
        columns: ["Model", "Voltage", "kWh", "Cycles", "Best For"],
        rows: [
          ["LVW 4S", "12.8 V", "1.25 kWh", "3,500+", "Small backup"],
          ["LVW 8S", "25.6 V", "2.56 kWh", "3,500+", "Home"],
          ["LVW 16S", "51.2 V", "5.12 kWh", "6,000+", "Home / shop"],
          ["LV200", "51.2 V", "10.24 kWh", "6,000+", "Large home"],
          ["LV314", "51.2 V", "16.07 kWh", "8,000+", "Small commercial"],
          ["LVS", "51.2 V", "5.1 – 20.5 kWh", "6,000+", "Stackable tower"],
        ],
      },
      {
        id: "grids",
        label: "Grids",
        title: "Grid-Scale BESS",
        series: "VOLT-HVC · VOLT-LINK · VOLT-MAX · 25 kWh – 20 MWh",
        body: [
          "Grid-scale Battery Energy Storage Systems store surplus renewable generation and release it when demand peaks — smoothing the duck curve and cutting reliance on diesel peaker plants.",
          "Voltra cabinets ship pre-integrated with PCS, EMS and fire suppression, and scale in parallel from a modular HVC rack to multi-megawatt liquid-cooled farms.",
        ],
        cta: { label: "Explore BESS", to: ROUTES.gridBess },
        columns: ["Model", "Capacity", "PCS", "Cooling", "Cycles", "Best For"],
        rows: [
          ["VOLT-HVC", "30.7 – 51.2 kWh", "—", "Natural", "6,000+", "C&I rack"],
          ["VOLT-LINK AIR", "112 – 964 kWh", "125 kW", "Air", "8,000+", "Commercial"],
          ["VOLT-LINK", "418 – 1,672 kWh", "200 kW", "Liquid", "8,000+", "Utility / grid"],
        ],
      },
    ],
  },
};

/**
 * Contact page (Figma frame "Contact", node 62:161).
 *
 * NOTE: `endpoint` and `fieldMap` describe the EXISTING Google Apps Script
 * integration that already backs this form. The script reads four parameters —
 * name, contact, email, query — so the form maps its richer field set onto
 * those before submitting. Renaming them will break the live sheet.
 */
export const CONTACT_PAGE = {
  hero: {
    eyebrow: "Contact Voltra",
    title: "Contact Voltra Energy for sales and service support.",
    subtitle:
      "Reach out for partnerships, project quotes or technical questions — our team responds within one business day.",
    cta: { label: "Contact Us", to: "#contact-form" },
  },
  form: {
    title: "Send us a message",
    subtitle: "Tell us about your project or partnership interest.",
    submitLabel: "Send Message",
    sendingLabel: "Sending…",
    successMessage: "Thanks — we've got your message and will reply within one business day.",
    errorMessage: "Something went wrong. Please email info@voltra.in and we'll pick it up.",
    interests: [
      "Residential Battery",
      "Residential BESS",
      "Hybrid Inverter",
      "Grid-Scale BESS",
      "Utilities / C&I",
      "Partnership / Distribution",
      "Technical Support",
      "Something else",
    ],
    endpoint:
      "https://script.google.com/macros/s/AKfycbz6K1XoONkeCa7eMFUIb42hQ8xwx9zzbMORm1lVWCC78oMR0f-RggG3A0ERclzGCOL5/exec",
  },
};
