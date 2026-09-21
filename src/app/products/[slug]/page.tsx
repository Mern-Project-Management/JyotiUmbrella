"use client";

import { use } from "react";
import Link from "next/link";
import { PRODUCT_CATEGORIES, ProductCategory } from "@/data/productCategoriesData";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import FooterNew from "@/components/FooterNew";
import { Check, Package, Shield, Sparkles } from "lucide-react";
import { notFound } from "next/navigation";

export default function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const category = PRODUCT_CATEGORIES.find((cat) => cat.slug === slug);

  if (!category) {
    notFound();
  }

  // Mock products for this category
  const mockProducts = Array.from({ length: category.productCount }, (_, i) => ({
    id: `${category.id}-${i + 1}`,
    name: `${category.name.replace(" Umbrellas", "")} Model ${String(i + 1).padStart(2, "0")}`,
    price: 49 + i * 5,
    image: `https://images.unsplash.com/photo-1527766833261-b09c3163a791?w=800&h=800&fit=crop`,
    features: category.specs.slice(0, 3),
  }));

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-white pt-20">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: "Products", href: "/products" },
            { label: category.name },
          ]}
        />

        {/* Hero Section */}
        <section
          className="relative py-16 px-6 md:px-12 overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${category.theme.color}22 0%, ${category.theme.color}11 100%)`,
          }}
        >
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <span
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg font-mono text-sm font-black text-white shadow-lg"
                style={{ backgroundColor: category.theme.color }}
              >
                {category.id}
              </span>
              <span className="inline-block px-4 py-1.5 rounded-full bg-white text-[#ed2690] text-xs font-bold uppercase border border-[#ed2690]/20">
                {category.tag}
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-zinc-900 mb-6 leading-tight">
              {category.name}
            </h1>

            <p className="text-xl font-mono uppercase tracking-wider text-zinc-600 mb-4">
              {category.headline}
            </p>

            <p className="text-lg text-zinc-700 max-w-3xl leading-relaxed mb-8">
              {category.description}
            </p>

            {/* Specs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl">
              {category.specs.map((spec, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 bg-white rounded-xl p-4 border border-zinc-200 shadow-sm"
                >
                  <Check className="w-5 h-5 text-[#ed2690] flex-shrink-0" />
                  <span className="text-sm font-semibold text-zinc-700">{spec}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-4">
              <Package className="w-5 h-5 text-zinc-500" />
              <span className="text-sm font-semibold text-zinc-700">
                {category.productCount} Products Available
              </span>
            </div>
          </div>

          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
            <div
              className="w-full h-full"
              style={{
                background: `radial-gradient(circle, ${category.theme.color} 0%, transparent 70%)`,
              }}
            />
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-20 px-6 md:px-12 bg-zinc-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">
                Explore Our Collection
              </h2>
              <p className="text-zinc-600 max-w-2xl mx-auto">
                Each product is meticulously engineered with premium materials and
                tested to exceed industry standards.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {mockProducts.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white rounded-xl overflow-hidden border border-zinc-200 hover:border-[#ed2690] hover:shadow-xl transition-all duration-300"
                >
                  <div
                    className="h-48 relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${category.theme.color}33 0%, ${category.theme.color}11 100%)`,
                    }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles className="w-16 h-16 text-zinc-300 group-hover:text-[#ed2690] transition-colors" />
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-bold text-zinc-900 mb-2 group-hover:text-[#ed2690] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-2xl font-black text-[#ed2690] mb-3">
                      ${product.price}
                    </p>

                    <div className="space-y-1 mb-4">
                      {product.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 text-xs text-zinc-600"
                        >
                          <Shield className="w-3 h-3 text-zinc-400 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <button className="w-full py-2.5 rounded-lg bg-zinc-900 text-white text-sm font-semibold hover:bg-[#ed2690] transition-all">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Categories */}
        <section className="py-20 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-zinc-900 mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PRODUCT_CATEGORIES.filter((cat) => cat.id !== category.id)
                .slice(0, 3)
                .map((cat) => (
                  <Link
                    href={`/products/${cat.slug}`}
                    key={cat.id}
                    className="group bg-white rounded-xl p-6 border border-zinc-200 hover:border-[#ed2690] hover:shadow-lg transition-all"
                  >
                    <div
                      className="w-12 h-12 rounded-lg mb-4 flex items-center justify-center text-white font-bold"
                      style={{ backgroundColor: cat.theme.color }}
                    >
                      {cat.id}
                    </div>
                    <h3 className="text-xl font-bold text-zinc-900 mb-2 group-hover:text-[#ed2690] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-zinc-600">{cat.headline}</p>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </main>

      <FooterNew />
    </>
  );
}


      {/* Products Grid */}
      <section className="py-20 px-6 md:px-12 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">
              Explore Our Collection
            </h2>
            <p className="text-zinc-600 max-w-2xl mx-auto">
              Each product is meticulously engineered with premium materials and
              tested to exceed industry standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-xl overflow-hidden border border-zinc-200 hover:border-[#ed2690] hover:shadow-xl transition-all duration-300"
              >
                <div
                  className="h-48 relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${category.theme.color}33 0%, ${category.theme.color}11 100%)`,
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="w-16 h-16 text-zinc-300 group-hover:text-[#ed2690] transition-colors" />
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-bold text-zinc-900 mb-2 group-hover:text-[#ed2690] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-2xl font-black text-[#ed2690] mb-3">
                    ${product.price}
                  </p>

                  <div className="space-y-1 mb-4">
                    {product.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs text-zinc-600"
                      >
                        <Shield className="w-3 h-3 text-zinc-400 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button className="w-full py-2.5 rounded-lg bg-zinc-900 text-white text-sm font-semibold hover:bg-[#ed2690] transition-all">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Categories */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-zinc-900 mb-8">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRODUCT_CATEGORIES.filter((cat) => cat.id !== category.id)
              .slice(0, 3)
              .map((cat) => (
                <Link
                  href={`/products/${cat.slug}`}
                  key={cat.id}
                  className="group bg-white rounded-xl p-6 border border-zinc-200 hover:border-[#ed2690] hover:shadow-lg transition-all"
                >
                  <div
                    className="w-12 h-12 rounded-lg mb-4 flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: cat.theme.color }}
                  >
                    {cat.id}
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 mb-2 group-hover:text-[#ed2690] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-zinc-600">{cat.headline}</p>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}
