"use client";

import { Send, PhoneCall, Mail, CheckCircle2 } from "lucide-react";
import InquireButton from "@/components/ui/InquireButton";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

export interface InquiryFormData {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  size?: string;
  fabric?: string;
  frame?: string;
  personalisation?: string;
  logoOnHandle?: string;
  handleType?: string;
  logoSizeOnFabric?: string;
  colorsInLogo?: string;
  quantity: string;
  otherRequirements?: string;

  // Backwards compatibility for existing pages & configurator sync
  umbrellaModel?: string;
  pantoneColor?: string;
  handlePreference?: string;
  logoPanels?: string;
  targetDelivery?: string;
  specialRequirements?: string;
  needArtworkAssistance?: boolean;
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
  content,
}: CustomInquiryFormSectionProps & {
  content?: {
    badge?: string;
    title?: string;
    subtitle?: string;
    phoneLabel?: string;
    phoneValue?: string;
    emailLabel?: string;
    emailValue?: string;
    guaranteeText?: string;
  };
}) {
  return (
    <section id="inquiry-form-section" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Contact Info & Value Proposition (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ed2690]/10 text-[#ed2690] text-xs font-mono font-bold uppercase tracking-widest mb-5">
              <Send className="w-3.5 h-3.5" />
              <span>{content?.badge || "Direct Factory Quotation"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-3xl font-medium text-zinc-900 tracking-tight leading-tight">
              {content?.title ? (
                <span className="font-bold text-zinc-900">{content.title}</span>
              ) : (
                <>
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
                </>
              )}
            </h2>
            <p className="text-zinc-600 text-[11px] sm:text-xs mt-5 leading-relaxed">
              {content?.subtitle ||
                "Provide your project parameters below. Our corporate design and engineering engineers will review your request, prepare a complimentary 3D visual mockup, and issue an official wholesale quotation within 24 hours."}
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
                  {content?.phoneLabel || "Direct Sales Hotline"}
                </span>
                <span className="text-sm font-bold text-zinc-900 group-hover:text-[#ed2690] transition-colors">
                  {content?.phoneValue || "+91 98200 00000 / 022 2800 0000"}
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
                  {content?.emailLabel || "OEM & Artwork Submissions"}
                </span>
                <span className="text-sm font-bold text-zinc-900 group-hover:text-blue-600 transition-colors">
                  {content?.emailValue || "custom@jyotiumbrella.com"}
                </span>
              </div>
            </a>
          </div>

          {/* Guarantee Pill */}
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <span>
              {content?.guaranteeText ||
                "100% Factory Direct: No agents, no intermediary margins, full manufacturer warranties."}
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

              {/* All Inquiry Fields (No Section Headers) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* 1. Full Name */}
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

                {/* 2. Company / Organization */}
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

                {/* 3. Business Work Email */}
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

                {/* 4. Phone / WhatsApp Number */}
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

                {/* 5. Size */}
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Size
                  </label>
                  <input
                    type="text"
                    value={formData.size ?? formData.umbrellaModel ?? ""}
                    onChange={(e) => setFormData({ ...formData, size: e.target.value, umbrellaModel: e.target.value })}
                    placeholder='e.g. 21" 3-Fold, 24", 27" Walking, 30" Golf'
                    className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] focus:border-transparent outline-none transition-all"
                  />
                </div>

                {/* 6. Fabric */}
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Fabric
                  </label>
                  <input
                    type="text"
                    value={formData.fabric ?? ""}
                    onChange={(e) => setFormData({ ...formData, fabric: e.target.value })}
                    placeholder="e.g. 190T Pongee, UV Silver Coated, Polyester"
                    className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] focus:border-transparent outline-none transition-all"
                  />
                </div>

                {/* 7. Frame */}
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Frame
                  </label>
                  <input
                    type="text"
                    value={formData.frame ?? ""}
                    onChange={(e) => setFormData({ ...formData, frame: e.target.value })}
                    placeholder="e.g. FRP Windproof, Black Coated Steel, Aluminum"
                    className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] focus:border-transparent outline-none transition-all"
                  />
                </div>

                {/* 8. Personalisation */}
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Personalisation
                  </label>
                  <select
                    value={formData.personalisation ?? "Yes"}
                    onChange={(e) => setFormData({ ...formData, personalisation: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] outline-none bg-white font-medium transition-all"
                  >
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>

                {/* 9. Logo on Handle */}
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Logo on Handle
                  </label>
                  <input
                    type="text"
                    value={formData.logoOnHandle ?? ""}
                    onChange={(e) => setFormData({ ...formData, logoOnHandle: e.target.value })}
                    placeholder="e.g. Laser Engraved, Screen Print, None"
                    className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] focus:border-transparent outline-none transition-all"
                  />
                </div>

                {/* 10. Type of Handle */}
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Type of Handle
                  </label>
                  <input
                    type="text"
                    value={formData.handleType ?? formData.handlePreference ?? ""}
                    onChange={(e) => setFormData({ ...formData, handleType: e.target.value, handlePreference: e.target.value })}
                    placeholder="e.g. Solid Walnut Wood, Rubberized Grip, Plastic, EVA"
                    className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] focus:border-transparent outline-none transition-all"
                  />
                </div>

                {/* 11. Logo Size on fabric */}
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Logo Size on fabric
                  </label>
                  <input
                    type="text"
                    value={formData.logoSizeOnFabric ?? ""}
                    onChange={(e) => setFormData({ ...formData, logoSizeOnFabric: e.target.value })}
                    placeholder="e.g. 15cm x 10cm, Standard Panel, Full Sublimation"
                    className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] focus:border-transparent outline-none transition-all"
                  />
                </div>

                {/* 12. Colors in logo printing */}
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Colors in logo printing
                  </label>
                  <input
                    type="text"
                    value={formData.colorsInLogo ?? ""}
                    onChange={(e) => setFormData({ ...formData, colorsInLogo: e.target.value })}
                    placeholder="e.g. 1 Color, 2 Colors, 4 Colors / Full CMYK"
                    className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] focus:border-transparent outline-none transition-all"
                  />
                </div>

                {/* 13. Quantity */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Quantity
                  </label>
                  <input
                    type="text"
                    value={formData.quantity ?? ""}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    placeholder="e.g. 1,000 - 2,500 Units"
                    className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] focus:border-transparent outline-none transition-all"
                  />
                </div>

                {/* 14. Other Requirements (If any) */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Other Requirements (If any)
                  </label>
                  <textarea
                    rows={3}
                    value={formData.otherRequirements ?? formData.specialRequirements ?? ""}
                    onChange={(e) => setFormData({ ...formData, otherRequirements: e.target.value, specialRequirements: e.target.value })}
                    placeholder="e.g. Need matching gift box with silver foil, specific handle material, or Pantone reference."
                    className="w-full px-3 py-1.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] outline-none resize-none transition-all"
                  />
                </div>

                {/* Complimentary Artwork Help */}
                <div className="sm:col-span-2 flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="artworkHelp"
                    checked={formData.needArtworkAssistance || false}
                    onChange={(e) => setFormData({ ...formData, needArtworkAssistance: e.target.checked })}
                    className="rounded text-[#ed2690] focus:ring-[#ed2690]"
                  />
                  <label htmlFor="artworkHelp" className="text-xs text-zinc-700 font-medium cursor-pointer">
                    I need complimentary assistance from your in-house graphic design team with logo vectorization and canopy layout.
                  </label>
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
