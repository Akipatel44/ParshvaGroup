import slide1 from "@/assets/slide-1.jpg";
import slide2 from "@/assets/slide-2.jpg";
import slide3 from "@/assets/slide-3.jpg";
import whyTeam from "@/assets/why-team.jpg";
import whySupport from "@/assets/why-support.jpg";
import whyGlobal from "@/assets/why-global.jpg";

export const IMAGES = {
  heroSlides: [slide1, slide2, slide3],
  factory:
    "https://parshvagroup.com/wp-content/uploads/2025/02/indu-1536x865.png",
  about: "https://parshvagroup.com/wp-content/uploads/2025/03/about.jpg",
  productBanner: "https://parshvagroup.com/wp-content/uploads/2025/03/Bn1.png",
  qc: [
    "https://parshvagroup.com/wp-content/uploads/2025/02/4.png",
    "https://parshvagroup.com/wp-content/uploads/2025/02/5.png",
    "https://parshvagroup.com/wp-content/uploads/2025/02/6.png",
  ],
  industries: [
    "https://parshvagroup.com/wp-content/uploads/2025/02/1-1.png",
    "https://parshvagroup.com/wp-content/uploads/2025/02/2-1.png",
    "https://parshvagroup.com/wp-content/uploads/2025/02/3-1.png",
    "https://parshvagroup.com/wp-content/uploads/2025/02/4-1.png",
    "https://parshvagroup.com/wp-content/uploads/2025/02/5-1.png",
    "https://parshvagroup.com/wp-content/uploads/2025/02/6-1.png",
  ],
  whyUs: {
    team: whyTeam,
    support: whySupport,
    smart: whyGlobal,
  },
  products: {
    rubberProfile:
      "https://parshvagroup.com/wp-content/uploads/2023/07/Rubber-Profile.png",
    siliconeGasket:
      "https://parshvagroup.com/wp-content/uploads/2023/07/Silicon-Rubber-Gasket.png",
    oRing: "https://parshvagroup.com/wp-content/uploads/2025/02/O-Ring.png",
    agriGasket:
      "https://parshvagroup.com/wp-content/uploads/2025/02/Agriculture-Pipe-Gaskets.png",
    mechanicalGaskets:
      "https://parshvagroup.com/wp-content/uploads/2025/02/Mechanical-Gaskets.png",
  },
  productHero: {
    rubberProfile:
      "https://parshvagroup.com/wp-content/uploads/2025/03/Rubber-Profiles.png",
    siliconeGasket:
      "https://parshvagroup.com/wp-content/uploads/2025/03/Silicon-Rubber-Gasket-1.png",
    oRing: "https://parshvagroup.com/wp-content/uploads/2025/03/O-Ring.png",
    agriGasket:
      "https://parshvagroup.com/wp-content/uploads/2025/02/Agriculture-Pipe-Gaskets-300x300.png",
    mechanicalGaskets:
      "https://parshvagroup.com/wp-content/uploads/2025/03/Mechanical-Gaskets.png",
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
      "https://parshvagroup.com/wp-content/uploads/2025/02/Agriculture-Pipe-Gaskets-300x300.png",
    category: "gasket",
  },
  {
    slug: "mechanical-gaskets",
    name: "Mechanical Gaskets",
    image:
      "https://parshvagroup.com/wp-content/uploads/2025/03/Mechanical-Gaskets.png",
    category: "gasket",
  },
  {
    slug: "push-on-rubber-gasket",
    name: "Push-On Gasket",
    image:
      "https://parshvagroup.com/wp-content/uploads/2025/03/Push-In-Gasket.png",
    category: "gasket",
  },
  {
    slug: "pvc-joint-gasket",
    name: "PVC Joint Gasket",
    image:
      "https://parshvagroup.com/wp-content/uploads/2025/03/PVC-Joint-Gasket.png",
    category: "gasket",
  },
  {
    slug: "silicon-rubber-gasket",
    name: "Silicon Rubber Gasket",
    image:
      "https://parshvagroup.com/wp-content/uploads/2025/03/Silicon-Rubber-Gasket-1.png",
    category: "gasket",
  },
  {
    slug: "transition-gaskets",
    name: "Transition Gaskets",
    image:
      "https://parshvagroup.com/wp-content/uploads/2025/03/Transition-Gaskets.png",
    category: "gasket",
  },

  // Rubber Products
  {
    slug: "rubber-bumpers",
    name: "Rubber Bumpers",
    image:
      "https://parshvagroup.com/wp-content/uploads/2025/03/Rubber-Bumpers.png",
    category: "rubber",
  },
  {
    slug: "rubber-molded-parts",
    name: "Rubber Molded Parts",
    image:
      "https://parshvagroup.com/wp-content/uploads/2025/03/Rubber-Molded-parts.png",
    category: "rubber",
  },
  {
    slug: "rubber-mounting",
    name: "Rubber Mounting",
    image:
      "https://parshvagroup.com/wp-content/uploads/2025/03/Rubber-mounting.png",
    category: "rubber",
  },
  {
    slug: "rubber-profile",
    name: "Rubber Profiles",
    image:
      "https://parshvagroup.com/wp-content/uploads/2025/03/Rubber-Profiles.png",
    category: "rubber",
  },
  {
    slug: "rubber-seals",
    name: "Rubber Seals",
    image:
      "https://parshvagroup.com/wp-content/uploads/2025/03/Rubber-seals.png",
    category: "rubber",
  },

  // Products
  {
    slug: "anti-vibration-pads",
    name: "Anti-Vibration Pads",
    image:
      "https://parshvagroup.com/wp-content/uploads/2025/03/Anti-Vibration-pads.png",
    category: "product",
  },
  {
    slug: "bellows",
    name: "Bellows",
    image: "https://parshvagroup.com/wp-content/uploads/2025/03/Bellows.png",
    category: "product",
  },
  {
    slug: "conveyor-belt-sheet",
    name: "Conveyor Belt Sheet",
    image:
      "https://parshvagroup.com/wp-content/uploads/2025/03/Conveyor-Belt.png",
    category: "product",
  },
  {
    slug: "dust-covers",
    name: "Dust Covers",
    image: "https://parshvagroup.com/wp-content/uploads/2025/03/Dust-Cover.png",
    category: "product",
  },
  {
    slug: "epdm-strips",
    name: "EPDM Strips",
    image:
      "https://parshvagroup.com/wp-content/uploads/2025/03/EPDM-Strips.png",
    category: "product",
  },
  {
    slug: "floor-mats",
    name: "Floor Mats",
    image: "https://parshvagroup.com/wp-content/uploads/2025/03/Floor-Mats.png",
    category: "product",
  },
  {
    slug: "mud-flaps",
    name: "Mud Flaps",
    image: "https://parshvagroup.com/wp-content/uploads/2025/03/Mud-flaps.png",
    category: "product",
  },
  {
    slug: "o-ring",
    name: "O Rings",
    image: "https://parshvagroup.com/wp-content/uploads/2025/03/O-Ring.png",
    category: "product",
  },
  {
    slug: "silicon-solar-ring",
    name: "Silicon Solar Ring",
    image:
      "https://parshvagroup.com/wp-content/uploads/2025/03/Silicon-solar-ring.png",
    category: "product",
  },
  {
    slug: "vitrified-clay-pipes",
    name: "Vitrified Clay Pipes",
    image:
      "https://parshvagroup.com/wp-content/uploads/2025/03/Vitrified-Clay-Pipes.png",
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
      "https://parshvagroup.com/wp-content/uploads/2023/07/Rubber-Profile.png",
  },
  {
    slug: "silicon-rubber-gasket" as const,
    name: "SILICONE RUBBER PROFILE",
    image:
      "https://parshvagroup.com/wp-content/uploads/2023/07/Silicon-Rubber-Gasket.png",
  },
  {
    slug: "o-ring" as const,
    name: "O RING",
    image: "https://parshvagroup.com/wp-content/uploads/2025/02/O-Ring.png",
  },
  {
    slug: "agriculture-pipe-gasket" as const,
    name: "AGRICULTURE PIPE GASKET",
    image:
      "https://parshvagroup.com/wp-content/uploads/2025/02/Agriculture-Pipe-Gaskets.png",
  },
  {
    slug: "mechanical-gaskets" as const,
    name: "MECHANICAL GASKETS",
    image:
      "https://parshvagroup.com/wp-content/uploads/2025/02/Mechanical-Gaskets.png",
  },
];
