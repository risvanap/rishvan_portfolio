import React, { useEffect } from 'react';
import { PERSONAL_INFO, SKILLS_DATA, FEATURED_PROJECTS } from '../data/portfolioData';
import { X, Download, Printer, Mail, Phone, MapPin } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadCV = () => {
    // Creates a printable text/document file or triggers download of resume PDF
    const link = document.createElement('a');
    link.href = PERSONAL_INFO.cvDownloadPath;
    link.download = 'RISHVAN_A_P_RESUME.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-[#1E1E1E] border border-white/20 text-[#F4F0EC] rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col my-auto">
        
        {/* Modal Controls Bar */}
        <div className="p-5 sm:p-6 bg-[#151515] border-b border-white/10 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#FF6A00] text-[#151515] font-display font-extrabold flex items-center justify-center text-sm">
              R.
            </div>
            <div>
              <p className="text-xs font-mono text-[#FF6A00] uppercase tracking-wider">
                CURRICULUM VITAE
              </p>
              <h2 className="font-display font-bold text-white text-base sm:text-lg">
                {PERSONAL_INFO.name} — {PERSONAL_INFO.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadCV}
              className="px-4 py-2 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>DOWNLOAD CV</span>
            </button>
            <button
              onClick={handlePrint}
              className="hidden sm:flex p-2 rounded-full bg-white/5 hover:bg-white/15 text-white/80 transition-colors"
              title="Print Resume"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-white/80 transition-colors ml-2"
              aria-label="Close Resume Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable/Scrollable Resume Sheet */}
        <div className="p-8 sm:p-12 overflow-y-auto space-y-10 bg-[#171717] font-body text-white/90">
          
          {/* Header Section */}
          <div className="border-b border-white/15 pb-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
            <div>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white uppercase tracking-tight">
                {PERSONAL_INFO.name}
              </h1>
              <p className="font-display font-bold text-lg text-[#FF6A00] tracking-wide mt-1">
                {PERSONAL_INFO.title}
              </p>
              <p className="text-xs font-medium text-white/60 uppercase tracking-widest mt-1">
                Ethical Hacker • Graphic Designer • Video Editor • Web Developer
              </p>
            </div>

            <div className="text-xs space-y-1.5 sm:text-right text-white/70">
              <p className="flex sm:justify-end items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#FF6A00]" />
                <span>{PERSONAL_INFO.location}</span>
              </p>
              <p className="flex sm:justify-end items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#FF6A00]" />
                <span>{PERSONAL_INFO.email}</span>
              </p>
              <p className="flex sm:justify-end items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#FF6A00]" />
                <span>{PERSONAL_INFO.phone}</span>
              </p>
            </div>
          </div>

          {/* Professional Statement */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF6A00] mb-3 border-l-2 border-[#FF6A00] pl-3">
              EXECUTIVE PROFILE
            </h3>
            <p className="text-sm leading-relaxed text-white/80">
              {PERSONAL_INFO.bio}
            </p>
          </div>

          {/* Core Competencies */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF6A00] mb-4 border-l-2 border-[#FF6A00] pl-3">
              CORE SPECIALIZATIONS & SKILLS
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SKILLS_DATA.map((grp) => (
                <div key={grp.category} className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="font-display font-bold text-white text-sm uppercase mb-3 text-[#FF6A00]">
                    {grp.category}
                  </p>
                  <ul className="space-y-2 text-xs text-white/75">
                    {grp.skills.map((s) => (
                      <li key={s.name} className="flex items-start gap-1.5">
                        <span className="text-[#FF6A00]">•</span>
                        <span>{s.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Works & Case Studies */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF6A00] mb-4 border-l-2 border-[#FF6A00] pl-3">
              SELECT PROJECTS & CASE STUDIES
            </h3>
            <div className="space-y-4">
              {FEATURED_PROJECTS.map((p) => (
                <div key={p.id} className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <p className="font-display font-bold text-white text-base">
                      {p.title}
                    </p>
                    <span className="text-[11px] font-mono text-[#FF6A00] font-semibold">
                      {p.status}
                    </span>
                  </div>
                  <p className="text-xs text-white/70 mb-2">
                    {p.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.technologies.map((t) => (
                      <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-white/60">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Values */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10 text-xs">
            <div>
              <p className="font-bold text-white uppercase tracking-wider mb-1">EDUCATION & BACKGROUND</p>
              <p className="text-white/70">Technology & Design Studies</p>
              <p className="text-white/50">Kerala, India</p>
            </div>
            <div>
              <p className="font-bold text-white uppercase tracking-wider mb-1">DESIGN PHILOSOPHY</p>
              <p className="text-white/70">“{PERSONAL_INFO.tagline}”</p>
              <p className="text-[#FF6A00] mt-1">Available for Freelance & Contract Projects</p>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#151515] border-t border-white/10 flex items-center justify-between">
          <span className="text-xs text-white/50">
            RISHVAN A P — Portfolio CV 2026
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            CLOSE
          </button>
        </div>

      </div>
    </div>
  );
};
