import type { StaticImageData } from "next/image";
import { PRODUCT_CATALOG } from "./site-assets";
import { PRODUCT_PAGES } from "./product-pages";
import type { ProductSection } from "@/components/site/ProductSections";

import imgMjTransition from "@/assets/products/mj-transition-joint-gasket.webp";
import imgMj from "@/assets/products/mj-gasket.webp";
import imgPosit from "@/assets/products/posit-restrained-joint-gasket.webp";
import imgPushOn from "@/assets/products/push-on-gasket.webp";
import imgTyton from "@/assets/products/tyton-gasket.webp";
import imgFlange from "@/assets/products/flange-gasket.webp";
import imgGrooved from "@/assets/products/grooved-coupling-gasket.webp";
import imgPrSeal from "@/assets/products/pr-seal-rubber-gasket.webp";
import imgPip from "@/assets/products/pip-irrigation-rieber-gasket.webp";
import imgSewer from "@/assets/products/sewer-rieber-gasket.webp";
import imgIps from "@/assets/products/ips-rieber-gasket.webp";
import imgC900 from "@/assets/products/c900-c905-rieber-gasket.webp";
import imgVibPad from "@/assets/products/vibration-isolation-pad.webp";
import imgGuideShoe from "@/assets/products/guide-shoe.webp";
import imgBridge from "@/assets/products/bridge-bearing-pad.webp";
import imgCement from "@/assets/products/range-cement-gasket.webp";
import imgWashers from "@/assets/products/range-washers.webp";
import imgGrommets from "@/assets/products/range-grommets.webp";
import imgCooker from "@/assets/products/range-pressure-cooker-ring.webp";
import imgRcc from "@/assets/products/range-rcc-pipe-rings.webp";
import imgAuto from "@/assets/products/range-automotive-parts.webp";
import imgSolar from "@/assets/products/range-solar-rings.webp";
import imgFlangeGreen from "@/assets/products/range-flange-gasket-green.webp";
import imgPlug from "@/assets/products/range-silicone-plug.webp";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type CategoryId =
  | "ductile-iron"
  | "pvc-pipe"
  | "fire-protection"
  | "vibration-motion"
  | "rubber-gaskets"
  | "rubber-products"
  | "industrial-products";

export type Category = {
  id: CategoryId;
  name: string;
  tagline: string;
  description: string;
  /** Engineered lines from the product brochure are "core"; the rest are the wider range. */
  core: boolean;
};

export type SizeGroup = {
  label: string;
  unit: "in" | "mm" | "L";
  values: string[];
  note?: string;
};

export type Variant = {
  name: string;
  summary: string;
  sizes: SizeGroup[];
  specs: string[];
  standards: string[];
};

type BaseProduct = {
  slug: string;
  name: string;
  category: CategoryId;
  summary: string;
};

export type SpecProduct = BaseProduct & {
  kind: "spec";
  family: string;
  image: StaticImageData;
  applications: string[];
  sizes: SizeGroup[];
  specs: string[];
  standards: string[];
  materials: string[];
  pressure?: { range: string; rating: string }[];
  variants?: Variant[];
};

export type LegacyProduct = BaseProduct & {
  kind: "legacy";
  image: string;
  sections: ProductSection[];
};

export type Product = SpecProduct | LegacyProduct;

/* ------------------------------------------------------------------ */
/* Categories                                                          */
/* ------------------------------------------------------------------ */

export const CATEGORIES: Category[] = [
  {
    id: "ductile-iron",
    name: "Ductile Iron Pipe Gaskets",
    tagline: "MJ, push-on, Tyton, restrained & flange",
    description:
      "Joint gaskets for ductile and cast iron pipe and fittings, compounded to AWWA C111, NSF 61 and UL 194.",
    core: true,
  },
  {
    id: "pvc-pipe",
    name: "PVC Pipe Gaskets",
    tagline: "Rieber-style & PR Seal, imperial and metric",
    description:
      "Rieber-style and PR Seal gaskets for pressure, potable, irrigation and sewer PVC pipelines, with IN-LUBE self-lubricating compounds.",
    core: true,
  },
  {
    id: "fire-protection",
    name: "Fire Protection",
    tagline: "Grooved coupling gaskets, C & E type",
    description:
      "Grooved coupling gaskets for sprinkler and fire-protection systems, meeting FM & UL 213 with NSF 61 certified compounds.",
    core: true,
  },
  {
    id: "vibration-motion",
    name: "Vibration & Motion Control",
    tagline: "Elevator mounts, guide shoes, bridge bearings",
    description:
      "Engineered elastomer components that isolate vibration and absorb movement in elevators, machinery and bridges.",
    core: true,
  },
  {
    id: "rubber-gaskets",
    name: "Rubber Gaskets",
    tagline: "Agriculture, PVC joint, silicone & more",
    description:
      "General-purpose and application-specific rubber gaskets for pipes, enclosures and equipment.",
    core: false,
  },
  {
    id: "rubber-products",
    name: "Profiles & Mouldings",
    tagline: "Extruded profiles, seals & moulded parts",
    description:
      "Extruded EPDM and silicone profiles, seals, bumpers, mountings and custom moulded rubber parts.",
    core: false,
  },
  {
    id: "industrial-products",
    name: "Industrial Rubber Products",
    tagline: "O-rings, pads, sheets, strips & mats",
    description:
      "O-rings, anti-vibration pads, conveyor sheet, EPDM strips, bellows and other industrial rubber goods.",
    core: false,
  },
];

export const CATEGORY_BY_ID = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<CategoryId, Category>;

/* ------------------------------------------------------------------ */
/* Shared spec copy (taken from the Parshva product brochure)          */
/* ------------------------------------------------------------------ */

const NON_TOXIC = "Non-hazardous and non-toxic.";

const IN_LUBE = [
  "Available with IN-LUBE technology: lubricant is integrated within the rubber compound, eliminating the need for additional lubricants.",
  "IN-LUBE ensures even distribution of lubricant through the compound to promote a proper belling process.",
  "IN-LUBE is environmentally friendly: no lubricant is released to water during cooling, so nothing pollutes local treatment plants or facilities.",
];

const DI_MATERIALS = ["EPDM", "SBR", "Neoprene", "Nitrile"];
const FIRE_MATERIALS = ["EPDM", "Nitrile", "Chlorobutyl"];

const inches = (...v: (number | string)[]) => v.map(String);

/* ------------------------------------------------------------------ */
/* Engineered products (brochure)                                      */
/* ------------------------------------------------------------------ */

export const SPEC_PRODUCTS: SpecProduct[] = [
  {
    kind: "spec",
    slug: "mechanical-joint-gasket",
    name: "Mechanical Joint Gasket",
    family: "Ductile Iron Pipe Gasket",
    category: "ductile-iron",
    image: imgMj,
    summary:
      "Mechanical Joint (MJ) gaskets for ductile iron pipe, fitting and joint sealing, from 3\" to 48\".",
    applications: ["Ductile iron pipe & fittings", "Mechanical joint sealing", "Water distribution"],
    sizes: [{ label: "Mechanical Joint", unit: "in", values: inches(3, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 30, 36, 42, 48) }],
    specs: [
      "Gasket materials comply in all respects with the physical requirements of ANSI / NSF 61 / AWWA C111 / A21.11 and UL 194.",
      "Quality synthetic rubber such as EPDM, SBR, Neoprene or Nitrile, selected for the intended application.",
      "Compound tested as per ASTM D2240.",
      NON_TOXIC,
    ],
    standards: ["AWWA C111 / A21.11", "NSF 61", "UL 194", "ASTM D2240"],
    materials: DI_MATERIALS,
  },
  {
    kind: "spec",
    slug: "mechanical-transition-gasket",
    name: "Mechanical Transition Gasket",
    family: "Ductile Iron Pipe Gasket",
    category: "ductile-iron",
    image: imgMjTransition,
    summary:
      "Mechanical transition gaskets for joining ductile iron pipe and fittings to pipes of a different outside diameter, from 2\" to 24\".",
    applications: ["Ductile iron pipe & fittings", "Transition joints", "Connecting dissimilar pipe"],
    sizes: [{ label: "MJ – Transition", unit: "in", values: inches(2, 3, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24) }],
    specs: [
      "Gasket materials comply in all respects with the physical requirements of ANSI / NSF 61 / AWWA C111 / A21.11 and UL 194.",
      "Quality synthetic rubber such as EPDM, SBR, Neoprene or Nitrile, selected for the intended application.",
      "Compound tested as per ASTM D2240.",
      NON_TOXIC,
    ],
    standards: ["AWWA C111 / A21.11", "NSF 61", "UL 194", "ASTM D2240"],
    materials: DI_MATERIALS,
  },
  {
    kind: "spec",
    slug: "posit-restrained-joint-gasket",
    name: "Posit Restrained Joint Gasket",
    family: "Ductile Iron Pipe Gasket",
    category: "ductile-iron",
    image: imgPosit,
    summary:
      "Restrained joint sealing gasket for ductile and cast iron pipe and fittings, hydraulically tested up to 350 psi.",
    applications: ["Ductile & cast iron pipe", "Restrained fitting joints", "Pressure mains"],
    pressure: [
      { range: '3" – 12"', rating: "350 psi" },
      { range: '14" – 24"', rating: "250 psi" },
    ],
    sizes: [
      { label: "Imperial", unit: "in", values: inches(3, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24) },
      { label: "Metric", unit: "mm", values: inches(80, 100, 150, 200, 250, 300, 350, 400) },
    ],
    specs: [
      "Hydraulic pressure test withstands an internal pressure of up to 350 psi (3\"–12\") and 250 psi (14\"–24\").",
      "Materials comply in all respects with the physical requirements of ANSI/AWWA C111/A21.11, UL 194 and NSF 61.",
      "SBR, EPDM, Neoprene or Nitrile compounds available according to application.",
      "Intermittent water hammer and other external forces are absorbed by the gasket.",
      NON_TOXIC,
    ],
    standards: ["AWWA C111 / A21.11", "NSF 61", "UL 194"],
    materials: DI_MATERIALS,
  },
  {
    kind: "spec",
    slug: "push-on-gasket",
    name: "Push-On Gasket",
    family: "Ductile Iron Pipe Gasket",
    category: "ductile-iron",
    image: imgPushOn,
    summary:
      "Two-compound push-on gasket for ductile and cast iron pipe and fitting sealing, from 3\" to 24\".",
    applications: ["Ductile & cast iron pipe", "Push-on fitting joints", "Water distribution"],
    sizes: [{ label: "Imperial", unit: "in", values: inches(3, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24) }],
    specs: [
      "Gasket materials comply in all respects with the physical requirements of AWWA C111 / A21.11, NSF 61 and UL 194.",
      "Available in SBR and EPDM compounds according to application.",
      "Two-compound design.",
      NON_TOXIC,
    ],
    standards: ["AWWA C111 / A21.11", "NSF 61", "UL 194"],
    materials: ["SBR", "EPDM"],
  },
  {
    kind: "spec",
    slug: "tyton-gasket",
    name: "Push-On / Tyton Gasket",
    family: "Ductile Iron Pipe Gasket",
    category: "ductile-iron",
    image: imgTyton,
    summary:
      "Tyton-style push-on gasket for ductile and cast iron pipe and fittings, made to Indian, ISO and European standards.",
    applications: ["Ductile & cast iron pipe", "Tyton socket joints", "Water & sewer mains"],
    sizes: [
      { label: "Nominal size (DN)", unit: "mm", values: inches(80, 100, 150, 200, 250, 300, 350, 400, 450, 500, 600) },
    ],
    specs: [
      "Gasket material complies in all respects with IS 5382:2025, ISO 4633 and EN 681-1, and is WRAS approved.",
      "Offered in SBR, EPDM, Neoprene and Nitrile.",
    ],
    standards: ["IS 5382:2025", "ISO 4633", "EN 681-1", "WRAS approved"],
    materials: DI_MATERIALS,
  },
  {
    kind: "spec",
    slug: "flange-gasket",
    name: "Flange Gasket",
    family: "Ductile Iron Pipe Gasket",
    category: "ductile-iron",
    image: imgFlange,
    summary:
      "Full-face red SBR flange gaskets for pipe and fitting joints in water, fire-protection, oil & gas and process piping.",
    applications: [
      "Ductile / cast iron pipe & fitting joints",
      "Fire protection & sprinkler systems",
      "Oil & gas industrial pipes and fittings",
      "Chemical processing plants",
      "Mechanical, plumbing, mining & energy",
    ],
    sizes: [{ label: "Full-face flange (red SBR)", unit: "in", values: inches(4, 6, 8, 10, 12) }],
    specs: [
      "Flange gasket materials comply in all respects with the physical requirements of FM & UL 213.",
      "NSF 61 certified.",
      "EPDM, Nitrile or Chlorobutyl compounds available as per intended application.",
      NON_TOXIC,
    ],
    standards: ["FM / UL 213", "NSF 61"],
    materials: ["SBR", ...FIRE_MATERIALS],
  },
  {
    kind: "spec",
    slug: "grooved-coupling-gasket",
    name: "Grooved Coupling Gasket",
    family: "Fire Protection",
    category: "fire-protection",
    image: imgGrooved,
    summary:
      "Gaskets for grooved couplings in fire-protection and sprinkler systems, in standard C-type and flush E-type profiles.",
    applications: [
      "Fire protection & sprinkler systems",
      "Ductile / cast iron pipe & fitting sealing",
      "Oil & gas, chemical, mechanical & industrial",
      "Plumbing, mining & energy",
    ],
    sizes: [
      { label: "C-Type", unit: "in", values: inches("1", "1.25", "2", "2.5", 3, 4, 5, 6, 8, 10, 12) },
      { label: "C-Type", unit: "mm", values: inches(76, 139, 165) },
      { label: "E-Type (flush)", unit: "in", values: inches("1.25", "2", "2.5", 3, 4, 6, 8) },
    ],
    specs: [
      "Grooved coupling gasket materials comply in all respects with the physical requirements of FM & UL 213.",
      "NSF 61 certified.",
      "EPDM, Nitrile or Chlorobutyl compounds available as per intended application.",
      NON_TOXIC,
    ],
    standards: ["FM / UL 213", "NSF 61"],
    materials: FIRE_MATERIALS,
  },
  {
    kind: "spec",
    slug: "pr-seal-rubber-gasket",
    name: "PR Seal Rubber Gasket",
    family: "PVC Pipe Gasket",
    category: "pvc-pipe",
    image: imgPrSeal,
    summary: "Sealing gasket for PVC pipe and fittings, in metric sizes from 63 mm to 315 mm.",
    applications: ["PVC pipe & fitting sealing", "Water supply", "Drainage"],
    sizes: [
      { label: "Metric", unit: "mm", values: inches(63, 75, 90, 110, 125, 140, 160, 180, 200, 225, 250, 280, 315) },
    ],
    specs: [
      "Gasket material complies in all respects with IS 5382 and IS 12820.",
      "Offered in SBR, EPDM and Nitrile.",
    ],
    standards: ["IS 5382", "IS 12820"],
    materials: ["SBR", "EPDM", "Nitrile"],
  },
  {
    kind: "spec",
    slug: "pip-irrigation-rieber-gasket",
    name: "PIP Irrigation Rieber Gasket",
    family: "PVC Pipe Gasket",
    category: "pvc-pipe",
    image: imgPip,
    summary: "Rieber-style gaskets for irrigation PVC (PIP) joint sealing, NSF 61 certified.",
    applications: ["Irrigation PVC pipelines", "Agricultural water distribution"],
    sizes: [{ label: "Imperial", unit: "in", values: inches(6, 8, 10, 12), note: "Other sizes available on request." }],
    specs: [
      "Gasket materials comply in all respects with the physical requirements of ASTM F477.",
      "NSF 61 certified.",
      "SBR, EPDM, Neoprene or Nitrile compounds according to application.",
      ...IN_LUBE,
      NON_TOXIC,
    ],
    standards: ["ASTM F477", "NSF 61"],
    materials: DI_MATERIALS,
  },
  {
    kind: "spec",
    slug: "sewer-rieber-gasket",
    name: "Sewer Rieber Gasket",
    family: "PVC Pipe Gasket",
    category: "pvc-pipe",
    image: imgSewer,
    summary: "Rieber-style gaskets for sewage, drainage and low-pressure wastewater PVC pipelines.",
    applications: ["Sewage", "Drainage", "Low-pressure wastewater"],
    sizes: [{ label: "Imperial", unit: "in", values: inches(4, 6, 8, 10, 12, 15, 18, 21, 24, 27) }],
    specs: [
      "Gasket materials comply in all respects with the physical requirements of ASTM F477.",
      "SBR, EPDM, Neoprene or Nitrile compounds available per intended application.",
      ...IN_LUBE,
      NON_TOXIC,
    ],
    standards: ["ASTM F477"],
    materials: DI_MATERIALS,
    variants: [
      {
        name: "TCC Metric Rieber Gasket",
        summary: "Metric Rieber-style gaskets for sewage, drainage and low-pressure wastewater.",
        sizes: [{ label: "Metric", unit: "mm", values: ["100/110", "150/160", "200"] }],
        specs: [
          "Gasket materials comply in all respects with the physical requirements of EN 681-1.",
          "SBR, EPDM, Neoprene or Nitrile compounds available per intended application.",
          "Available with IN-LUBE self-lubricating compound.",
        ],
        standards: ["EN 681-1"],
      },
    ],
  },
  {
    kind: "spec",
    slug: "ips-rieber-gasket",
    name: "IPS Rieber Gasket",
    family: "PVC Pipe Gasket",
    category: "pvc-pipe",
    image: imgIps,
    summary: "Rieber-style gaskets for high-pressure water and potable water PVC joint sealing.",
    applications: ["High-pressure water mains", "Potable water", "PVC pressure pipe"],
    sizes: [
      { label: "Imperial", unit: "in", values: inches("1.5", 2, "2.5", 3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20) },
    ],
    specs: [
      "Gasket materials comply in all respects with the physical requirements of ASTM F477 and ASTM D2241.",
      "Superior quality SBR, EPDM or Nitrile compounds according to application.",
      ...IN_LUBE,
      NON_TOXIC,
    ],
    standards: ["ASTM F477", "ASTM D2241"],
    materials: ["SBR", "EPDM", "Nitrile"],
    variants: [
      {
        name: "PBA Metric Rieber Gasket",
        summary: "Metric Rieber gaskets for high-pressure water PVC joint sealing.",
        sizes: [{ label: "Metric", unit: "mm", values: ["50/60", "75/85", "100/110"] }],
        specs: [
          "Gasket materials comply in all respects with the physical requirements of EN 681-1 and ANSI/NSF 61.",
          "SBR, EPDM, Neoprene or Nitrile compounds according to application.",
          "Available with IN-LUBE self-lubricating compound.",
        ],
        standards: ["EN 681-1", "NSF 61"],
      },
    ],
  },
  {
    kind: "spec",
    slug: "c900-c905-rieber-gasket",
    name: "C900 & C905 Rieber Gasket",
    family: "PVC Pipe Gasket",
    category: "pvc-pipe",
    image: imgC900,
    summary: "Rieber gaskets for C900 and C905 high-pressure and potable water PVC joint sealing, 2.5\" to 30\".",
    applications: ["C900 / C905 PVC pressure pipe", "Potable water", "Municipal water mains"],
    sizes: [{ label: "Imperial", unit: "in", values: inches("2.5", 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 30) }],
    specs: [
      "Gasket materials comply in all respects with the physical requirements of ASTM F477.",
      "Superior quality SBR, EPDM, Neoprene or Nitrile compounds according to application.",
      ...IN_LUBE,
      NON_TOXIC,
    ],
    standards: ["ASTM F477"],
    materials: DI_MATERIALS,
    variants: [
      {
        name: "DFF Metric Rieber Gasket",
        summary: "Metric Rieber-style gaskets for high-pressure water and potable water PVC joint sealing.",
        sizes: [{ label: "Metric", unit: "mm", values: inches(100, 150, 200) }],
        specs: [
          "Gasket materials comply in all respects with the physical requirements of ASTM F477.",
          "NSF 61 certified.",
          "SBR, EPDM, Neoprene or Nitrile compounds according to application.",
          "Available with IN-LUBE self-lubricating compound.",
        ],
        standards: ["ASTM F477", "NSF 61"],
      },
    ],
  },
  {
    kind: "spec",
    slug: "vibration-isolation-pad",
    name: "Vibration Isolation Pad",
    family: "Vibration & Motion Control",
    category: "vibration-motion",
    image: imgVibPad,
    summary: "Bonded rubber-to-metal mount for elevator traction units that removes vibration, chatter and machine noise.",
    applications: ["Elevator traction units", "Machine mounting"],
    sizes: [],
    specs: [
      "For mounting elevator traction units.",
      "Eliminates vibration, chattering, pulsation and machine noise.",
      "Custom designs available on request.",
    ],
    standards: [],
    materials: [],
  },
  {
    kind: "spec",
    slug: "guide-shoe",
    name: "Guide Shoe",
    family: "Vibration & Motion Control",
    category: "vibration-motion",
    image: imgGuideShoe,
    summary: "Elastomer guide shoe insert for elevator guide shoe assemblies, absorbing minor rail misalignment.",
    applications: ["Elevator guide shoe assemblies", "Guide rail systems"],
    sizes: [],
    specs: [
      "To be fitted in guide shoe assembly.",
      "Minimizes minor misalignment in guide rail assembly.",
      "Custom design available on request.",
    ],
    standards: [],
    materials: [],
  },
  {
    kind: "spec",
    slug: "bridge-bearing-pad",
    name: "Bridge Bearing Pad",
    family: "Vibration & Motion Control",
    category: "vibration-motion",
    image: imgBridge,
    summary: "Neoprene bearing pad for POT bearing assemblies, complying with BS EN 1337.",
    applications: ["POT bearing assemblies", "Bridges & flyovers", "Structural bearings"],
    sizes: [],
    specs: [
      "For use in POT bearing assembly.",
      "Neoprene material complies with BS EN 1337.",
      "Accommodates horizontal movement and shear deflection.",
      "Accommodates thermal expansion and contraction.",
      "Accommodates rotational deflection and live loads.",
    ],
    standards: ["BS EN 1337"],
    materials: ["Neoprene"],
  },
  {
    kind: "spec",
    slug: "pressure-cooker-gasket",
    name: "Pressure Cooker Gasket",
    family: "Rubber Gaskets",
    category: "rubber-gaskets",
    image: imgCooker,
    summary:
      "ISI-marked outer-lid gaskets for pressure cookers from 1 to 6.5 litres, made to IS 7466 under BIS licence.",
    applications: ["Pressure cooker outer lids", "Cooker manufacturers (OEM)", "Replacement spares"],
    sizes: [
      {
        label: "Outer-lid gaskets, Group I",
        unit: "L",
        values: ["1", "1.5", "2", "3", "3.5", "5", "5.5", "6.5"],
        note: "Sized to cooker capacity. Other sizes are made to your lid drawing or sample.",
      },
    ],
    specs: [
      "Manufactured to IS 7466 and carries the ISI mark (BIS licence CM/L-7200329312).",
      "Outer-lid gaskets for Group I pressure cookers from 1 to 6.5 litres.",
      "Holds a steam-tight seal at cooking pressure through repeated heating and cooling cycles.",
      "Odourless and does not taint food.",
      NON_TOXIC,
      "Supplied in bulk to cooker manufacturers and to spares brands.",
    ],
    standards: ["IS 7466"],
    materials: [],
  },
];

/* ------------------------------------------------------------------ */
/* Wider range (existing site content)                                 */
/* ------------------------------------------------------------------ */

const LEGACY_CATEGORY: Record<string, CategoryId> = {
  gasket: "rubber-gaskets",
  rubber: "rubber-products",
  product: "industrial-products",
};

export const LEGACY_PRODUCTS: LegacyProduct[] = PRODUCT_CATALOG.flatMap((item) => {
  const page = PRODUCT_PAGES.find((p) => p.slug === item.slug);
  if (!page) return [];
  return [
    {
      kind: "legacy" as const,
      slug: item.slug,
      name: item.name,
      category: LEGACY_CATEGORY[item.category],
      summary: page.description,
      image: item.image,
      sections: page.sections,
    },
  ];
});

export const PRODUCTS: Product[] = [...SPEC_PRODUCTS, ...LEGACY_PRODUCTS];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function productsIn(category: CategoryId): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function relatedProducts(product: Product, limit = 4): Product[] {
  return productsIn(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, limit);
}

/** Short "2″ – 48″" style label for the widest size group of a product. */
export function sizeRange(product: Product): string | null {
  if (product.kind !== "spec" || product.sizes.length === 0) return null;
  const group = product.sizes[0];
  const first = group.values[0];
  const last = group.values[group.values.length - 1];
  const unit = group.unit === "in" ? "″" : group.unit === "L" ? " L" : " mm";
  return first === last ? `${first}${unit}` : `${first}${unit} – ${last}${unit}`;
}

/* ------------------------------------------------------------------ */
/* "We produce products like" — the full range from brochure page 3    */
/* ------------------------------------------------------------------ */

export const PRODUCT_RANGE: { name: string; image: StaticImageData; href?: string }[] = [
  { name: "MJ Gasket", image: imgMj, href: "/mechanical-joint-gasket" },
  { name: "Transition Gasket", image: imgMjTransition, href: "/mechanical-transition-gasket" },
  { name: "Cement Gasket", image: imgCement },
  { name: "Push-On Gasket", image: imgPushOn, href: "/push-on-gasket" },
  { name: "Push-On Tyton Gasket", image: imgTyton, href: "/tyton-gasket" },
  { name: "Washers", image: imgWashers },
  { name: "Grommets", image: imgGrommets },
  { name: "Pressure Cooker Gasket", image: imgCooker, href: "/pressure-cooker-gasket" },
  { name: "RCC Pipe Rings", image: imgRcc },
  { name: "Automotive Parts", image: imgAuto },
  { name: "Solar Rings", image: imgSolar, href: "/silicon-solar-ring" },
  { name: "Flange Gasket", image: imgFlangeGreen, href: "/flange-gasket" },
  { name: "Silicone Plug", image: imgPlug },
  { name: "PR Seal Rubber Gasket", image: imgPrSeal, href: "/pr-seal-rubber-gasket" },
];

/* ------------------------------------------------------------------ */
/* Lightweight navigation data (passed from the server to the header)  */
/* ------------------------------------------------------------------ */

export type NavItem = { slug: string; name: string; range: string | null; image: StaticImageData | string };
export type NavCategory = Category & { items: NavItem[] };

export function navData(): NavCategory[] {
  return CATEGORIES.map((c) => ({
    ...c,
    items: productsIn(c.id).map((p) => ({ slug: p.slug, name: p.name, range: sizeRange(p), image: p.image })),
  }));
}
