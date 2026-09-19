"use client";

import Image from "next/image";
import { Shield, Sparkles, Send, Heart, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white border-t border-zinc-200 text-zinc-600">
      {/* Main Footer Info */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-5 gap-10">
        {/* Brand */}
        <div className="md:col-span-1 space-y-4">
          <div className="flex items-center">
            <Image
              src="/logo.png"
              alt="Jyoti Umbrellas"
              width={2048}
              height={1116}
              className="h-10 w-auto object-contain"
            />
          </div>
          <p className="text-xs text-zinc-500 leading-relaxed">
            Redefining portable storm defense through advanced composite
            materials and 3D kinetic engineering.
          </p>
        </div>

        {/* Links: Engineering */}
        <div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-900 font-semibold mb-4">
            Engineering
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <a href="#specs" className="hover:text-[#ed2690] transition-colors">
                210T Hydrophobic Weave
              </a>
            </li>
            <li>
              <a href="#specs" className="hover:text-[#ed2690] transition-colors">
                Flex-Carbon Architecture
              </a>
            </li>
            <li>
              <a href="#specs" className="hover:text-[#ed2690] transition-colors">
                Dual-Action Actuator
              </a>
            </li>
            <li>
              <a href="#specs" className="hover:text-[#ed2690] transition-colors">
                Wind-Tunnel Telemetry
              </a>
            </li>
          </ul>
        </div>

        {/* Links: Collection */}
        <div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-900 font-semibold mb-4">
            Collection
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <a href="#customizer" className="hover:text-[#ed2690] transition-colors">
                Storm-Shield Elite
              </a>
            </li>
            <li>
              <a href="#customizer" className="hover:text-[#ed2690] transition-colors">
                Onyx Black
              </a>
            </li>
            <li>
              <a href="#customizer" className="hover:text-[#ed2690] transition-colors">
                Glacier White
              </a>
            </li>
            <li>
              <a href="#customizer" className="hover:text-[#ed2690] transition-colors">
                Color Customizer Studio
              </a>
            </li>
          </ul>
        </div>

        {/* Links: Company */}
        <div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-900 font-semibold mb-4">
            Jyoti Works
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <span className="text-zinc-700">Heritage: Est. Excellence</span>
            </li>
            <li>
              <span className="text-zinc-700">Lifetime Warranty Included</span>
            </li>
            <li>
              <span className="text-zinc-700">ISO 9001 Storm Lab Tested</span>
            </li>
            <li>
              <a href="mailto:support@jyotiumbrella.com" className="hover:text-[#ed2690] transition-colors">
                support@jyotiumbrella.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
        <div>
          © {new Date().getFullYear()} Jyoti Umbrella. Engineered with Next.js, Tailwind CSS & GSAP 3D Scroll.
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-black transition-colors">Warranty Terms</a>
          <a href="#" className="hover:text-black transition-colors">Compliance</a>
        </div>
      </div>
    </footer>
  );
}
