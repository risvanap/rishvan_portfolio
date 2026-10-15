import React from 'react';
import { SERVICES } from '../data/portfolioData';
import { Layout, Palette, Film, ShieldCheck, Check, ArrowUpRight } from 'lucide-react';

interface ServicesSectionProps {
  onSelectServiceForQuote?: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForQuote }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="w-6 h-6 text-[#FF6A00]" />;
      case 'Palette':
        return <Palette className="w-6 h-6 text-[#FF6A00]" />;
      case 'Film':
        return <Film className="w-6 h-6 text-[#FF6A00]" />;
      case 'ShieldCode':
      default:
        return <ShieldCheck className="w-6 h-6 text-[#FF6A00]" />;
    }
  };

  const handleInquire = (serviceTitle: string) => {
    if (onSelectServiceForQuote) {
      onSelectServiceForQuote(serviceTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      className="relative w-full bg-[#151515] text-[#F4F0EC] py-24 sm:py-32 overflow-hidden border-t border-b border-white/10"
    >
      <div className="absolute inset-0 bg-dark-grid opacity-25 pointer-events-none" />
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/10 pb-8 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#FF6A00]" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#FF6A00]">
                SERVICES & EXPERTISE
              </span>
            </div>
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-white uppercase tracking-tight">
              SPECIALIZED OFFERINGS
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-white/60 leading-relaxed font-light">
            Bridging human-centered visual design with modern frontend development and security awareness.
          </p>
        </div>

        {/* 4 Visually Distinct Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.number}
              className="group relative bg-[#151515] text-[#F4F0EC] p-8 sm:p-10 rounded-3xl border border-[#151515] hover:border-[#FF6A00] transition-all duration-300 hover:-translate-y-1.5 shadow-xl flex flex-col justify-between"
            >
              {/* Top Row: Service Number & Icon */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <span className="font-display font-extrabold text-3xl sm:text-4xl text-[#FF6A00]">
                      {service.number}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-white/80 border border-white/10">
                      {service.tag}
                    </span>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#FF6A00]/15 group-hover:border-[#FF6A00]/40 transition-colors">
                    {getIcon(service.icon)}
                  </div>
                </div>

                {/* Service Title & Subtitle */}
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white group-hover:text-[#FF6A00] transition-colors mb-2">
                  {service.title}
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF6A00] mb-4">
                  {service.subtitle}
                </p>

                {/* Concise Description */}
                <p className="text-sm text-white/70 leading-relaxed mb-8">
                  {service.description}
                </p>

                {/* 4 Exact Points as Bullet List */}
                <ul className="space-y-3 mb-8 pt-4 border-t border-white/10">
                  {service.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-white/85">
                      <div className="w-4 h-4 rounded-full bg-[#FF6A00]/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#FF6A00]" />
                      </div>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Inquire Action Button */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => handleInquire(service.title)}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:text-[#FF6A00] transition-colors group-hover:translate-x-1 duration-200"
                >
                  <span>INQUIRE ABOUT THIS SERVICE</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FF6A00]" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
