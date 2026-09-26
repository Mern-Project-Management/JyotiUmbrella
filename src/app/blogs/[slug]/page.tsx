"use client";

import { use, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import blogsData from "@/data/blogs.json";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import {
  Calendar,
  Clock,
  User,
  BookOpen,
  ChevronDown,
  ArrowUpRight,
  ArrowRight,
  Search,
  CheckCircle2,
  Quote,
  Send,
  Sparkles,
} from "lucide-react";
import { notFound } from "next/navigation";

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const blog = blogsData.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  // Related blogs (excluding current)
  const relatedBlogs = blogsData.filter((b) => b.id !== blog.id).slice(0, 3);
  const recentBlogs = blogsData.filter((b) => b.id !== blog.id).slice(0, 4);

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Inquiry form state
  const [inquiryForm, setInquiryForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setInquiryForm({ name: "", email: "", phone: "", message: "" });
      setFormSubmitted(false);
    }, 4000);
  };

  const articleFaqs = [
    {
      question: "What is the critical difference between standard polyester and 210T pongee fabric?",
      answer:
        "Standard polyester is a coarse synthetic weave that relies heavily on surface wax coatings which wear off after repeated rains. 210T pongee is an ultra-dense microfiber with an inherent lotus-leaf hydrophobic effect where water instantly forms spherical beads and rolls off with a simple shake.",
    },
    {
      question: "How does the inverted wind-flex frame prevent canopy inversion during storms?",
      answer:
        "Our frames utilize aerospace-grade fiberglass ribs paired with reinforced tension hinges. When hit by high-velocity gale-force winds up to 120 km/h, the ribs flex aerodynamically rather than buckling or snapping, popping back into perfect tension instantly.",
    },
    {
      question: "Can umbrellas be custom branded for corporate gifting or bulk hospitality?",
      answer:
        "Yes, we provide end-to-end bespoke umbrella manufacturing including all-over digital canopy printing, pantone color matching, laser-engraved wooden or metal handles, and personalized branded protective sleeves.",
    },
    {
      question: "What is the recommended drying routine to prevent frame rust and fabric degradation?",
      answer:
        "Always leave your umbrella fully open in a shaded, well-ventilated area until 100% dry before folding and sliding it back into its sleeve. Storing an umbrella while damp traps moisture, degrading the water-repellent coating and causing mildew.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f8fafc] relative overflow-hidden">
        {/* Banner with Breadcrumbs */}
        <PageBanner
          title={blog.title}
          subtitle="Storm Journal • Article"
          description={blog.excerpt}
          breadcrumbItems={[
            { label: "Blogs", href: "/blogs" },
            { label: blog.title },
          ]}
          icon={<BookOpen className="w-8 h-8 text-[#e83193]" />}
          backgroundImage="/banner4.png"
        />

        {/* Artistic Ambient Background Elements using blog.svg */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
          <div
            className="absolute top-72 -right-24 w-[560px] h-[560px] lg:w-[750px] lg:h-[750px] opacity-[0.04] mix-blend-multiply"
            style={{
              backgroundImage: "url('/blog.svg')",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              backgroundSize: "contain",
              maskImage: "radial-gradient(ellipse at center, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 72%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 72%)",
              transform: "rotate(15deg)",
            }}
          />
          <div
            className="absolute top-[50%] -left-36 w-[620px] h-[620px] opacity-[0.035] mix-blend-multiply"
            style={{
              backgroundImage: "url('/blog.svg')",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              backgroundSize: "contain",
              maskImage: "radial-gradient(ellipse at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 70%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 70%)",
              transform: "rotate(-25deg)",
            }}
          />
          <div className="absolute top-[20%] right-[8%] w-[500px] h-[500px] bg-[#e83193]/[0.03] rounded-full blur-[100px]" />
          <div className="absolute top-[60%] left-[5%] w-[450px] h-[450px] bg-[#7faa8a]/[0.035] rounded-full blur-[90px]" />
        </div>

        {/* Main Content Area: strictly max-w-[1408px] mx-auto px-6 md:px-12 */}
        <div className="relative z-10 w-full max-w-[1408px] mx-auto px-6 md:px-12 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Main Article Content (8 cols) */}
            <div className="lg:col-span-8">
              <article className="bg-white rounded-3xl p-6 sm:p-10 border border-zinc-200/90 shadow-sm">
                {/* Featured Header Image */}
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-sm mb-6 bg-zinc-100">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                  {blog.category && (
                    <div className="absolute top-4 right-4">
                      <span className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#e83193] text-white shadow-lg backdrop-blur-sm">
                        {blog.category}
                      </span>
                    </div>
                  )}
                </div>

                {/* Meta Bar */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-zinc-500 pb-4 mb-6 border-b border-zinc-200">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#e83193]" />
                    <span className="font-medium">
                      {new Date(blog.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4 text-[#e83193]" />
                    <span className="font-medium">By Jyoti Editorial</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#e83193]" />
                    <span className="font-medium">{blog.readTime || "5 Min Read"}</span>
                  </div>
                </div>

                {/* Article Title */}
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0f172a] leading-tight mb-6 tracking-tight">
                  {blog.title}
                </h1>

                {/* Lead Excerpt Box with Left Brand Border */}
                <div className="p-5 sm:p-6 rounded-2xl bg-zinc-50 border-l-4 border-[#e83193] mb-8 shadow-sm">
                  <p className="text-base sm:text-lg text-zinc-800 font-medium leading-relaxed mb-0">
                    {blog.excerpt}
                  </p>
                </div>

                {/* Rich Article Body Content */}
                <div className="text-zinc-700 leading-relaxed text-base sm:text-lg space-y-6">
                  <p>
                    Weather protection is more than just staying shielded from rain; it is about dependability,
                    craftsmanship, and everyday comfort. Whether you are commuting through a stormy morning or
                    navigating seasonal downpours, having a meticulously engineered umbrella ensures complete peace
                    of mind.
                  </p>

                  <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 pt-4 pb-2 tracking-tight">
                    Engineering Excellence &amp; Wind Resistance Standards
                  </h2>

                  <p>
                    In stormy conditions, ordinary umbrellas fail due to brittle metal ribbing and weak canopy
                    stitching. At Jyoti Umbrellas, our products undergo rigorous wind-tunnel testing simulating
                    gusts up to 120 km/h. By incorporating flexible fiberglass ribbing with inverted spring-loaded
                    mechanisms, the frame absorbs aerodynamic shock without permanent bending or deformation.
                  </p>

                  {/* Bullet points with styled check icons */}
                  <div className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200/80 my-6">
                    <h3 className="text-lg font-bold text-zinc-900 mb-4">
                      Key Highlights of Our Construction:
                    </h3>
                    <ul className="space-y-3 text-sm sm:text-base">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#e83193] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-zinc-900">210T Hydrophobic Pongee:</strong> Causes water to bead instantly and dry in minutes with a single shake.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#e83193] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-zinc-900">Fiberglass Rib Flexibility:</strong> Resilient flexibility that avoids snapping under sudden wind squalls.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#e83193] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-zinc-900">Anti-Corrosion Anodized Shaft:</strong> Engineered to eliminate rust formation even during prolonged monsoon exposure.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#e83193] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-zinc-900">Smooth Auto-Deploy Mechanics:</strong> One-touch deployment tested for over 10,000 smooth opening cycles.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 pt-2 pb-1 tracking-tight">
                    Care &amp; Storage Protocols for Extended Durability
                  </h3>

                  <p>
                    Even the highest grade umbrella benefits from simple, intentional care rituals. Always shake off
                    excess moisture after entering indoors, leave the canopy open to fully air dry in an upright
                    position, and store in its protective dust sleeve. Avoid storing your umbrella in high-heat car
                    trunks or direct sunlight for extended periods to preserve UV-reflective coatings.
                  </p>
                </div>

                {/* Highlight Quote Banner with Dark Gradient & Brand Pink Accent */}
                <div className="p-8 sm:p-10 my-10 rounded-3xl text-white relative overflow-hidden shadow-xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-850 border border-zinc-800">
                  <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#e83193]/15 rounded-full blur-3xl pointer-events-none" />
                  <Quote className="w-12 h-12 text-[#e83193]/40 mb-4" />
                  <p className="text-lg sm:text-xl font-semibold leading-relaxed mb-4">
                    &ldquo;True weather protection is not an expense—it is an investment in human comfort,
                    craftsmanship, and enduring everyday peace of mind.&rdquo;
                  </p>
                  <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                    — Jyoti Master Craftsmen &amp; Engineering Team
                  </span>
                </div>

                {/* Article FAQ Section with Q1, Q2, Q3 Badges */}
                <div className="mt-12 pt-8 border-t border-zinc-200">
                  <div className="mb-6">
                    <div className="inline-flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#e83193]/10 text-[#e83193]">
                        FAQs
                      </span>
                      <span className="text-xs text-zinc-400 font-medium">Article Quick Reference</span>
                    </div>
                    <h3 className="text-2xl font-bold text-zinc-900">Frequently Asked Questions</h3>
                    <p className="text-sm text-zinc-500 mt-1">
                      Find quick answers and expert insights related to &ldquo;{blog.title}&rdquo;.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {articleFaqs.map((faq, index) => {
                      const isOpen = openFaq === index;
                      const qNumber = `Q${index + 1}`;

                      return (
                        <div
                          key={index}
                          className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                            isOpen
                              ? "border-[#e83193] shadow-sm bg-[#faf8f6]"
                              : "border-zinc-200 bg-white hover:border-zinc-300"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? null : index)}
                            className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                            aria-expanded={isOpen}
                          >
                            <span className="flex items-center gap-3 text-base sm:text-lg font-bold text-zinc-900">
                              <span
                                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 transition-colors ${
                                  isOpen ? "bg-[#e83193] text-white" : "bg-zinc-100 text-zinc-600"
                                }`}
                              >
                                {qNumber}
                              </span>
                              <span className={isOpen ? "text-[#e83193]" : "text-zinc-900"}>
                                {faq.question}
                              </span>
                            </span>
                            <span
                              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                                isOpen
                                  ? "bg-[#e83193] text-white rotate-180"
                                  : "bg-zinc-100 text-zinc-500"
                              }`}
                            >
                              <ChevronDown className="w-4 h-4" />
                            </span>
                          </button>

                          {isOpen && (
                            <div className="px-5 pb-5 pt-1 text-sm sm:text-base text-zinc-600 leading-relaxed font-normal border-t border-zinc-100">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Related Insight Articles Grid */}
                {relatedBlogs.length > 0 && (
                  <div className="mt-14 pt-8 border-t border-zinc-200">
                    <h3 className="text-2xl font-bold text-zinc-900 mb-6">Related Insight Articles</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                      {relatedBlogs.map((item) => (
                        <div
                          key={item.id}
                          className="bg-white rounded-2xl border border-zinc-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              className="object-cover"
                              sizes="(max-width: 768px) 100vw, 33vw"
                            />
                          </div>
                          <div className="p-4 flex flex-col justify-between flex-grow">
                            <h4 className="text-sm font-bold text-zinc-900 line-clamp-2 leading-snug mb-3 hover:text-[#e83193] transition-colors">
                              <Link href={`/blogs/${item.slug}`}>{item.title}</Link>
                            </h4>
                            <div className="pt-3 border-t border-zinc-100 mt-auto">
                              <Link
                                href={`/blogs/${item.slug}`}
                                className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg border border-[#e83193] text-[#e83193] hover:bg-[#e83193] hover:text-white transition-all text-xs font-bold uppercase tracking-wider"
                              >
                                <span>Read Article</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            </div>

            {/* Right Column: Sidebar (4 cols) */}
            <aside className="lg:col-span-4 space-y-8">
              {/* Widget 1: Search Blogs */}
              <div className="bg-white p-6 sm:p-7 rounded-3xl border border-zinc-200/90 shadow-sm">
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-1.5 h-5 bg-[#e83193] rounded-full" />
                    <h3 className="text-lg font-bold text-zinc-900">Search Blogs</h3>
                  </div>
                  <p className="text-xs text-zinc-500 font-normal">
                    Search and explore our umbrella knowledge library to stay informed.
                  </p>
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                  }}
                  className="relative"
                >
                  <input
                    type="search"
                    placeholder="Search articles..."
                    className="w-full pl-4 pr-11 py-3 rounded-xl border border-zinc-300 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#e83193]/20 focus:border-[#e83193] transition-all"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#e83193] text-white rounded-lg hover:bg-[#cf2680] transition-colors shadow-sm"
                    aria-label="Search"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Widget 2: Contact Us / Quick Inquiry (Matching hyginelab) */}
              <div className="bg-white p-6 sm:p-7 rounded-3xl border border-zinc-200/90 shadow-sm">
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-1.5 h-5 bg-[#e83193] rounded-full" />
                    <h3 className="text-lg font-bold text-zinc-900">Contact Us</h3>
                  </div>
                  <p className="text-xs text-zinc-500 font-normal">
                    Have questions about our custom umbrellas or bulk corporate orders? Send us a quick message.
                  </p>
                </div>

                {formSubmitted ? (
                  <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-center text-sm font-semibold">
                    Thank you! Your message has been received. Our specialists will contact you shortly.
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-3.5">
                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Your Name *"
                        value={inquiryForm.name}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#e83193]/20 focus:border-[#e83193] transition-all"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        required
                        placeholder="Email Address *"
                        value={inquiryForm.email}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#e83193]/20 focus:border-[#e83193] transition-all"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        maxLength={10}
                        required
                        placeholder="Enter 10-digit mobile number *"
                        value={inquiryForm.phone}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#e83193]/20 focus:border-[#e83193] transition-all"
                      />
                    </div>
                    <div>
                      <textarea
                        required
                        rows={3}
                        placeholder="Your Message or Requirement *"
                        value={inquiryForm.message}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#e83193]/20 focus:border-[#e83193] transition-all resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 bg-[#e83193] hover:bg-[#cf2680] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Submit Inquiry</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>

              {/* Widget 3: Recent Posts */}
              <div className="bg-white p-6 sm:p-7 rounded-3xl border border-zinc-200/90 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1.5 h-5 bg-[#e83193] rounded-full" />
                  <h3 className="text-lg font-bold text-zinc-900">Recent Posts</h3>
                </div>
                <div className="space-y-4">
                  {recentBlogs.map((recent) => (
                    <Link
                      key={recent.id}
                      href={`/blogs/${recent.slug}`}
                      className="flex items-center gap-3.5 group"
                    >
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-zinc-100 shrink-0">
                        <Image
                          src={recent.image}
                          alt={recent.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[11px] font-medium text-zinc-400 mb-1">
                          {new Date(recent.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-zinc-800 group-hover:text-[#e83193] transition-colors line-clamp-2 leading-snug">
                          {recent.title}
                        </h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <FooterNew />
    </>
  );
}
