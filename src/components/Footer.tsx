import React from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative w-full bg-[#101010] text-[#F4F0EC] pt-20 pb-12 overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Top Row: Brand & Back to Top */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-12 border-b border-white/10 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-9 h-9 rounded-full bg-[#FF6A00] text-[#151515] font-display font-extrabold flex items-center justify-center text-lg">
                R.
              </span>
              <span className="font-display font-extrabold text-2xl tracking-wider text-white">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#FF6A00]">
              “DESIGN. CREATE. INNOVATE.”
            </p>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-3 px-5 py-3 rounded-full bg-white/5 border border-white/15 text-xs font-bold uppercase tracking-wider text-white hover:border-[#FF6A00] hover:text-[#FF6A00] transition-all self-start sm:self-auto"
          >
            <span>BACK TO TOP</span>
            <div className="w-7 h-7 rounded-full bg-white/10 group-hover:bg-[#FF6A00] text-white group-hover:text-[#151515] flex items-center justify-center transition-all">
              <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
            </div>
          </button>
        </div>

        {/* Middle Navigation & Socials */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-white/10">
          
          <div className="md:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">
              QUICK NAVIGATION
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-semibold uppercase tracking-wider text-white/70 hover:text-[#FF6A00] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-6 md:text-right">
            <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">
              CONNECT & COLLABORATE
            </p>
            <div className="flex flex-wrap md:justify-end gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-[#FF6A00] hover:text-white text-white/80 border border-white/10 transition-all"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Massive Editorial Monogram Banner */}
        <div className="py-12 sm:py-16 text-center select-none overflow-hidden">
          <p className="font-display font-extrabold text-[50px] sm:text-[90px] md:text-[130px] lg:text-[170px] uppercase tracking-tighter text-white/[0.04] leading-none whitespace-nowrap">
            RISHVAN A P
          </p>
        </div>

        {/* Bottom Copyright & Credits */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4 pt-4">
          <p>
            © {new Date().getFullYear()} RISHVAN A P. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span>Crafted with</span>
            <span className="text-[#FF6A00] font-bold">Design Precision</span>
            <span>&</span>
            <span className="text-white font-mono">Modern Code</span>
          </div>
          <p className="text-[11px] text-white/40">
            Kerala, India
          </p>
        </div>

      </div>
    </footer>
  );
};
