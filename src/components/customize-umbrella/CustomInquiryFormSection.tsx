"use client";

import { Send, PhoneCall, Mail, CheckCircle2 } from "lucide-react";
import InquireButton from "@/components/ui/InquireButton";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

export interface InquiryFormData {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  umbrellaModel: string;
  quantity: string;
  pantoneColor: string;
  handlePreference: string;
  logoPanels: string;
  targetDelivery: string;
  specialRequirements: string;
  needArtworkAssistance: boolean;
}

export interface CustomInquiryFormSectionProps {
  formData: InquiryFormData;
  setFormData: React.Dispatch<React.SetStateAction<InquiryFormData>>;
  formSubmitting: boolean;
  formSubmitted: boolean;
  formError: string;
  onSubmit: (e: React.FormEvent) => void;
  onResetSubmit: () => void;
}

export default function CustomInquiryFormSection({
  formData,
  setFormData,
  formSubmitting,
  formSubmitted,
  formError,
  onSubmit,
  onResetSubmit,
}: CustomInquiryFormSectionProps) {
  return (
    <section id="inquiry-form-section" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Contact Info & Value Proposition (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ed2690]/10 text-[#ed2690] text-xs font-mono font-bold uppercase tracking-widest mb-5">
              <Send className="w-3.5 h-3.5" />
              <span>Direct Factory Quotation</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-3xl font-medium text-zinc-900 tracking-tight leading-tight">
              <AnimatedTextTitle
                text="Request a Custom Quote &"
                textColor="#18181b"
                className="text-zinc-900"
              />{" "}
              <AnimatedTextTitle
                text="Digital Proof"
                textColor="#ed2690"
                delay={0.35}
                className="text-[#ed2690] font-bold"
              />
            </h2>
            <p className="text-zinc-600 text-[11px] sm:text-xs mt-5 leading-relaxed">
              Provide your project parameters below. Our corporate design and engineering engineers will review your request, prepare a complimentary 3D visual mockup, and issue an official wholesale quotation within 24 hours.
            </p>
          </div>

          {/* Direct Touchpoints Cards */}
          <div className="space-y-3 pt-2">
            <a
              href="tel:+918080000000"
              className="p-4 rounded-2xl bg-white border border-zinc-200/90 shadow-sm flex items-center gap-4 hover:border-[#ed2690] hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#ed2690]/10 text-[#ed2690] flex items-center justify-center group-hover:bg-[#ed2690] group-hover:text-white transition-colors">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
                  Direct Sales Hotline
                </span>
                <span className="text-sm font-bold text-zinc-900 group-hover:text-[#ed2690] transition-colors">
                  +91 98200 00000 / 022 2800 0000
                </span>
              </div>
            </a>

            <a
              href="mailto:custom@jyotiumbrella.com"
              className="p-4 rounded-2xl bg-white border border-zinc-200/90 shadow-sm flex items-center gap-4 hover:border-[#ed2690] hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
                  OEM &amp; Artwork Submissions
                </span>
                <span className="text-sm font-bold text-zinc-900 group-hover:text-blue-600 transition-colors">
                  custom@jyotiumbrella.com
                </span>
              </div>
            </a>
          </div>

          {/* Guarantee Pill */}
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <span>
              <strong>100% Factory Direct:</strong> No agents, no intermediary margins, full manufacturer warranties.
            </span>
          </div>
        </div>

        {/* Right: Comprehensive Inquiry Form (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-zinc-200 shadow-xl p-5 sm:p-6">
          {formSubmitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-zinc-900">
                Inquiry Submitted Successfully!
              </h3>
              <p className="text-zinc-600 text-sm max-w-md mx-auto">
                Thank you, <strong>{formData.fullName}</strong>. Your customized project parameters have been routed to our corporate sales division. A senior design technician will send your 3D digital proof and quotation within 24 hours.
              </p>
              <button
                type="button"
                onClick={onResetSubmit}
                className="px-6 py-2.5 rounded-full bg-zinc-900 text-white text-xs font-bold hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              {formError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                  {formError}
                </div>
              )}

              {/* Group 1: Contact Details */}
              <div>
                <h4 className="text-xs font-medium tracking-wider text-zinc-400 mb-3">
                  Section 1: Contact Information
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Vikram Malhotra"
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Company / Organization *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder="e.g. TechCorp Solutions Ltd"
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Business Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="vikram@company.com"
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98200 00000"
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Group 2: Product Specifications */}
              <div className="pt-2 border-t border-zinc-100">
                <h4 className="text-xs font-medium  tracking-wider text-zinc-400 mb-3">
                  Section 2: Custom Specifications
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Umbrella Type
                    </label>
                    <select
                      value={formData.umbrellaModel}
                      onChange={(e) => setFormData({ ...formData, umbrellaModel: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] outline-none bg-white font-medium"
                    >
                      <option value="Executive 3-Fold Auto">Executive 3-Fold Auto Open/Close</option>
                      <option value="Heavy-Duty Windproof">Heavy-Duty Windproof StormDefier</option>
                      <option value="30 Golf Double-Canopy">30&quot; Double-Canopy Pro Golf</option>
                      <option value="Classic Walking 27">Classic 27&quot; Walking Umbrella</option>
                      <option value="Ultra-Lightweight 5-Fold">Ultra-Lightweight 5-Fold Pocket</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Estimated Order Quantity
                    </label>
                    <select
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] outline-none bg-white font-medium"
                    >
                      <option value="500 - 1,000 Units">500 - 1,000 Units (Standard MOQ)</option>
                      <option value="1,000 - 2,500 Units">1,000 - 2,500 Units</option>
                      <option value="2,500 - 5,000 Units">2,500 - 5,000 Units</option>
                      <option value="5,000+ Units">5,000+ Units (Enterprise Tier)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Primary Color / Pantone Code
                    </label>
                    <input
                      type="text"
                      value={formData.pantoneColor}
                      onChange={(e) => setFormData({ ...formData, pantoneColor: e.target.value })}
                      placeholder="e.g. Navy Blue or PMS 293C"
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Logo Printing Placement
                    </label>
                    <select
                      value={formData.logoPanels}
                      onChange={(e) => setFormData({ ...formData, logoPanels: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] outline-none bg-white font-medium"
                    >
                      <option value="1 Panel">1 Panel Single Logo</option>
                      <option value="2 Panels Opposite">2 Panels Opposite (Recommended)</option>
                      <option value="4 Panels Alternating">4 Panels Alternating</option>
                      <option value="All 8 Panels">All 8 Panels Full Sublimation</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Group 3: Requirements & Notes */}
              <div className="pt-2 border-t border-zinc-100">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 mb-3">
                  Section 3: Project Notes &amp; Delivery Target
                </h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Special Requirements or Packaging Notes
                    </label>
                    <textarea
                      rows={3}
                      value={formData.specialRequirements}
                      onChange={(e) => setFormData({ ...formData, specialRequirements: e.target.value })}
                      placeholder="e.g. Need matching gift box with silver foil, specific handle material, or Pantone reference."
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] outline-none resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="artworkHelp"
                      checked={formData.needArtworkAssistance}
                      onChange={(e) => setFormData({ ...formData, needArtworkAssistance: e.target.checked })}
                      className="rounded text-[#ed2690] focus:ring-[#ed2690]"
                    />
                    <label htmlFor="artworkHelp" className="text-xs text-zinc-700 font-medium cursor-pointer">
                      I need complimentary assistance from your in-house graphic design team with logo vectorization and canopy layout.
                    </label>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4">
                <InquireButton
                  type="submit"
                  disabled={formSubmitting}
                  text={formSubmitting ? "Generating Specification Brief..." : "Submit"}
                  icon={Send}
                  variant="pink"
                  size="md"
                  className="w-auto justify-between"
                />
                <p className="text-[11px] text-zinc-400 text-center mt-2.5">
                  Confidentiality guaranteed. We respect enterprise NDAs upon request.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
