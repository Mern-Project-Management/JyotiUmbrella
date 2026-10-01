"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Send,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Clock,
  RefreshCw,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InquireButton from "@/components/ui/InquireButton";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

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

  // Scroll effect: Surprise drop-down entrance when user reaches the section
  useEffect(() => {
    const section = sectionRef.current;
    const formCard = formCardRef.current;
    if (!section || !formCard) return;

    const ctx = gsap.context(() => {
      // 1. Initial State: completely hidden offscreen from top side
      gsap.set(formCard, {
        y: -100,
        opacity: 0,
        scale: 0.96,
        pointerEvents: "none",
      });

      // 2. Smooth entrance when user reaches the section
      gsap.to(formCard, {
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        y: 0,
        opacity: 1,
        scale: 1,
        pointerEvents: "auto",
        duration: 1.0,
        ease: "back.out(1.2)",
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
      className="relative w-full py-8 sm:py-12 bg-white text-zinc-900 overflow-hidden border-t border-zinc-200/80"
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
        <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-zinc-500 mb-5 inline-flex items-center gap-3">
          <span className="w-6 h-px bg-[#ed2690]" />
          <span className="font-bold">07 — THE INVITATION</span>
          <span className="w-6 h-px bg-[#ed2690]" />
        </div>

        <div className="text-xs font-mono uppercase tracking-widest text-[#ed2690] font-bold mb-3">
          Protection that goes wherever life takes you.
        </div>

        <h2 className="text-4xl sm:text-5xl xl:text-[54px] font-light tracking-tight text-zinc-950 leading-tight mb-8">
          <AnimatedTextTitle text="Ready for Your" textColor="#18181b" />
          <br />
          <strong className="font-black text-black">
            <AnimatedTextTitle text="Next Season?" textColor="#09090b" delay={0.35} />
          </strong>
        </h2>

        <p className="text-[15px] sm:text-[18px] text-zinc-600 max-w-xl mx-auto font-normal mb-10 sm:mb-12 leading-[1.8]">
          Request custom wholesale catalog pricing and tailored quotations for corporate gifting, bulk supply, or bespoke brand manufacturing.
        </p>

        {/* ── Centered Form Container (Without left 3D umbrella box) ── */}
        <div className="max-w-3xl mx-auto mb-14 text-left">
          <div
            ref={formCardRef}
            className="relative rounded-3xl bg-white/95 backdrop-blur-2xl border border-zinc-200/90 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08),0_0_35px_rgba(237,38,144,0.07)] p-6 sm:p-10 overflow-hidden transition-shadow duration-300 hover:shadow-[0_28px_70px_-15px_rgba(0,0,0,0.12),0_0_45px_rgba(237,38,144,0.12)]"
          >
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
                  Thank you,{" "}
                  <strong className="text-zinc-900">
                    {formData.name || "valued client"}
                  </strong>
                  . Our dedicated sales engineering team has received your
                  request and will reach out with the catalog and custom
                  pricing shortly.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 text-white text-xs font-mono uppercase tracking-wider font-bold hover:bg-[#ed2690] transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Send Another Inquiry</span>
                </button>
              </div>
            ) : (
              /* Main Inquiry Form */
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-2">
                      Full Name / Company{" "}
                      <span className="text-[#ed2690]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Your Name / Company Name"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50/70 text-zinc-900 placeholder-zinc-400 focus:bg-white focus:border-[#ed2690] focus:outline-none focus:ring-4 focus:ring-[#ed2690]/10 transition-all text-sm placeholder:text-[16px]"
                    />
                  </div>

                  {/* Email / WhatsApp */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-2">
                      Email or WhatsApp Phone{" "}
                      <span className="text-[#ed2690]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.contact}
                      onChange={(e) =>
                        setFormData({ ...formData, contact: e.target.value })
                      }
                      placeholder="name@company.com or +91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50/70 text-zinc-900 placeholder-zinc-400 focus:bg-white focus:border-[#ed2690] focus:outline-none focus:ring-4 focus:ring-[#ed2690]/10 transition-all text-sm placeholder:text-[16px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {/* Category */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-2">
                      Umbrella Category{" "}
                      <span className="text-[#ed2690]">*</span>
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50/70 text-zinc-900 focus:bg-white focus:border-[#ed2690] focus:outline-none focus:ring-4 focus:ring-[#ed2690]/10 transition-all text-sm cursor-pointer"
                    >
                      <option value="Corporate Gifting & Branding">
                        Corporate Gifting &amp; Branding
                      </option>
                      <option value="Bulk Wholesale Supply">
                        Bulk Wholesale Supply
                      </option>
                      <option value="Premium Golf & Windproof">
                        Premium Golf &amp; Windproof
                      </option>
                      <option value="Compact Pocket & 3-Fold">
                        Compact Pocket &amp; 3-Fold
                      </option>
                      <option value="Custom Printed / Designer">
                        Custom Printed / Designer
                      </option>
                      <option value="Transparent / Kids Collection">
                        Transparent / Kids Collection
                      </option>
                    </select>
                  </div>

                  {/* Quantity Needed */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-2">
                      Estimated Quantity{" "}
                      <span className="text-[#ed2690]">*</span>
                    </label>
                    <select
                      value={formData.quantity}
                      onChange={(e) =>
                        setFormData({ ...formData, quantity: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50/70 text-zinc-900 focus:bg-white focus:border-[#ed2690] focus:outline-none focus:ring-4 focus:ring-[#ed2690]/10 transition-all text-sm cursor-pointer"
                    >
                      <option value="Sample / 1 - 25 pcs">
                        Sample / 1 - 25 pcs
                      </option>
                      <option value="50 - 250 pcs">50 - 250 pcs</option>
                      <option value="250 - 1,000 pcs">250 - 1,000 pcs</option>
                      <option value="1,000+ pcs (Wholesale)">
                        1,000+ pcs (Wholesale)
                      </option>
                    </select>
                  </div>
                </div>

                {/* Specifics */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-700 font-bold mb-2">
                    Requirements / Customization Details
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Briefly describe your custom requirements, preferred colors, or branding details..."
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50/70 text-zinc-900 placeholder-zinc-400 focus:bg-white focus:border-[#ed2690] focus:outline-none focus:ring-4 focus:ring-[#ed2690]/10 transition-all text-sm placeholder:text-[16px] resize-none"
                  />
                </div>

                {/* Submit Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Direct Factory Supply • Quality Guaranteed</span>
                  </div>

                  <InquireButton
                    type="submit"
                    disabled={isSubmitting}
                    text={isSubmitting ? "Transmitting..." : "Get Instant Quote"}
                    icon={isSubmitting ? RefreshCw : Send}
                    variant="pink"
                    size="md"
                    className="w-full sm:w-auto"
                  />
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Secondary Action Links */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <InquireButton
            href="/products"
            text="Explore Collection"
            variant="dark"
            size="md"
            className="w-full sm:w-auto"
          />
          <InquireButton
            href="/contact-us"
            text="Contact Us"
            variant="pink"
            size="md"
            className="w-full sm:w-auto"
          />
        </div>
      </div>
    </section>
  );
}
