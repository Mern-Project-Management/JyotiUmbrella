import productImagesMap from "./productImagesMap.json";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductImage {
  src: string;
  label: string;
}

export interface ProductSpecs {
  foldedLength: string;
  openDiameter: string;
  weight: string;
  ribCount: string;
  frameMaterial: string;
  canopyFabric: string;
  coating: string;
  mechanism: string;
  windRating: string;
  uvRating: string;
  handleType: string;
}

export interface ProductItem {
  id: string;
  srNo: number;
  slug: string;
  name: string;
  tagline: string;
  category: string; // "gents" | "ladies"
  categoryName: string; // "GENTS" | "LADIES"
  brand: string; // "ESERIES" | "ARYA BY VEVEY"
  fabric: string;
  usp: string;
  size: string;
  spec: string;
  operation: string;
  assortments: string;
  handles: string;
  price: number;
  mrp: number;
  discount: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  bestseller?: boolean;
  moq: string;
  leadTime: string;
  packSize: string;
  form: string;
  images: ProductImage[];
  colors: ProductColor[];
  description: string;
  longDescription: string;
  features: string[];
  specs: ProductSpecs;
  bulkPricing: {
    tier1: string;
    tier2: string;
    tier3: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    canonicalUrl: string;
    ogImage: string;
  };
}

export const BRANDS_LIST = ["ESERIES", "ARYA BY VEVEY", "KIDRELLA"] as const;
export type BrandName = (typeof BRANDS_LIST)[number];

interface RawSheetRow {
  srNo: number;
  name: string;
  description: string;
  fabric: string;
  usp: string;
  size: string;
  spec: string;
  operation: string;
  assortments: string;
  handles: string;
  categoryName: "GENTS" | "LADIES";
  brand: "ESERIES" | "ARYA BY VEVEY";
}

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function createSpreadsheetProduct(row: RawSheetRow): ProductItem {
  const slug = toSlug(row.name);
  const categorySlug = row.categoryName.toLowerCase();
  const isLong = row.spec.toUpperCase().includes("LONG");
  const isLadies = row.categoryName === "LADIES";

  const defaultImage = isLong
    ? "/images/products/categories/compact-umbrellas/open.jpg"
    : isLadies
      ? "/images/products/categories/compact-umbrellas/duo.jpg"
      : "/images/products/categories/compact-umbrellas/closed.jpg";

  const folderImages = (productImagesMap as Record<string, string[]>)[
    String(row.srNo)
  ];
  const images: ProductImage[] =
    folderImages && folderImages.length > 0
      ? folderImages.map((src, idx) => ({
          src,
          label: `${row.name} - ${idx + 1}`,
        }))
      : [{ src: defaultImage, label: row.name }];

  return {
    id: `SR-${String(row.srNo).padStart(2, "0")}`,
    srNo: row.srNo,
    slug,
    name: row.name,
    tagline: `${row.brand} • ${row.spec} • ${row.usp}`,
    category: categorySlug,
    categoryName: row.categoryName,
    brand: row.brand,
    fabric: row.fabric,
    usp: row.usp,
    size: row.size,
    spec: row.spec,
    operation: row.operation,
    assortments: row.assortments,
    handles: row.handles,
    price: 0,
    mrp: 0,
    discount: "Wholesale",
    rating: 4.8,
    reviewsCount: 0,
    inStock: true,
    moq: "Wholesale / Bulk Orders",
    leadTime: "Factory Dispatch",
    packSize: `Assortment: ${row.assortments}`,
    form: `${row.spec} (${row.operation})`,
    images,
    colors: [
      { name: "Assorted", hex: "#18181b" },
      { name: "Classic Black", hex: "#09090b" },
    ],
    description: row.description,
    longDescription: `${row.name} by ${row.brand} (${row.categoryName}). ${row.description}. Crafted with ${row.fabric}, featuring ${row.usp} in ${row.size} size with ${row.spec} construction and ${row.operation} mechanism.`,
    features: [
      `Brand: ${row.brand}`,
      `Category: ${row.categoryName}`,
      `Fabric: ${row.fabric}`,
      `USP: ${row.usp}`,
      `Size: ${row.size}`,
      `Spec: ${row.spec}`,
      `Operation: ${row.operation}`,
      `Assortments: ${row.assortments}`,
      `Handles: ${row.handles}`,
    ],
    specs: {
      foldedLength: row.size,
      openDiameter: row.size,
      weight: "Standard",
      ribCount: row.usp,
      frameMaterial: row.spec,
      canopyFabric: row.fabric,
      coating: row.usp,
      mechanism: row.operation,
      windRating: row.spec,
      uvRating: "UV Protective",
      handleType: row.handles,
    },
    bulkPricing: {
      tier1: "Contact for Wholesale Quote",
      tier2: "Custom Assortment Available",
      tier3: "Factory Direct Bulk Pricing",
    },
    faqs: [
      {
        question: `What are the assortments and handle options for ${row.name}?`,
        answer: `Assortments: ${row.assortments}. Handles: ${row.handles}.`,
      },
    ],
    seo: {
      metaTitle: `${row.name} | ${row.brand} ${row.categoryName} Umbrella | Jyoti Umbrella`,
      metaDescription: `Buy ${row.name} by ${row.brand} — ${row.description}. ${row.spec} construction, ${row.fabric} fabric, ${row.usp}, size ${row.size}. Wholesale & bulk B2B orders available.`,
      keywords: [
        row.name.toLowerCase(),
        row.brand.toLowerCase(),
        row.categoryName.toLowerCase() + " umbrella",
        row.spec.toLowerCase(),
        row.usp.toLowerCase(),
        "wholesale umbrella india",
        "bulk umbrella supplier",
        "jyoti umbrella",
        "windproof umbrella",
        "b2b umbrella",
      ],
      canonicalUrl: `https://jyotiumbrella.com/${categorySlug}/${slug}`,
      ogImage: images[0]?.src || `/images/products/categories/${categorySlug}/duo.jpg`,
    },
  };
}

const SHEET_ROWS: RawSheetRow[] = [
  {
    srNo: 1,
    name: "ECONOMY AUTO 10K",
    description: "NYLON BLACK SILVER",
    fabric: "190T NYLON",
    usp: "10 RIBS",
    size: "23.5X10",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "1",
    handles: "4 TO 6 MIX",
    categoryName: "GENTS",
    brand: "ESERIES",
  },
  {
    srNo: 2,
    name: "EDWIN AUTO 10 K",
    description: "NYLON BLACK SILVER + BORDER",
    fabric: "190T NYLON",
    usp: "10 RIBS",
    size: "23.5X10",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "4 PIPINGS",
    handles: "MATCHING",
    categoryName: "GENTS",
    brand: "ESERIES",
  },
  {
    srNo: 3,
    name: "EARL AUTO YD 10K",
    description: "GENTS YARN DYED CHECKS",
    fabric: "190T NYLON",
    usp: "10 RIBS",
    size: "23.5X10",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "6 PRINTS",
    handles: "ASSORTED",
    categoryName: "GENTS",
    brand: "ESERIES",
  },
  {
    srNo: 4,
    name: "EXPRESS AUTO 10K",
    description: "GENTS CHECKS WITH BLACK COAT",
    fabric: "210T NYLON",
    usp: "10 RIBS",
    size: "23.5X10",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "6 PRINTS",
    handles: "ASSORTED",
    categoryName: "GENTS",
    brand: "ESERIES",
  },
  {
    srNo: 5,
    name: "ELEPHANT AUTO BLACK",
    description: "260T BLACK WITH CLOTH CASE",
    fabric: "260T PONGEE",
    usp: "OVERSIZE",
    size: "27X8",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "1",
    handles: "4 TO 6 MIX",
    categoryName: "GENTS",
    brand: "ESERIES",
  },
  {
    srNo: 6,
    name: "ELEPHANT AUTO BLACK GOLD",
    description: "210T BLACK WITH GOLD COAT CLOTH CASE",
    fabric: "PREMIUM NYLON WITH GOLD COAT",
    usp: "OVERSIZE GOLD COATING",
    size: "27X8",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "1",
    handles: "4 TO 6 MIX",
    categoryName: "GENTS",
    brand: "ESERIES",
  },
  {
    srNo: 7,
    name: "ELEPHANT AUTO HEAT EMBOSS",
    description: "GENTS MONO WITH HEAT EMBOSS WITH BLACK COAT",
    fabric: "PREMIUM NYLON WITH BLACK COAT",
    usp: "OVERSIZE HEAT EMBOSS",
    size: "27X8",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "4 COLORS",
    handles: "MATCHING",
    categoryName: "GENTS",
    brand: "ESERIES",
  },
  {
    srNo: 8,
    name: "ELEPHANT AUTO PRINT COAT",
    description: "GENTS PRINTS WITH BLACK COAT W CLOTH CASE",
    fabric: "PREMIUM NYLON WITH COLOR COAT",
    usp: "OVERSIZE BLACK COATING",
    size: "27X8",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "MULTIPLE PRINTS",
    handles: "ASSORTED",
    categoryName: "GENTS",
    brand: "ESERIES",
  },
  {
    srNo: 9,
    name: "ERICA AUTO 10K",
    description: "LADIES PRINTS WITH BLACK COAT",
    fabric: "190T NYLON",
    usp: "10 RIBS",
    size: "23.5X10",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "12 PRINTS",
    handles: "MATCHING",
    categoryName: "LADIES",
    brand: "ESERIES",
  },
  {
    srNo: 10,
    name: "EDEN AUTO BIRD 10K",
    description: "BIRDS SPECIAL PRINT WITH BLACK COAT",
    fabric: "SPECIAL PREMIUM FABRIC",
    usp: "10 RIBS",
    size: "23.5X10",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "12 PRINTS",
    handles: "MATCHING",
    categoryName: "LADIES",
    brand: "ESERIES",
  },
  {
    srNo: 11,
    name: "ELLA AUTO 10K",
    description: "LADIES PRINTS WITH SILVER COAT",
    fabric: "190T NYLON",
    usp: "10 RIBS",
    size: "23.5X10",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "12 PRINTS",
    handles: "MATCHING",
    categoryName: "LADIES",
    brand: "ESERIES",
  },
  {
    srNo: 12,
    name: "ELISHA AUTO 10K",
    description: "LADIES MONO COLORS WITH SILVER COAT",
    fabric: "190T NYLON",
    usp: "10 RIBS",
    size: "23.5X10",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "12 COLORS",
    handles: "MATCHING",
    categoryName: "LADIES",
    brand: "ESERIES",
  },
  {
    srNo: 13,
    name: "ELIZABETH AUTO MONO ROSE",
    description: "SPECIAL MONO FABRIC WITH ROSE COAT",
    fabric: "PREMIUM ROSE COAT FABRIC",
    usp: "OVERSIZE , ROSE COAT",
    size: "27X8",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "MULTIPLE PRINTS",
    handles: "MATCHING",
    categoryName: "LADIES",
    brand: "ESERIES",
  },
  {
    srNo: 14,
    name: "ELIZABETH AUTO PRINTS",
    description: "LADIES PREMIUM PRINTS",
    fabric: "190T NYLON",
    usp: "OVERSIZE",
    size: "27X8",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "MULTIPLE PRINTS",
    handles: "MATCHING",
    categoryName: "LADIES",
    brand: "ESERIES",
  },
  {
    srNo: 15,
    name: "ELIZABETH AUTO PRINT COAT",
    description: "LADIES PRINTS WITH COLOR COAT",
    fabric: "PREMIUM NYLON WITH COLOR COAT",
    usp: "OVERSIZE , COLOR COAT",
    size: "27X8",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "MULTIPLE PRINTS",
    handles: "MATCHING",
    categoryName: "LADIES",
    brand: "ESERIES",
  },
  {
    srNo: 16,
    name: "ELIZABETH AUTO MODERN ART",
    description: "SPECIAL ARTS PRINTS WITH BLACK COAT",
    fabric: "PREMIUM NYLON WITH BLACK COAT",
    usp: "OVERSIZE , BLACK COAT",
    size: "27X8",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "MULTIPLE PRINTS",
    handles: "MATCHING",
    categoryName: "LADIES",
    brand: "ESERIES",
  },
  {
    srNo: 17,
    name: "ELIZABETH AUTO WORLD SERIES",
    description: "SPECIAL WORLD CITIES PRINTS WITH BLACK COAT",
    fabric: "PREMIUM NYLON WITH BLACK COAT",
    usp: "OVERSIZE , BLACK COAT",
    size: "27X8",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "MULTIPLE PRINTS",
    handles: "MATCHING",
    categoryName: "LADIES",
    brand: "ESERIES",
  },
  {
    srNo: 18,
    name: "ELIZABETH AUTO MAGIC",
    description: "SPECIAL COLOR CHANGING PRINTS",
    fabric: "SPECIAL PONGEE FABRIC",
    usp: "OVERSIZE , BLACK COAT",
    size: "27X8",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "MULTIPLE PRINTS",
    handles: "MATCHING",
    categoryName: "LADIES",
    brand: "ESERIES",
  },
  {
    srNo: 19,
    name: "ELEGANT 27 PRINT GOLD",
    description: "LONG 27X8 FRP PRINT WITH GOLD COAT",
    fabric: "PREMIUM NYLON WITH GOLD COAT",
    usp: "WINDPROOF LONG",
    size: "27X8",
    spec: "LONG WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "6 COLORS",
    handles: "BEND",
    categoryName: "GENTS",
    brand: "ESERIES",
  },
  {
    srNo: 20,
    name: "ELEGANT 30 BLACK GOLD",
    description: "LONG 30X8 FRP BLACK WITH GOLD COAT",
    fabric: "PREMIUM NYLON WITH GOLD COAT",
    usp: "WINDPROOF LONG",
    size: "30X8",
    spec: "LONG WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "1",
    handles: "GOLF",
    categoryName: "GENTS",
    brand: "ESERIES",
  },
  {
    srNo: 21,
    name: "ELEGANT 30 HEAT EMBOSS",
    description: "LONG 30X8 FRP MONO HEAT EMBOSS WITH BLACK COAT",
    fabric: "PREMIUM NYLON WITH BLACK COAT",
    usp: "WINDPROOF LONG",
    size: "30X8",
    spec: "LONG WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "6",
    handles: "SPECIAL CROOK",
    categoryName: "GENTS",
    brand: "ESERIES",
  },
  {
    srNo: 22,
    name: "HERCULES BLACK SILVER",
    description: "ARYA NYLON GENTS BLACK SILVER",
    fabric: "ARYA NYLON WITH SILVER COATING",
    usp: "OVERSIZE",
    size: "27X8",
    spec: "2 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "1",
    handles: "ASSORTED",
    categoryName: "GENTS",
    brand: "ARYA BY VEVEY",
  },
  {
    srNo: 23,
    name: "HERCULES CHECKS SILVER",
    description: "ARYA NYLON GENTS CHECKS WITH SILVER",
    fabric: "ARYA NYLON WITH SILVER COATING",
    usp: "OVERSIZE",
    size: "27X8",
    spec: "2 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "6",
    handles: "ASSORTED",
    categoryName: "GENTS",
    brand: "ARYA BY VEVEY",
  },
  {
    srNo: 24,
    name: "HERCULES MONO EMBOSS",
    description: "ARYA NYLON GENTS MONO WITH BLACK COAT",
    fabric: "ARYA NYLON WITH SILVER COATING",
    usp: "OVERSIZE",
    size: "27X8",
    spec: "2 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "6",
    handles: "ASSORTED",
    categoryName: "GENTS",
    brand: "ARYA BY VEVEY",
  },
  {
    srNo: 25,
    name: "HERCULES AUTO 26 C/S",
    description: "ARYA NYLON GENTS CHECKS WITH SILVER",
    fabric: "ARYA NYLON WITH SILVER COATING",
    usp: "OVERSIZE",
    size: "26 AUTO",
    spec: "3 FOLD WINDPROOF",
    operation: "AUTOMATIC OPEN",
    assortments: "6",
    handles: "ASSORTED",
    categoryName: "GENTS",
    brand: "ARYA BY VEVEY",
  },
];

export const ALL_PRODUCTS: ProductItem[] = SHEET_ROWS.map(createSpreadsheetProduct);

export function getProductBySlug(slug: string): ProductItem | undefined {
  return ALL_PRODUCTS.find(
    (p) => p.slug === slug || p.id.toLowerCase() === slug.toLowerCase()
  );
}

export function getProductsByCategory(category: string): ProductItem[] {
  return ALL_PRODUCTS.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
}

export function getProductsByBrand(brand: string): ProductItem[] {
  return ALL_PRODUCTS.filter(
    (p) => p.brand.toLowerCase() === brand.toLowerCase()
  );
}

export function getAllProductSlugs(): string[] {
  return ALL_PRODUCTS.map((p) => p.slug);
}
