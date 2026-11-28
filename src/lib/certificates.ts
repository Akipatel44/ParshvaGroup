import type { StaticImageData } from "next/image";

import isoPreview from "@/assets/certificates/iso-9001-2015.webp";
import nsfPreview from "@/assets/certificates/nsf-ansi-can-61.webp";
import ulMjPreview from "@/assets/certificates/ul-194-mechanical-joint.webp";
import ulPushPreview from "@/assets/certificates/ul-194-push-on-joint.webp";
import is5382Preview from "@/assets/certificates/bis-is-5382.webp";
import is7466Preview from "@/assets/certificates/bis-is-7466.webp";
import en681Preview from "@/assets/certificates/en-681-1.webp";
import iso4633Preview from "@/assets/certificates/iso-4633.webp";
import wrasPreview from "@/assets/certificates/wras-material-approval.webp";

import nsfLogo from "@/assets/certs/nsf.png";
import ulLogo from "@/assets/certs/ul.png";
import isiLogo from "@/assets/certs/isi.png";
import wrasLogo from "@/assets/certs/wras.png";

export type CertCategory = "quality" | "potable-water" | "pipe-joints" | "bis";

export const CERT_CATEGORIES: { id: CertCategory; label: string }[] = [
  { id: "quality", label: "Quality system" },
  { id: "potable-water", label: "Potable water" },
  { id: "pipe-joints", label: "Pipe joint gaskets" },
  { id: "bis", label: "BIS licences" },
];

export type Certificate = {
  slug: string;
  /** The standard or scheme, shown as the card title. */
  standard: string;
  /** What the certificate covers, in a few words. */
  title: string;
  issuer: string;
  categories: CertCategory[];
  number: string;
  /** Human-readable dates exactly as printed on the document. */
  issued: string;
  validUntil?: string;
  scope: string;
  details: string[];
  preview: StaticImageData;
  logo?: StaticImageData;
  /** File served from /public/certificates. */
  file: string;
  fileType: "PDF" | "JPG";
  verify?: { label: string; url: string };
};

export const CERTIFICATES: Certificate[] = [
  {
    slug: "iso-9001-2015",
    standard: "ISO 9001:2015",
    title: "Quality Management System",
    issuer: "Quality Control Certification (accredited by UASL, UK)",
    categories: ["quality"],
    number: "QMS/A007/1025",
    issued: "03 Oct 2025",
    validUntil: "02 Oct 2028",
    scope: "Manufacturer of rubber moulded and extrusion parts",
    details: ["Covers the Sanand plant, Plot E-246, Bol GIDC"],
    preview: isoPreview,
    file: "/certificates/iso-9001-2015.jpg",
    fileType: "JPG",
    verify: { label: "uasl.uk.com", url: "http://uasl.uk.com/certifiedorganization" },
  },
  {
    slug: "nsf-ansi-can-61",
    standard: "NSF/ANSI/CAN 61",
    title: "Drinking water system components",
    issuer: "NSF International",
    categories: ["potable-water"],
    number: "C0857913-01",
    issued: "09 Jun 2025",
    scope: "Complies with NSF/ANSI/CAN 61 and all applicable requirements",
    details: ["Listed products are authorised to bear the NSF mark"],
    preview: nsfPreview,
    logo: nsfLogo,
    file: "/certificates/nsf-ansi-can-61.pdf",
    fileType: "PDF",
    verify: { label: "nsf.org", url: "https://www.nsf.org" },
  },
  {
    slug: "wras-material-approval",
    standard: "WRAS",
    title: "Material approval: BS 6920-1:2014",
    issuer: "Water Regulations Approval Scheme Ltd, UK",
    categories: ["potable-water"],
    number: "260555012",
    issued: "11 May 2026",
    validUntil: "May 2031",
    scope: "EPDM compounds suitable for contact with wholesome water for domestic purposes",
    details: [
      "Grades PRPPL-50E1, 60E1, 70E1, 80E1 & 85E1",
      "Shore hardness 50 – 85",
      "For use with water up to 65 °C",
    ],
    preview: wrasPreview,
    logo: wrasLogo,
    file: "/certificates/wras-material-approval.pdf",
    fileType: "PDF",
    verify: { label: "WRAS approvals directory", url: "https://www.wrasapprovals.co.uk/approvals-directory/" },
  },
  {
    slug: "ul-194-mechanical-joint",
    standard: "UL 194",
    title: "Mechanical joint gaskets for cast & ductile iron pipe",
    issuer: "UL Solutions",
    categories: ["pipe-joints"],
    number: "UL-US-26123668-0",
    issued: "11 Jul 2026",
    scope: "HESZ2: Gaskets for use with cast iron and ductile-iron pipe with mechanical joints (component)",
    details: ["Model SBR1712 (PRPPL 75)", "Report reference EX29940-20260709"],
    preview: ulMjPreview,
    logo: ulLogo,
    file: "/certificates/ul-194-mechanical-joint.pdf",
    fileType: "PDF",
    verify: { label: "UL Product iQ", url: "https://iq.ulprospector.com" },
  },
  {
    slug: "ul-194-push-on-joint",
    standard: "UL 194 · UL 1285",
    title: "Push-on joint gasket material for pipe",
    issuer: "UL Solutions",
    categories: ["pipe-joints"],
    number: "UL-US-26120436-0",
    issued: "18 Jun 2026",
    scope: "HLBW2: Push-on joint gasket material for pipe (component)",
    details: ["Dual durometer (soft / hard), models PS1 / PH2", "Report reference EX29849-20260616"],
    preview: ulPushPreview,
    logo: ulLogo,
    file: "/certificates/ul-194-push-on-joint.pdf",
    fileType: "PDF",
    verify: { label: "UL Product iQ", url: "https://iq.ulprospector.com" },
  },
  {
    slug: "en-681-1",
    standard: "EN 681-1",
    title: "Elastomeric seals for water & drainage pipe joints",
    issuer: "IQCS Certifications Pvt Ltd",
    categories: ["pipe-joints"],
    number: "91/EN/9182B",
    issued: "13 May 2026",
    validUntil: "12 May 2029",
    scope: "Confirmation of compliance for EPDM, NBR and SBR compounds",
    details: ["Applications WA & WC for EPDM, NBR and SBR", "Annual surveillance audit"],
    preview: en681Preview,
    file: "/certificates/en-681-1.pdf",
    fileType: "PDF",
    verify: { label: "iqcsindia.com", url: "https://www.iqcsindia.com" },
  },
  {
    slug: "iso-4633",
    standard: "ISO 4633",
    title: "Joint rings for water supply, drainage & sewerage",
    issuer: "IQCS Certifications Pvt Ltd",
    categories: ["pipe-joints"],
    number: "91/EN/9182A",
    issued: "13 May 2026",
    validUntil: "12 May 2029",
    scope: "Confirmation of compliance for EPDM, NBR and SBR compounds",
    details: ["Applications WA & WC for EPDM, NBR and SBR", "Annual surveillance audit"],
    preview: iso4633Preview,
    file: "/certificates/iso-4633.pdf",
    fileType: "PDF",
    verify: { label: "iqcsindia.com", url: "https://www.iqcsindia.com" },
  },
  {
    slug: "bis-is-5382",
    standard: "IS 5382:2025",
    title: "Rubber sealing rings for gas mains, water mains & sewers",
    issuer: "Bureau of Indian Standards (ISI mark)",
    categories: ["bis", "pipe-joints"],
    number: "CM/L-7200329405",
    issued: "12 Mar 2026",
    validUntil: "11 Mar 2031",
    scope: "Licence to use the ISI Standard Mark",
    details: ["Hardness class 50 & 80", "Nominal size DN 80 – 2000 mm", "Application types WA & WC"],
    preview: is5382Preview,
    logo: isiLogo,
    file: "/certificates/bis-is-5382.pdf",
    fileType: "PDF",
    verify: { label: "manakonline.in", url: "https://www.manakonline.in" },
  },
  {
    slug: "bis-is-7466",
    standard: "IS 7466",
    title: "Rubber gaskets for pressure cookers",
    issuer: "Bureau of Indian Standards (ISI mark)",
    categories: ["bis"],
    number: "CM/L-7200329312",
    issued: "13 Mar 2026",
    validUntil: "12 Mar 2031",
    scope: "Licence to use the ISI Standard Mark",
    details: ["Outer lid gaskets, Group I: 1 to 6.5 L"],
    preview: is7466Preview,
    logo: isiLogo,
    file: "/certificates/bis-is-7466.pdf",
    fileType: "PDF",
    verify: { label: "manakonline.in", url: "https://www.manakonline.in" },
  },
];

/** Distinct issuing organisations, for the page stats. */
export const ISSUER_COUNT = new Set(
  CERTIFICATES.map((c) => c.issuer.split(" (")[0].replace(/ Pvt Ltd| Ltd, UK/, "")),
).size;
