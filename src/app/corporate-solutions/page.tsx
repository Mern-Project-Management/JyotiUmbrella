"use client";

import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import { Briefcase, Award, Users, Palette } from "lucide-react";

export default function CorporateSolutionsPage() {
  const solutions = [
    {
      icon: Briefcase,
      title: "Bulk Corporate Orders",
      description: "Special pricing for large volume orders with flexible payment terms and dedicated account management.",
      color: "from-blue-600 to-blue-800",
    },
    {
      icon: Palette,
      title: "Custom Branding",
      description: "Print your company logo, colors, and messaging on premium quality umbrellas for brand visibility.",
      color: "from-[#ed2690] to-[#c71f7a]",
    },
    {
      icon: Award,
      title: "Employee Gifting",
      description: "Curated gift packages for employee appreciation, festivals, and corporate milestone celebrations.",
      color: "from-amber-600 to-amber-800",
    },
    {
      icon: Users,
      title: "Event Sponsorship",
      description: "Branded umbrellas for conferences, trade shows, sporting events, and outdoor corporate gatherings.",
      color: "from-green-600 to-green-800",
    },
  ];

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-gradient-to-br from-zinc-100/80 via-white/60 to-zinc-50/80 backdrop-blur-sm">
        {/* Banner */}
        <PageBanner
          title="Corporate Solutions"
          subtitle="B2B Services"
          description="Tailored umbrella solutions for businesses, corporate gifting, promotional campaigns, and large-scale events. Custom branding and bulk pricing available."
          breadcrumbItems={[{ label: "Corporate Solutions" }]}
          icon={<Briefcase className="w-8 h-8 text-[#ed2690]" />}
        />

        {/* Solutions Grid */}
        <section className="px-[30px] lg:px-[50px] mb-[30px] lg:mb-[50px]">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px] lg:gap-[50px]">
              {solutions.map((solution, idx) => {
                const Icon = solution.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white/40 backdrop-blur-md rounded-3xl overflow-hidden border border-white/60 hover:shadow-2xl transition-all duration-500 group"
                  >
                    <div className={`h-32 bg-gradient-to-br ${solution.color} relative`}>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                      <div className="absolute bottom-6 left-8">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                      </div>
                    </div>

                    <div className="p-[30px] lg:p-[50px]">
                      <h3 className="text-2xl font-bold text-zinc-900 mb-3">
                        {solution.title}
                      </h3>
                      <p className="text-zinc-700 leading-relaxed">
                        {solution.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="px-[30px] lg:px-[50px] mb-[30px] lg:mb-[50px]">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-3xl p-[30px] lg:p-[50px] border border-zinc-200 shadow-lg">
              <h2 className="text-3xl font-bold text-zinc-900 mb-8 text-center">
                Why Choose Us for Corporate Orders?
              </h2>
              
              <div className="grid md:grid-cols-3 gap-[30px] lg:gap-[50px]">
                <div className="text-center">
                  <div className="text-4xl font-black text-[#ed2690] mb-2">500+</div>
                  <div className="text-sm uppercase tracking-wider text-zinc-600">
                    Corporate Clients
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-4xl font-black text-[#ed2690] mb-2">10K+</div>
                  <div className="text-sm uppercase tracking-wider text-zinc-600">
                    Minimum Order
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-4xl font-black text-[#ed2690] mb-2">15 Days</div>
                  <div className="text-sm uppercase tracking-wider text-zinc-600">
                    Turnaround Time
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-zinc-200">
                <h3 className="text-xl font-bold text-zinc-900 mb-4">Our Process</h3>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="bg-zinc-50 rounded-xl p-4">
                    <div className="text-xs font-mono font-bold text-[#ed2690] mb-2">STEP 1</div>
                    <div className="text-sm font-semibold text-zinc-900">Inquiry & Quote</div>
                  </div>
                  <div className="bg-zinc-50 rounded-xl p-4">
                    <div className="text-xs font-mono font-bold text-[#ed2690] mb-2">STEP 2</div>
                    <div className="text-sm font-semibold text-zinc-900">Design Approval</div>
                  </div>
                  <div className="bg-zinc-50 rounded-xl p-4">
                    <div className="text-xs font-mono font-bold text-[#ed2690] mb-2">STEP 3</div>
                    <div className="text-sm font-semibold text-zinc-900">Production</div>
                  </div>
                  <div className="bg-zinc-50 rounded-xl p-4">
                    <div className="text-xs font-mono font-bold text-[#ed2690] mb-2">STEP 4</div>
                    <div className="text-sm font-semibold text-zinc-900">Delivery</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-[30px] lg:px-[50px] mb-[30px] lg:mb-[50px]">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#ed2690] to-[#c71f7a] rounded-3xl p-[30px] lg:p-[50px] text-white">
            <Briefcase className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Place a Corporate Order?
            </h2>
            <p className="text-lg opacity-90 mb-8">
              Get in touch with our corporate sales team for custom quotes and bulk pricing.
            </p>
            <a
              href="/contact-us"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#ed2690] rounded-full font-bold uppercase tracking-wider hover:bg-zinc-100 transition-all"
            >
              Contact Sales Team
            </a>
          </div>
        </section>
      </main>

      <FooterNew />
    </>
  );
}
