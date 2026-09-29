"use client";

import { Star } from "lucide-react";
import { CUSTOM_TESTIMONIALS } from "@/data/customizationData";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

export default function CustomTestimonialsSection() {
  return (
    <section className="py-16 bg-[#1a204c] text-white relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#ed2690]/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-mono font-bold uppercase tracking-widest mb-5">
            <Star className="w-3.5 h-3.5 text-[#ed2690] fill-[#ed2690]" />
            <span>Verified Client Experiences</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            <AnimatedTextTitle
              text="Trusted by Industry"
              textColor="#ffffff"
              className="text-white"
            />{" "}
            <AnimatedTextTitle
              text="Leaders"
              textColor="#ed2690"
              delay={0.35}
              className="text-[#ed2690]"
            />
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base mt-5 leading-relaxed">
            Discover why premier corporations, palace hotels, and retail conglomerates choose Jyoti Umbrella for custom manufacturing.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CUSTOM_TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 flex flex-col justify-between hover:bg-white/15 transition-all duration-300"
            >
              <div>
                {/* Top rating & volume badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#ed2690] text-[#ed2690]"
                      />
                    ))}
                  </div>

                  <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {testimonial.volume}
                  </span>
                </div>

                <p className="text-zinc-200 text-xs sm:text-sm leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.review}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#ed2690] text-white font-bold flex items-center justify-center text-sm shadow-md">
                    {testimonial.avatarText}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">
                      {testimonial.name}
                    </h4>
                    <p className="text-zinc-400 text-xs">
                      {testimonial.role} • {testimonial.company}
                    </p>
                  </div>
                </div>

                <div className="text-right hidden sm:block">
                  <span className="text-[10px] font-mono text-zinc-400 block">
                    Location
                  </span>
                  <span className="text-xs text-white font-semibold">
                    {testimonial.location.split(",")[0]}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Metrics Bar */}
        <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl sm:text-3xl font-black text-white">45+ Years</div>
            <div className="text-xs text-zinc-400 mt-0.5 font-medium">Manufacturing Heritage</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black text-[#ed2690]">500K+</div>
            <div className="text-xs text-zinc-400 mt-0.5 font-medium">Bespoke Units Produced</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black text-white">99.8%</div>
            <div className="text-xs text-zinc-400 mt-0.5 font-medium">First-Pass QA Acceptance</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-400">4.9 / 5.0</div>
            <div className="text-xs text-zinc-400 mt-0.5 font-medium">Corporate Partner Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}
