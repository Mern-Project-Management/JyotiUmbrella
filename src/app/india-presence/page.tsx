"use client";

import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import { MapPin, Store, TrendingUp, Globe } from "lucide-react";

export default function IndiaPresencePage() {
  const regions = [
    {
      name: "North India",
      states: ["Delhi NCR", "Punjab", "Haryana", "Uttar Pradesh", "Rajasthan"],
      distributors: 45,
      color: "from-blue-600 to-blue-800",
    },
    {
      name: "South India",
      states: ["Karnataka", "Tamil Nadu", "Kerala", "Andhra Pradesh", "Telangana"],
      distributors: 38,
      color: "from-green-600 to-green-800",
    },
    {
      name: "East India",
      states: ["West Bengal", "Odisha", "Bihar", "Jharkhand", "Assam"],
      distributors: 28,
      color: "from-amber-600 to-amber-800",
    },
    {
      name: "West India",
      states: ["Maharashtra", "Gujarat", "Goa", "Madhya Pradesh"],
      distributors: 42,
      color: "from-[#ed2690] to-[#c71f7a]",
    },
  ];

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-gradient-to-br from-zinc-100/80 via-white/60 to-zinc-50/80 backdrop-blur-sm">
        {/* Banner */}
        <PageBanner
          title="Pan India Presence"
          subtitle="Our Network"
          description="With a robust distribution network spanning across India, Jyoti Umbrella ensures our products reach customers in every corner of the nation."
          breadcrumbItems={[{ label: "India Presence" }]}
          icon={<Globe className="w-8 h-8 text-[#ed2690]" />}
        />

        {/* Stats Section */}
        <section className="px-6 md:px-12 pb-16">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-lg text-center">
                <div className="text-4xl font-black text-[#ed2690] mb-2">28+</div>
                <div className="text-xs uppercase tracking-wider text-zinc-600">States Covered</div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-lg text-center">
                <div className="text-4xl font-black text-[#ed2690] mb-2">150+</div>
                <div className="text-xs uppercase tracking-wider text-zinc-600">Distributors</div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-lg text-center">
                <div className="text-4xl font-black text-[#ed2690] mb-2">500+</div>
                <div className="text-xs uppercase tracking-wider text-zinc-600">Retail Partners</div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-lg text-center">
                <div className="text-4xl font-black text-[#ed2690] mb-2">100+</div>
                <div className="text-xs uppercase tracking-wider text-zinc-600">Cities</div>
              </div>
            </div>
          </div>
        </section>

        {/* Regional Presence */}
        <section className="px-6 md:px-12 pb-16">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-zinc-900 mb-12 text-center">
              Regional Distribution Network
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {regions.map((region, idx) => (
                <div
                  key={idx}
                  className="bg-white/40 backdrop-blur-md rounded-3xl overflow-hidden border border-white/60 hover:shadow-2xl transition-all duration-500"
                >
                  <div className={`h-24 bg-gradient-to-br ${region.color} relative`}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    <div className="absolute bottom-4 left-6">
                      <h3 className="text-2xl font-black text-white">{region.name}</h3>
                    </div>
                  </div>

                  <div className="p-8">
                    <div className="flex items-center gap-2 mb-4">
                      <Store className="w-5 h-5 text-[#ed2690]" />
                      <span className="font-bold text-zinc-900">
                        {region.distributors} Active Distributors
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="text-sm font-semibold text-zinc-700 mb-3">Key States:</div>
                      <div className="flex flex-wrap gap-2">
                        {region.states.map((state, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-zinc-100 rounded-full text-xs font-medium text-zinc-700"
                          >
                            {state}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Major Cities */}
        <section className="px-6 md:px-12 pb-16">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-zinc-200 shadow-lg">
              <h2 className="text-3xl font-bold text-zinc-900 mb-8">Major City Presence</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[
                  "Mumbai", "Delhi", "Bangalore", "Chennai",
                  "Kolkata", "Hyderabad", "Pune", "Ahmedabad",
                  "Jaipur", "Lucknow", "Chandigarh", "Kochi",
                  "Indore", "Bhopal", "Patna", "Guwahati"
                ].map((city, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-3 bg-zinc-50 rounded-lg hover:bg-[#ed2690]/5 transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-[#ed2690] flex-shrink-0" />
                    <span className="text-sm font-semibold text-zinc-900">{city}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-6 md:px-12 pb-24">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-zinc-900 to-zinc-700 rounded-3xl p-12 text-white">
            <TrendingUp className="w-16 h-16 mx-auto mb-6 text-[#ed2690]" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Become a Distribution Partner
            </h2>
            <p className="text-lg opacity-90 mb-8">
              Interested in distributing Jyoti Umbrella products in your region?
              Join our growing network of partners across India.
            </p>
            <a
              href="/contact-us"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#ed2690] hover:bg-[#c71f7a] text-white rounded-full font-bold uppercase tracking-wider transition-all"
            >
              Partner With Us
            </a>
          </div>
        </section>
      </main>

      <FooterNew />
    </>
  );
}
