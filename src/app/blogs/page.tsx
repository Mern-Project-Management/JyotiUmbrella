"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import blogsData from "@/data/blogs.json";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import {
  BookOpen,
  ArrowUpRight,
  Search,
  HelpCircle,
  ChevronDown,
  X,
  MessageCircleQuestion,
  PhoneCall,
  Mail,
  Sparkles,
} from "lucide-react";

interface BlogItem {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  category?: string;
  readTime?: string;
  content: string;
}

const FAQS = [
  {
    question: "How should I care for and dry my umbrella to maximize its lifespan?",
    answer:
      "Always leave your umbrella fully open to air dry completely before collapsing and sliding it back into its sleeve. Storing an umbrella while still damp traps moisture, degrading the water-repellent coating and potentially causing mildew or rust on metal joints. A quick gentle wipe with lukewarm water is sufficient to clean the canopy.",
  },
  {
    question: "What makes Jyoti Umbrellas withstand high winds without inverting?",
    answer:
      "Our storm-tested umbrellas feature aerospace-grade fiberglass ribs paired with an inverted flex-frame architecture engineered to withstand winds up to 120 km/h. If buffeted by extreme gusts, the ribs safely bend and flex without snapping, returning to their aerodynamic contour instantly.",
  },
  {
    question: "What is the difference between standard polyester and 210T pongee fabric?",
    answer:
      "210T high-density pongee is a tightly woven micro-weave fabric with an ultra-smooth hydrophobic coating. Water beads up instantly and rolls right off with a single shake. Compared to standard polyester, pongee provides superior UV protection (UPF 50+), dries 3x faster, and won't thin or crease over time.",
  },
  {
    question: "Do you offer corporate customization and bulk branded orders?",
    answer:
      "Yes, we specialize in end-to-end bespoke umbrella manufacturing for corporate gifting, brand merchandising, and luxury events. We support custom canopy printing, pantone color matching, laser-engraved wooden or metal handles, and personalized branded protective sleeves.",
  },
  {
    question: "What warranty and quality guarantee comes with Jyoti Umbrellas?",
    answer:
      "Every Jyoti Umbrella comes with a 1-year manufacturing defect warranty covering the frame assembly, shaft mechanism, and automatic trigger springs. Each piece passes rigorous tension and water-pressure quality testing before leaving our facility.",
  },
];

export default function BlogsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const blogs: BlogItem[] = blogsData as BlogItem[];

  const filteredBlogs = blogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (blog.category && blog.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f8fafc] relative overflow-hidden">
        {/* Banner */}
        <PageBanner
          title="Our Blogs"
          subtitle="Storm Journal"
          description="Dive into the world of weather protection, design innovation, and craftsmanship."
          breadcrumbItems={[{ label: "Blogs" }]}
          icon={<BookOpen className="w-8 h-8 text-[#e83193]" />}
          backgroundImage="/banner4.png"
        />

        {/* Subtle atmospheric ambient glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
          <div className="absolute top-[42%] right-[8%] w-[550px] h-[550px] bg-[#e83193]/[0.035] rounded-full blur-[110px]" />
          <div className="absolute top-[55%] left-[5%] w-[500px] h-[500px] bg-[#7faa8a]/[0.04] rounded-full blur-[100px]" />
        </div>

        {/* Content Wrapper: strictly max-w-[1408px] mx-auto px-6 md:px-12 matching Navbar logo & explore button */}
        <div className="relative z-10 w-full max-w-[1408px] mx-auto px-6 md:px-12">
          <style>{`
            @keyframes umbrella-float-sway {
              0%, 100% { transform: translateY(0px) rotate(0deg); }
              50% { transform: translateY(-5px) rotate(1.5deg); }
            }
            @keyframes rain-stream-flow {
              0% { transform: translateY(-6px); opacity: 0.2; }
              50% { opacity: 0.95; }
              100% { transform: translateY(9px); opacity: 0.2; }
            }
            .anim-umbrella-float {
              animation: umbrella-float-sway 5s ease-in-out infinite;
              transform-origin: 80px 64px;
            }
            .anim-umbrella-rain {
              animation: rain-stream-flow 2.2s ease-in-out infinite;
            }
          `}</style>

          {/* Section Header - Exact layout from the reference image */}
          <div className="mb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-zinc-200/80">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#e83193] mb-3">
                  <span className="text-sm">❖</span>
                  <span>OUR INSIGHTS &amp; ARTICLES</span>
                </div>
                <h2 className="text-[#0f172a] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium mb-4">
                  <span className="font-medium">
                    Discover Insights and Tips <br className="hidden sm:inline" />
                    in Our Latest Articles.{" "}
                  </span>
                </h2>
              </div>

              {/* Search Container with Animated Umbrella Movement SVG above */}
              <div className="relative w-full max-w-sm shrink-0 flex flex-col items-end">
                {/* Movement Umbrella SVG with ~28° angle matching the reference image */}
                <div className="relative mb-2 select-none pointer-events-none self-end pr-2 opacity-35 transition-opacity hover:opacity-100">
                  <svg
                    width="216"
                    height="172"
                    viewBox="0 0 160 128"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-44 sm:w-48 md:w-56 h-auto overflow-visible drop-shadow-sm"
                  >
                    <defs>
                      <linearGradient id="searchUmbrellaGrad" x1="18" y1="20" x2="142" y2="70" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#ed2690" stopOpacity="0.32" />
                        <stop offset="50%" stopColor="#ed2690" stopOpacity="0.10" />
                        <stop offset="100%" stopColor="#7faa8a" stopOpacity="0.25" />
                      </linearGradient>
                      <linearGradient id="searchUmbrellaStroke" x1="18" y1="20" x2="142" y2="70" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#ed2690" />
                        <stop offset="100%" stopColor="#0f172a" stopOpacity="0.5" />
                      </linearGradient>
                    </defs>

                    {/* Tilted Umbrella at ~28° Angle matching the reference image (Tip up-right, Handle down-left) */}
                    <g transform="rotate(28 80 64)">
                      {/* Rain Stream Movement */}
                      <g className="anim-umbrella-rain">
                        <line x1="38" y1="2" x2="32" y2="16" stroke="#ed2690" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 3" opacity="0.65" />
                        <line x1="68" y1="-4" x2="62" y2="12" stroke="#7faa8a" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
                        <line x1="98" y1="0" x2="92" y2="15" stroke="#ed2690" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
                        <line x1="128" y1="3" x2="122" y2="18" stroke="#7faa8a" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="2 3" opacity="0.6" />
                        {/* Splash dots */}
                        <circle cx="34" cy="20" r="1.5" fill="#ed2690" opacity="0.65" />
                        <circle cx="94" cy="19" r="1.5" fill="#7faa8a" opacity="0.75" />
                        <circle cx="123" cy="22" r="1.2" fill="#ed2690" opacity="0.55" />
                      </g>

                      {/* Floating Umbrella with Gentle Movement */}
                      <g className="anim-umbrella-float">
                        {/* Ferrule / Top Tip */}
                        <line x1="80" y1="13" x2="80" y2="20" stroke="#ed2690" strokeWidth="2.4" strokeLinecap="round" />
                        <circle cx="80" cy="13" r="2.5" fill="#ed2690" />

                        {/* Main Canopy Dome with Scalloped Edge */}
                        <path
                          d="M 18 64 
                             C 25 32, 54 19, 80 19 
                             C 106 19, 135 32, 142 64 
                             Q 126 60, 111 64 
                             Q 96 60, 80 64 
                             Q 64 60, 49 64 
                             Q 33 60, 18 64 Z"
                          fill="url(#searchUmbrellaGrad)"
                          stroke="url(#searchUmbrellaStroke)"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />

                        {/* Canopy Interior Rib Arcs */}
                        <path d="M 80 19 Q 64 41, 49 64" stroke="#ed2690" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="3 2" />
                        <path d="M 80 19 Q 96 41, 111 64" stroke="#ed2690" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="3 2" />
                        <line x1="80" y1="19" x2="80" y2="64" stroke="#0f172a" strokeWidth="1.2" strokeOpacity="0.3" />

                        {/* Center Shaft */}
                        <line x1="80" y1="64" x2="80" y2="108" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" opacity="0.45" />
                        {/* Runner Ring */}
                        <rect x="77.5" y="74" width="5" height="3" rx="1.5" fill="#ed2690" opacity="0.6" />

                        {/* Classic Crook J-Hook Handle */}
                        <path
                          d="M 80 108 C 80 122, 67 122, 67 111 C 67 104, 71 102, 73 102"
                          stroke="#ed2690"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          fill="none"
                          opacity="0.7"
                        />

                        {/* Sparkle Accent */}
                        <path
                          d="M 134 16 C 134 18, 132 19, 130 19 C 132 19, 134 20, 134 22 C 134 20, 136 19, 138 19 C 136 19, 134 18, 134 16 Z"
                          fill="#ed2690"
                          opacity="0.65"
                        />
                      </g>
                    </g>
                  </svg>
                </div>

                {/* Search input */}
                <div className="relative w-full">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input
                    type="text"
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-10 py-3 rounded-full border border-zinc-300 bg-white text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#e83193]/20 focus:border-[#e83193] shadow-sm transition-all"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-600 rounded-full"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Cards Grid - Exact card design as shown in reference image */}
          {filteredBlogs.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-zinc-300 p-12 mb-24">
              <BookOpen className="w-16 h-16 text-zinc-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-zinc-800 mb-2">No articles found</h3>
              <p className="text-zinc-500 text-sm max-w-sm mx-auto mb-6">
                We couldn&apos;t find any articles matching &ldquo;{searchQuery}&rdquo;. Try another search term.
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className="px-6 py-2.5 bg-zinc-900 text-white rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#e83193] transition-colors"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
              {filteredBlogs.map((blog) => {
                const dateObj = new Date(blog.date);
                const day = dateObj.toLocaleDateString("en-US", { day: "2-digit" });
                const month = dateObj.toLocaleDateString("en-US", { month: "short" }).toUpperCase();

                return (
                  <Link
                    href={`/blogs/${blog.slug}`}
                    key={blog.id}
                    className="group bg-white rounded-3xl p-4 sm:p-5 border border-zinc-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Image Container with Date Badge */}
                      <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full rounded-2xl overflow-hidden bg-zinc-100 mb-5">
                        <Image
                          src={blog.image}
                          alt={blog.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60" />

                        {/* Date Badge: Stacked day & month as in reference image */}
                        <div className="absolute top-3.5 left-3.5 rounded-xl bg-[#1e293b]/95 backdrop-blur-md text-white px-3 py-2 text-center min-w-[50px] shadow-lg border border-white/10 flex flex-col items-center justify-center">
                          <span className="text-lg font-black leading-none">{day}</span>
                          <span className="text-[10px] font-extrabold tracking-wider uppercase text-zinc-300 mt-0.5">
                            {month}
                          </span>
                        </div>

                        {/* Category tag */}
                        {blog.category && (
                          <div className="absolute top-3.5 right-3.5">
                            <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/95 text-zinc-800 shadow-md backdrop-blur-sm">
                              {blog.category}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Title */}
                      <h3 className="text-lg sm:text-xl font-bold text-zinc-900 group-hover:text-[#e83193] transition-colors line-clamp-2 leading-snug mb-3">
                        {blog.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-sm text-zinc-500 leading-relaxed line-clamp-2 font-normal mb-4">
                        {blog.excerpt}
                      </p>
                    </div>

                    {/* Divider & Read Full Article with Diagonal Arrow */}
                    <div className="pt-4 border-t border-zinc-100 flex items-center justify-between mt-auto">
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#e83193] group-hover:gap-2.5 transition-all">
                        <span>Read Full Article</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>

                      {blog.readTime && (
                        <span className="text-xs text-zinc-400 font-medium">
                          {blog.readTime}
                        </span>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Attractive Interactive FAQ Section */}
          <section className="mb-24">
            <div className="bg-white rounded-3xl p-8 sm:p-12 md:p-16 border border-zinc-200/80 shadow-sm relative overflow-hidden">
              {/* Background Glow */}
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#e83193]/5 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#7faa8a]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#e83193]/10 text-[#e83193] text-xs font-bold uppercase tracking-wider mb-4">
                    <HelpCircle className="w-3.5 h-3.5" />
                    Help &amp; Knowledge Center
                  </div>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 tracking-tight mb-4">
                    Frequently Asked Questions
                  </h2>
                  <p className="text-base sm:text-lg text-zinc-600 font-normal max-w-2xl mx-auto">
                    Got questions regarding canopy fabrics, storm wind endurance, or custom orders? Find answers directly from our umbrella craftsmen.
                  </p>
                </div>

                <div className="space-y-4">
                  {FAQS.map((faq, index) => {
                    const isOpen = openFaqIndex === index;
                    return (
                      <div
                        key={index}
                        className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                          isOpen
                            ? "bg-[#faf8f6] border-[#e83193]/60 shadow-md ring-1 ring-[#e83193]/20"
                            : "bg-white border-zinc-200/90 hover:border-zinc-400 hover:bg-zinc-50/50"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleFaq(index)}
                          className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                          aria-expanded={isOpen}
                        >
                          <span
                            className={`text-base sm:text-lg font-bold tracking-tight transition-colors ${
                              isOpen ? "text-[#e83193]" : "text-zinc-900"
                            }`}
                          >
                            {faq.question}
                          </span>
                          <span
                            className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 ${
                              isOpen
                                ? "bg-[#e83193] text-white rotate-180"
                                : "bg-zinc-100 text-zinc-600 group-hover:bg-zinc-200"
                            }`}
                          >
                            <ChevronDown className="w-4 h-4" />
                          </span>
                        </button>

                        {isOpen && (
                          <div className="px-6 pb-6 sm:px-7 sm:pb-7 text-sm sm:text-base text-zinc-600 leading-relaxed font-normal border-t border-zinc-100 pt-4 animate-in fade-in-50 duration-200">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* FAQ Contact Card */}
                <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-zinc-900 via-zinc-900 to-zinc-800 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                  <div className="text-center md:text-left">
                    <h3 className="text-lg sm:text-xl font-bold mb-1 flex items-center justify-center md:justify-start gap-2">
                      <MessageCircleQuestion className="w-5 h-5 text-[#e83193]" />
                      Still have an inquiry?
                    </h3>
                    <p className="text-zinc-400 text-sm font-normal">
                      Our manufacturing and product specialists are here to guide you with personal recommendations.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                    <Link
                      href="/contact-us"
                      className="px-6 py-3 bg-[#e83193] hover:bg-[#cf2680] text-white rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      Contact Us
                    </Link>
                    <a
                      href="tel:+918080000000"
                      className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold uppercase tracking-wider transition-all border border-white/20 flex items-center gap-2"
                    >
                      <PhoneCall className="w-4 h-4" />
                      Talk to Expert
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <FooterNew />
    </>
  );
}
