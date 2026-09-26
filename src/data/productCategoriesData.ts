export interface UmbrellaTheme {
  color: string; // Primary canopy color
  alternateColor?: string; // Alternating panel color for dual-canopy / two-tone design
  edgeColor?: string; // Outer perimeter rim / border accent
  threadColor?: string; // Rib stitching thread accent
  metalColor?: string; // Central shaft, ribs, stretchers
  gripColor?: string; // Handle grip base tone
  handleType?: "automatic" | "compact" | "folding" | "golf" | "windproof" | "travel" | "premium" | "transparent";
  metalness: number;
  roughness: number;
  clearcoat?: number;
  transmission?: number; // for transparent umbrella
  opacity?: number;
  transparent?: boolean;
  scale: number;
  openRatio?: number; // degree of canopy opening (0.0 to 1.0)
  tiltX?: number; // custom display pitch
  tiltZ?: number; // custom display roll
}

export interface ProductCategoryImage {
  src: string;
  label: string;
  type: "duo" | "open" | "closed";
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
  images: {
    duo: string;
    open: string;
    closed: string;
  };
  gallery: ProductCategoryImage[];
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
   images: {
      duo: "/images/products/categories/transparent-umbrellas/duo.jpg",
      open: "/images/products/categories/transparent-umbrellas/open.jpg",
      closed: "/images/products/categories/transparent-umbrellas/closed.jpg",
    },
    gallery: [
      { src: "/images/products/categories/automatic-umbrellas/duo.jpg", label: "Duo View", type: "duo" },
      { src: "/images/products/categories/automatic-umbrellas/open.jpg", label: "Open Canopy", type: "open" },
      { src: "/images/products/categories/automatic-umbrellas/closed.jpg", label: "Folded Stick", type: "closed" },
    ],
    theme: {
      color: "#18181b", // 01: Obsidian Stealth Black
      alternateColor: "#111215", // Deep carbon alternate panel
      edgeColor: "#ed2690", // Cyber-pink signature perimeter accent
      threadColor: "#3f3f46",
      metalColor: "#52525b", // Brushed titanium hardware
      gripColor: "#09090b", // Sleek tech grip
      handleType: "automatic",
      metalness: 0.2,
      roughness: 0.42,
      scale: 0.85, // Bold prominent size
      openRatio: 1.0,
      tiltX: 0.24,
      tiltZ: 0.06,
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
    images: {
      duo: "/images/products/categories/premium-umbrellas/duo.jpg",
      open: "/images/products/categories/premium-umbrellas/open.jpg",
      closed: "/images/products/categories/premium-umbrellas/closed.jpg",
    },
    gallery: [
      { src: "/images/products/categories/compact-umbrellas/duo.jpg", label: "Duo View", type: "duo" },
      { src: "/images/products/categories/compact-umbrellas/open.jpg", label: "Open Canopy", type: "open" },
      { src: "/images/products/categories/compact-umbrellas/closed.jpg", label: "Folded Stick", type: "closed" },
    ],
    theme: {
      color: "#f59e0b", // 02: Vibrant Amber Ochre
      alternateColor: "#fbbf24", // Warm sunlit gold panels
      edgeColor: "#18181b", // Matte black border trim
      threadColor: "#d97706",
      metalColor: "#94a3b8", // Ultralight satin aluminum
      gripColor: "#27272a", // Miniature disc pocket grip
      handleType: "compact",
      metalness: 0.15,
      roughness: 0.38,
      scale: 0.72, // Compact portable proportion
      openRatio: 0.98,
      tiltX: 0.24,
      tiltZ: 0.06,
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
    images: {
      duo: "/images/products/categories/folding-umbrellas/duo.jpg",
      open: "/images/products/categories/folding-umbrellas/open.jpg",
      closed: "/images/products/categories/folding-umbrellas/closed.jpg",
    },
    gallery: [
      { src: "/images/products/categories/folding-umbrellas/duo.jpg", label: "Duo View", type: "duo" },
      { src: "/images/products/categories/folding-umbrellas/open.jpg", label: "Open Canopy", type: "open" },
      { src: "/images/products/categories/folding-umbrellas/closed.jpg", label: "Folded Stick", type: "closed" },
    ],
    theme: {
      color: "#1d4ed8", // 03: Royal Sapphire Blue
      alternateColor: "#2563eb", // Vibrant cobalt
      edgeColor: "#93c5fd", // Frost blue accent piping
      threadColor: "#60a5fa",
      metalColor: "#334155", // High-flex fiberglass joint alloy
      gripColor: "#1e293b", // Ergonomic commuter ribbed handle
      handleType: "folding",
      metalness: 0.18,
      roughness: 0.36,
      scale: 0.82,
      openRatio: 1.0,
      tiltX: 0.24,
      tiltZ: 0.06,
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
    images: {
      duo: "/images/products/categories/golf-umbrellas/duo.jpg",
      open: "/images/products/categories/golf-umbrellas/open.jpg",
      closed: "/images/products/categories/golf-umbrellas/closed.jpg",
    },
    gallery: [
      { src: "/images/products/categories/golf-umbrellas/duo.jpg", label: "Duo View", type: "duo" },
      { src: "/images/products/categories/golf-umbrellas/open.jpg", label: "Open Canopy", type: "open" },
      { src: "/images/products/categories/golf-umbrellas/closed.jpg", label: "Folded Stick", type: "closed" },
    ],
    theme: {
      color: "#047857", // 04: British Racing Emerald Green
      alternateColor: "#064e3b", // Deep forest dual-vent layer
      edgeColor: "#ffffff", // White tournament championship rim
      threadColor: "#a7f3d0",
      metalColor: "#18181b", // Heavy-duty tournament composite shaft
      gripColor: "#111827", // Extended straight textured golf sports grip
      handleType: "golf",
      metalness: 0.1,
      roughness: 0.48,
      scale: 0.98, // Heroic expansive 155cm span!
      openRatio: 1.0,
      tiltX: 0.24,
      tiltZ: 0.06,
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
    images: {
      duo: "/images/products/categories/windproof-umbrellas/duo.jpg",
      open: "/images/products/categories/windproof-umbrellas/open.jpg",
      closed: "/images/products/categories/windproof-umbrellas/closed.jpg",
    },
    gallery: [
      { src: "/images/products/categories/windproof-umbrellas/duo.jpg", label: "Duo View", type: "duo" },
      { src: "/images/products/categories/windproof-umbrellas/open.jpg", label: "Open Canopy", type: "open" },
      { src: "/images/products/categories/windproof-umbrellas/closed.jpg", label: "Folded Stick", type: "closed" },
    ],
    theme: {
      color: "#475569", // 05: Storm Titanium Slate Grey
      alternateColor: "#334155", // Graphite storm panel
      edgeColor: "#0f172a", // Reinforced double-bonded seam
      threadColor: "#94a3b8",
      metalColor: "#020617", // Blackened titanium memory frame
      gripColor: "#09090b", // Knurled tactical all-weather grip
      handleType: "windproof",
      metalness: 0.3,
      roughness: 0.38,
      scale: 0.88,
      openRatio: 1.0,
      tiltX: 0.24,
      tiltZ: 0.06,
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
    images: {
      duo: "/images/products/categories/travel-umbrellas/duo.jpg",
      open: "/images/products/categories/travel-umbrellas/open.jpg",
      closed: "/images/products/categories/travel-umbrellas/closed.jpg",
    },
    gallery: [
      { src: "/images/products/categories/travel-umbrellas/duo.jpg", label: "Duo View", type: "duo" },
      { src: "/images/products/categories/travel-umbrellas/open.jpg", label: "Open Canopy", type: "open" },
      { src: "/images/products/categories/travel-umbrellas/closed.jpg", label: "Folded Stick", type: "closed" },
    ],
    theme: {
      color: "#be123c", // 06: Ruby Crimson Wine Red
      alternateColor: "#e11d48", // Rose crimson accent
      edgeColor: "#ffe4e6", // Reflective silver safety piping
      threadColor: "#fda4af",
      metalColor: "#cbd5e1", // Ultralight brushed aviation aluminum
      gripColor: "#881337", // Matching streamlined capsule grip
      handleType: "travel",
      clearcoat: 0.85,
      metalness: 0.2,
      roughness: 0.25,
      scale: 0.80,
      openRatio: 1.0,
      tiltX: 0.24,
      tiltZ: 0.06,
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
    images: {
      duo: "/images/products/categories/premium-umbrellas/duo.jpg",
      open: "/images/products/categories/premium-umbrellas/open.jpg",
      closed: "/images/products/categories/premium-umbrellas/closed.jpg",
    },
    gallery: [
      { src: "/images/products/categories/premium-umbrellas/duo.jpg", label: "Duo View", type: "duo" },
      { src: "/images/products/categories/premium-umbrellas/open.jpg", label: "Open Canopy", type: "open" },
      { src: "/images/products/categories/premium-umbrellas/closed.jpg", label: "Folded Stick", type: "closed" },
    ],
    theme: {
      color: "#ca8a04", // 07: Champagne Warm Silk Gold
      alternateColor: "#a16207", // Deep amber woven silk
      edgeColor: "#eab308", // 24K gold woven perimeter trim
      threadColor: "#fde047",
      metalColor: "#f59e0b", // 24K Polished Gold ferrule & rib tips
      gripColor: "#3e1806", // Hand-carved solid chestnut wood
      handleType: "premium",
      metalness: 0.4,
      roughness: 0.24,
      clearcoat: 0.7,
      scale: 0.90, // Luxury bespoke stature
      openRatio: 1.0,
      tiltX: 0.24,
      tiltZ: 0.06,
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
    images: {
      duo: "/images/products/categories/transparent-umbrellas/duo.jpg",
      open: "/images/products/categories/transparent-umbrellas/open.jpg",
      closed: "/images/products/categories/transparent-umbrellas/closed.jpg",
    },
    gallery: [
      { src: "/images/products/categories/transparent-umbrellas/duo.jpg", label: "Duo View", type: "duo" },
      { src: "/images/products/categories/transparent-umbrellas/open.jpg", label: "Open Canopy", type: "open" },
      { src: "/images/products/categories/transparent-umbrellas/closed.jpg", label: "Folded Stick", type: "closed" },
    ],
    theme: {
      color: "#ffffff", // 08: Optical Crystal POE Dome (transmission 0.96)
      alternateColor: "#ffffff",
      edgeColor: "#09090b", // Bold graphic black perimeter rim
      threadColor: "#27272a",
      metalColor: "#09090b", // Deep black skeleton visible through glass canopy
      gripColor: "#09090b", // High-gloss black handle
      handleType: "transparent",
      transmission: 0.96, // True crystal transparency
      opacity: 1.0,
      transparent: true,
      roughness: 0.03,
      metalness: 0.05,
      clearcoat: 1.0,
      scale: 0.86,
      openRatio: 0.96, // Deep cloche bubble canopy curve
      tiltX: 0.24,
      tiltZ: 0.06,
    },
  },
];
