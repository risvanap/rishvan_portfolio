import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { CheckCircle2, Download, ArrowUpRight } from 'lucide-react';

interface AboutSectionProps {
  onOpenResume: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenResume }) => {
  return (
    <section
      id="about"
      className="relative w-full bg-[#151515] text-[#F4F0EC] pt-20 pb-24 sm:pt-28 sm:pb-32 overflow-hidden border-t border-white/10"
    >
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 relative z-10">
        
        {/* Two-Column Editorial Layout matching Reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hello, I'M RISHVAN + Bio + 3 Statistics */}
          <div className="lg:col-span-7 flex flex-col justify-center max-w-2xl">
            
            {/* Small Label */}
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-white/50 mb-2">
              HELLO
            </p>

            {/* Large Heading: I'M RISHVAN */}
            <h2 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white uppercase leading-none mb-6">
              I'M RISHVAN
            </h2>

            {/* Description Text */}
            <p className="text-sm sm:text-base text-white/70 leading-relaxed font-light mb-10">
              {PERSONAL_INFO.bio}
            </p>

            {/* Three Statistics with Checkmark Icons matching Reference */}
            <div className="space-y-4 mb-10">
              {PERSONAL_INFO.stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-4">
                  <div className="w-5 h-5 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display font-bold text-2xl sm:text-3xl text-white">
                      {stat.value}
                    </span>
                    <span className="text-xs sm:text-sm text-white/60 font-medium">
                      {stat.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenResume}
                className="px-6 py-3.5 rounded-full bg-[#FF6A00] text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-[#E55F00] transition-all duration-300 shadow-lg shadow-[#FF6A00]/25 hover:scale-105"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD CV</span>
              </button>
              <a
                href="#contact"
                className="px-6 py-3.5 rounded-full bg-white/10 text-white border border-white/15 text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-white/20 transition-all duration-300 hover:scale-105"
              >
                <span>LET'S TALK</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Right Column: Portrait Holding Coffee Mug & Tablet with Decorative Accents */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            
            {/* Dark Checkerboard Pattern in Top-Right Background */}
            <div className="absolute top-2 right-4 sm:right-10 w-44 h-44 bg-checkerboard-dark opacity-40 rounded-2xl pointer-events-none" />

            {/* Orange Creative Spark Lines Above Head */}
            <div className="absolute -top-6 right-28 sm:right-44 flex items-center gap-1.5 pointer-events-none z-20">
              <span className="w-1.5 h-6 bg-[#FF6A00] rounded-full rotate-[-25deg]" />
              <span className="w-1.5 h-8 bg-[#FF6A00] rounded-full" />
              <span className="w-1.5 h-6 bg-[#FF6A00] rounded-full rotate-[25deg]" />
            </div>

            {/* Wavy Orange Motion Lines Near Arm */}
            <div className="absolute bottom-24 right-4 sm:right-8 flex flex-col gap-1.5 pointer-events-none z-20">
              <span className="w-8 h-1 bg-[#FF6A00] rounded-full rotate-[-15deg]" />
              <span className="w-10 h-1 bg-[#FF6A00] rounded-full" />
              <span className="w-6 h-1 bg-[#FF6A00] rounded-full rotate-[15deg]" />
            </div>

            {/* Second Portrait - Standing with Coffee Mug & Tablet */}
            <div className="relative z-10 w-[280px] sm:w-[350px] md:w-[400px] flex items-end justify-center select-none pointer-events-none">
              <img
                src={PERSONAL_INFO.aboutPortrait}
                alt="Rishvan A P Portrait"
                className="w-full h-auto object-contain grayscale contrast-115 brightness-100 mix-blend-screen"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
