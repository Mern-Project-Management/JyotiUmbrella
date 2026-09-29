"use client";

import { Clock, Check } from "lucide-react";
import { WORKFLOW_STEPS } from "@/data/customizationData";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

export default function WorkflowSection() {
  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-200/80 text-zinc-800 text-xs font-mono font-bold uppercase tracking-widest mb-5">
          <Clock className="w-3.5 h-3.5 text-[#ed2690]" />
          <span>Transparent Timelines</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight leading-tight">
          <AnimatedTextTitle
            text="5-Step Manufacturing"
            textColor="#18181b"
            className="text-zinc-900"
          />{" "}
          <AnimatedTextTitle
            text="Workflow"
            textColor="#ed2690"
            delay={0.35}
            className="text-[#ed2690]"
          />
        </h2>
        <p className="text-zinc-600 text-sm sm:text-base mt-5 leading-relaxed">
          From creative brief to physical golden sample and nationwide warehouse delivery.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 sm:gap-6 relative">
        {WORKFLOW_STEPS.map((step) => (
          <div
            key={step.step}
            className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-sm flex flex-col justify-between relative group hover:border-[#ed2690] transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="w-10 h-10 rounded-full bg-zinc-900 text-white font-mono font-bold text-sm flex items-center justify-center group-hover:bg-[#ed2690] transition-colors">
                  {step.step}
                </span>
                <span className="text-[10px] font-mono font-bold text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded">
                  {step.time}
                </span>
              </div>

              <h3 className="font-bold text-zinc-900 text-sm mb-2 leading-snug">
                {step.title}
              </h3>
              <p className="text-zinc-600 text-xs leading-relaxed">
                {step.desc}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center gap-1.5 text-[11px] font-medium text-emerald-600">
              <Check className="w-3.5 h-3.5" />
              <span>QC Milestone Approved</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
