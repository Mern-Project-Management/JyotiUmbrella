import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import BrandsShowroomClient from "@/components/brands/BrandsShowroomClient";
import type { BrandItem, BrandProduct } from "@/components/brands/types";
import { getDb } from "@/lib/mongodb";
import defaultHomeContent from "@/data/homeContent.json";
import {
  DEFAULT_BRANDS_PAGE_CONTENT,
  type BrandsPageContent,
} from "@/app/api/brands-page/route";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const db = await getDb();
    const doc = await db
      .collection("brands_page_content")
      .findOne({ key: "main" });
    const title =
      doc?.seoTitle || DEFAULT_BRANDS_PAGE_CONTENT.seoTitle;
    const description =
      doc?.seoDescription || DEFAULT_BRANDS_PAGE_CONTENT.seoDescription;

    return {
      title,
      description,
      alternates: { canonical: "/brands" },
      openGraph: {
        title,
        description,
        url: "/brands",
        type: "website",
      },
    };
  } catch {
    return {
      title: DEFAULT_BRANDS_PAGE_CONTENT.seoTitle,
      description: DEFAULT_BRANDS_PAGE_CONTENT.seoDescription,
      alternates: { canonical: "/brands" },
    };
  }
}

export default async function BrandsPage() {
  const db = await getDb();

  const [rawBrands, pageDoc, rawCategories, rawProducts, homeDoc] = await Promise.all([
    db
      .collection("brands")
      .find({ isActive: { $ne: false } })
      .sort({ displayOrder: 1, title: 1, _id: 1 })
      .toArray(),
    db.collection("brands_page_content").findOne({ key: "main" }),
    db.collection("categories").find({}).toArray(),
    db
      .collection("products")
      .find({ isActive: { $ne: false } })
      .sort({ sortOrder: 1, name: 1 })
      .toArray(),
    db.collection("home_content").findOne({ _id: "main" as unknown as never }),
  ]);

  const hcBrands =
    ((homeDoc as { ourBrands?: { brands?: Array<{ name?: string; logo?: string; tagline?: string; description?: string; bullets?: string[] }> } } | null)
      ?.ourBrands?.brands) ||
    defaultHomeContent.ourBrands?.brands ||
    [];

  const catMap = new Map(
    rawCategories.map((c) => [
      String(c._id),
      { name: String(c.name || "Umbrellas"), slug: String(c.slug || "products") },
    ])
  );

  const brands: BrandItem[] = rawBrands.map((b) => {
    const bKey = String(b.slug || b.title || "").toLowerCase();
    const hcMatch = hcBrands.find((hb) => {
      const hn = (hb.name || "").toLowerCase();
      if (bKey.includes("vevey") && hn.includes("vevey")) return true;
      if (bKey.includes("kidrella") && hn.includes("kidrella")) return true;
      if (bKey.includes("eseries") && (hn.includes("eseries") || hn.includes("e·series") || hn.includes("e-series"))) return true;
      return hn === bKey;
    });
    return {
    _id: String(b._id),
    title: String(b.title || ""),
    name: b.name ? String(b.name) : String(b.title || ""),
    slug: String(b.slug || ""),
    logo: hcMatch?.logo || (b.logo ? String(b.logo) : b.image ? String(b.image) : undefined),
    image: hcMatch?.logo || (b.image ? String(b.image) : undefined),
    imageTitle: b.imageTitle ? String(b.imageTitle) : undefined,
    altText: b.altText ? String(b.altText) : undefined,
    tagline: b.tagline ? String(b.tagline) : hcMatch?.tagline,
    shortDescription: b.shortDescription ? String(b.shortDescription) : hcMatch?.description,
    fullDescription: b.fullDescription ? String(b.fullDescription) : undefined,
    heroImage: b.heroImage ? String(b.heroImage) : undefined,
    showcaseImage:
      (hcMatch as { showcaseImage?: string } | undefined)?.showcaseImage ||
      (b.showcaseImage ? String(b.showcaseImage) : undefined),
    mobileImage: b.mobileImage ? String(b.mobileImage) : undefined,
    optionalModelUrl: b.optionalModelUrl ? String(b.optionalModelUrl) : undefined,
    backgroundTheme: b.backgroundTheme as "dark" | "light" | "charcoal" | undefined,
    accentColor: b.accentColor ? String(b.accentColor) : undefined,
    highlights:
      (hcMatch as { bullets?: string[] } | undefined)?.bullets?.length
        ? (hcMatch as { bullets?: string[] }).bullets
        : Array.isArray(b.highlights)
        ? b.highlights.map(String)
        : undefined,
    displayOrder: typeof b.displayOrder === "number" ? b.displayOrder : 0,
    isActive: b.isActive !== false,
    seoTitle: b.seoTitle ? String(b.seoTitle) : undefined,
    seoDescription: b.seoDescription ? String(b.seoDescription) : undefined,
  };
  });

  const products: BrandProduct[] = rawProducts.map((p) => {
    const cat = catMap.get(String(p.categoryId));
    return {
      _id: String(p._id),
      name: String(p.name || ""),
      slug: String(p.slug || ""),
      brand: String(p.brand || ""),
      categoryName: cat?.name || "Umbrellas",
      categorySlug: p.categorySlug ? String(p.categorySlug) : cat?.slug || "products",
      shortDescription: p.shortDescription ? String(p.shortDescription) : undefined,
      primaryImage: p.primaryImage ? String(p.primaryImage) : undefined,
      thumbnail: p.thumbnail ? String(p.thumbnail) : undefined,
      modelCode: p.modelCode ? String(p.modelCode) : undefined,
    };
  });

  const pageContent: BrandsPageContent = pageDoc
    ? {
        ...DEFAULT_BRANDS_PAGE_CONTENT,
        heroEyebrow: pageDoc.heroEyebrow || DEFAULT_BRANDS_PAGE_CONTENT.heroEyebrow,
        heroHeading: pageDoc.heroHeading || DEFAULT_BRANDS_PAGE_CONTENT.heroHeading,
        heroDescription:
          pageDoc.heroDescription || DEFAULT_BRANDS_PAGE_CONTENT.heroDescription,
        primaryCtaText:
          pageDoc.primaryCtaText || DEFAULT_BRANDS_PAGE_CONTENT.primaryCtaText,
        secondaryCtaText:
          pageDoc.secondaryCtaText || DEFAULT_BRANDS_PAGE_CONTENT.secondaryCtaText,
        comparisonHeading:
          pageDoc.comparisonHeading || DEFAULT_BRANDS_PAGE_CONTENT.comparisonHeading,
        faqHeading: pageDoc.faqHeading || DEFAULT_BRANDS_PAGE_CONTENT.faqHeading,
        faqs:
          Array.isArray(pageDoc.faqs) && pageDoc.faqs.length > 0
            ? pageDoc.faqs
            : DEFAULT_BRANDS_PAGE_CONTENT.faqs,
        ctaHeading: pageDoc.ctaHeading || DEFAULT_BRANDS_PAGE_CONTENT.ctaHeading,
        ctaDescription:
          pageDoc.ctaDescription || DEFAULT_BRANDS_PAGE_CONTENT.ctaDescription,
        seoTitle: pageDoc.seoTitle || DEFAULT_BRANDS_PAGE_CONTENT.seoTitle,
        seoDescription:
          pageDoc.seoDescription || DEFAULT_BRANDS_PAGE_CONTENT.seoDescription,
      }
    : DEFAULT_BRANDS_PAGE_CONTENT;

  return (
    <>
      <Navbar />
      <BrandsShowroomClient
        brands={brands}
        products={products}
        pageContent={pageContent}
      />
      <FooterNew />
    </>
  );
}
