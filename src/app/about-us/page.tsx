"use client";

import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import { Users, Award, TrendingUp, Globe } from "lucide-react";

export default function AboutUsPage() {
  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-gradient-to-br from-zinc-100/80 via-white/60 to-zinc-50/80 backdrop-blur-sm">
        {/* Banner */}
        <PageBanner
          title="About Jyoti Umbrella"
          subtitle="Our Story"
          description="Leading the umbrella manufacturing industry with innovation, quality, and craftsmanship. Our commitment to excellence has made us a trusted name across India and beyond."
          breadcrumbItems={[{ label: "About Us" }]}
          icon={<Users className="w-8 h-8 text-[#ed2690]" />}
        />

        {/* Company Overview */}
        <section className="px-[30px] lg:px-[50px] mb-[30px] lg:mb-[50px]">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white/40 backdrop-blur-md rounded-3xl p-[30px] lg:p-[50px] border border-white/60 shadow-xl">
              <h2 className="main-title text-zinc-900 mb-6">Who We <strong className="font-bold">Are.</strong></h2>
              <div className="space-y-4 text-zinc-600 leading-relaxed font-light">
                <p>
                  Jyoti Umbrella is a premier manufacturer of high-quality umbrellas,
                  serving customers across diverse segments including retail, corporate,
                  and promotional markets. With decades of experience in the industry,
                  we have established ourselves as innovators in umbrella design and
                  manufacturing.
                </p>
                <p>
                  Our state-of-the-art manufacturing facilities combine traditional
                  craftsmanship with modern technology to produce umbrellas that meet
                  the highest standards of quality, durability, and style.
                </p>
                <p>
                  From automatic mechanisms to windproof designs, our products are
                  engineered to provide reliable protection in all weather conditions
                  while maintaining aesthetic appeal.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="px-[30px] lg:px-[50px] mb-[30px] lg:mb-[50px]">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px] lg:gap-[50px]">
              <div className="bg-gradient-to-br from-[#ed2690] to-[#c71f7a] rounded-2xl p-[30px] text-white text-center">
                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-7 h-7" />
                </div>
                <div className="text-4xl font-black mb-2">25+</div>
                <div className="text-sm uppercase tracking-wider opacity-90">Years Experience</div>
              </div>

              <div className="bg-gradient-to-br from-zinc-900 to-zinc-700 rounded-2xl p-[30px] text-white text-center">
                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-7 h-7" />
                </div>
                <div className="text-4xl font-black mb-2">1M+</div>
                <div className="text-sm uppercase tracking-wider opacity-90">Units Annually</div>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-[30px] text-white text-center">
                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-7 h-7" />
                </div>
                <div className="text-4xl font-black mb-2">500+</div>
                <div className="text-sm uppercase tracking-wider opacity-90">Team Members</div>
              </div>

              <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-2xl p-[30px] text-white text-center">
                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-7 h-7" />
                </div>
                <div className="text-4xl font-black mb-2">15+</div>
                <div className="text-sm uppercase tracking-wider opacity-90">Countries Served</div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="px-[30px] lg:px-[50px] mb-[30px] lg:mb-[50px]">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-[30px] lg:gap-[50px]">
              <div className="bg-white/40 backdrop-blur-md rounded-3xl p-[30px] lg:p-[50px] border border-white/60 shadow-xl">
                <h3 className="text-2xl font-light text-zinc-900 mb-4 tracking-tight">Our Mission</h3>
                <p className="text-zinc-600 leading-relaxed font-light">
                  To provide superior quality umbrellas that combine functionality,
                  durability, and style, while maintaining our commitment to customer
                  satisfaction and environmental responsibility.
                </p>
              </div>

              <div className="bg-white/40 backdrop-blur-md rounded-3xl p-[30px] lg:p-[50px] border border-white/60 shadow-xl">
                <h3 className="text-2xl font-light text-zinc-900 mb-4 tracking-tight">Our Vision</h3>
                <p className="text-zinc-600 leading-relaxed font-light">
                  To be the most trusted and innovative umbrella manufacturer globally,
                  setting industry standards for quality, design, and sustainability.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FooterNew />
    </>
  );
}
