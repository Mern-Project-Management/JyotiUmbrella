"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Send, CheckCircle2, Sparkles, ShieldCheck, Clock, RefreshCw } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CtaNewSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const formCardRef = useRef<HTMLDivElement>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    category: "Corporate Gifting & Branding",
    quantity: "50 - 250 pcs",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Scroll effect: Default hidden high above, swoops down surprisingly from top on arrival
  useEffect(() => {
    const section = sectionRef.current;
    const formCard = formCardRef.current;
    if (!section || !formCard) return;

    const ctx = gsap.context(() => {
      // 1. Initial State: completely hidden offscreen from top side
      gsap.set(formCard, {
        y: -180,
        opacity: 0,
        scale: 0.9,
        pointerEvents: "none",
      });

      // 2. Surprise drop-down entrance when user reaches the section
      gsap.to(formCard, {
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          toggleActions: "play none none reverse",
        },
        y: 0,
        opacity: 1,
        scale: 1,
        pointerEvents: "auto",
        duration: 1.2,
        ease: "back.out(1.4)", // Surprising bounce overshoot that settles into place
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      contact: "",
      category: "Corporate Gifting & Branding",
      quantity: "50 - 250 pcs",
      message: "",
    });
    setIsSubmitted(false);
  };

  return (
    <section
      ref={sectionRef}
      id="cta"
      className="relative w-full min-h-screen py-24 sm:py-32 bg-white text-zinc-900 overflow-hidden border-t border-zinc-200/80"
    >
      {/* Soft ambient radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(237,38,144,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-30 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        {/* Section Header */}
        <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-zinc-500 mb-6 inline-flex items-center gap-3">
          <span className="w-6 h-px bg-[#ed2690]" />
          <span className="font-bold">07 — THE INVITATION</span>
          <span className="w-6 h-px bg-[#ed2690]" />
        </div>

        <div className="text-xs font-mono uppercase tracking-widest text-[#ed2690] font-bold mb-3">
          Protection that goes wherever life takes you.
        </div>

        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-zinc-950 leading-[1.04] mb-6">
          Ready for Your <br />
          <strong className="font-black text-black">Next Season?</strong>
        </h2>

        <p className="text-base sm:text-lg text-zinc-600 max-w-xl mx-auto font-normal mb-10 leading-relaxed">
          Request an immediate factory quote, browse our custom catalog, or let our specialists design umbrellas tailored to your exact requirements.
        </p>

        {/* ── Scroll Effected Drop-Down Form (Surprises from top upon arrival) ── */}
        <div className="relative max-w-3xl mx-auto mb-14">
          <div
            ref={formCardRef}
            className="relative rounded-3xl bg-white/95 backdrop-blur-2xl border border-zinc-200/90 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08),0_0_35px_rgba(237,38,144,0.07)] p-6 sm:p-10 text-left overflow-hidden transition-shadow duration-300 hover:shadow-[0_28px_70px_-15px_rgba(0,0,0,0.12),0_0_45px_rgba(237,38,144,0.12)]"
          >
            {/* Top gradient highlight bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-[#ed2690] to-transparent" />

            {/* Floating Top Badge */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#ed2690]/10 border border-[#ed2690]/20 text-[#ed2690] text-[11px] font-mono uppercase tracking-wider font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Instant Factory Inquiry &amp; Catalog</span>
              </div>
              <div className="hidden sm:inline-flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
                <Clock className="w-3.5 h-3.5 text-[#ed2690]" />
                <span>Avg. response: &lt; 2 hrs</span>
              </div>
            </div>

            {isSubmitted ? (
              /* Success Confirmation Card */
              <div className="py-10 text-center animate-in fade-in zoom-in-95 duration-500">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-2xl font-bold text-zinc-950 mb-2">
                  Inquiry Dispatched Successfully!
                </h3>
                <p className="text-sm text-zinc-600 max-w-md mx-auto mb-6 leading-relaxed">
                  Thank you, <strong className="text-zinc-900">{formData.name || "valued client"}</strong>. Our dedicated sales engineering team has received your request and will reach out with the 2026 catalog and custom pricing shortly.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 text-white text-xs font-mono uppercase tracking-wider font-bold hover:bg-[#ed2690] transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Send Another Inquiry</span>
                </button>
              </div>
            ) : (
              /* Main Inquiry Form */
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-2">
                      Full Name / Company <span className="text-[#ed2690]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Sharma / Acme Corp"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50/70 text-zinc-900 placeholder-zinc-400 focus:bg-white focus:border-[#ed2690] focus:outline-none focus:ring-4 focus:ring-[#ed2690]/10 transition-all text-sm"
                    />
                  </div>

                  {/* Email / WhatsApp */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-2">
                      Email or WhatsApp Phone <span className="text-[#ed2690]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      placeholder="rahul@example.com / +91..."
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50/70 text-zinc-900 placeholder-zinc-400 focus:bg-white focus:border-[#ed2690] focus:outline-none focus:ring-4 focus:ring-[#ed2690]/10 transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {/* Category */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-2">
                      Umbrella Category <span className="text-[#ed2690]">*</span>
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50/70 text-zinc-900 focus:bg-white focus:border-[#ed2690] focus:outline-none focus:ring-4 focus:ring-[#ed2690]/10 transition-all text-sm cursor-pointer"
                    >
                      <option value="Corporate Gifting & Branding">Corporate Gifting &amp; Branding</option>
                      <option value="Bulk Wholesale Supply">Bulk Wholesale Supply</option>
                      <option value="Premium Golf & Windproof">Premium Golf &amp; Windproof</option>
                      <option value="Compact Pocket & 3-Fold">Compact Pocket &amp; 3-Fold</option>
                      <option value="Custom Printed / Designer">Custom Printed / Designer</option>
                      <option value="Transparent / Kids Collection">Transparent / Kids Collection</option>
                    </select>
                  </div>

                  {/* Quantity Needed */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-2">
                      Estimated Quantity <span className="text-[#ed2690]">*</span>
                    </label>
                    <select
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50/70 text-zinc-900 focus:bg-white focus:border-[#ed2690] focus:outline-none focus:ring-4 focus:ring-[#ed2690]/10 transition-all text-sm cursor-pointer"
                    >
                      <option value="Sample / 1 - 25 pcs">Sample / 1 - 25 pcs</option>
                      <option value="50 - 250 pcs">50 - 250 pcs</option>
                      <option value="250 - 1,000 pcs">250 - 1,000 pcs</option>
                      <option value="1,000+ pcs (Wholesale)">1,000+ pcs (Wholesale)</option>
                    </select>
                  </div>
                </div>

                {/* Specifics */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-2">
                    Requirements / Customization Details
                  </label>
                  <textarea
                    rows={2}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Mention custom logo printing, specific colors, rib specifications, or delivery deadlines..."
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50/70 text-zinc-900 placeholder-zinc-400 focus:bg-white focus:border-[#ed2690] focus:outline-none focus:ring-4 focus:ring-[#ed2690]/10 transition-all text-sm resize-none"
                  />
                </div>

                {/* Submit Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Manufacturer Direct • Best Pricing Guaranteed</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-xl bg-zinc-950 text-white text-xs font-mono uppercase tracking-wider font-bold hover:bg-[#ed2690] active:scale-[0.98] transition-all duration-300 shadow-md hover:shadow-[#ed2690]/25 cursor-pointer disabled:opacity-70 group"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Transmitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Get Instant Quote &amp; Catalog</span>
                        <Send className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Secondary Action Links */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <a
            href="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-zinc-900 text-white text-xs font-mono uppercase tracking-wider font-bold hover:bg-[#ed2690] hover:text-white transition-all duration-300 cursor-pointer shadow-md group"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="/contact-us"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-transparent border-2 border-zinc-300 text-zinc-800 text-xs font-mono uppercase tracking-wider font-bold hover:border-zinc-900 hover:text-zinc-950 hover:bg-zinc-50 transition-all cursor-pointer shadow-2xs"
          >
            <span>Contact Us</span>
          </a>
        </div>
      </div>
    </section>
  );
}
