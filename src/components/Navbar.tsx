import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Menu, X, Download, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F4F0EC]/90 backdrop-blur-md border-b border-[#151515]/10 shadow-sm py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-3 select-none"
          id="nav-logo"
        >
          <div className="w-10 h-10 rounded-full bg-[#151515] text-[#F4F0EC] font-display font-extrabold flex items-center justify-center text-xl transition-all duration-300 group-hover:bg-[#FF6A00] group-hover:scale-105 group-hover:rotate-6 shadow-sm">
            {PERSONAL_INFO.monogram}
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-lg tracking-wider text-[#151515] group-hover:text-[#FF6A00] transition-colors">
              {PERSONAL_INFO.shortName}
            </span>
            <span className="text-[10px] tracking-widest uppercase text-[#151515]/60 font-semibold">
              {PERSONAL_INFO.title}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 bg-[#151515]/5 p-1.5 rounded-full border border-[#151515]/10">
          {navLinks.map((link) => {
            const isActive = activeSection === link.name.toLowerCase();
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-200 ${
                  isActive
                    ? 'bg-[#151515] text-[#F4F0EC] shadow-sm'
                    : 'text-[#151515]/80 hover:text-[#FF6A00] hover:bg-[#151515]/5'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right CTA: Download CV */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onOpenResume}
            id="nav-cv-btn"
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#151515] text-[#F4F0EC] text-xs font-bold uppercase tracking-widest overflow-hidden transition-all duration-300 hover:bg-[#FF6A00] hover:shadow-lg hover:shadow-[#FF6A00]/25 active:scale-95"
          >
            <Download className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
            <span>DOWNLOAD CV</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2.5 rounded-full bg-[#151515] text-[#F4F0EC] hover:bg-[#FF6A00] transition-colors"
          aria-label="Toggle Navigation Menu"
          id="mobile-nav-toggle"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[72px] bg-[#151515] text-[#F4F0EC] border-b border-[#222] px-6 py-6 shadow-2xl animate-fade-in-down">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-3 px-4 rounded-xl text-sm font-bold tracking-wider uppercase transition-colors flex items-center justify-between ${
                  activeSection === link.name.toLowerCase()
                    ? 'bg-[#FF6A00] text-white'
                    : 'text-[#F4F0EC]/80 hover:bg-white/5 hover:text-[#FF6A00]'
                }`}
              >
                <span>{link.name}</span>
                <ArrowUpRight className="w-4 h-4 opacity-50" />
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="mt-3 w-full py-3.5 rounded-xl bg-[#FF6A00] text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-[#FF6A00]/30"
            >
              <Download className="w-4 h-4" />
              <span>DOWNLOAD CV</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
