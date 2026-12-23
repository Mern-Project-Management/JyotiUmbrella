"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUp,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import InquireButton from "@/components/ui/InquireButton";
import { useCatalogueModal } from "@/context/CatalogueModalContext";

export default function FooterNew() {
  const { openModal: openCatalogueModal } = useCatalogueModal();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsSubscribed(true);
    setNewsletterEmail("");
    setTimeout(() => setIsSubscribed(false), 5000);
  };

  const productLinks = [
    { label: "All Collections", url: "/products" },
    { label: "Classic Canopies", url: "/products" },
    { label: "Automatic & Folding", url: "/products" },
    { label: "Golf & Storm Shields", url: "/products" },
    { label: "Travel Essentials", url: "/products" },
  ];

  const b2bLinks = [
    { label: "Corporate & Custom Solutions", url: "/corporate-solutions" },
    { label: "Manufacturing Unit", url: "/manufacturing" },
    { label: "Pan-India Presence", url: "/about-us#india-presence" },
    { label: "Our Brands", url: "/brands" },
    { label: "Download Catalogue", url: "/contact-us?subject=Catalogue Download Request" },
  ];

  const resourceLinks = [
    { label: "All Blogs & Articles", url: "/blogs" },
    { label: "Umbrella Care Tips", url: "/blogs/cleaning-tips-for-home" },
    { label: "Selection Guide", url: "/blogs/how-to-choose-the-right-umbrella" },
    { label: "Style & Trends", url: "/blogs/umbrella-fashion-trends" },
    { label: "Wind Durability Guide", url: "/blogs/protecting-your-umbrella" },
  ];

  const companyLinks = [
    { label: "About Our Story", url: "/about-us" },
    { label: "Contact Us", url: "/contact-us" },
    { label: "Privacy Policy", url: "/privacy-policy" },
    { label: "Terms of Service", url: "/terms" },
    { label: "Shipping Policy", url: "/shipping-policy" },
  ];

  const socialLinks = [
    { platform: "Instagram", url: "#", handle: "@jyotiumbrella" },
    { platform: "Facebook", url: "#", handle: "jyotiumbrella" },
    { platform: "LinkedIn", url: "#", handle: "jyoti-umbrella" },
    { platform: "YouTube", url: "#", handle: "JyotiUmbrellaOfficial" },
  ];

  return (
    <footer
      id="footer"
      className="relative w-full bg-[#08090d] text-zinc-400 border-t border-zinc-800/80 py-[30px] lg:py-[50px] overflow-hidden"
    >
      {/* Subtle background ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        <div className="absolute -top-32 right-1/4 w-[600px] h-[350px] bg-[#ed2690]/[0.025] rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-10 w-[500px] h-[300px] bg-zinc-800/[0.15] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-[1408px] mx-auto px-6 md:px-12">
        {/* Top Header Row: Brand Mission Statement & Newsletter Box */}
        <div className="pb-[30px] lg:pb-[50px] border-b border-zinc-800/80 flex flex-col lg:flex-row lg:items-end justify-between gap-[30px] lg:gap-[50px]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ed2690] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ARCHITECTS OF SHELTER • EST. 1974</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-4xl font-light text-white tracking-tight leading-tight">
              Designed for every{" "}
              <span className="font-bold text-[#ed2690]">forecast.</span>
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm font-normal leading-relaxed mt-3 max-w-xl">
              Precision aerodynamic engineering, generational Indian craftsmanship, and contemporary style to shield what matters most.
            </p>
          </div>

        </div>

        {/* Main Links Grid (5 columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-[30px] lg:gap-[50px] py-[30px] lg:py-[50px] border-b border-zinc-800/80">
          {/* Brand Info & Contact Column (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block relative h-20 w-32 sm:w-36">
              <Image
                src="/logo.png"
                alt="Jyoti Umbrella"
                fill
                className="object-contain object-left bg-white p-2"
                sizes="250px"
              />
            </Link>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal max-w-sm">
              India’s premier umbrella manufacturer crafting durable personal weather gear, bespoke custom branding, and corporate bulk gifting since 1974.
            </p>

            {/* Direct Contact Details */}
            <div className="space-y-2.5 text-xs text-zinc-400 pt-1">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#ed2690] shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <a href="tel:+919820000000" className="hover:text-white transition-colors">
                  +91 98200 00000 • +91 (22) 2345 6789
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#ed2690] shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <a href="mailto:info@jyotiumbrella.com" className="hover:text-white transition-colors">
                  info@jyotiumbrella.com
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#ed2690] shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <span className="leading-snug">
                  Industrial Area, Phase-II, Mumbai - 400001, Maharashtra, India
                </span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {socialLinks.map((s, idx) => {
                const key = (s.platform || "").toLowerCase();
                return (
                  <a
                    key={idx}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.platform}
                    title={s.platform}
                    className="w-9 h-9 rounded-full bg-zinc-900 hover:bg-[#ed2690] border border-zinc-800 hover:border-[#ed2690] flex items-center justify-center text-zinc-400 hover:text-white transition-all duration-200"
                  >
                    {key.includes("insta") ? (
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                    ) : key.includes("face") ? (
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                    ) : key.includes("link") ? (
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect width="4" height="12" x="2" y="9" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    ) : key.includes("you") ? (
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                        <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                      </svg>
                    )}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Products (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690]" />
              <span>Products</span>
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-xs">
              {productLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.url}
                    className="text-zinc-400 hover:text-white hover:translate-x-0.5 inline-block transition-all duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: B2B & Solutions (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690]" />
              <span>B2B &amp; Factory</span>
            </h4>
            <ul className="space-y-2.5 text-xs sm:text- xs">
              {b2bLinks.map((link, idx) => (
                <li key={idx}>
                  {link.label === "Download Catalogue" ? (
                    <button
                      type="button"
                      onClick={() => openCatalogueModal()}
                      className="text-zinc-400 hover:text-white hover:translate-x-0.5 inline-block transition-all duration-150 cursor-pointer text-left"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <Link
                      href={link.url}
                      className="text-zinc-400 hover:text-white hover:translate-x-0.5 inline-block transition-all duration-150"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Blogs & Articles (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690]" />
              <span>Blogs &amp; Insights</span>
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-xs">
              {resourceLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.url}
                    className="text-zinc-400 hover:text-white hover:translate-x-0.5 inline-block transition-all duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Company & Legal (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690]" />
              <span>Company</span>
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-xs">
              {companyLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.url}
                    className="text-zinc-400 hover:text-white hover:translate-x-0.5 inline-block transition-all duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Made in India, Scroll To Top */}
        <div className="pt-[30px] lg:pt-[50px] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-normal">
          <div className="flex items-center gap-2">
            <span>&copy; {new Date().getFullYear()} Jyoti Umbrella Co. All rights reserved.</span>
          </div>

          <div className="text-zinc-400 font-medium">
            Engineered &amp; Handcrafted in Mumbai, India 🇮🇳
          </div>

          <InquireButton
            onClick={scrollToTop}
            text="Back to Top"
            icon={ArrowUp}
            variant="dark"
            size="sm"
          />
        </div>
      </div>
    </footer>
  );
}
