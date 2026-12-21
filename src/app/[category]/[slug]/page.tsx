import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import PageBanner from "@/components/PageBanner";
import InquireButton from "@/components/ui/InquireButton";
import ProductInquiryModalButton from "@/components/ui/ProductInquiryModalButton";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Package,
} from "lucide-react";
import { getProductBySlugs, listProducts } from "@/services/catalogue.service";
import type { ProductDoc } from "@/types/catalogue";
import FaqAccordion from "@/components/ui/FaqAccordion";
import ProductGallery from "@/components/ui/ProductGallery";
import ProductTabs from "@/components/ui/ProductTabs";
import ProductColorPicker from "@/components/ui/ProductColorPicker";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category: categorySlug, slug: productSlug } = await params;
  const result = await getProductBySlugs(categorySlug, productSlug);
  if (!result) return {};
  const { product } = result;
  const seo = product.seo || {};
  return {
    title: seo.metaTitle || `${product.name} | Jyoti Umbrella`,
    description: seo.metaDescription || product.shortDescription || product.tagline || undefined,
    keywords: Array.isArray(seo.keywords) && seo.keywords.length > 0 ? seo.keywords : undefined,
    alternates: seo.canonicalUrl ? { canonical: seo.canonicalUrl } : undefined,
    openGraph: {
      title: seo.metaTitle || product.name,
      description: seo.metaDescription || product.shortDescription || undefined,
      images: seo.ogImage ? [seo.ogImage] : product.primaryImage ? [product.primaryImage] : undefined,
    },
  };
}

export default async function DynamicProductDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category: categorySlug, slug: productSlug } = await params;
  const result = await getProductBySlugs(categorySlug, productSlug);
  if (!result) notFound();

  const { category, product } = result;

  const { items: related } = await listProducts({
    categoryId: category._id,
    activeOnly: true,
    limit: 4,
  });
  const relatedProducts = related.filter((r) => r.slug !== product.slug).slice(0, 3);

  const allImages: { src: string; label: string }[] = [];
  if (product.primaryImage) allImages.push({ src: product.primaryImage, label: "Front View" });
  if (product.thumbnail && product.thumbnail !== product.primaryImage)
    allImages.push({ src: product.thumbnail, label: "Thumbnail View" });
  product.gallery?.forEach((g, i) => {
    if (!allImages.find((im) => im.src === g.url))
      allImages.push({ src: g.url, label: g.label || `View ${i + 1}` });
  });
  if (allImages.length === 0) allImages.push({ src: "/banner2.png", label: "Product Image" });

  const specs = product.specifications ?? {};
  const specRows: { label: string; value: string }[] = [
    specs.foldedLength && { label: "Folded Length", value: specs.foldedLength },
    specs.arcSpan && { label: "Open Canopy Arc Span", value: specs.arcSpan },
    specs.weight && { label: "Total Net Weight", value: specs.weight },
    specs.ribCount && { label: "Rib Configuration", value: specs.ribCount },
    specs.ribMaterial && { label: "Rib Material", value: specs.ribMaterial },
    specs.shaftMaterial && { label: "Frame & Shaft Alloy", value: specs.shaftMaterial },
    specs.canopyMaterial && { label: "Canopy Fabric Weave", value: specs.canopyMaterial },
    specs.coating && { label: "Hydrophobic Coating", value: specs.coating },
    specs.windResistance && { label: "Wind Defense Resistance", value: specs.windResistance },
    specs.uvProtection && { label: "UV Protection Rating", value: specs.uvProtection },
    specs.mechanism && { label: "Mechanism", value: specs.mechanism },
    ...(Object.entries(specs.additionalSpecifications ?? {}).map(([k, v]) => ({
      label: k,
      value: v,
    }))),
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <>
      {product.seo?.schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: product.seo.schema }}
        />
      )}
      <Navbar />

      <main className="min-h-screen bg-white text-zinc-900 relative">
        {/* Subtle Repeating Multi-Style Umbrella SVG Background Pattern */}
        <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.04]">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="umbrella-bg-pattern" width="240" height="240" patternUnits="userSpaceOnUse">
                {/* Upright Scalloped Umbrella */}
                <g transform="translate(20, 20)" fill="none" stroke="#171717" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M40 12C20 12 8 26 8 42c5-3 10-3 16 0 5-3 11-3 16 0 5-3 11-3 16 0 6-3 11-3 16 0 0-16-12-30-32-30z" />
                  <path d="M40 12c-8 8-12 18-16 30M40 12c8 8 12 18 16 30M40 8v4M40 42v26a6 6 0 0 1-12 0" />
                </g>
                {/* Tilted Open Umbrella + Raindrops */}
                <g transform="translate(135, 25) rotate(20 35 35)" fill="none" stroke="#ed2690" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M35 10C18 10 6 22 6 38h58C64 22 52 10 35 10z" />
                  <path d="M35 10c-6 8-10 18-12 28M35 10c6 8 10 18 12 28M35 6v4M35 38v24a5 5 0 0 1-10 0" />
                </g>
                <path d="M135 28c0 3-2 5-2 5s-2-2-2-5a2 2 0 0 1 4 0zM146 20c0 3-2 5-2 5s-2-2-2-5a2 2 0 0 1 4 0z" fill="#ed2690" />
                {/* Folded / Closed Umbrella */}
                <g transform="translate(35, 140) rotate(-18 25 35)" fill="none" stroke="#171717" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M25 8L14 54h22L25 8z" />
                  <path d="M25 8V4M25 54v16a5 5 0 0 1-10 0" />
                </g>
                {/* Classic Ribbed Umbrella */}
                <g transform="translate(140, 140)" fill="none" stroke="#171717" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M40 14C20 14 8 28 8 44h64c0-16-12-30-32-30z" />
                  <path d="M40 14v30M40 14c-10 8-16 18-18 30M40 14c10 8 16 18 18 30M40 10v4M40 44v24a6 6 0 0 1-12 0" />
                </g>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#umbrella-bg-pattern)" />
          </svg>
        </div>
        {/* Page Banner */}
        <PageBanner
          title={product.bannerTitle || product.name}
          subtitle={`${category.name} • ${product.modelCode}`}
          description={product.bannerDescription || product.shortDescription || ""}
          breadcrumbItems={[
            // { label: "Products", href: "/products" },
            { label: category.name, href: `/${category.slug}` },
            { label: product.name },
          ]}
          icon={<Package className="w-8 h-8 text-[#ed2690]" />}
          backgroundImage={product.bannerImage || "/banner2.png"}
        />

        {/* ── Product Showcase ── */}
        <section className="py-16 sm:py-20 -mt-4 sm:-mt-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="mb-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">

                {/* LEFT: Image Gallery */}
                <div className="lg:col-span-6 flex flex-col gap-4">
                  <ProductGallery
                    images={allImages}
                    productName={product.name}
                    modelCode={product.modelCode}
                    isBestseller={product.isBestseller}
                  />
                </div>

                {/* RIGHT: Product Details */}
                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div>
                    {/* Brand / Category / Model pills */}
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="inline-block px-2.5 py-0.5 rounded-[6px] bg-pink-50 text-[#ed2690] border border-pink-200 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
                          {product.brand}
                        </span>
                        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                          {category.name}
                        </span>
                      </div>
                      <div className="flex items-center justify-end">
                        <span className="text-[10px] sm:text-[11px] font-mono font-bold text-zinc-400">
                          {product.modelCode}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-zinc-950 tracking-tight mb-2 leading-[1.15]">
                      {product.name}
                    </h1>

                    {/* Tagline */}
                    {product.tagline && (
                      <p className="text-xs sm:text-sm text-[#ed2690] font-semibold leading-relaxed mb-2">
                        {product.tagline}
                      </p>
                    )}

                    {/* Detailed Description */}
                    {(product.shortDescription) && (
                      <p className="text-[13.5px] sm:text-sm text-zinc-600 leading-[1.75] mb-5 pb-5 border-b border-zinc-100">
                        {product.shortDescription}
                      </p>
                    )}

                    {/* ── Color Swatches + Quick Stats ── */}
                    {/* <ProductColorPicker
                      colors={(product.colors ?? []).map((c) => ({
                        name: c.name,
                        hex: c.hex ?? undefined,
                      }))}
                      quickStats={[]}
                    /> */}

                    {/* Quick Spec Grid */}
                    {/* {specRows.length > 0 && (
                      <dl className="grid grid-cols-3 gap-2.5 p-3 rounded-xl bg-zinc-50 border border-zinc-200/80 mt-3 mb-2 text-xs">
                        {specRows.slice(0, 8).map(({ label, value }) => (
                          <div key={label}>
                            <dt className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">
                              {label}
                            </dt>
                            <dd className="text-zinc-900 font-semibold mt-0.5">{value}</dd>
                          </div>
                        ))}
                      </dl>
                    )} */}
                  </div>

                  {/* CTAs */}
                  <div className="">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <ProductInquiryModalButton
                        productName={product.name}
                        productSlug={product.slug}
                        modelCode={product.modelCode}
                        categoryName={category.name}
                        className="flex-1 justify-between"
                      />
                      <InquireButton
                        href="/customize-umbrella"
                        text="Customize With Logo"
                        size="md"
                        variant="dark"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── In-Depth Tabs ── */}
            {(product.features?.length || product.engineeringHighlights?.length || specRows.length > 0) && (
              <ProductTabs
                productName={product.name}
                description={product.description || ""}
                features={[...(product.features ?? []), ...(product.engineeringHighlights ?? [])]}
                specRows={specRows}
              />
            )}

            {/* ── Detailed Description ── */}
            {(product.description || product.shortDescription) && (
              <div className="mb-8 rounded-2xl bg-white border border-zinc-200/80 p-6 sm:p-8 shadow-2xs">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#ed2690]">
                  Product Overview
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-zinc-900 mt-1 mb-3">
                  Detailed Description — {product.name}
                </h3>
                <div
                  className="text-sm text-zinc-600 leading-relaxed prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: product.description ?? "" }}
                />
              </div>
            )}

            {/* ── FAQs ── */}
            {product.faqs && product.faqs.length > 0 && (
              <FaqAccordion productName={product.name} faqs={product.faqs} />
            )}

            {/* ── Related Products ── */}
            {relatedProducts.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#ed2690]">
                      More in {category.name}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-zinc-900">
                      Explore Other Models
                    </h3>
                  </div>
                  <Link
                    href={`/${category.slug}`}
                    className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#ed2690] hover:text-[#cf2680] flex items-center gap-1"
                  >
                    <span>View All {category.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {relatedProducts.map((rel) => {
                    const relImg =
                      rel.primaryImage || rel.thumbnail || rel.gallery?.[0]?.url || "/banner2.png";
                    return (
                      <div
                        key={String(rel._id)}
                        className="bg-white rounded-2xl border border-zinc-200/80 shadow-sm hover:shadow-xl transition-all duration-300 p-4 flex flex-col justify-between group"
                      >
                        <div>
                          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-zinc-50 border border-zinc-100 mb-3">
                            <Image
                              src={relImg}
                              alt={rel.name}
                              fill
                              sizes="300px"
                              className="object-contain object-center group-hover:scale-105 transition-transform duration-500"
                            />
                            <span className="absolute top-2 left-2 bg-zinc-900/90 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded">
                              {rel.modelCode}
                            </span>
                          </div>
                          <h4 className="font-bold text-zinc-900 text-xs mb-1 group-hover:text-[#ed2690] transition-colors line-clamp-1">
                            {rel.name}
                          </h4>
                          <p className="text-zinc-500 text-[11px] line-clamp-2 mb-3">
                            {rel.tagline || rel.shortDescription || ""}
                          </p>
                        </div>
                        <div className="pt-2 border-t border-zinc-100 flex items-center justify-between">
                          <span className="font-semibold text-zinc-500 text-[11px]">
                            B2B Wholesale
                          </span>
                          <Link
                            href={`/${category.slug}/${rel.slug}`}
                            className="text-[10px] font-bold text-[#ed2690] hover:text-[#cf2680] flex items-center gap-1"
                          >
                            <span>Details</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── Bottom CTA Banner ── */}
            <div className="p-5 sm:p-8 rounded-[24px] bg-[#1a204c] text-white text-center shadow-xl relative overflow-hidden">
              {/* Decorative Umbrella SVGs */}
              <div className="pointer-events-none select-none absolute inset-0 overflow-hidden opacity-[0.08]" aria-hidden="true">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="umbrella-bg-pattern-cta" width="240" height="240" patternUnits="userSpaceOnUse">
                      <g transform="translate(20, 20)" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M40 12C20 12 8 26 8 42c5-3 10-3 16 0 5-3 11-3 16 0 5-3 11-3 16 0 6-3 11-3 16 0 0-16-12-30-32-30z" />
                        <path d="M40 12c-8 8-12 18-16 30M40 12c8 8 12 18 16 30M40 8v4M40 42v26a6 6 0 0 1-12 0" />
                      </g>
                      <g transform="translate(135, 25) rotate(20 35 35)" fill="none" stroke="#ed2690" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M35 10C18 10 6 22 6 38h58C64 22 52 10 35 10z" />
                        <path d="M35 10c-6 8-10 18-12 28M35 10c6 8 10 18 12 28M35 6v4M35 38v24a5 5 0 0 1-10 0" />
                      </g>
                      {/* Closed / Folded Umbrella */}
                      <g transform="translate(85, 130) rotate(-18 20 35)" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L12 46h16L20 6z" />
                        <path d="M20 46v18a4 4 0 0 1-8 0" />
                        <path d="M14 28h12" />
                      </g>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#umbrella-bg-pattern-cta)" />
                </svg>
              </div>
              <div className="relative z-10 max-w-2xl mx-auto">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1.5">
                  Ready to Order Samples or Place a Bulk Request?
                </h3>
                <p className="text-zinc-300 text-[11px] sm:text-xs mb-5 font-normal">
                  Contact our national commercial sales division for instant quote sheets, technical
                  compliance certificates, and physical prototype dispatch.
                </p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
                  <InquireButton
                    href={`/contact-us?subject=Commercial Quote for ${encodeURIComponent(product.name)}`}
                    text="Request Official Quotation"
                    icon="Send"
                    variant="pink"
                    size="md"
                  />
                  <InquireButton
                    href="tel:+918080000000"
                    text="Call Sales Hotline"
                    icon="PhoneCall"
                    variant="white"
                    size="md"
                  />
                </div>
              </div>
            </div>

          </div>
        </section>
      </main>

      <FooterNew />
    </>
  );
}
