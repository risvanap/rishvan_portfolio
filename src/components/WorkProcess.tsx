import React from 'react';
import { WORK_PROCESS } from '../data/portfolioData';
import { ArrowRight, Compass } from 'lucide-react';

export const WorkProcess: React.FC = () => {
  return (
    <section
      id="process"
      className="relative w-full bg-[#151515] text-[#F4F0EC] py-24 sm:py-32 overflow-hidden border-t border-b border-white/10"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-dark-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 border-b border-white/10 pb-8 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#FF6A00]" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#FF6A00]">
                METHODOLOGY & EXECUTION
              </span>
            </div>
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-white uppercase tracking-tight">
              WORK PROCESS
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-white/60 leading-relaxed">
            A disciplined, four-phase creative workflow designed to transform ambiguous concepts into structured, high-impact digital experiences.
          </p>
        </div>

        {/* 4 Steps Grid with Large Numbers and Thin Divider Lines */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WORK_PROCESS.map((step, index) => (
            <div
              key={step.number}
              className="group relative flex flex-col justify-between p-8 rounded-3xl bg-[#1C1C1C] border border-white/10 hover:border-[#FF6A00] transition-all duration-300 hover:-translate-y-2 shadow-xl"
            >
              <div>
                {/* Large Number & Top Divider Line */}
                <div className="flex items-baseline justify-between border-b border-white/10 pb-4 mb-6">
                  <span className="font-display font-extrabold text-5xl sm:text-6xl text-[#FF6A00] group-hover:scale-105 transition-transform duration-300">
                    {step.number}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-widest text-white/40">
                    PHASE {index + 1}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display font-extrabold text-2xl text-white group-hover:text-[#FF6A00] transition-colors mb-3 uppercase tracking-wide">
                  {step.title}
                </h3>

                {/* Summary */}
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF6A00] mb-4">
                  {step.summary}
                </p>

                {/* Detailed description */}
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed mb-6">
                  {step.details}
                </p>
              </div>

              {/* Deliverable Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-white/50 font-medium">
                  {step.deliverable}
                </span>
                <ArrowRight className="w-4 h-4 text-[#FF6A00] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 p-6 sm:p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FF6A00]/10 border border-[#FF6A00]/30 flex items-center justify-center shrink-0">
              <Compass className="w-6 h-6 text-[#FF6A00]" />
            </div>
            <div>
              <p className="font-display font-bold text-white text-base">
                Ready to initiate a project with this structured process?
              </p>
              <p className="text-xs text-white/60">
                From initial discovery to final deployment with transparent timelines.
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="px-6 py-3 rounded-full bg-[#FF6A00] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#E55F00] transition-colors shrink-0 shadow-lg shadow-[#FF6A00]/25"
          >
            START A PROJECT
          </a>
        </div>

      </div>
    </section>
  );
};
