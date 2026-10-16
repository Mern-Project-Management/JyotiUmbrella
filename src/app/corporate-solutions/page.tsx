"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import { Building2 } from "lucide-react";

// ── Modular Section Components ──────────────────────────────────────────
import DarkPortfolioCarousel from "@/components/portfolio/DarkPortfolioCarousel";
import CustomTestimonialsSection from "@/components/customize-umbrella/CustomTestimonialsSection";
import CustomInquiryFormSection, {
  InquiryFormData,
} from "@/components/customize-umbrella/CustomInquiryFormSection";
import CustomFaqSection from "@/components/customize-umbrella/CustomFaqSection";

export default function CorporateSolutionsPage() {
  // ── 1. Selected Model & Color State ──────────────────────────────
  const [selectedModel, setSelectedModel] = useState<string>("Executive 3-Fold Auto");

  // ── 2. Inquiry Form State ───────────────────────────────────────────
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    umbrellaModel: "Executive 3-Fold Auto",
    quantity: "1,000 - 2,500 Units",
    pantoneColor: "Midnight Executive Navy (#1a253c)",
    handlePreference: "Solid Natural Walnut",
    logoPanels: "2 Panels Opposite",
    targetDelivery: "",
    specialRequirements: "",
    needArtworkAssistance: false,
  });

  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.companyName || !formData.email || !formData.phone) {
      setFormError("Please fill in your name, company, email, and phone number.");
      return;
    }
    setFormError("");
    setFormSubmitting(true);

    setTimeout(() => {
      setFormSubmitting(false);
      setFormSubmitted(true);
      setTimeout(() => setFormSubmitted(false), 8000);
    }, 1000);
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f8f9fa] text-zinc-900 overflow-x-hidden">
        {/* ── 1. Page Hero Banner ─────────────────────────────────────── */}
        <PageBanner
          title="Corporate Solutions & Customization"
          subtitle="OEM & Enterprise Gifting Studio"
          description="Transform enterprise identity into certified storm-grade weather defense. Precision Pantone color matching, laser-etched handles, certified 120 km/h windproof frames, and bespoke presentation packaging."
          breadcrumbItems={[{ label: "Corporate Solutions" }]}
          icon={<Building2 className="w-8 h-8 text-[#ed2690]" />}
          backgroundImage="/banner2.png"
          highlightText="Corporate Solutions"
          className="mb-0"
        />

        {/* ── 2. Dark Portfolio Showcase (Past Projects Carousel) ─────── */}
        <DarkPortfolioCarousel
          onSelectModel={(modelTitle, specsHint) => {
            setSelectedModel(modelTitle);
            setFormData((prev) => ({
              ...prev,
              umbrellaModel: modelTitle,
              specialRequirements: specsHint
                ? `Inquiry for portfolio project: ${modelTitle} (${specsHint})`
                : prev.specialRequirements,
            }));
          }}
        />

        {/* ── 3. Custom Umbrella Inquiry Form ─────────────────────────── */}
        <CustomInquiryFormSection
          formData={formData}
          setFormData={setFormData}
          formSubmitting={formSubmitting}
          formSubmitted={formSubmitted}
          formError={formError}
          onSubmit={handleFormSubmit}
          onResetSubmit={() => setFormSubmitted(false)}
        />

        {/* ── 4. Testimonial Section (Client Reviews & Trust) ──────────── */}
        <CustomTestimonialsSection />

        {/* ── 5. Enterprise Customization FAQs ─────────────────────────── */}
        <CustomFaqSection />
      </main>

      <FooterNew />
    </>
  );
}
