"use client";

import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import { Palette, Sparkles, CheckCircle2, Image as ImageIcon } from "lucide-react";

export default function CustomizeUmbrellaPage() {
  const customizationOptions = [
    {
      icon: Palette,
      title: "Custom Colors",
      description: "Choose from 100+ color options or provide your brand's Pantone color codes.",
      features: ["Solid colors", "Dual-tone", "Gradient effects", "Pattern designs"],
    },
    {
      icon: ImageIcon,
      title: "Logo Printing",
      description: "High-quality printing of your company logo, brand name, or custom artwork.",
      features: ["Screen printing", "Digital printing", "Embroidery", "UV printing"],
    },
    {
      icon: Sparkles,
      title: "Handle Customization",
      description: "Personalize the handle with custom materials, colors, and engraving.",
      features: ["Wood finish", "Rubber grip", "Metal plating", "Leather wrap"],
    },
    {
      icon: CheckCircle2,
      title: "Size & Style",
      description: "Select from various umbrella types and customize dimensions as needed.",
      features: ["Compact", "Golf size", "Automatic", "Manual"],
    },
  ];

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-gradient-to-br from-zinc-100/80 via-white/60 to-zinc-50/80 backdrop-blur-sm">
        {/* Banner */}
        <PageBanner
          title="Customize Your Perfect Umbrella"
          subtitle="Personalization"
          description="Design umbrellas that perfectly represent your brand or personal style. Full customization options for colors, logos, materials, and more."
          breadcrumbItems={[{ label: "Customize Umbrella" }]}
          icon={<Palette className="w-8 h-8 text-[#ed2690]" />}
          backgroundImage="/banner2.png"
        />

        {/* Customization Options */}
        <section className="px-[30px] lg:px-[50px] mb-[30px] lg:mb-[50px]">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-zinc-900 mb-8 sm:mb-12 text-center">
              Customization Options
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px] lg:gap-[50px]">
              {customizationOptions.map((option, idx) => {
                const Icon = option.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white/40 backdrop-blur-md rounded-3xl p-[30px] lg:p-[50px] border border-white/60 hover:shadow-2xl hover:border-[#ed2690] transition-all duration-500 group"
                  >
                    <div className="w-16 h-16 bg-[#ed2690]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#ed2690] transition-colors">
                      <Icon className="w-8 h-8 text-[#ed2690] group-hover:text-white transition-colors" />
                    </div>

                    <h3 className="text-2xl font-bold text-zinc-900 mb-3">
                      {option.title}
                    </h3>
                    <p className="text-zinc-700 leading-relaxed mb-6">
                      {option.description}
                    </p>

                    <div className="space-y-2">
                      {option.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#ed2690]" />
                          <span className="text-sm text-zinc-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="px-[30px] lg:px-[50px] mb-[30px] lg:mb-[50px]">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-3xl p-[30px] lg:p-[50px] border border-zinc-200 shadow-lg">
              <h2 className="text-3xl font-bold text-zinc-900 mb-8 text-center">
                How It Works
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-[20px] lg:gap-[30px]">
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#ed2690] text-white rounded-full flex items-center justify-center mx-auto mb-4 font-black">
                    1
                  </div>
                  <h4 className="font-bold text-zinc-900 mb-2">Choose Type</h4>
                  <p className="text-xs text-zinc-600">Select umbrella category</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-[#ed2690] text-white rounded-full flex items-center justify-center mx-auto mb-4 font-black">
                    2
                  </div>
                  <h4 className="font-bold text-zinc-900 mb-2">Select Options</h4>
                  <p className="text-xs text-zinc-600">Pick colors &amp; materials</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-[#ed2690] text-white rounded-full flex items-center justify-center mx-auto mb-4 font-black">
                    3
                  </div>
                  <h4 className="font-bold text-zinc-900 mb-2">Upload Artwork</h4>
                  <p className="text-xs text-zinc-600">Send logo &amp; designs</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-[#ed2690] text-white rounded-full flex items-center justify-center mx-auto mb-4 font-black">
                    4
                  </div>
                  <h4 className="font-bold text-zinc-900 mb-2">Review Sample</h4>
                  <p className="text-xs text-zinc-600">Approve prototype</p>
                </div>

                <div className="text-center col-span-2 md:col-span-1">
                  <div className="w-12 h-12 bg-[#ed2690] text-white rounded-full flex items-center justify-center mx-auto mb-4 font-black">
                    5
                  </div>
                  <h4 className="font-bold text-zinc-900 mb-2">Production</h4>
                  <p className="text-xs text-zinc-600">Receive your order</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Requirements */}
        <section className="px-[30px] lg:px-[50px] mb-[30px] lg:mb-[50px]">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-[30px] lg:gap-[50px]">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-[30px] lg:p-[50px] text-white">
                <h3 className="text-2xl font-bold mb-4">Minimum Order Quantity</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span>1-color logo: 500 units minimum</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span>Multi-color logo: 1000 units minimum</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span>Full customization: 2000 units minimum</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-[#ed2690] to-[#c71f7a] rounded-3xl p-[30px] lg:p-[50px] text-white">
                <h3 className="text-2xl font-bold mb-4">Production Timeline</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span>Sample creation: 5-7 business days</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span>Bulk production: 15-20 business days</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span>Rush orders: Available with surcharge</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-[30px] lg:px-[50px] mb-[30px] lg:mb-[50px]">
          <div className="max-w-4xl mx-auto text-center bg-white rounded-3xl p-[30px] lg:p-[50px] border border-zinc-200 shadow-xl">
            <Sparkles className="w-16 h-16 mx-auto mb-6 text-[#ed2690]" />
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">
              Ready to Start Customizing?
            </h2>
            <p className="text-lg text-zinc-600 mb-8">
              Get a free quote for your custom umbrella project. Our design team will
              work with you to bring your vision to life.
            </p>
            <a
              href="/contact-us"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#ed2690] hover:bg-[#c71f7a] text-white rounded-full font-bold uppercase tracking-wider transition-all"
            >
              Request Quote
            </a>
          </div>
        </section>
      </main>

      <FooterNew />
    </>
  );
}
