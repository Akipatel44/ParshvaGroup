import type { StaticImageData } from "next/image";
import nsf from "@/assets/certs/nsf.png";
import bis from "@/assets/certs/bis.png";
import isi from "@/assets/certs/isi.png";
import ul from "@/assets/certs/ul.png";
import wras from "@/assets/certs/wras.png";
import photoPrashant from "@/assets/team/prashant-parmar.webp";
import photoDivyesh from "@/assets/team/divyesh-sutariya.webp";
import photoSumit from "@/assets/team/sumit-parmar.webp";
import photoPrakash from "@/assets/team/prakash-chudasama.webp";

export const COMPANY = {
  name: "Parshva Group",
  legalName: "Parshva Rubber Products Pvt Ltd",
  tagline: ["Driven by innovation.", "Defined by quality."] as const,
  website: "www.parshvagroup.com",
  address: {
    lines: ["Plot No. E-246, Bol GIDC", "Sanand, Ahmedabad – 382 210", "Gujarat, India"],
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Plot+E-246+Bol+GIDC+Sanand+Ahmedabad+382210",
  },
  phones: [
    { label: "+91 90335 15515", href: "tel:+919033515515" },
    { label: "+91 90162 50960", href: "tel:+919016250960" },
  ],
  emails: [
    { label: "sales@parshvagroup.com", href: "mailto:sales@parshvagroup.com", purpose: "Sales & quotations" },
    { label: "info@parshvagroup.com", href: "mailto:info@parshvagroup.com", purpose: "General enquiries" },
  ],
  hours: "Mon – Sat, 9:30 AM – 7:00 PM IST",
  social: {
    instagram: { handle: "@parshva_group", url: "https://www.instagram.com/parshva_group/" },
    x: { handle: "@parshva_group", url: "https://x.com/parshva_group" },
  },
} as const;

export const CERTIFICATIONS: { name: string; detail: string; logo: StaticImageData }[] = [
  { name: "NSF", detail: "Certified to NSF/ANSI/CAN 61", logo: nsf },
  { name: "BIS", detail: "Bureau of Indian Standards", logo: bis },
  { name: "ISI", detail: "ISI mark", logo: isi },
  { name: "UL", detail: "Underwriters Laboratories", logo: ul },
  { name: "WRAS", detail: "Water Regulations Advisory Scheme", logo: wras },
];

/** Standards referenced across the product range, with what each one governs. */
export const STANDARDS: { code: string; scope: string }[] = [
  { code: "AWWA C111 / A21.11", scope: "Rubber-gasket joints for ductile-iron pressure pipe and fittings" },
  { code: "NSF/ANSI/CAN 61", scope: "Drinking-water system components: health effects" },
  { code: "ASTM F477", scope: "Elastomeric seals (gaskets) for joining plastic pipe" },
  { code: "EN 681-1", scope: "Vulcanised rubber seals for water and drainage pipe joints" },
  { code: "FM / UL 213", scope: "Rubber-gasketed fittings for fire-protection service" },
  { code: "IS 5382", scope: "Rubber sealing rings for gas mains, water mains and sewers" },
  { code: "ISO 4633", scope: "Joint rings for water supply, drainage and sewerage pipelines" },
  { code: "BS EN 1337", scope: "Structural bearings" },
];

export const OTHER_STANDARDS = ["UL 194", "ASTM D2240", "ASTM D2241", "IS 12820"];

export const MATERIALS = ["EPDM", "SBR", "Neoprene", "Nitrile", "Chlorobutyl", "Silicone"];

export const VALUES: { title: string; body: string }[] = [
  {
    title: "Vision",
    body: "To achieve global recognition and supply by keeping employees highly motivated, healthy and together, with clear and concise direction aligned with company goals.",
  },
  {
    title: "Mission",
    body: "To provide best-in-class products to domestic and international customers at appropriate cost by enhancing PQCDSME.",
  },
  {
    title: "Quality Policy",
    body: "We are pledged to make quality products that follow international standards and delight customers.",
  },
  {
    title: "Human Resource Policy",
    body: "Our workforce is the key business driver. We keep them highly motivated with competitive remuneration, regular training and the utmost health care.",
  },
  {
    title: "Marketing Policy",
    body: "We provide cost-effective, top-quality services with swift response and faster service, beyond customer expectations.",
  },
];

/** The downloadable product catalogue (served from /public/downloads). */
export const CATALOGUE = {
  href: "/downloads/parshva-group-product-catalogue.pdf",
  /** Filename the visitor's browser saves it as. */
  fileName: "Parshva-Group-Product-Catalogue.pdf",
  size: "2.8 MB",
  pages: 13,
} as const;

/* ------------------------------------------------------------------ */
/* Leadership                                                          */
/* ------------------------------------------------------------------ */

export type Director = {
  name: string;
  /** Portrait, cropped 4:5 (head and shoulders). */
  photo: StaticImageData;
  /** Short designation as used in the company. */
  short: string;
  /** Designation written out in full. */
  title: string;
  /** What the role is responsible for. */
  remit: string;
  /** Departments that report into this role, for the organisation chart. */
  departments: string[];
};

export const BOARD: Director[] = [
  {
    name: "Prashant Parmar",
    photo: photoPrashant,
    short: "CEO",
    title: "Chief Executive Officer",
    remit:
      "Leads the company's vision, strategy and growth, and is responsible for overall business performance and key customer relationships.",
    departments: [],
  },
  {
    name: "Divyesh Sutariya",
    photo: photoDivyesh,
    short: "CFO",
    title: "Chief Financial Officer",
    remit:
      "Responsible for finance, accounts, budgeting and financial planning, and keeps the business financially sound and compliant.",
    departments: ["Finance & Accounts", "Taxation & Compliance", "Costing & Budgeting"],
  },
  {
    name: "Sumit Parmar",
    photo: photoSumit,
    short: "COO",
    title: "Chief Operating Officer",
    remit:
      "Runs day-to-day operations, from planning and purchase to supply chain and dispatch, so orders are delivered on time.",
    departments: ["Purchase & Stores", "Production Planning", "Logistics & Dispatch"],
  },
  {
    name: "Prakash Chudasama",
    photo: photoPrakash,
    short: "Director – Manufacturing",
    title: "Director of Manufacturing",
    remit:
      "Heads the plant: extrusion and moulding production, process engineering, quality control and maintenance.",
    departments: ["Production (Extrusion & Moulding)", "Quality Control & Testing Lab", "Maintenance & Tooling"],
  },
];
