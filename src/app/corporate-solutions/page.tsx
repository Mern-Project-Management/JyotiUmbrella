"use client";

import { useEffect, useState } from "react";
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
  const [corpData, setCorpData] = useState<Record<string, Record<string, unknown>>>({});

  useEffect(() => {
    fetch("/api/corporate-content", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data === "object") setCorpData(data);
      })
      .catch(() => {});
  }, []);

  const bannerData = (corpData.banner || {}) as {
    enabled?: boolean;
    title?: string;
    subtitle?: string;
    description?: string;
    backgroundImage?: string;
  };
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

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.companyName || !formData.email || !formData.phone) {
      setFormError("Please fill in your name, company, email, and phone number.");
      return;
    }
    setFormError("");
    setFormSubmitting(true);

    try {
      const res = await fetch("/api/corporate-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          contactName: formData.fullName,
          brandingType: `${formData.pantoneColor} • ${formData.logoPanels}`,
        }),
      });
      if (!res.ok) throw new Error("Failed to submit");
      setFormSubmitted(true);
      setTimeout(() => setFormSubmitted(false), 8000);
    } catch {
      setFormError("Failed to submit inquiry. Please try again.");
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f8f9fa] text-zinc-900 overflow-x-hidden">
        {/* ── 1. Page Hero Banner ─────────────────────────────────────── */}
        {bannerData.enabled !== false && (
          <PageBanner
            title={bannerData.title || "Corporate Solutions & Customization"}
            subtitle={bannerData.subtitle || "OEM & Enterprise Gifting Studio"}
            description={
              bannerData.description ||
              "Transform enterprise identity into certified storm-grade weather defense. Precision Pantone color matching, laser-etched handles, certified 120 km/h windproof frames, and bespoke presentation packaging."
            }
            breadcrumbItems={[{ label: "Corporate Solutions" }]}
            icon={<Building2 className="w-8 h-8 text-[#ed2690]" />}
            backgroundImage={bannerData.backgroundImage || "/banner2.png"}
            highlightText="Corporate Solutions"
            className="mb-0"
          />
        )}

        {/* ── 2. Dark Portfolio Showcase (Past Projects Carousel) ─────── */}
        {corpData.portfolio?.enabled !== false && (
          <DarkPortfolioCarousel
            content={corpData.portfolio as {
              badge?: string;
              title?: string;
              subtitle?: string;
              items?: { src?: string; alt?: string }[];
            }}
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
        )}

        {/* ── 3. Custom Umbrella Inquiry Form ─────────────────────────── */}
        {corpData.inquiryForm?.enabled !== false && (
          <CustomInquiryFormSection
            content={corpData.inquiryForm as {
              badge?: string;
              title?: string;
              subtitle?: string;
              phoneLabel?: string;
              phoneValue?: string;
              emailLabel?: string;
              emailValue?: string;
              guaranteeText?: string;
            }}
            formData={formData}
            setFormData={setFormData}
            formSubmitting={formSubmitting}
            formSubmitted={formSubmitted}
            formError={formError}
            onSubmit={handleFormSubmit}
            onResetSubmit={() => setFormSubmitted(false)}
          />
        )}

        {/* ── 4. Testimonial Section (Client Reviews & Trust) ──────────── */}
        {corpData.testimonials?.enabled !== false && (
          <CustomTestimonialsSection
            content={corpData.testimonials as {
              badge?: string;
              title?: string;
              subtitle?: string;
              items?: {
                name?: string;
                role?: string;
                company?: string;
                location?: string;
                volume?: string;
                rating?: number;
                review?: string;
              }[];
            }}
          />
        )}

        {/* ── 5. Enterprise Customization FAQs ─────────────────────────── */}
        {corpData.faqs?.enabled !== false && (
          <CustomFaqSection
            content={corpData.faqs as {
              badge?: string;
              title?: string;
              subtitle?: string;
              items?: { category?: string; q?: string; a?: string }[];
            }}
          />
        )}
      </main>

      <FooterNew />
    </>
  );
}
