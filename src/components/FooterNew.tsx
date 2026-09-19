"use client";

import Image from "next/image";
import { ArrowUp, Mail, Phone, MapPin } from "lucide-react";

export default function FooterNew() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const columns = [
    {
      title: "Company",
      links: [
        { label: "About Us", url: "/about" },
        { label: "Our Brands", url: "/brands" },
        { label: "Contact", url: "/contact" },
        { label: "Careers", url: "/careers" },
      ],
    },
    {
      title: "Products",
      links: [
        { label: "Classic Umbrellas", url: "/products/classic-umbrellas" },
        { label: "Automatic Umbrellas", url: "/products/automatic-umbrellas" },
        { label: "Golf Umbrellas", url: "/products/golf-umbrellas" },
        { label: "Travel Umbrellas", url: "/products/travel-umbrellas" },
        { label: "Luxury Umbrellas", url: "/products/luxury-umbrellas" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Blog", url: "/blog" },
        { label: "Umbrella Care", url: "/umbrella-care" },
        { label: "FAQs", url: "/faq" },
        { label: "Shipping Policy", url: "/shipping-policy" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", url: "/privacy-policy" },
        { label: "Terms & Conditions", url: "/terms" },
        { label: "Cookie Policy", url: "/cookie-policy" },
      ],
    },
  ];

  const socialLinks = [
    { platform: "Instagram", url: "#" },
    { platform: "Facebook", url: "#" },
    { platform: "LinkedIn", url: "#" },
    { platform: "YouTube", url: "#" },
  ];

  return (
    <footer
      id="footer"
      className="relative w-full bg-[#050608] text-zinc-400 border-t border-zinc-900 pt-24 pb-12 overflow-hidden"
    >
      <div className="relative z-30 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Large Brand Statement */}
        <div className="border-b border-zinc-900 pb-16 mb-16 text-center">
          <div className="text-[11px] font-mono tracking-[0.3em] uppercase text-zinc-600 mb-4">
            OBJECT Nº 01 // ARCHITECTS OF SHELTER
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-7xl font-light tracking-tight text-white uppercase leading-none">
            Designed for <strong className="font-bold">every forecast.</strong>
          </h2>
        </div>

        {/* 3D Umbrella Focus Area Spacer (Center Resting) */}
        <div className="w-full h-[140px] pointer-events-none flex items-center justify-center relative mb-12">
          <div className="text-center opacity-0 select-none">
            [3D Model Resting Center]
          </div>
        </div>

        {/* Links Grid: Brand + 4 Columns + Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-16">
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2">
            <div className="relative h-10 w-28 sm:w-32 mb-6">
              <Image
                src="/logo.png"
                alt="Umbrella Brand"
                fill
                className="object-contain object-left invert"
                sizes="140px"
              />
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed max-w-sm font-normal mb-6">
              Premium umbrellas designed around protection, craftsmanship and contemporary style.
            </p>

            {/* Contact Details */}
            <div className="space-y-2 text-xs font-mono text-zinc-500">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-zinc-400" />
                <a href="mailto:hello@example.com" className="hover:text-white transition-colors">
                  hello@example.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-zinc-400" />
                <span>+91 00000 00000</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                <span>India</span>
              </div>
            </div>
          </div>

          {/* 4 Link Columns */}
          {columns.map((col, idx) => (
            <div key={idx}>
              <h4 className="text-[11px] font-mono font-bold uppercase tracking-widest text-white mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5 text-xs font-mono">
                {col.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a
                      href={link.url}
                      className="hover:text-white transition-colors text-zinc-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar: Copyright, Social Links, Scroll To Top */}
        <div className="border-t border-zinc-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div>&copy; 2026 Umbrella. All Rights Reserved.</div>

          <div className="flex items-center gap-6">
            {socialLinks.map((s, idx) => (
              <a
                key={idx}
                href={s.url}
                className="hover:text-white transition-colors"
              >
                {s.platform}
              </a>
            ))}
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors uppercase tracking-wider text-[11px] cursor-pointer"
          >
            <span>Back to Summit</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
