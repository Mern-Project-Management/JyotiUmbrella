"use client";

import { useState, useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import InquireButton from "@/components/ui/InquireButton";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Navigation,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  Sparkles,
} from "lucide-react";

export default function ContactUsPage() {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [pageInfo, setPageInfo] = useState({
    bannerTitle: "Contact Us",
    bannerSubtitle: "Get in Touch",
    bannerDescription:
      "Have questions about our umbrellas, custom manufacturing, or corporate gifting? We're here to help you weather every forecast.",
    bannerImage: "/banner3.png",
    sectionBadge: "CONNECT WITH US",
    sectionTitle: "Let’s Start a",
    sectionHighlight: "Conversation.",
    sectionDescription:
      "Whether you need bulk distribution, bespoke canopy branding, or quick retail assistance, our dedicated team is at your service.",
    phonePrimary: "+91 98200 00000",
    phoneSecondary: "+91 (22) 2345 6789",
    phoneHours: "Mon to Sat, 9:30 AM – 6:30 PM IST",
    emailPrimary: "info@jyotiumbrella.com",
    emailSecondary: "sales@jyotiumbrella.com",
    emailNote: "Expect a response within 2–4 business hours",
  });

  useEffect(() => {
    fetch("/api/contact-page", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => {
        if (j?.success && j.data) setPageInfo((prev) => ({ ...prev, ...j.data }));
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === "#contact-form") {
      const el = document.getElementById("contact-form");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => nameInputRef.current?.focus(), 400);
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          sourcePath: typeof window !== "undefined" ? window.location.pathname : "/contact-us",
        }),
      });
      if (res.ok) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "General Inquiry",
          message: "",
        });
        setTimeout(() => setIsSubmitted(false), 6000);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f8fafc] relative overflow-hidden">
        {/* Banner with clean breadcrumbs */}
        <PageBanner
          title={pageInfo.bannerTitle}
          subtitle={pageInfo.bannerSubtitle}
          description={pageInfo.bannerDescription}
          breadcrumbItems={[{ label: "Contact Us" }]}
          icon={<Mail className="w-8 h-8 text-[#ed2690]" />}
          backgroundImage={pageInfo.bannerImage || "/banner3.png"}
        />

        {/* Ambient atmospheric glow orbs - soft 15% touch */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
          <div className="absolute top-[28%] right-[8%] w-[550px] h-[550px] bg-[#ed2690]/[0.025] rounded-full blur-[120px]" />
          <div className="absolute top-[60%] left-[5%] w-[500px] h-[500px] bg-slate-200/[0.12] rounded-full blur-[100px]" />
        </div>

        {/* Main Content Area strictly max-w-[1408px] matching Navbar & PageBanner */}
        <div className="relative z-10 w-full max-w-[1408px] mx-auto px-[30px] lg:px-[50px] py-20 sm:py-28 space-y-[30px] lg:space-y-[50px]">
          {/* Top Section: Contact Info Cards + Send Message Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[30px] lg:gap-[50px] items-start">
            {/* Left Column: Contact Information Cards (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ed2690] mb-3">
                  <span className="text-sm">❖</span>
                  <span>{pageInfo.sectionBadge}</span>
                </div>
                <h2 className="text-[#0f172a] text-2xl sm:text-3xl font-medium tracking-tight mb-4">
                  {pageInfo.sectionTitle} <span className="font-bold text-[#ed2690]">{pageInfo.sectionHighlight}</span>
                </h2>
                <p className="text-zinc-600 text-[13px] sm:text-[16px] leading-relaxed">
                  {pageInfo.sectionDescription}
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4 pt-2">
                {/* Phone Card */}
                <a
                  href={`tel:${pageInfo.phonePrimary.replace(/\s+/g, "")}`}
                  className="group block bg-white rounded-2xl sm:rounded-3xl p-6 border border-zinc-200/90 shadow-sm hover:shadow-md hover:border-[#ed2690]/40 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#ed2690]/10 flex items-center justify-center flex-shrink-0 text-[#ed2690] group-hover:bg-[#ed2690] group-hover:text-white transition-colors duration-300">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1">
                        Phone &amp; WhatsApp
                      </div>
                      <div className="text-sm sm:text-[16px] font-bold text-zinc-900 group-hover:text-[#ed2690] transition-colors">
                        {pageInfo.phonePrimary}
                      </div>
                      <div className="text-[13px] text-zinc-600 font-medium">
                        {pageInfo.phoneSecondary}
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-1">
                        {pageInfo.phoneHours}
                      </p>
                    </div>
                  </div>
                </a>

                {/* Email Card */}
                <a
                  href={`mailto:${pageInfo.emailPrimary}`}
                  className="group block bg-white rounded-2xl sm:rounded-3xl p-6 border border-zinc-200/90 shadow-sm hover:shadow-md hover:border-[#ed2690]/40 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#ed2690]/10 flex items-center justify-center flex-shrink-0 text-[#ed2690] group-hover:bg-[#ed2690] group-hover:text-white transition-colors duration-300">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1">
                        Email Inquiries
                      </div>
                      <div className="text-sm sm:text-[16px] font-bold text-zinc-900 group-hover:text-[#ed2690] transition-colors truncate">
                        {pageInfo.emailPrimary}
                      </div>
                      <div className="text-[13px] text-zinc-600 font-medium truncate">
                        {pageInfo.emailSecondary}
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-1">
                        {pageInfo.emailNote}
                      </p>
                    </div>
                  </div>
                </a>

                {/* Address Card */}
                <div className="group bg-white rounded-2xl sm:rounded-3xl p-6 border border-zinc-200/90 shadow-sm hover:shadow-md hover:border-[#ed2690]/40 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#ed2690]/10 flex items-center justify-center flex-shrink-0 text-[#ed2690] group-hover:bg-[#ed2690] group-hover:text-white transition-colors duration-300">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1">
                        Headquarters &amp; Works
                      </div>
                      <h3 className="text-sm font-bold text-zinc-900 mb-1">
                        Jyoti Umbrella Manufacturing Unit
                      </h3>
                      <p className="text-[13px] text-zinc-600 leading-relaxed font-normal">
                        Industrial Area, Phase-II, Mumbai,<br />
                        Maharashtra - 400001, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust badges */}
              <div className="p-5 rounded-2xl bg-zinc-100/70 border border-zinc-200/80 flex items-center justify-between gap-4 text-[11px] font-medium text-zinc-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#ed2690]" />
                  <span>Direct Factory</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#ed2690]" />
                  <span>Pan-India Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#ed2690]" />
                  <span>OEM Support</span>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form (7 cols) */}
            <div id="contact-form" className="lg:col-span-7 scroll-mt-28">
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-zinc-200/90 shadow-xl relative overflow-hidden">
                {/* Subtle top accent border with 15% pink center glow */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-zinc-900 via-[#ed2690] to-zinc-900" />

                <div className="mb-8">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ed2690] mb-2">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>SEND US A MESSAGE</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0f172a] tracking-tight">
                    How Can We Help You?
                  </h3>
                  <p className="text-[13px] text-zinc-500 mt-1">
                    Fill out the form below and our dedicated umbrella consultant will get back to you shortly.
                  </p>
                </div>

                {isSubmitted && (
                  <div className="mb-6 p-4 rounded-2xl bg-zinc-100 border border-zinc-300 flex items-center gap-3 text-zinc-800 text-sm font-medium animate-fadeIn">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>Thank you! Your message has been received. Our team will contact you shortly.</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-2">
                        Full Name <span className="text-[#ed2690]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-zinc-50/50 text-zinc-900 placeholder-zinc-400 focus:bg-white focus:border-[#ed2690] focus:outline-none focus:ring-4 focus:ring-[#ed2690]/10 transition-all text-[13px] font-normal"
                        placeholder="e.g. Rahul Sharma"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-2">
                        Email Address <span className="text-[#ed2690]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-zinc-50/50 text-zinc-900 placeholder-zinc-400 focus:bg-white focus:border-[#ed2690] focus:outline-none focus:ring-4 focus:ring-[#ed2690]/10 transition-all text-[13px] font-normal"
                        placeholder="rahul@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-zinc-50/50 text-zinc-900 placeholder-zinc-400 focus:bg-white focus:border-[#ed2690] focus:outline-none focus:ring-4 focus:ring-[#ed2690]/10 transition-all text-[13px] font-normal"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-2">
                        Inquiry Type <span className="text-[#ed2690]">*</span>
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-zinc-50/50 text-zinc-900 focus:bg-white focus:border-[#ed2690] focus:outline-none focus:ring-4 focus:ring-[#ed2690]/10 transition-all text-[13px] font-normal cursor-pointer"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Bulk & Wholesale Orders">Bulk &amp; Wholesale Orders</option>
                        <option value="Corporate Gifting & Branding">Corporate Gifting &amp; Branding</option>
                        <option value="Custom Umbrella Manufacturing">Custom Umbrella Manufacturing</option>
                        <option value="Distributor / Dealership">Distributor / Dealership</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-2">
                      Your Message <span className="text-[#ed2690]">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 bg-zinc-50/50 text-zinc-900 placeholder-zinc-400 focus:bg-white focus:border-[#ed2690] focus:outline-none focus:ring-4 focus:ring-[#ed2690]/10 transition-all resize-none text-[13px] font-normal"
                      placeholder="Share details regarding your umbrella requirements, quantities, or questions..."
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-center pt-2">
                    <InquireButton
                      type="submit"
                      disabled={isSubmitting}
                      text={isSubmitting ? "Sending Your Message..." : "Send Message"}
                      icon={Send}
                      variant="pink"
                      size="lg"
                      className="w-full sm:w-[80%] justify-between"
                    />
                  </div>

                  <p className="text-center text-[11px] text-zinc-400 pt-1 font-normal">
                    We respect your privacy. No spam guaranteed.
                  </p>
                </form>
              </div>
            </div>
          </div>

          {/* Bottom Section: Location & Map Section */}
          <div className="pt-4 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ed2690] mb-2">
                  <Navigation className="w-3.5 h-3.5" />
                  <span>OUR FACTORY LOCATION</span>
                </div>
                <h2 className="text-[#0f172a] text-2xl sm:text-3xl font-medium tracking-tight">
                  Locate Us in <span className="font-bold text-[#ed2690]">Mumbai.</span>
                </h2>
              </div>
              <InquireButton
                href="https://maps.google.com/?q=Mumbai,Maharashtra,India"
                target="_blank"
                rel="noopener noreferrer"
                text="Open in Google Maps"
                icon={ExternalLink}
                variant="dark"
                size="sm"
              />
            </div>

            {/* Embedded Interactive Map Card */}
            <div className="relative w-full rounded-3xl overflow-hidden border border-zinc-200/90 shadow-xl bg-zinc-100 h-[420px] sm:h-[480px]">
              <iframe
                title="Jyoti Umbrella Headquarters Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120638.16327771746!2d72.8258337!3d19.0825223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />

              {/* Floating Address Badge on Map */}
              <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-md bg-white/95 backdrop-blur-md rounded-2xl p-5 border border-zinc-200/90 shadow-2xl z-10">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 text-white flex items-center justify-center shrink-0 shadow-md">
                    <MapPin className="w-5 h-5 text-[#ed2690]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#ed2690] mb-0.5">
                      <Sparkles className="w-3 h-3" />
                      <span>Jyoti Umbrella Works</span>
                    </div>
                    <p className="text-[13px] font-bold text-zinc-900 leading-snug">
                      Industrial Area, Phase-II, Mumbai
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-0.5">
                      Maharashtra - 400001, India
                    </p>
                    <div className="mt-3 pt-3 border-t border-zinc-100 flex items-center justify-between">
                      <span className="text-[11px] text-zinc-500 font-medium">Walk-ins with appointment</span>
                      <a
                        href="https://maps.google.com/?q=Mumbai,Maharashtra,India"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#ed2690] hover:underline"
                      >
                        Directions <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <FooterNew />
    </>
  );
}
