"use client";

import { useState } from "react";
import { Send, CheckCircle2, ArrowRight, ShieldCheck, Mail, Phone, Building2, User, Sparkles } from "lucide-react";
import { BUSINESS_SEGMENTS } from "./corporateData";

interface CorporateCtaSectionProps {
  isFormOpen: boolean;
  onOpenForm: () => void;
  selectedSegmentName?: string;
  selectedColorHex?: string;
  selectedFabricId?: string;
  selectedComponentId?: string;
}

export default function CorporateCtaSection({
  isFormOpen,
  onOpenForm,
  selectedSegmentName = "Corporate",
  selectedColorHex = "#121214",
  selectedFabricId = "pongee",
  selectedComponentId = "walnut",
}: CorporateCtaSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    email: "",
    phone: "",
    segment: selectedSegmentName,
    quantity: "200 - 500 units",
    customRequirements: "Custom Logo Printing, Premium Handle, Bespoke Gift Box",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.companyName) {
      setErrorMsg("Please fill in your Name, Company, and Email.");
      return;
    }

    setErrorMsg("");
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section
      id="corporate-cta"
      className="relative min-h-screen w-full bg-[#050507] text-white py-24 md:py-32 px-6 md:px-12 lg:px-20 overflow-hidden border-t border-zinc-900"
    >
      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-[#ed2690]/15 to-transparent rounded-full blur-[140px] opacity-40" />
        <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-gradient-to-l from-blue-900/10 to-transparent rounded-full blur-[140px] opacity-30" />
      </div>

      <div className="relative z-30 pointer-events-auto max-w-7xl mx-auto">
        {!isFormOpen ? (
          /* Initially Centered CTA View */
          <div className="text-center max-w-3xl mx-auto py-16 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/80 backdrop-blur-md text-[11px] font-mono tracking-widest uppercase text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] animate-pulse" />
              <span>DIRECT FACTORY CONSULTATION</span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-white leading-[1.1]">
              Let’s Create Your <br />
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400">
                Corporate Solution
              </span>
            </h2>

            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto font-normal leading-relaxed">
              Tell us about your brand, quantity and requirements. Our engineering team
              will help develop the right umbrella solution for your business.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onOpenForm}
                className="group inline-flex items-center gap-3 px-9 py-4 rounded-full bg-white text-zinc-950 font-bold text-xs tracking-wider uppercase transition-all duration-300 hover:bg-[#ed2690] hover:text-white hover:scale-105 active:scale-95 shadow-[0_0_35px_rgba(255,255,255,0.18)] cursor-pointer"
              >
                <span>START A PROJECT</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                onClick={onOpenForm}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800 hover:border-zinc-700 text-zinc-300 font-semibold text-xs tracking-wider uppercase transition-all cursor-pointer"
              >
                REQUEST A QUOTE
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="pt-12 grid grid-cols-3 gap-4 max-w-xl mx-auto border-t border-zinc-900/80">
              <div>
                <div className="text-2xl font-black text-white">55+</div>
                <div className="text-[10px] font-mono uppercase text-zinc-500 mt-1">Years Legacy</div>
              </div>
              <div>
                <div className="text-2xl font-black text-white">100%</div>
                <div className="text-[10px] font-mono uppercase text-zinc-500 mt-1">Wind Tested</div>
              </div>
              <div>
                <div className="text-2xl font-black text-white">50k+</div>
                <div className="text-[10px] font-mono uppercase text-zinc-500 mt-1">Monthly Fleet</div>
              </div>
            </div>
          </div>
        ) : (
          /* Side-by-Side: 3D Umbrella on Left / Inquiry Form on Right */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Visual Spacer reserved for 3D Umbrella hero */}
            <div className="lg:col-span-5 space-y-6 pt-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900 text-[11px] font-mono tracking-widest uppercase text-zinc-400">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690]" />
                <span>SPECIFICATION CONFIRMED</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                Corporate Order Inquiry
              </h2>

              <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                Direct factory manufacturing with comprehensive sample proofing, Pantone precision,
                and door-to-door pan-India delivery.
              </p>

              <div className="p-5 rounded-2xl bg-zinc-950/80 border border-zinc-800 space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-[#ed2690] font-bold">
                  DIRECT FACTORY CONTACT
                </div>
                <div className="flex items-center gap-3 text-xs text-zinc-300">
                  <Mail className="w-4 h-4 text-zinc-400" />
                  <span>corporate@jyotiumbrella.com</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-zinc-300">
                  <Phone className="w-4 h-4 text-zinc-400" />
                  <span>+91 98200 12345 / 022 2847 1968</span>
                </div>
              </div>
            </div>

            {/* Right Column: Full Corporate Inquiry Form */}
            <div className="lg:col-span-7 bg-zinc-900/90 backdrop-blur-xl border border-zinc-800 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Inquiry Received</h3>
                  <p className="text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-white font-semibold">{formData.name}</span>.
                    Our corporate sales engineering lead has received your specifications for{" "}
                    <span className="text-white font-semibold">{formData.companyName}</span> and
                    will revert within 4 business hours with tiered pricing and a 3D digital proof.
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-full border border-zinc-700 bg-zinc-800 text-xs font-mono uppercase text-zinc-300 hover:bg-zinc-700 cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <h3 className="text-lg font-bold text-white">Request Quotation & Samples</h3>
                    <span className="text-[11px] font-mono text-[#ed2690] uppercase font-bold">
                      B2B DIRECT
                    </span>
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-red-950/60 border border-red-800 text-red-300 text-xs">
                      {errorMsg}
                    </div>
                  )}

                  {/* 2-Column Name & Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                        Your Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Vikram Mehta"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-[#ed2690] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                        Company Name *
                      </label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input
                          type="text"
                          required
                          value={formData.companyName}
                          onChange={(e) =>
                            setFormData({ ...formData, companyName: e.target.value })
                          }
                          placeholder="e.g. Taj Hotels / Deloitte"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-[#ed2690] transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* 2-Column Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                        Corporate Email *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="v.mehta@company.com"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-[#ed2690] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                        Contact Phone
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98200 XXXXX"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-[#ed2690] transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* 2-Column Segment & Quantity */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                        Business Segment
                      </label>
                      <select
                        value={formData.segment}
                        onChange={(e) => setFormData({ ...formData, segment: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-xs focus:outline-none focus:border-[#ed2690] transition-colors cursor-pointer"
                      >
                        {BUSINESS_SEGMENTS.map((seg) => (
                          <option key={seg.id} value={seg.name}>
                            {seg.name} ({seg.subtitle.split(",")[0]})
                          </option>
                        ))}
                        <option value="Other">Other Custom Requirement</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                        Estimated Quantity
                      </label>
                      <select
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-xs focus:outline-none focus:border-[#ed2690] transition-colors cursor-pointer"
                      >
                        <option value="50 - 200 units">50 - 200 units (Sample / Pilot)</option>
                        <option value="200 - 500 units">200 - 500 units (Standard Corporate)</option>
                        <option value="500 - 2,000 units">500 - 2,000 units (Campaign Run)</option>
                        <option value="2,000 - 10,000 units">2,000 - 10,000 units (National Fleet)</option>
                        <option value="10,000+ units">10,000+ units (Large Scale / Export)</option>
                      </select>
                    </div>
                  </div>

                  {/* Customization Requirements */}
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                      Customization Requirements
                    </label>
                    <input
                      type="text"
                      value={formData.customRequirements}
                      onChange={(e) =>
                        setFormData({ ...formData, customRequirements: e.target.value })
                      }
                      placeholder="e.g. 2-Panel logo printing, Wooden Handle, Luxury Gift Box"
                      className="w-full px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-[#ed2690] transition-colors"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                      Project Notes / Timeline
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details regarding your target delivery dates, destination cities, or special event branding..."
                      className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-[#ed2690] transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-3 py-3.5 px-6 rounded-xl bg-[#ed2690] text-white font-bold text-xs tracking-wider uppercase hover:bg-[#d81b7f] transition-all hover:scale-[1.01] active:scale-95 shadow-xl shadow-[#ed2690]/25 cursor-pointer disabled:opacity-50"
                    >
                      {submitting ? (
                        <span>Processing Your Inquiry...</span>
                      ) : (
                        <>
                          <span>SEND INQUIRY</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
