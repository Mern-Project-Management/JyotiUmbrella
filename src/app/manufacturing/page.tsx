"use client";

import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import { Factory, Cog, CheckCircle2, Shield, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

export default function ManufacturingPage() {
  const [activeStep, setActiveStep] = useState(0);

  const processes = [
    {
      step: "01",
      title: "Material Selection",
      description: "Premium fabrics, fiberglass ribs, and aluminum shafts sourced from certified suppliers.",
      fullDescription: "Every incoming material is checked for strength, finish, and consistency before entering the line.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop",
    },
    {
      step: "02",
      title: "Frame Assembly",
      description: "Precision engineering of ribs, shafts, and mechanisms with automated quality checks.",
      fullDescription: "Advanced robotics and skilled technicians ensure structural integrity and smooth operation.",
      image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&h=600&fit=crop",
    },
    {
      step: "03",
      title: "Canopy Production",
      description: "Cutting and stitching of water-resistant fabrics with reinforced seams.",
      fullDescription: "High-tech machinery creates a perfect canopy shape, ready for attachment.",
      image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&h=600&fit=crop",
    },
    {
      step: "04",
      title: "Quality Testing",
      description: "Wind-tunnel testing, water resistance checks, and durability assessments.",
      fullDescription: "Each umbrella undergoes rigorous testing to ensure it meets our high standards.",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop",
    },
    {
      step: "05",
      title: "Final Assembly",
      description: "Handle attachment, mechanism testing, and final aesthetic inspection.",
      fullDescription: "All components come together with precision for the finished product.",
      image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&h=600&fit=crop",
    },
    {
      step: "06",
      title: "Packaging",
      description: "Secure packaging with care instructions and warranty documentation.",
      fullDescription: "Each umbrella is carefully packed and prepared for shipment worldwide.",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop",
    },
  ];

  const handlePrevious = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };

  const handleNext = () => {
    if (activeStep < processes.length - 1) {
      setActiveStep(activeStep + 1);
    }
  };

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-gradient-to-br from-zinc-100/80 via-white/60 to-zinc-50/80 backdrop-blur-sm">
        {/* Banner */}
        <PageBanner
          title="Advanced Manufacturing"
          subtitle="Our Process"
          description="State-of-the-art facilities combining precision automation with skilled craftsmanship. Every umbrella undergoes rigorous quality control to ensure durability and performance."
          breadcrumbItems={[{ label: "Manufacturing" }]}
          icon={<Factory className="w-8 h-8 text-[#ed2690]" />}
        />

        {/* Manufacturing Highlights */}
        <section className="px-6 md:px-12 pb-16">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/40 backdrop-blur-md rounded-2xl p-8 border border-white/60 shadow-xl text-center">
                <div className="w-16 h-16 bg-[#ed2690]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Cog className="w-8 h-8 text-[#ed2690]" />
                </div>
                <h3 className="text-xl font-light text-zinc-900 mb-2 tracking-tight">Automation</h3>
                <p className="text-zinc-600 text-sm font-light">
                  CNC machinery and automated assembly lines for precision manufacturing
                </p>
              </div>

              <div className="bg-white/40 backdrop-blur-md rounded-2xl p-8 border border-white/60 shadow-xl text-center">
                <div className="w-16 h-16 bg-blue-600/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-light text-zinc-900 mb-2 tracking-tight">Quality Control</h3>
                <p className="text-zinc-600 text-sm font-light">
                  Multi-stage inspection and testing at every production phase
                </p>
              </div>

              <div className="bg-white/40 backdrop-blur-md rounded-2xl p-8 border border-white/60 shadow-xl text-center">
                <div className="w-16 h-16 bg-green-600/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-light text-zinc-900 mb-2 tracking-tight">Certified Standards</h3>
                <p className="text-zinc-600 text-sm font-light">
                  ISO certified processes ensuring international quality benchmarks
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Manufacturing Process - Slideshow with Progress Bar */}
        <section className="px-6 md:px-12 pb-24">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-light text-zinc-900 mb-4 text-center tracking-tight">
              Six stages. One standard.
            </h2>

            {/* Progress Bar */}
            <div className="sticky top-24 z-50 bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/60 mb-12">
              <div className="flex items-center justify-between mb-4">
                {processes.map((process, index) => (
                  <button
                    key={process.step}
                    onClick={() => {
                      setActiveStep(index);
                    }}
                    className={`shrink-0 px-3 py-2 rounded-lg transition-all whitespace-nowrap text-sm font-light ${
                      activeStep === index
                        ? 'bg-[#ed2690] text-white'
                        : index < activeStep
                        ? 'bg-[#7faa8a] text-white'
                        : 'bg-white/60 text-zinc-600'
                    }`}
                  >
                    {process.step}
                  </button>
                ))}
              </div>
              {/* Progress Fill */}
              <div className="h-2 bg-zinc-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-linear-to-r from-[#ed2690] to-[#7faa8a] transition-all duration-500 ease-out"
                  style={{ width: `${((activeStep + 1) / processes.length) * 100}%` }}
                />
              </div>
              <div className="flex justify-between mt-2">
                {processes.map((process, index) => (
                  <span
                    key={process.step}
                    className={`text-xs font-light transition-colors ${
                      activeStep === index ? 'text-[#ed2690]' : 'text-zinc-400'
                    }`}
                  >
                    {process.title}
                  </span>
                ))}
              </div>
            </div>

            {/* Slideshow Container */}
            <div
              className="overflow-hidden"
              style={{ height: '70vh' }}
            >
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${activeStep * 100}%)` }}
              >
                {processes.map((process, index) => (
                  <div
                    key={process.step}
                    className="w-full shrink-0 px-4"
                  >
                    <div className="grid md:grid-cols-2 gap-12 items-center h-full max-w-6xl mx-auto">
                      {/* Image Section */}
                      <div className="relative h-100 md:h-125 rounded-2xl overflow-hidden shadow-2xl">
                        <Image
                          src={process.image}
                          alt={process.title}
                          fill
                          className="object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
                      </div>

                      {/* Detail Card */}
                      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 shadow-xl border-2 border-white/60">
                        <div className="flex items-start justify-between mb-6">
                          <div>
                            <div className="text-5xl font-black text-[#ed2690] mb-2">{process.step}</div>
                            <h3 className="text-2xl font-light text-zinc-900 tracking-tight">
                              {process.title}
                            </h3>
                          </div>
                          <div className="text-sm text-zinc-500 font-light">
                            {process.step} / 06
                          </div>
                        </div>

                        <p className="text-lg text-zinc-700 leading-relaxed font-light mb-4">
                          {process.description}
                        </p>
                        <p className="text-base text-zinc-600 leading-relaxed font-light">
                          {process.fullDescription}
                        </p>

                        {/* Navigation Arrows */}
                        <div className="flex items-center justify-between mt-8 pt-6 border-t border-zinc-200">
                          <button
                            onClick={handlePrevious}
                            disabled={activeStep === 0}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                              activeStep === 0
                                ? 'text-zinc-400 cursor-not-allowed'
                                : 'text-zinc-700 hover:bg-zinc-100'
                            }`}
                          >
                            <ChevronLeft className="w-5 h-5" />
                            <span className="text-sm font-light">Previous</span>
                          </button>
                          <button
                            onClick={handleNext}
                            disabled={activeStep === processes.length - 1}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                              activeStep === processes.length - 1
                                ? 'text-zinc-400 cursor-not-allowed'
                                : 'text-zinc-700 hover:bg-zinc-100'
                            }`}
                          >
                            <span className="text-sm font-light">Next</span>
                            <ChevronRight className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Capacity Section */}
        <section className="px-6 md:px-12 pb-24">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-zinc-900 to-zinc-700 rounded-3xl p-12 text-white">
            <Factory className="w-16 h-16 mx-auto mb-6 text-[#ed2690]" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Production Capacity
            </h2>
            <p className="text-lg opacity-90 mb-8">
              Our facilities can produce over 1 million umbrellas annually with
              consistent quality and on-time delivery.
            </p>
            <div className="grid grid-cols-3 gap-6 max-w-xl mx-auto">
              <div>
                <div className="text-3xl font-black text-[#ed2690]">50K</div>
                <div className="text-xs uppercase tracking-wider opacity-75">Monthly Output</div>
              </div>
              <div>
                <div className="text-3xl font-black text-[#ed2690]">24/7</div>
                <div className="text-xs uppercase tracking-wider opacity-75">Operations</div>
              </div>
              <div>
                <div className="text-3xl font-black text-[#ed2690]">99%</div>
                <div className="text-xs uppercase tracking-wider opacity-75">Quality Rate</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FooterNew />
    </>
  );
}
