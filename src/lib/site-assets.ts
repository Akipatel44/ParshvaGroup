import slide1 from "@/assets/slide-1.jpg";
import slide2 from "@/assets/slide-2.jpg";
import slide3 from "@/assets/slide-3.jpg";
import whyTeam from "@/assets/why-team.jpg";
import whySupport from "@/assets/why-support.jpg";
import whyGlobal from "@/assets/why-global.jpg";

export const IMAGES = {
  heroSlides: [slide1, slide2, slide3],
  factory:
    "/media/2025/02/indu-1536x865.webp",
  about: "/media/2025/03/about.webp",
  productBanner: "/media/2025/03/Bn1.webp",
  qc: [
    "/media/2025/02/4.webp",
    "/media/2025/02/5.webp",
    "/media/2025/02/6.webp",
  ],
  industries: [
    "/media/2025/02/1-1.webp",
    "/media/2025/02/2-1.webp",
    "/media/2025/02/3-1.webp",
    "/media/2025/02/4-1.webp",
    "/media/2025/02/5-1.webp",
    "/media/2025/02/6-1.webp",
  ],
  whyUs: {
    team: whyTeam,
    support: whySupport,
    smart: whyGlobal,
  },
  products: {
    rubberProfile:
      "/media/2023/07/Rubber-Profile.webp",
    siliconeGasket:
      "/media/2023/07/Silicon-Rubber-Gasket.webp",
    oRing: "/media/2025/02/O-Ring.webp",
    agriGasket:
      "/media/2025/02/Agriculture-Pipe-Gaskets.webp",
    mechanicalGaskets:
      "/media/2025/02/Mechanical-Gaskets.webp",
  },
  productHero: {
    rubberProfile:
      "/media/2025/03/Rubber-Profiles.webp",
    siliconeGasket:
      "/media/2025/03/Silicon-Rubber-Gasket-1.webp",
    oRing: "/media/2025/03/O-Ring.webp",
    agriGasket:
      "/media/2025/02/Agriculture-Pipe-Gaskets-300x300.webp",
    mechanicalGaskets:
      "/media/2025/03/Mechanical-Gaskets.webp",
  },
};

export const INDUSTRIES = [
  { name: "Automotive", image: IMAGES.industries[0] },
  { name: "Home Appliance", image: IMAGES.industries[1] },
  { name: "Medical", image: IMAGES.industries[2] },
  { name: "Electrical", image: IMAGES.industries[3] },
  { name: "Furniture & Architecture", image: IMAGES.industries[4] },
  { name: "Engineering", image: IMAGES.industries[5] },
];

export type ProductItem = {
  slug: string;
  name: string;
  image: string;
  category: "gasket" | "rubber" | "product";
};

export const PRODUCT_CATALOG: ProductItem[] = [
  // Gasket Products
  {
    slug: "agriculture-pipe-gasket",
    name: "Agriculture Pipe Gaskets",
    image:
      "/media/2025/02/Agriculture-Pipe-Gaskets-300x300.webp",
    category: "gasket",
  },
  {
    slug: "mechanical-gaskets",
    name: "Mechanical Gaskets",
    image:
      "/media/2025/03/Mechanical-Gaskets.webp",
    category: "gasket",
  },
  {
    slug: "push-on-rubber-gasket",
    name: "Push-On Gasket",
    image:
      "/media/2025/03/Push-In-Gasket.webp",
    category: "gasket",
  },
  {
    slug: "pvc-joint-gasket",
    name: "PVC Joint Gasket",
    image:
      "/media/2025/03/PVC-Joint-Gasket.webp",
    category: "gasket",
  },
  {
    slug: "silicon-rubber-gasket",
    name: "Silicon Rubber Gasket",
    image:
      "/media/2025/03/Silicon-Rubber-Gasket-1.webp",
    category: "gasket",
  },
  {
    slug: "transition-gaskets",
    name: "Transition Gaskets",
    image:
      "/media/2025/03/Transition-Gaskets.webp",
    category: "gasket",
  },

  // Rubber Products
  {
    slug: "rubber-bumpers",
    name: "Rubber Bumpers",
    image:
      "/media/2025/03/Rubber-Bumpers.webp",
    category: "rubber",
  },
  {
    slug: "rubber-molded-parts",
    name: "Rubber Molded Parts",
    image:
      "/media/2025/03/Rubber-Molded-parts.webp",
    category: "rubber",
  },
  {
    slug: "rubber-mounting",
    name: "Rubber Mounting",
    image:
      "/media/2025/03/Rubber-mounting.webp",
    category: "rubber",
  },
  {
    slug: "rubber-profile",
    name: "Rubber Profiles",
    image:
      "/media/2025/03/Rubber-Profiles.webp",
    category: "rubber",
  },
  {
    slug: "rubber-seals",
    name: "Rubber Seals",
    image:
      "/media/2025/03/Rubber-seals.webp",
    category: "rubber",
  },

  // Products
  {
    slug: "anti-vibration-pads",
    name: "Anti-Vibration Pads",
    image:
      "/media/2025/03/Anti-Vibration-pads.webp",
    category: "product",
  },
  {
    slug: "bellows",
    name: "Bellows",
    image: "/media/2025/03/Bellows.webp",
    category: "product",
  },
  {
    slug: "conveyor-belt-sheet",
    name: "Conveyor Belt Sheet",
    image:
      "/media/2025/03/Conveyor-Belt.webp",
    category: "product",
  },
  {
    slug: "dust-covers",
    name: "Dust Covers",
    image: "/media/2025/03/Dust-Cover.webp",
    category: "product",
  },
  {
    slug: "epdm-strips",
    name: "EPDM Strips",
    image:
      "/media/2025/03/EPDM-Strips.webp",
    category: "product",
  },
  {
    slug: "floor-mats",
    name: "Floor Mats",
    image: "/media/2025/03/Floor-Mats.webp",
    category: "product",
  },
  {
    slug: "mud-flaps",
    name: "Mud Flaps",
    image: "/media/2025/03/Mud-flaps.webp",
    category: "product",
  },
  {
    slug: "o-ring",
    name: "O Rings",
    image: "/media/2025/03/O-Ring.webp",
    category: "product",
  },
  {
    slug: "silicon-solar-ring",
    name: "Silicon Solar Ring",
    image:
      "/media/2025/03/Silicon-solar-ring.webp",
    category: "product",
  },
];

export const GASKET_PRODUCTS = PRODUCT_CATALOG.filter(
  (p) => p.category === "gasket",
);
export const RUBBER_PRODUCTS = PRODUCT_CATALOG.filter(
  (p) => p.category === "rubber",
);
export const OTHER_PRODUCTS = PRODUCT_CATALOG.filter(
  (p) => p.category === "product",
);

// Legacy export used by existing homepage grid
export const PRODUCTS = [
  {
    slug: "rubber-profile" as const,
    name: "RUBBER PROFILE",
    image:
      "/media/2023/07/Rubber-Profile.webp",
  },
  {
    slug: "silicon-rubber-gasket" as const,
    name: "SILICONE RUBBER PROFILE",
    image:
      "/media/2023/07/Silicon-Rubber-Gasket.webp",
  },
  {
    slug: "o-ring" as const,
    name: "O RING",
    image: "/media/2025/02/O-Ring.webp",
  },
  {
    slug: "agriculture-pipe-gasket" as const,
    name: "AGRICULTURE PIPE GASKET",
    image:
      "/media/2025/02/Agriculture-Pipe-Gaskets.webp",
  },
  {
    slug: "mechanical-gaskets" as const,
    name: "MECHANICAL GASKETS",
    image:
      "/media/2025/02/Mechanical-Gaskets.webp",
  },
];
