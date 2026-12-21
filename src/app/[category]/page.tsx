import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import PageBanner from "@/components/PageBanner";
import { getCategoryBySlug, listProducts } from "@/services/catalogue.service";
import { Layers, ArrowUpRight, CheckCircle2, ChevronDown } from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = await getCategoryBySlug(categorySlug, true);
  if (!category) return {};
  const seo = category.seo || {};
  return {
    title: seo.metaTitle || `${category.name} | Jyoti Umbrella`,
    description: seo.metaDescription || category.shortDescription || category.description || undefined,
    keywords: Array.isArray(seo.keywords) && seo.keywords.length > 0 ? seo.keywords : undefined,
    alternates: seo.canonicalUrl ? { canonical: seo.canonicalUrl } : undefined,
    openGraph: {
      title: seo.metaTitle || category.name,
      description: seo.metaDescription || category.shortDescription || undefined,
      images: seo.ogImage ? [seo.ogImage] : category.heroImage ? [category.heroImage] : undefined,
    },
  };
}

export default async function DynamicCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categorySlug } = await params;
  const category = await getCategoryBySlug(categorySlug, true);
  if (!category) notFound();

  const { items: products } = await listProducts({
    categoryId: category._id,
    activeOnly: true,
    limit: 100,
  });

  return (
    <>
      {category.seo?.schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: category.seo.schema }}
        />
      )}
      <Navbar />
      <main className="min-h-screen bg-[#f8fafc] text-zinc-900">
        <PageBanner
          title={category.name}
          subtitle={category.type || "Collection"}
          description={category.description || category.shortDescription || ""}
          breadcrumbItems={[
            { label: "Products", href: "/products" },
            { label: category.name },
          ]}
          icon={<Layers className="w-8 h-8 text-[#ed2690]" />}
          backgroundImage={category.heroImage || "/banner2.png"}
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-extrabold text-zinc-950">{category.name}</h2>
              <p className="text-xs text-zinc-500 mt-1">
                {products.length} {products.length === 1 ? "product" : "products"} available
              </p>
            </div>
          </div>

          {products.length === 0 ? (
            <div className="rounded-2xl bg-white border border-zinc-200 p-12 text-center text-sm text-zinc-500">
              No products found in this category yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {products.map((product, idx) => {
                const img =
                  product.primaryImage ||
                  product.thumbnail ||
                  product.gallery?.[0]?.url ||
                  "/banner2.png";
                return (
                  <Link
                    key={String(product._id)}
                    href={`/${category.slug}/${product.slug}`}
                    className="group rounded-2xl bg-[#FFFFFF] border border-[#EAEAEA] hover:border-[#D72D80] hover:shadow-[0_8px_24px_rgba(23,23,23,0.06)] transition-all duration-200 overflow-hidden flex flex-col"
                  >
                    <div className="relative aspect-[4/3] bg-white p-4 overflow-hidden">
                    
                      <Image
                        src={img}
                        alt={product.name}
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4 bg-[#f8f6f7] border-t border-[#EAEAEA] flex-1 flex flex-col justify-between">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#D72D80] mb-1">
                          {product.brand || "ESERIES"}
                        </div>
                        <h3 className="text-sm font-bold text-[#171717] group-hover:text-[#D72D80] transition-colors leading-snug">
                          {product.name}
                        </h3>
                        {(product.shortDescription || product.description) && (
                          <p className="text-[11px] text-[#777777] mt-1 line-clamp-1">
                            {product.shortDescription || product.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Category Description / Technical Overview */}
          {(category.technicalOverview || category.technicalDescription || (category.technicalHighlights && category.technicalHighlights.length > 0)) && (
            <div className="mt-14 relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-white to-pink-50/40 border border-zinc-200/80 p-7 sm:p-10 shadow-sm">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-50 border border-pink-200/70 text-[#ed2690] text-[10px] font-mono font-bold uppercase tracking-widest mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690]" />
                  <span>Technical Architecture</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight mb-3">
                  {category.technicalOverview || `${category.name} Overview`}
                </h2>
                {category.technicalDescription && (
                  /<[a-z][\s\S]*>/i.test(category.technicalDescription) ? (
                    <div
                      className="text-[15px] text-zinc-600 leading-[1.8] max-w-4xl mb-7 space-y-3 prose prose-sm max-w-none"
                      dangerouslySetInnerHTML={{ __html: category.technicalDescription }}
                    />
                  ) : (
                    <div className="text-[15px] text-zinc-600 leading-[1.8] max-w-4xl mb-7 space-y-3">
                      {category.technicalDescription.split(/(?<=\.)\s+(?=[A-Z])/).reduce<string[]>((acc, sentence, i) => {
                        const groupIdx = Math.floor(i / 3);
                        acc[groupIdx] = acc[groupIdx] ? `${acc[groupIdx]} ${sentence}` : sentence;
                        return acc;
                      }, []).map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                  )
                )}
                {Array.isArray(category.technicalHighlights) && category.technicalHighlights.length > 0 && (
                  <div className="space-y-4">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-400">
                      Key Highlights
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      {category.technicalHighlights.map((hl, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 p-4 rounded-2xl bg-white/95 border border-zinc-200/80 shadow-2xs hover:border-[#ed2690]/40 hover:shadow-md transition-all"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#ed2690] shrink-0 mt-0.5" />
                          <div>
                            <span className="block text-[10px] font-mono font-bold text-[#ed2690] mb-0.5">
                              0{idx + 1} // SPEC
                            </span>
                            <span className="text-xs font-bold text-zinc-900 leading-snug">{hl}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Category FAQs */}
          {Array.isArray(category.faqs) && category.faqs.length > 0 && (
            <div className="mt-12 rounded-3xl bg-white/90 border border-zinc-200/80 p-6 sm:p-10 shadow-xs">
              <div className="text-center mb-8">
                <span className="inline-block px-3.5 py-1 rounded-full bg-zinc-950 text-white text-[10px] font-mono font-bold uppercase tracking-widest mb-3">
                  {category.faqTagline || `${category.name} FAQs`}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight">
                  {category.faqTitle || "Frequently Asked Questions"}
                </h2>
              </div>
              <div className="max-w-3xl mx-auto space-y-3">
                {category.faqs.map((faq, idx) => (
                  <details
                    key={idx}
                    open={idx === 0}
                    className="group rounded-2xl border border-zinc-200/80 bg-white open:border-[#ed2690] open:shadow-sm transition-all"
                  >
                    <summary className="cursor-pointer list-none px-5 py-4 font-bold text-sm text-zinc-900 group-open:text-[#ed2690] flex items-center justify-between gap-3">
                      <span>{faq.question}</span>
                      <span className="w-6 h-6 rounded-full bg-zinc-100 group-open:bg-[#ed2690] text-zinc-500 group-open:text-white flex items-center justify-center shrink-0 transition-colors">
                        <ChevronDown className="w-3.5 h-3.5 group-open:rotate-180 transition-transform" />
                      </span>
                    </summary>
                    <div className="px-5 pb-4 pt-1 border-t border-zinc-100 text-xs sm:text-[13px] text-zinc-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
      <FooterNew />
    </>
  );
}
