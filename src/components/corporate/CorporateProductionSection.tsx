"use client";

import { CheckCircle2, ChevronRight, Clock, Award, Shield, ArrowRight } from "lucide-react";
import { PRODUCTION_STEPS, ProductionStep } from "./corporateData";

interface CorporateProductionSectionProps {
  currentStep: number;
  onStepChange: (step: number) => void;
  onJumpToCta: () => void;
}

export default function CorporateProductionSection({
  currentStep,
  onStepChange,
  onJumpToCta,
}: CorporateProductionSectionProps) {
  const activeStepData = PRODUCTION_STEPS[currentStep] || PRODUCTION_STEPS[0];

  return (
    <section
      id="corporate-production"
      className="relative min-h-screen w-full bg-white text-zinc-900 py-24 md:py-32 px-6 md:px-12 lg:px-20 border-t border-zinc-200"
    >
      <div className="relative z-30 pointer-events-auto max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-200 bg-zinc-50 text-[11px] font-mono tracking-widest uppercase text-zinc-600 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690]" />
            <span>MANUFACTURING PIPELINE</span>
            <span className="text-zinc-300">•</span>
            <span>IDEA TO PRODUCTION</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-zinc-950 leading-[1.1]">
            From Idea to <br className="hidden sm:inline" />
            <span className="font-extrabold text-zinc-900">Production</span>
          </h2>

          <p className="mt-4 text-base md:text-lg text-zinc-600 font-normal leading-relaxed">
            A streamlined process from concept to finished corporate umbrella. Watch the central
            umbrella continuously evolve through discovery, prototyping, and precision manufacturing.
          </p>
        </div>

        {/* 5-Step Process Timeline Bar */}
        <div className="relative mb-12">
          {/* Horizontal Line connector on desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-zinc-200 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 relative z-10">
            {PRODUCTION_STEPS.map((step, idx) => {
              const isActive = idx === currentStep;
              const isPast = idx < currentStep;

              return (
                <button
                  key={step.id}
                  onClick={() => onStepChange(idx)}
                  className={`p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-zinc-950 text-white border-zinc-950 shadow-xl scale-[1.03]"
                      : isPast
                      ? "bg-zinc-100 text-zinc-900 border-zinc-300 hover:bg-zinc-200"
                      : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-xs font-mono font-bold ${
                        isActive ? "text-[#ed2690]" : isPast ? "text-zinc-900" : "text-zinc-400"
                      }`}
                    >
                      STEP {step.number}
                    </span>
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        isActive
                          ? "bg-[#ed2690] ring-4 ring-[#ed2690]/30"
                          : isPast
                          ? "bg-zinc-900"
                          : "bg-zinc-300"
                      }`}
                    />
                  </div>

                  <div className="text-sm font-extrabold tracking-tight">{step.title}</div>
                  <div
                    className={`text-[11px] font-mono mt-1 ${
                      isActive ? "text-zinc-300" : "text-zinc-500"
                    }`}
                  >
                    {step.duration}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step Deep-Dive Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Details */}
          <div className="lg:col-span-7 bg-zinc-50 p-6 sm:p-8 lg:p-10 rounded-3xl border border-zinc-200/80 shadow-sm space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#ed2690] uppercase tracking-wider">
              <span>PHASE {activeStepData.number}</span>
              <span className="text-zinc-400">•</span>
              <span>{activeStepData.tagline}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-950 tracking-tight">
              {activeStepData.number} — {activeStepData.title}
            </h3>

            <p className="text-sm sm:text-base text-zinc-700 leading-relaxed font-normal">
              {activeStepData.description}
            </p>

            {/* Key Deliverable Callout */}
            <div className="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-sm flex items-start gap-3">
              <Award className="w-5 h-5 text-[#ed2690] shrink-0 mt-0.5" />
              <div>
                <div className="text-[11px] font-mono text-zinc-400 uppercase font-semibold">
                  DELIVERABLE AT THIS PHASE
                </div>
                <div className="text-xs sm:text-sm font-bold text-zinc-900 mt-0.5">
                  {activeStepData.deliverable}
                </div>
              </div>
            </div>

            {/* Checklist */}
            <div className="space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-bold">
                ENGINEERING MILESTONES:
              </div>
              {activeStepData.keyPoints.map((pt, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            {/* Step Advance / CTA Buttons */}
            <div className="pt-4 flex items-center justify-between border-t border-zinc-200">
              <button
                disabled={currentStep === 0}
                onClick={() => onStepChange(Math.max(0, currentStep - 1))}
                className="text-xs font-mono uppercase tracking-wider text-zinc-500 hover:text-zinc-900 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                ← Previous Step
              </button>

              {currentStep < PRODUCTION_STEPS.length - 1 ? (
                <button
                  onClick={() => onStepChange(currentStep + 1)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-semibold text-xs tracking-wider uppercase hover:bg-zinc-800 transition-all cursor-pointer shadow-md"
                >
                  <span>Next: {PRODUCTION_STEPS[currentStep + 1].title}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={onJumpToCta}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ed2690] text-white font-bold text-xs tracking-wider uppercase hover:bg-[#d81b7f] transition-all cursor-pointer shadow-lg shadow-[#ed2690]/25"
                >
                  <span>Start Production Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Visual Transformation Monitor Card */}
          <div className="lg:col-span-5 bg-zinc-950 text-white p-6 sm:p-8 rounded-3xl border border-zinc-900 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#ed2690] font-bold">
                  TRANSFORMATION STAGE
                </span>
                <span className="text-[11px] font-mono text-zinc-400">
                  3D VISUAL FEED
                </span>
              </div>

              <div className="text-xl font-bold text-white">
                {currentStep === 0 && "1. Raw Structural Blueprint"}
                {currentStep === 1 && "2. PMS Color Saturation & Graphics"}
                {currentStep === 2 && "3. Component Mechanics & Tension Stress"}
                {currentStep === 3 && "4. Automated High-Tension Assembly"}
                {currentStep === 4 && "5. Dispatched Certification & Luxury Packaging"}
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed">
                {currentStep === 0 &&
                  "Umbrella stands in minimalist raw form, allowing structural scoping and dimensional verification."}
                {currentStep === 1 &&
                  "Dye formulas match chosen pantones while vector insignias are precisely mapped across canopy panels."}
                {currentStep === 2 &&
                  "Shaft spring mechanism, rib hinge joints and canopy tension undergo physical cycle stress validation."}
                {currentStep === 3 &&
                  "Components lock together in flawless tension with industrial weather-seal bonded thread."}
                {currentStep === 4 &&
                  "Finished umbrellas are packaged into bespoke presentation boxes, ready for immediate delivery."}
              </p>
            </div>

            <div className="pt-8 border-t border-zinc-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-500">FACTORY CAPACITY:</span>
                <span className="text-zinc-200 font-bold">50,000+ Units/Mo</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-500">QUALITY STANDARD:</span>
                <span className="text-zinc-200 font-bold">ISO 9001:2015</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-500">MANUFACTURING SINCE:</span>
                <span className="text-zinc-200 font-bold">1968 (55+ Years)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
