"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import { Palette } from "lucide-react";

// ── Modular Section Components ──────────────────────────────────────────
import ConfiguratorStudio from "@/components/customize-umbrella/ConfiguratorStudio";
import CustomizationCapabilities from "@/components/customize-umbrella/CustomizationCapabilities";
import DarkPortfolioCarousel from "@/components/portfolio/DarkPortfolioCarousel";
import WorkflowSection from "@/components/customize-umbrella/WorkflowSection";
import CustomTestimonialsSection from "@/components/customize-umbrella/CustomTestimonialsSection";
import CustomInquiryFormSection, {
  InquiryFormData,
} from "@/components/customize-umbrella/CustomInquiryFormSection";
import CustomFaqSection from "@/components/customize-umbrella/CustomFaqSection";

export default function CustomizeUmbrellaPage() {
  // ── 1. Interactive Configurator State ──────────────────────────────
  const [selectedModel, setSelectedModel] = useState<string>("Executive 3-Fold Auto");
  const [selectedColor, setSelectedColor] = useState<{ name: string; hex: string; bgClass: string }>({
    name: "Midnight Executive Navy",
    hex: "#1a253c",
    bgClass: "bg-[#1a253c]",
  });
  const [selectedPlacement, setSelectedPlacement] = useState<string>("2 Panels Opposite");
  const [selectedHandle, setSelectedHandle] = useState<string>("Solid Natural Walnut");
  const [selectedUvProtection, setSelectedUvProtection] = useState<boolean>(true);
  const [selectedWindVents, setSelectedWindVents] = useState<boolean>(true);
  const [selectedCustomBox, setSelectedCustomBox] = useState<boolean>(false);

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

  // Sync configurator to inquiry form
  const applyConfigToForm = () => {
    setFormData((prev) => ({
      ...prev,
      umbrellaModel: selectedModel,
      pantoneColor: `${selectedColor.name} (${selectedColor.hex})`,
      handlePreference: selectedHandle,
      logoPanels: selectedPlacement,
      specialRequirements: `Selected options: ${selectedUvProtection ? "UPF 50+ UV Barrier, " : ""}${
        selectedWindVents ? "Dual Wind Vents, " : ""
      }${selectedCustomBox ? "Custom Branded Presentation Box" : ""}`,
    }));

    const formEl = document.getElementById("inquiry-form-section");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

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
          title="Bespoke Umbrella Customization"
          subtitle="OEM & Corporate Branding Studio"
          description="Transform enterprise identity into certified weather defense. Precision Pantone matching, laser-etched luxury handles, certified 120 km/h windproof frames, and bespoke gift packaging."
          breadcrumbItems={[{ label: "Customize Umbrella" }]}
          icon={<Palette className="w-8 h-8 text-[#ed2690]" />}
          backgroundImage="/banner2.png"
          highlightText="Bespoke Umbrella"
          className="mb-0"
        />

        {/* ── 2. Live Customization Studio / Interactive Configurator ─ */}
        {/* <ConfiguratorStudio
          selectedModel={selectedModel}
          setSelectedModel={setSelectedModel}
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          selectedPlacement={selectedPlacement}
          setSelectedPlacement={setSelectedPlacement}
          selectedHandle={selectedHandle}
          setSelectedHandle={setSelectedHandle}
          selectedUvProtection={selectedUvProtection}
          setSelectedUvProtection={setSelectedUvProtection}
          selectedWindVents={selectedWindVents}
          setSelectedWindVents={setSelectedWindVents}
          selectedCustomBox={selectedCustomBox}
          setSelectedCustomBox={setSelectedCustomBox}
          onApplyConfig={applyConfigToForm}
        /> */}

        {/* ── 3. Customization Capabilities (4 Pillars) ────────────────── */}
        {/* <CustomizationCapabilities /> */}

        {/* ── 4. Dark Portfolio Showcase (Past Projects Carousel) ─────── */}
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
          

        {/* ── 5. Step-by-Step Workflow & Production Roadmap ─────────────── */}
        {/* <WorkflowSection /> */}


        {/* ── 7. Custom Umbrella Inquiry Form ─────────────────────────── */}
        <CustomInquiryFormSection
          formData={formData}
          setFormData={setFormData}
          formSubmitting={formSubmitting}
          formSubmitted={formSubmitted}
          formError={formError}
          onSubmit={handleFormSubmit}
          onResetSubmit={() => setFormSubmitted(false)}
        />
{/* ── 6. Testimonial Section (Client Reviews & Trust) ──────────── */}
          <CustomTestimonialsSection />
        {/* ── 8. Enterprise Customization FAQs ─────────────────────────── */}
        <CustomFaqSection />
      </main>

      <FooterNew />
    </>
  );
}
