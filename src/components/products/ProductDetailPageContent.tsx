"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductItem, ALL_PRODUCTS } from "@/data/productsData";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import InquireButton from "@/components/ui/InquireButton";
import {
  Shield,
  CheckCircle2,
  Download,
  Send,
  ArrowRight,
  PhoneCall,
  Mail,
  Sparkles,
  HelpCircle,
  ChevronDown,
  Layers,
  Ruler,
  Scale,
  Wind,
  Droplets,
  Sun,
  Star,
  Check,
  Package,
  Sliders,
  ExternalLink,
} from "lucide-react";

interface ProductDetailPageContentProps {
  product: ProductItem;
}

export default function ProductDetailPageContent({ product }: ProductDetailPageContentProps) {
  if (!product) {
    notFound();
  }

  // Active gallery image
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Active color swatch
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || "");

  // Detail tab state
  const [activeTab, setActiveTab] = useState<"features" | "specs" | "branding" | "shipping">("features");

  // FAQ accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Related products from the same category
  const relatedProducts = ALL_PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== product.slug
  ).slice(0, 3);

  const activeImage = product.images[selectedImageIndex] || product.images[0];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f8f9fa] text-zinc-900">
        {/* Page Hero Banner */}
        <PageBanner
          title={product.name}
          subtitle={`${product.categoryName} • Model ${product.id}`}
          description={product.description}
          breadcrumbItems={[
            { label: "Products", href: "/products" },
            { label: product.categoryName, href: `/${product.category}` },
            { label: product.name },
          ]}
          icon={<Package className="w-8 h-8 text-[#ed2690]" />}
          backgroundImage="/banner2.png"
          highlightText={product.name.split(" ").slice(0, 2).join(" ")}
        />

        {/* Product Showcase Section */}
        <section className="pb-12 sm:pb-16 -mt-4 sm:-mt-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl border border-zinc-200/90 shadow-sm p-6 sm:p-10 lg:p-12 mb-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
                
                {/* LEFT: Multi-Angle Image Gallery */}
                <div className="lg:col-span-6 flex flex-col gap-4">
                  {/* Main Display Viewport */}
                  <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-b from-[#eeeaf3] to-[#e4dfea] border border-zinc-200 shadow-sm group">
                    <Image
                      src={activeImage.src}
                      alt={`${product.name} - ${activeImage.label}`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
                      <span className="bg-zinc-900 text-white font-mono text-xs font-bold px-3 py-1 rounded-md shadow-xs">
                        {product.id}
                      </span>
                      {product.bestseller && (
                        <span className="bg-[#ed2690] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow-xs flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5" />
                          Bestseller
                        </span>
                      )}
                    </div>

                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md rounded-full px-3 py-1 text-xs font-bold text-emerald-700 shadow-sm border border-emerald-100 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      In Stock &amp; Ready
                    </div>

                    {/* View Label overlay */}
                    <div className="absolute bottom-3 right-3 bg-zinc-900/80 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1 rounded-lg">
                      {activeImage.label}
                    </div>
                  </div>

                  {/* Thumbnail Row */}
                  <div className="grid grid-cols-3 gap-3">
                    {product.images.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedImageIndex(idx)}
                        className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                          selectedImageIndex === idx
                            ? "border-[#ed2690] ring-2 ring-[#ed2690]/20 shadow-md scale-[1.02]"
                            : "border-zinc-200 hover:border-zinc-300 opacity-80 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={img.src}
                          alt={img.label}
                          fill
                          sizes="150px"
                          className="object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-black/5 hover:bg-transparent" />
                        <span className="absolute bottom-1 left-1 right-1 text-[9px] font-bold text-center bg-white/90 py-0.5 rounded text-zinc-800 truncate">
                          {img.label}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Laboratory Quality Guarantees */}
                  <div className="mt-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-200/80 grid grid-cols-3 gap-2 text-center">
                    <div>
                      <span className="block text-xs font-bold text-zinc-900">ISO 9001:2015</span>
                      <span className="text-[10px] text-zinc-500 font-medium">Certified Quality</span>
                    </div>
                    <div className="border-x border-zinc-200">
                      <span className="block text-xs font-bold text-zinc-900">60 km/h Gale</span>
                      <span className="text-[10px] text-zinc-500 font-medium">Wind Tunnel Tested</span>
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-zinc-900">UPF 50+</span>
                      <span className="text-[10px] text-zinc-500 font-medium">UV Protection</span>
                    </div>
                  </div>
                </div>

                {/* RIGHT: Product Details & Commercial Action Column */}
                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div>
                    {/* Brand Pill */}
                    <div className="flex items-center gap-2 mb-3">
                      <span className="inline-block px-3 py-1 rounded-md bg-pink-50 text-[#ed2690] border border-pink-200 text-xs font-bold">
                        {product.brand}
                      </span>
                      <span className="text-zinc-400 text-xs font-semibold">•</span>
                      <Link
                        href={`/${product.category}`}
                        className="text-xs font-semibold text-zinc-500 hover:text-[#ed2690] transition-colors"
                      >
                        {product.categoryName}
                      </Link>
                    </div>

                    {/* Title */}
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-zinc-900 tracking-tight mb-2">
                      {product.name}
                    </h1>

                    {/* Tagline */}
                    <p className="text-sm sm:text-base text-zinc-600 font-medium leading-relaxed mb-4">
                      {product.tagline}
                    </p>

                    {/* Rating & Reviews */}
                    <div className="flex items-center gap-3 mb-6 pb-6 border-b border-zinc-100 flex-wrap">
                      <div className="flex items-center gap-1 bg-amber-50 border border-amber-200/80 px-2.5 py-1 rounded-lg">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-bold text-amber-900">{product.rating}</span>
                      </div>
                      <span className="text-xs text-zinc-500">
                        Based on <strong className="text-zinc-800">{product.reviewsCount}</strong> corporate client orders
                      </span>
                      <span className="text-zinc-300">•</span>
                      <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Official Manufacturer Direct
                      </span>
                    </div>

                    {/* Pricing Block */}
                    <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-zinc-50 border border-zinc-200/90">
                      <div className="flex items-baseline gap-3 mb-1">
                        <span className="text-2xl sm:text-3xl font-black text-zinc-900">
                          ₹{product.price}
                        </span>
                        <span className="text-sm text-zinc-400 line-through">₹{product.mrp}</span>
                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          {product.discount}
                        </span>
                      </div>
                      <span className="text-[11px] text-zinc-500 block mb-4">
                        Inclusive of all manufacturing taxes • Free shipping on qualifying bulk orders
                      </span>

                      {/* Bulk Tier Rates */}
                      <div className="border-t border-zinc-200 pt-3">
                        <span className="text-xs font-bold uppercase tracking-wider text-zinc-700 block mb-2">
                          Tiered Commercial Wholesale Pricing:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <div className="p-2 rounded-lg bg-white border border-zinc-200 text-center">
                            <span className="text-[11px] font-bold text-zinc-800 block">{product.bulkPricing.tier1}</span>
                          </div>
                          <div className="p-2 rounded-lg bg-white border border-zinc-200 text-center">
                            <span className="text-[11px] font-bold text-zinc-800 block">{product.bulkPricing.tier2}</span>
                          </div>
                          <div className="p-2 rounded-lg bg-pink-50 border border-pink-200 text-center">
                            <span className="text-[11px] font-bold text-[#ed2690] block">{product.bulkPricing.tier3}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Color Swatches */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-zinc-700">
                          Available Canopy Colors:
                        </span>
                        <span className="text-xs font-semibold text-zinc-500">{selectedColor}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        {product.colors.map((color) => (
                          <button
                            key={color.name}
                            type="button"
                            onClick={() => setSelectedColor(color.name)}
                            title={color.name}
                            className={`w-8 h-8 rounded-full transition-transform flex items-center justify-center relative ${
                              selectedColor === color.name
                                ? "ring-2 ring-offset-2 ring-[#ed2690] scale-110 shadow-sm"
                                : "hover:scale-105"
                            }`}
                            style={{ backgroundColor: color.hex }}
                          >
                            {selectedColor === color.name && (
                              <Check className={`w-4 h-4 ${color.hex === "#ffffff" ? "text-black" : "text-white"}`} />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quick Specs Matrix */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-xl bg-zinc-100/70 border border-zinc-200/60 mb-6 text-center">
                      <div>
                        <span className="text-[10px] text-zinc-500 font-semibold uppercase block">Folded</span>
                        <span className="text-xs font-bold text-zinc-900">{product.specs.foldedLength}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 font-semibold uppercase block">Weight</span>
                        <span className="text-xs font-bold text-zinc-900">{product.specs.weight}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 font-semibold uppercase block">Arc Span</span>
                        <span className="text-xs font-bold text-zinc-900">{product.specs.openDiameter}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 font-semibold uppercase block">Mechanism</span>
                        <span className="text-xs font-bold text-zinc-900 truncate block">{product.form}</span>
                      </div>
                    </div>
                  </div>

                  {/* Primary Commercial CTAs */}
                  <div className="space-y-3 pt-4 border-t border-zinc-100">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <InquireButton
                        href={`/contact-us?subject=Commercial Quote for ${encodeURIComponent(product.name)} (${product.id})`}
                        text="Request Commercial Quote / Samples"
                        icon={Send}
                        size="md"
                        variant="pink"
                        className="flex-1 justify-between"
                      />
                      <InquireButton
                        href="/customize-umbrella"
                        text="Customize With Logo"
                        size="md"
                        variant="dark"
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs text-zinc-500 pt-2 px-1">
                      <span className="flex items-center gap-1.5">
                        <Package className="w-3.5 h-3.5 text-zinc-400" />
                        MOQ: <strong>{product.moq}</strong>
                      </span>
                      <a
                        href="tel:+918080000000"
                        className="font-bold text-zinc-700 hover:text-[#ed2690] transition-colors flex items-center gap-1"
                      >
                        <PhoneCall className="w-3.5 h-3.5 text-[#ed2690]" />
                        Speak with Specialist
                      </a>
                    </div>
                  </div>

                </div>

              </div>
            </div>

            {/* In-Depth Technical Tabs Section */}
            <div className="bg-white rounded-3xl border border-zinc-200/90 shadow-sm p-6 sm:p-10 mb-8">
              {/* Tab Navigation */}
              <div className="flex items-center gap-2 border-b border-zinc-200 pb-4 overflow-x-auto scrollbar-none mb-8">
                <button
                  type="button"
                  onClick={() => setActiveTab("features")}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === "features"
                      ? "bg-zinc-900 text-white shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
                  }`}
                >
                  Features &amp; Highlights
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("specs")}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === "specs"
                      ? "bg-zinc-900 text-white shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
                  }`}
                >
                  Engineering Specifications
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("branding")}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === "branding"
                      ? "bg-zinc-900 text-white shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
                  }`}
                >
                  Custom Branding &amp; Printing
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("shipping")}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === "shipping"
                      ? "bg-zinc-900 text-white shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
                  }`}
                >
                  MOQ &amp; Dispatch
                </button>
              </div>

              {/* Tab 1: Features & Highlights */}
              {activeTab === "features" && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="max-w-3xl mb-6">
                    <h3 className="text-xl font-bold text-zinc-900 mb-2">
                      Engineering Highlights of {product.name}
                    </h3>
                    <p className="text-sm text-zinc-600 leading-relaxed font-normal">
                      {product.longDescription}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {product.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-4 rounded-xl bg-zinc-50 border border-zinc-200/80"
                      >
                        <div className="w-6 h-6 rounded-full bg-[#ed2690]/10 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 text-[#ed2690]" />
                        </div>
                        <span className="text-sm text-zinc-700 font-medium leading-relaxed">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 2: Engineering Specifications */}
              {activeTab === "specs" && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="max-w-2xl mb-4">
                    <h3 className="text-xl font-bold text-zinc-900 mb-1">
                      Technical Laboratory Parameters
                    </h3>
                    <p className="text-xs text-zinc-500">
                      Standardized metrics measured in accordance with ASTM &amp; ISO umbrella compliance.
                    </p>
                  </div>

                  <div className="border border-zinc-200 rounded-2xl overflow-hidden divide-y divide-zinc-200 bg-white text-xs sm:text-sm shadow-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-3 p-4 bg-zinc-50">
                      <span className="font-bold text-zinc-900">Folded Length</span>
                      <span className="sm:col-span-2 text-zinc-700">{product.specs.foldedLength}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 p-4">
                      <span className="font-bold text-zinc-900">Open Canopy Arc Span</span>
                      <span className="sm:col-span-2 text-zinc-700">{product.specs.openDiameter}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 p-4 bg-zinc-50">
                      <span className="font-bold text-zinc-900">Total Net Weight</span>
                      <span className="sm:col-span-2 text-zinc-700">{product.specs.weight}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 p-4">
                      <span className="font-bold text-zinc-900">Rib Configuration</span>
                      <span className="sm:col-span-2 text-zinc-700">{product.specs.ribCount}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 p-4 bg-zinc-50">
                      <span className="font-bold text-zinc-900">Frame &amp; Shaft Alloy</span>
                      <span className="sm:col-span-2 text-zinc-700">{product.specs.frameMaterial}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 p-4">
                      <span className="font-bold text-zinc-900">Canopy Fabric Weave</span>
                      <span className="sm:col-span-2 text-zinc-700">{product.specs.canopyFabric}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 p-4 bg-zinc-50">
                      <span className="font-bold text-zinc-900">Hydrophobic Nanocoating</span>
                      <span className="sm:col-span-2 text-zinc-700">{product.specs.coating}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 p-4">
                      <span className="font-bold text-zinc-900">Wind Defense Resistance</span>
                      <span className="sm:col-span-2 text-zinc-700">{product.specs.windRating}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 p-4 bg-zinc-50">
                      <span className="font-bold text-zinc-900">UV Protection Rating</span>
                      <span className="sm:col-span-2 text-zinc-700">{product.specs.uvRating}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 p-4">
                      <span className="font-bold text-zinc-900">Handle Grip Design</span>
                      <span className="sm:col-span-2 text-zinc-700">{product.specs.handleType}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Custom Branding & Printing */}
              {activeTab === "branding" && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="max-w-2xl mb-4">
                    <h3 className="text-xl font-bold text-zinc-900 mb-1">
                      Corporate Logo &amp; Custom Branding Options
                    </h3>
                    <p className="text-xs text-zinc-500">
                      Jyoti Umbrella offers end-to-end custom branding for leading corporations, IT firms, and luxury brands.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
                      <h4 className="font-bold text-zinc-900 text-sm mb-1">Precision Silk-Screen Printing</h4>
                      <p className="text-xs text-zinc-600">
                        Vibrant, fade-resistant ink formulated to adhere cleanly to Teflon™ treated canopy fabric.
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
                      <h4 className="font-bold text-zinc-900 text-sm mb-1">Laser Engraved Handles</h4>
                      <p className="text-xs text-zinc-600">
                        Permanent high-precision laser engraving on maple wood, brushed metal, or matte handles.
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
                      <h4 className="font-bold text-zinc-900 text-sm mb-1">Custom Presentation Packaging</h4>
                      <p className="text-xs text-zinc-600">
                        Custom branded sleeves, embossed gift boxes, and branded ribbon ties for VIP corporate gifting.
                      </p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      href="/customize-umbrella"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-bold hover:bg-[#ed2690] transition-colors"
                    >
                      <span>Explore 3D Custom Umbrella Designer</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )}

              {/* Tab 4: Shipping, MOQ & Dispatch */}
              {activeTab === "shipping" && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="max-w-2xl mb-4">
                    <h3 className="text-xl font-bold text-zinc-900 mb-1">
                      Order Quantities &amp; Nationwide Logistics
                    </h3>
                    <p className="text-xs text-zinc-500">
                      Direct factory dispatch from our primary manufacturing units across India.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl bg-zinc-50 border border-zinc-200">
                      <span className="text-xs font-bold text-[#ed2690] uppercase tracking-wider block mb-1">
                        Minimum Order Quantity (MOQ)
                      </span>
                      <p className="text-sm text-zinc-800 font-semibold mb-1">{product.moq}</p>
                      <p className="text-xs text-zinc-500">
                        Single unit evaluation samples can be requested for corporate procurement approval.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-zinc-50 border border-zinc-200">
                      <span className="text-xs font-bold text-[#ed2690] uppercase tracking-wider block mb-1">
                        Dispatch &amp; Delivery Timeline
                      </span>
                      <p className="text-sm text-zinc-800 font-semibold mb-1">{product.leadTime}</p>
                      <p className="text-xs text-zinc-500">
                        Custom printed orders dispatched within 7–10 days with pan-India insured freight logistics.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Product-Specific FAQs */}
            {product.faqs && product.faqs.length > 0 && (
              <div className="bg-white rounded-3xl border border-zinc-200/90 shadow-sm p-6 sm:p-10 mb-8">
                <div className="text-center mb-8">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white bg-zinc-900 mb-2">
                    {product.name} FAQs
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-900">
                    Frequently Asked Questions
                  </h3>
                </div>

                <div className="space-y-3 max-w-3xl mx-auto">
                  {product.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div
                        key={idx}
                        className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                          isOpen
                            ? "bg-[#faf8f6] border-[#ed2690]/60 shadow-sm"
                            : "bg-white border-zinc-200 hover:border-zinc-300"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                        >
                          <span className={`text-sm sm:text-base font-bold ${isOpen ? "text-[#ed2690]" : "text-zinc-900"}`}>
                            {faq.question}
                          </span>
                          <span
                            className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-300 ${
                              isOpen ? "bg-[#ed2690] text-white rotate-180" : "bg-zinc-100 text-zinc-600"
                            }`}
                          >
                            <ChevronDown className="w-4 h-4" />
                          </span>
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-zinc-600 leading-relaxed pt-2 border-t border-zinc-100">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Related Products Grid */}
            {relatedProducts.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#ed2690]">
                      More in {product.categoryName}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-zinc-900">
                      Explore Other Models
                    </h3>
                  </div>
                  <Link
                    href={`/${product.category}`}
                    className="text-xs font-bold uppercase tracking-wider text-[#ed2690] hover:text-[#cf2680] flex items-center gap-1"
                  >
                    <span>View All {product.categoryName}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedProducts.map((rel) => (
                    <div
                      key={rel.id}
                      className="bg-white rounded-2xl border border-zinc-200/80 shadow-sm hover:shadow-xl transition-all duration-300 p-5 flex flex-col justify-between group"
                    >
                      <div>
                        <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-zinc-50 border border-zinc-100 mb-4">
                          <Image
                            src={rel.images[0]?.src || "/images/products/categories/compact-umbrellas/duo.jpg"}
                            alt={rel.name}
                            fill
                            sizes="300px"
                            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          />
                          <span className="absolute top-2.5 left-2.5 bg-zinc-900/90 text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                            {rel.id}
                          </span>
                        </div>

                        <h4 className="font-bold text-zinc-900 text-sm mb-1 group-hover:text-[#ed2690] transition-colors line-clamp-1">
                          {rel.name}
                        </h4>
                        <p className="text-zinc-500 text-xs line-clamp-2 mb-3">
                          {rel.tagline}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-zinc-100 flex items-center justify-between">
                        <span className="font-black text-zinc-900 text-sm">₹{rel.price}</span>
                        <Link
                          href={`/${rel.category}/${rel.slug}`}
                          className="text-xs font-bold text-[#ed2690] hover:text-[#cf2680] flex items-center gap-1"
                        >
                          <span>Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Commercial CTA Banner */}
            <div className="p-6 sm:p-10 rounded-3xl bg-[#1a204c] text-white text-center shadow-xl relative overflow-hidden">
              <div className="relative z-10 max-w-2xl mx-auto">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">
                  Ready to Order Samples or Place a Bulk Request?
                </h3>
                <p className="text-zinc-300 text-xs sm:text-sm mb-6 font-normal">
                  Contact our national commercial sales division for instant quote sheets, technical compliance certificates, and physical prototype dispatch.
                </p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
                  <InquireButton
                    href={`/contact-us?subject=Commercial Quote for ${encodeURIComponent(product.name)}`}
                    text="Request Official Quotation"
                    icon={Send}
                    variant="pink"
                    size="md"
                  />
                  <InquireButton
                    href="tel:+918080000000"
                    text="Call Sales Hotline"
                    icon={PhoneCall}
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
