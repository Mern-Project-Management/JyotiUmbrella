export interface UmbrellaTheme {
  color: string; // Single solid color for the whole umbrella canopy
  metalColor?: string;
  gripColor?: string;
  metalness: number;
  roughness: number;
  clearcoat?: number;
  transmission?: number; // for transparent umbrella
  opacity?: number;
  transparent?: boolean;
  scale: number;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  headline: string;
  description: string;
  specs: string[];
  productCount: number;
  link: string;
  tag: string;
  theme: UmbrellaTheme;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "01",
    name: "Automatic Umbrellas",
    slug: "automatic-umbrellas",
    headline: "Instant Kinetic Deployment",
    description:
      "Engineered with a high-tension spring system for rapid 0.3s one-touch opening and anti-rebound closure.",
    specs: ["0.3s Rapid Release", "Anti-Rebound Spring", "Teflon™ Coated"],
    productCount: 18,
    link: "/products/automatic-umbrellas",
    tag: "Performance",
    theme: {
      color: "#111215", // 01: Default Classic Obsidian Black
      metalColor: "#18181b",
      metalness: 0.15,
      roughness: 0.45,
      scale: 1.05,
    },
  },
  {
    id: "02",
    name: "Compact Umbrellas",
    slug: "compact-umbrellas",
    headline: "Everyday Carry Perfection",
    description:
      "Ultra-slim 3-fold chassis designed to slip effortlessly into briefcases, tailored coats, and carry-ons.",
    specs: ["24cm Folded Length", "210g Featherweight", "Aircraft Aluminum"],
    productCount: 24,
    link: "/products/compact-umbrellas",
    tag: "Everyday",
    theme: {
      color: "#f59e0b", // 02: Vibrant Amber Ochre
      metalColor: "#d4d4d8",
      metalness: 0.25,
      roughness: 0.35,
      scale: 0.95,
    },
  },
  {
    id: "03",
    name: "Folding Umbrellas",
    slug: "folding-umbrellas",
    headline: "Dual-Action Architecture",
    description:
      "Heavy-duty multi-section ribs paired with flexible fiberglass tips that absorb turbulent downtown gusts.",
    specs: ["Multi-Segment Spine", "Fiberglass Flex", "Water-Repellent Pongee"],
    productCount: 16,
    link: "/products/folding-umbrellas",
    tag: "Commuter",
    theme: {
      color: "#2563eb", // 03: Sapphire Royal Blue
      metalColor: "#09090b",
      metalness: 0.2,
      roughness: 0.4,
      scale: 1.0,
    },
  },
  {
    id: "04",
    name: "Golf Umbrellas",
    slug: "golf-umbrellas",
    headline: "Maximum Dual-Canopy Span",
    description:
      "Expansive 155cm double canopy featuring aerodynamic pressure bypass vents and reinforced fiberglass shaft.",
    specs: ["155cm Storm Span", "Dual-Canopy Vent", "Lightning-Resistant"],
    productCount: 12,
    link: "/products/golf-umbrellas",
    tag: "Sport",
    theme: {
      color: "#047857", // 04: British Racing Emerald Green
      metalColor: "#e4e4e7",
      metalness: 0.2,
      roughness: 0.35,
      scale: 1.15,
    },
  },
  {
    id: "05",
    name: "Windproof Umbrellas",
    slug: "windproof-umbrellas",
    headline: "Gale-Tunnel Certified",
    description:
      "Engineered with inverted-flex rib architecture tested to withstand head-on 120 km/h wind shear.",
    specs: ["120 km/h Tunnel Tested", "Titanium Rib Joint", "Memory Flex Frame"],
    productCount: 14,
    link: "/products/windproof-umbrellas",
    tag: "Extreme",
    theme: {
      color: "#475569", // 05: Storm Titanium Slate Grey
      metalColor: "#1e293b",
      metalness: 0.25,
      roughness: 0.6,
      scale: 1.05,
    },
  },
  {
    id: "06",
    name: "Travel Umbrellas",
    slug: "travel-umbrellas",
    headline: "Sub-Zero Packability",
    description:
      "Designed for global transit with TSA-compliant dimensions, quick-drying nano coating, and protective carry sheath.",
    specs: ["Quick-Dry Hydrophobic", "Zippered Travel Hardcase", "UV 50+ Shield"],
    productCount: 20,
    link: "/products/travel-umbrellas",
    tag: "Voyage",
    theme: {
      color: "#be123c", // 06: Ruby Crimson Wine Red
      metalColor: "#cbd5e1",
      clearcoat: 0.8,
      metalness: 0.2,
      roughness: 0.3,
      scale: 1.0,
    },
  },
  {
    id: "07",
    name: "Premium Umbrellas",
    slug: "premium-umbrellas",
    headline: "Bespoke Italian Craftsmanship",
    description:
      "Solid hand-turned chestnut wood handles, 24-karat gold-plated ferrule rings, and bespoke silk-weave canopy.",
    specs: ["Hand-Carved Chestnut", "24K Gold Details", "Bespoke Woven Silk"],
    productCount: 8,
    link: "/products/premium-umbrellas",
    tag: "Bespoke",
    theme: {
      color: "#ca8a04", // 07: Champagne Warm Gold
      metalColor: "#f59e0b",
      gripColor: "#451a03",
      metalness: 0.45,
      roughness: 0.3,
      scale: 1.08,
    },
  },
  {
    id: "08",
    name: "Transparent Umbrellas",
    slug: "transparent-umbrellas",
    headline: "Cinematic Panoramic Clarity",
    description:
      "Optically pure POE dome structure offering 360° visibility in heavy downpours with reinforced rib tips.",
    specs: ["High-Clarity POE", "Deep Cloche Dome", "Matte Black Finishes"],
    productCount: 10,
    link: "/products/transparent-umbrellas",
    tag: "Editorial",
    theme: {
      color: "#ffffff", // 08: Optical Crystal Clear Transparent
      metalColor: "#09090b",
      transmission: 0.95,
      opacity: 0.55,
      transparent: true,
      roughness: 0.05,
      metalness: 0.1,
      clearcoat: 1.0,
      scale: 1.02,
    },
  },
];
