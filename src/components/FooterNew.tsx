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

export default function FooterNew() {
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
    { label: "Corporate Solutions", url: "/corporate-solutions" },
    { label: "Customize Umbrella", url: "/customize-umbrella" },
    { label: "Manufacturing Unit", url: "/manufacturing" },
    { label: "Pan-India Presence", url: "/india-presence" },
    { label: "Our Brands", url: "/brands" },
  ];

  const resourceLinks = [
    { label: "Stories & Insights", url: "/blogs" },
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

      <div className="relative z-10 w-full max-w-[1408px] mx-auto px-[30px] lg:px-[50px]">
        {/* Top Header Row: Brand Mission Statement & Newsletter Box */}
        <div className="pb-[30px] lg:pb-[50px] border-b border-zinc-800/80 flex flex-col lg:flex-row lg:items-end justify-between gap-[30px] lg:gap-[50px]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ed2690] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ARCHITECTS OF SHELTER • EST. 1974</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
              Designed for every{" "}
              <span className="font-bold text-[#ed2690]">forecast.</span>
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base font-normal leading-relaxed mt-3 max-w-xl">
              Precision aerodynamic engineering, generational Indian craftsmanship, and contemporary style to shield what matters most.
            </p>
          </div>

          {/* Quick Newsletter Subscribe */}
          <div className="w-full lg:max-w-md bg-zinc-900/70 border border-zinc-800/90 rounded-2xl p-5 sm:p-6 backdrop-blur-md">
            <div className="text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5 flex items-center justify-between">
              <span>Stay Ahead of the Storm</span>
              <span className="text-[10px] text-[#ed2690] font-mono lowercase">catalog &amp; updates</span>
            </div>
            <p className="text-xs text-zinc-500 mb-4 font-normal">
              Subscribe to receive new season releases, seasonal care guides, and bulk catalog updates.
            </p>

            {isSubscribed ? (
              <div className="p-3 rounded-xl bg-zinc-800/80 border border-emerald-500/30 text-emerald-400 text-xs font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Thank you for subscribing to Jyoti Umbrella updates!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative flex items-center">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="w-full bg-zinc-950/80 border border-zinc-700/80 rounded-xl pl-4 pr-28 py-3 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#ed2690] focus:ring-2 focus:ring-[#ed2690]/20 transition-all"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-white hover:bg-[#ed2690] text-zinc-950 hover:text-white px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 shadow-sm"
                >
                  <span>Join</span>
                  <Send className="w-3 h-3" />
                </button>
              </form>
            )}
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

            {/* Social Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {socialLinks.map((s, idx) => (
                <a
                  key={idx}
                  href={s.url}
                  className="px-3 py-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[11px] font-medium text-zinc-400 hover:text-white transition-colors"
                >
                  {s.platform}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Products (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690]" />
              <span>Products</span>
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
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
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {b2bLinks.map((link, idx) => (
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

          {/* Column 4: Resources & Knowledge (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690]" />
              <span>Storm Journal</span>
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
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
            <ul className="space-y-2.5 text-xs sm:text-sm">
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

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white transition-all cursor-pointer text-xs font-medium"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
