"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import InquireButton from "@/components/ui/InquireButton";
import {
  PORTFOLIO_PROJECTS,
  CUSTOM_TESTIMONIALS,
  CUSTOMIZATION_OPTIONS_LIST,
  WORKFLOW_STEPS,
  PortfolioProject,
} from "@/data/customizationData";
import {
  Palette,
  Sparkles,
  CheckCircle2,
  Image as ImageIcon,
  Layers,
  Shield,
  Star,
  Send,
  PhoneCall,
  Mail,
  ArrowRight,
  Clock,
  Sliders,
  Check,
  Building2,
  Factory,
  ChevronDown,
  ChevronUp,
  X,
  FileCheck,
  Award,
  Filter,
  Briefcase,
} from "lucide-react";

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

  // ── 2. Portfolio Filter State & Modal ───────────────────────────────
  const [portfolioTab, setPortfolioTab] = useState<string>("all");
  const [activeProjectModal, setActiveProjectModal] = useState<PortfolioProject | null>(null);

  const filteredProjects = useMemo(() => {
    if (portfolioTab === "all") return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === portfolioTab);
  }, [portfolioTab]);

  // ── 3. Inquiry Form State ───────────────────────────────────────────
  const [formData, setFormData] = useState({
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

  // ── 4. FAQ Accordion State ─────────────────────────────────────────
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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

  const COLOR_SWATCHES = [
    { name: "Executive Midnight Navy", hex: "#1a253c", bgClass: "bg-[#1a253c]" },
    { name: "Matte Stealth Black", hex: "#18181b", bgClass: "bg-[#18181b]" },
    { name: "British Racing Green", hex: "#15422d", bgClass: "bg-[#15422d]" },
    { name: "Crimson Heritage Red", hex: "#991b1b", bgClass: "bg-[#991b1b]" },
    { name: "Warm Titanium Silver", hex: "#94a3b8", bgClass: "bg-[#94a3b8]" },
    { name: "Signature Jyoti Pink", hex: "#ed2690", bgClass: "bg-[#ed2690]" },
    { name: "Sunlight Canary Amber", hex: "#d97706", bgClass: "bg-[#d97706]" },
  ];

  const FAQS = [
    {
      q: "What is the Minimum Order Quantity (MOQ) for custom umbrellas?",
      a: "Our standard MOQ starts at 500 units for single-color silk-screen canopy branding on our in-stock frames. For fully bespoke custom frame tooling, specialized handle molding, or full-canopy dye-sublimation, the MOQ is 1,000 to 2,000 units.",
    },
    {
      q: "Can you match our exact corporate Pantone color code?",
      a: "Yes, absolutely. We utilize computerized spectrophotometer ink-mixing to ensure 100% Pantone Formula Guide (PMS) matching. We also test color vibrancy and opacity under standardized D65 lighting to eliminate chromatic drift.",
    },
    {
      q: "How does the sample prototype approval process work?",
      a: "Upon receiving your vector artwork (AI, EPS, or high-res PDF), our industrial design department delivers a digital 3D proof within 24 hours. Once the digital mockup is signed off, we fabricate a physical golden sample and courier it to you in 5 to 7 business days.",
    },
    {
      q: "What are your standard bulk production and delivery lead times?",
      a: "Standard bulk production takes 14 to 20 business days after golden sample approval. We offer express fast-track scheduling for time-sensitive corporate conferences or product launches with rush surcharges.",
    },
    {
      q: "What custom packaging options do you offer?",
      a: "We manufacture customized matching fabric sleeves with woven brand tags, matte black magnetic gift presentation boxes with silver/gold foil stamping, cylindrical cardboard craft tubes, and barcode-ready retail hangtags.",
    },
    {
      q: "Do you supply nationwide across India and support international exports?",
      a: "Yes. We maintain central dispatch hubs in Mumbai and pan-India logistics networks delivering to any Tier 1, 2, or 3 industrial city with full transit insurance. We also fulfill export containers (FOB/CIF) to the Middle East, Europe, and North America.",
    },
  ];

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
        />

        {/* ── 2. Live Customization Studio / Interactive Configurator ─ */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-10 mb-16 relative z-20">
          <div className="bg-white rounded-3xl border border-zinc-200/90 shadow-xl overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-zinc-100 bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ed2690]/20 border border-[#ed2690]/40 text-[#ed2690] text-xs font-mono font-bold uppercase tracking-wider mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Interactive Studio Preview</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                  Configure Your Prototype
                </h2>
                <p className="text-zinc-300 text-xs sm:text-sm mt-1 max-w-xl">
                  Adjust canopy shades, handle materials, and branding placements in real-time. Apply selections directly to your formal RFQ inquiry.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={applyConfigToForm}
                  className="px-5 py-2.5 rounded-full bg-[#ed2690] hover:bg-[#cf2680] text-white text-xs sm:text-sm font-bold flex items-center gap-2 transition-all shadow-md active:scale-95"
                >
                  <span>Apply to Inquiry Form</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Configurator Body */}
            <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* LEFT: Live Visual Prototype Mockup Card */}
              <div className="lg:col-span-6 bg-gradient-to-b from-[#f2eef6] to-[#e4dee9] rounded-2xl p-6 sm:p-8 border border-zinc-200/80 relative flex flex-col items-center justify-center min-h-[380px]">
                {/* Status Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold bg-zinc-900 text-white shadow-xs">
                    {selectedModel}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#ed2690] text-white shadow-xs">
                    {selectedPlacement}
                  </span>
                </div>

                <div className="absolute top-4 right-4 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/90 text-zinc-800 border border-zinc-200">
                    <span
                      className="w-3 h-3 rounded-full border border-black/10 inline-block"
                      style={{ backgroundColor: selectedColor.hex }}
                    />
                    <span>{selectedColor.name.split(" ")[0]}</span>
                  </span>
                </div>

                {/* Simulated Visual Umbrella Representation */}
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 my-4 flex items-center justify-center">
                  <div
                    className="w-48 h-48 sm:w-56 sm:h-56 rounded-full shadow-2xl transition-all duration-500 relative flex items-center justify-center border-4 border-white/50"
                    style={{ backgroundColor: selectedColor.hex }}
                  >
                    {/* Simulated Umbrella Segments & Logo Placement */}
                    <div className="absolute inset-0 rounded-full border-2 border-white/20 pointer-events-none" />
                    <div className="absolute w-full h-[1px] bg-white/25 top-1/2 left-0" />
                    <div className="absolute h-full w-[1px] bg-white/25 top-0 left-1/2" />
                    
                    {/* Canopy Logo Simulation */}
                    <div className="bg-white/90 backdrop-blur-xs px-3 py-1 rounded-md shadow-md text-[10px] font-black uppercase tracking-widest text-zinc-900 border border-white/80">
                      [ YOUR BRAND ]
                    </div>

                    {/* Wind Vents Indicator */}
                    {selectedWindVents && (
                      <span className="absolute -top-3 bg-zinc-900 text-white text-[9px] font-bold px-2 py-0.5 rounded-full border border-zinc-700">
                        Dual Wind Vents
                      </span>
                    )}

                    {/* UV Indicator */}
                    {selectedUvProtection && (
                      <span className="absolute -bottom-3 bg-blue-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full border border-blue-400">
                        UPF 50+ Titanium Shield
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Handle Spec pill */}
                <div className="w-full mt-2 bg-white/80 backdrop-blur-xs rounded-xl p-3 border border-zinc-200/80 flex items-center justify-between text-xs">
                  <span className="text-zinc-600 font-medium">Handle Finish:</span>
                  <span className="font-bold text-zinc-900">{selectedHandle}</span>
                </div>
              </div>

              {/* RIGHT: Interactive Option Controllers */}
              <div className="lg:col-span-6 space-y-6">
                
                {/* 1. Umbrella Model */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                    1. Select Umbrella Architecture
                  </label>
                  <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                    {[
                      "Executive 3-Fold Auto",
                      "Heavy-Duty Windproof",
                      "30\" Double-Canopy Golf",
                      "Classic Walking 27\"",
                    ].map((model) => (
                      <button
                        key={model}
                        type="button"
                        onClick={() => setSelectedModel(model)}
                        className={`p-3 rounded-xl text-xs font-bold text-left transition-all border ${
                          selectedModel === model
                            ? "bg-[#ed2690] text-white border-[#ed2690] shadow-sm"
                            : "bg-zinc-50 hover:bg-zinc-100 text-zinc-800 border-zinc-200"
                        }`}
                      >
                        {model}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Canopy Color Palette */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                    2. Canopy Fabric Tone (Pantone Matching Available)
                  </label>
                  <div className="flex flex-wrap gap-2.5 items-center">
                    {COLOR_SWATCHES.map((color) => (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        title={color.name}
                        className={`w-9 h-9 rounded-full transition-all flex items-center justify-center border-2 ${
                          selectedColor.name === color.name
                            ? "ring-2 ring-[#ed2690] ring-offset-2 scale-110 border-white"
                            : "border-zinc-300 hover:scale-105"
                        } ${color.bgClass}`}
                      >
                        {selectedColor.name === color.name && (
                          <Check className="w-4 h-4 text-white drop-shadow-md" />
                        )}
                      </button>
                    ))}
                    <span className="text-xs text-zinc-500 font-medium ml-2">
                      {selectedColor.name}
                    </span>
                  </div>
                </div>

                {/* 3. Logo Placement */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                    3. Logo Printing Panels
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {["1 Panel", "2 Panels Opposite", "4 Panels Alternating", "All 8 Panels"].map(
                      (placement) => (
                        <button
                          key={placement}
                          type="button"
                          onClick={() => setSelectedPlacement(placement)}
                          className={`py-2 px-2.5 rounded-lg text-xs font-bold text-center transition-all border ${
                            selectedPlacement === placement
                              ? "bg-zinc-900 text-white border-zinc-900"
                              : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300"
                          }`}
                        >
                          {placement}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* 4. Handle Craftsmanship */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                    4. Ergonomic Handle Selection
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      "Solid Natural Walnut",
                      "Soft-Touch Matte Rubber",
                      "Anodized Aluminum CNC",
                      "Classic Curved Hook",
                    ].map((handle) => (
                      <button
                        key={handle}
                        type="button"
                        onClick={() => setSelectedHandle(handle)}
                        className={`py-2 px-3 rounded-lg text-xs font-medium text-left transition-all border ${
                          selectedHandle === handle
                            ? "bg-zinc-100 text-zinc-900 font-bold border-[#ed2690]"
                            : "bg-white text-zinc-600 border-zinc-200 hover:bg-zinc-50"
                        }`}
                      >
                        {handle}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 5. Additional Performance Treatments */}
                <div className="pt-2 border-t border-zinc-100">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer p-2 rounded-lg bg-zinc-50 hover:bg-zinc-100">
                      <input
                        type="checkbox"
                        checked={selectedUvProtection}
                        onChange={(e) => setSelectedUvProtection(e.target.checked)}
                        className="rounded text-[#ed2690] focus:ring-[#ed2690]"
                      />
                      <span className="font-semibold text-zinc-800">UPF 50+ UV Shield</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer p-2 rounded-lg bg-zinc-50 hover:bg-zinc-100">
                      <input
                        type="checkbox"
                        checked={selectedWindVents}
                        onChange={(e) => setSelectedWindVents(e.target.checked)}
                        className="rounded text-[#ed2690] focus:ring-[#ed2690]"
                      />
                      <span className="font-semibold text-zinc-800">Wind Vents</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer p-2 rounded-lg bg-zinc-50 hover:bg-zinc-100">
                      <input
                        type="checkbox"
                        checked={selectedCustomBox}
                        onChange={(e) => setSelectedCustomBox(e.target.checked)}
                        className="rounded text-[#ed2690] focus:ring-[#ed2690]"
                      />
                      <span className="font-semibold text-zinc-800">Gift Box Packaging</span>
                    </label>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* ── 3. Customization Capabilities (4 Pillars) ────────────────── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 text-zinc-800 text-xs font-mono font-bold uppercase tracking-widest mb-3">
              <Factory className="w-3.5 h-3.5 text-[#ed2690]" />
              <span>Full-Stack OEM Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
              Anatomy of Bespoke Manufacturing
            </h2>
            <p className="text-zinc-600 text-sm sm:text-base mt-3">
              Every detail is engineered to exact commercial tolerances. Combine premium textiles, industrial branding methods, and certified stormproof frames.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CUSTOMIZATION_OPTIONS_LIST.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-sm hover:shadow-xl hover:border-[#ed2690]/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#ed2690] bg-[#ed2690]/10 px-2.5 py-0.5 rounded-full inline-block mb-3">
                    {pillar.category}
                  </span>
                  <h3 className="text-lg font-bold text-zinc-900 mb-2 group-hover:text-[#ed2690] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-zinc-600 text-xs leading-relaxed mb-4">
                    {pillar.description}
                  </p>

                  <div className="space-y-3 pt-3 border-t border-zinc-100">
                    {pillar.options.map((opt, i) => (
                      <div key={i} className="text-xs">
                        <div className="font-bold text-zinc-900 flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#ed2690]" />
                          <span>{opt.name}</span>
                        </div>
                        <p className="text-zinc-500 text-[11px] pl-3 mt-0.5">{opt.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-400">
                  <span>Custom Tolerances</span>
                  <span className="font-mono text-zinc-700 font-bold">100% Guaranteed</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 4. Portfolio Section (Client Showcase Gallery) ───────────── */}
        <section id="portfolio-section" className="py-16 bg-white border-y border-zinc-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ed2690]/10 text-[#ed2690] text-xs font-mono font-bold uppercase tracking-widest mb-2">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Client Case Studies</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
                  Custom Projects Portfolio
                </h2>
                <p className="text-zinc-600 text-sm mt-1 max-w-xl">
                  Explore bespoke umbrella collections engineered for Fortune 500 enterprises, luxury hospitality brands, and national sports circuits.
                </p>
              </div>

              {/* Category Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "all", label: "All Projects" },
                  { id: "tech", label: "Tech & Corporate" },
                  { id: "hospitality", label: "Hospitality" },
                  { id: "automotive", label: "Automotive & Golf" },
                  { id: "retail", label: "Retail & Fashion" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPortfolioTab(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                      portfolioTab === tab.id
                        ? "bg-zinc-900 text-white shadow-sm"
                        : "bg-zinc-100 hover:bg-zinc-200 text-zinc-600"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Portfolio Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-[#f8f9fa] rounded-3xl border border-zinc-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-zinc-300 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Project Imagery Viewport */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-200">
                      <Image
                        src={project.image}
                        alt={project.client}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                      {/* Top Sector & Volume Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                        <span className="bg-zinc-900/90 backdrop-blur-xs text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded-md uppercase">
                          {project.categoryLabel}
                        </span>
                        <span className="bg-[#ed2690] text-white text-[10px] font-bold px-2.5 py-1 rounded-md shadow-xs">
                          {project.quantity}
                        </span>
                      </div>

                      {/* Bottom Image Title */}
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <p className="text-[11px] font-mono text-zinc-300 uppercase">
                          {project.umbrellaType}
                        </p>
                        <h4 className="text-base font-bold text-white leading-tight">
                          {project.client}
                        </h4>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6">
                      <p className="text-zinc-600 text-xs leading-relaxed mb-4">
                        {project.description}
                      </p>

                      <div className="bg-white rounded-xl p-3 border border-zinc-200/80 mb-4 space-y-1.5 text-[11px]">
                        <div className="flex justify-between">
                          <span className="text-zinc-500 font-medium">Fabric:</span>
                          <span className="font-bold text-zinc-800 text-right truncate max-w-[180px]">
                            {project.specs.canopy}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-500 font-medium">Branding:</span>
                          <span className="font-bold text-zinc-800 text-right truncate max-w-[180px]">
                            {project.specs.branding}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-500 font-medium">Lead Time:</span>
                          <span className="font-bold text-[#ed2690]">{project.deliveryTime}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-[11px] text-zinc-700 bg-zinc-100 px-3 py-1.5 rounded-lg">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        <span className="truncate">{project.highlight}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Action */}
                  <div className="px-6 pb-6 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveProjectModal(project)}
                      className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-zinc-900 text-zinc-900 hover:text-white border border-zinc-200 hover:border-zinc-900 text-xs font-bold transition-all flex items-center justify-center gap-2"
                    >
                      <span>Inspect Project Specifications</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. Step-by-Step Workflow & Production Roadmap ─────────────── */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-200/80 text-zinc-800 text-xs font-mono font-bold uppercase tracking-widest mb-3">
              <Clock className="w-3.5 h-3.5 text-[#ed2690]" />
              <span>Transparent Timelines</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
              5-Step Manufacturing Workflow
            </h2>
            <p className="text-zinc-600 text-sm sm:text-base mt-2">
              From creative brief to physical golden sample and nationwide warehouse delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 sm:gap-6 relative">
            {WORKFLOW_STEPS.map((step, idx) => (
              <div
                key={step.step}
                className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-sm flex flex-col justify-between relative group hover:border-[#ed2690] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-10 h-10 rounded-full bg-zinc-900 text-white font-mono font-bold text-sm flex items-center justify-center group-hover:bg-[#ed2690] transition-colors">
                      {step.step}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded">
                      {step.time}
                    </span>
                  </div>

                  <h3 className="font-bold text-zinc-900 text-sm mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-zinc-600 text-xs leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center gap-1.5 text-[11px] font-medium text-emerald-600">
                  <Check className="w-3.5 h-3.5" />
                  <span>QC Milestone Approved</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 6. Testimonial Section (Client Reviews & Trust) ──────────── */}
        <section className="py-16 bg-[#1a204c] text-white relative overflow-hidden">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#ed2690]/20 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-mono font-bold uppercase tracking-widest mb-3">
                <Star className="w-3.5 h-3.5 text-[#ed2690] fill-[#ed2690]" />
                <span>Verified Client Experiences</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Trusted by Industry Leaders
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base mt-2">
                Discover why premier corporations, palace hotels, and retail conglomerates choose Jyoti Umbrella for custom manufacturing.
              </p>
            </div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {CUSTOM_TESTIMONIALS.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 flex flex-col justify-between hover:bg-white/15 transition-all duration-300"
                >
                  <div>
                    {/* Top rating & volume badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-[#ed2690] text-[#ed2690]"
                          />
                        ))}
                      </div>

                      <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {testimonial.volume}
                      </span>
                    </div>

                    <p className="text-zinc-200 text-xs sm:text-sm leading-relaxed mb-6 italic">
                      &ldquo;{testimonial.review}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#ed2690] text-white font-bold flex items-center justify-center text-sm shadow-md">
                        {testimonial.avatarText}
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm">
                          {testimonial.name}
                        </h4>
                        <p className="text-zinc-400 text-xs">
                          {testimonial.role} • {testimonial.company}
                        </p>
                      </div>
                    </div>

                    <div className="text-right hidden sm:block">
                      <span className="text-[10px] font-mono text-zinc-400 block">
                        Location
                      </span>
                      <span className="text-xs text-white font-semibold">
                        {testimonial.location.split(",")[0]}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust Metrics Bar */}
            <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">45+ Years</div>
                <div className="text-xs text-zinc-400 mt-0.5 font-medium">Manufacturing Heritage</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#ed2690]">500K+</div>
                <div className="text-xs text-zinc-400 mt-0.5 font-medium">Bespoke Units Produced</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">99.8%</div>
                <div className="text-xs text-zinc-400 mt-0.5 font-medium">First-Pass QA Acceptance</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400">4.9 / 5.0</div>
                <div className="text-xs text-zinc-400 mt-0.5 font-medium">Corporate Partner Rating</div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 7. Custom Umbrella Inquiry Form (Form Inquiry Section) ───── */}
        <section id="inquiry-form-section" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left: Contact Info & Value Proposition (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ed2690]/10 text-[#ed2690] text-xs font-mono font-bold uppercase tracking-widest mb-3">
                  <Send className="w-3.5 h-3.5" />
                  <span>Direct Factory Quotation</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight leading-tight">
                  Request a Custom Quote &amp; Digital Proof
                </h2>
                <p className="text-zinc-600 text-sm mt-3 leading-relaxed">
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
            <div className="lg:col-span-7 bg-white rounded-3xl border border-zinc-200 shadow-xl p-6 sm:p-10">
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
                    onClick={() => setFormSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-zinc-900 text-white text-xs font-bold hover:bg-zinc-800 transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  {formError && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                      {formError}
                    </div>
                  )}

                  {/* Group 1: Contact Details */}
                  <div>
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 mb-3">
                      Section 1: Contact Information
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-zinc-700 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. Vikram Malhotra"
                          className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] focus:border-transparent outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-zinc-700 mb-1">
                          Company / Organization *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          placeholder="e.g. TechCorp Solutions Ltd"
                          className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] focus:border-transparent outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-zinc-700 mb-1">
                          Business Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="vikram@company.com"
                          className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] focus:border-transparent outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-zinc-700 mb-1">
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98200 00000"
                          className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] focus:border-transparent outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Group 2: Product Specifications */}
                  <div className="pt-2 border-t border-zinc-100">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 mb-3">
                      Section 2: Custom Specifications
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-zinc-700 mb-1">
                          Umbrella Type
                        </label>
                        <select
                          value={formData.umbrellaModel}
                          onChange={(e) => setFormData({ ...formData, umbrellaModel: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] outline-none bg-white font-medium"
                        >
                          <option value="Executive 3-Fold Auto">Executive 3-Fold Auto Open/Close</option>
                          <option value="Heavy-Duty Windproof">Heavy-Duty Windproof StormDefier</option>
                          <option value="30 Golf Double-Canopy">30&quot; Double-Canopy Pro Golf</option>
                          <option value="Classic Walking 27">Classic 27&quot; Walking Umbrella</option>
                          <option value="Ultra-Lightweight 5-Fold">Ultra-Lightweight 5-Fold Pocket</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-zinc-700 mb-1">
                          Estimated Order Quantity
                        </label>
                        <select
                          value={formData.quantity}
                          onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] outline-none bg-white font-medium"
                        >
                          <option value="500 - 1,000 Units">500 - 1,000 Units (Standard MOQ)</option>
                          <option value="1,000 - 2,500 Units">1,000 - 2,500 Units</option>
                          <option value="2,500 - 5,000 Units">2,500 - 5,000 Units</option>
                          <option value="5,000+ Units">5,000+ Units (Enterprise Tier)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-zinc-700 mb-1">
                          Primary Color / Pantone Code
                        </label>
                        <input
                          type="text"
                          value={formData.pantoneColor}
                          onChange={(e) => setFormData({ ...formData, pantoneColor: e.target.value })}
                          placeholder="e.g. Navy Blue or PMS 293C"
                          className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-zinc-700 mb-1">
                          Logo Printing Placement
                        </label>
                        <select
                          value={formData.logoPanels}
                          onChange={(e) => setFormData({ ...formData, logoPanels: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] outline-none bg-white font-medium"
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
                        <label className="block text-xs font-bold text-zinc-700 mb-1">
                          Special Requirements or Packaging Notes
                        </label>
                        <textarea
                          rows={3}
                          value={formData.specialRequirements}
                          onChange={(e) => setFormData({ ...formData, specialRequirements: e.target.value })}
                          placeholder="e.g. Need matching gift box with silver foil, specific handle material, or Pantone reference."
                          className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-xs focus:ring-2 focus:ring-[#ed2690] outline-none resize-none"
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
                      text={formSubmitting ? "Generating Specification Brief..." : "Submit Custom Manufacturing Inquiry"}
                      icon={Send}
                      variant="pink"
                      size="lg"
                      className="w-full justify-between"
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

        {/* ── 8. Enterprise Customization FAQs ─────────────────────────── */}
        <section className="py-16 bg-white border-t border-zinc-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#ed2690] bg-[#ed2690]/10 px-3 py-1 rounded-full">
                Custom Manufacturing FAQ
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 mt-2">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-zinc-200/90 overflow-hidden transition-all bg-[#f8f9fa]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left font-bold text-zinc-900 text-sm sm:text-base flex items-center justify-between gap-4 hover:text-[#ed2690] transition-colors"
                  >
                    <span>{faq.q}</span>
                    {openFaq === idx ? (
                      <ChevronUp className="w-5 h-5 text-[#ed2690] flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-zinc-400 flex-shrink-0" />
                    )}
                  </button>
                  {openFaq === idx && (
                    <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-zinc-600 leading-relaxed border-t border-zinc-200/60 pt-3 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 9. Project Spec Detail Modal ─────────────────────────────── */}
        {activeProjectModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative border border-zinc-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
              <button
                type="button"
                onClick={() => setActiveProjectModal(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#ed2690]/10 text-[#ed2690]">
                  {activeProjectModal.categoryLabel}
                </span>
                <span className="text-xs text-zinc-400 font-mono">
                  {activeProjectModal.id}
                </span>
              </div>

              <h3 className="text-xl font-bold text-zinc-900 mb-1">
                {activeProjectModal.client}
              </h3>
              <p className="text-xs text-zinc-500 mb-4">
                {activeProjectModal.umbrellaType} • {activeProjectModal.quantity}
              </p>

              <div className="relative aspect-video rounded-2xl overflow-hidden bg-zinc-100 mb-4 border border-zinc-200">
                <Image
                  src={activeProjectModal.image}
                  alt={activeProjectModal.client}
                  fill
                  className="object-cover object-center"
                />
              </div>

              <p className="text-zinc-600 text-xs mb-4 leading-relaxed">
                {activeProjectModal.description}
              </p>

              <div className="bg-zinc-50 rounded-2xl p-4 border border-zinc-200 space-y-2 text-xs mb-6">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Canopy:</span>
                  <span className="font-bold text-zinc-800">{activeProjectModal.specs.canopy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Frame Architecture:</span>
                  <span className="font-bold text-zinc-800">{activeProjectModal.specs.frame}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Handle Finish:</span>
                  <span className="font-bold text-zinc-800">{activeProjectModal.specs.handle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Branding Method:</span>
                  <span className="font-bold text-zinc-800">{activeProjectModal.specs.branding}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <InquireButton
                  onClick={() => {
                    setActiveProjectModal(null);
                    setFormData((prev) => ({
                      ...prev,
                      umbrellaModel: activeProjectModal.umbrellaType,
                      specialRequirements: `Interested in specifications similar to case study: ${activeProjectModal.client} (${activeProjectModal.specs.canopy}, ${activeProjectModal.specs.branding})`,
                    }));
                    const formEl = document.getElementById("inquiry-form-section");
                    if (formEl) {
                      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }}
                  text="Request Similar Project Quote"
                  icon={Send}
                  variant="pink"
                  size="md"
                  className="w-full justify-between"
                />
              </div>
            </div>
          </div>
        )}
      </main>

      <FooterNew />
    </>
  );
}
