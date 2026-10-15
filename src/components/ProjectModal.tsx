import React, { useEffect } from 'react';
import type { Project } from '../data/portfolioData';
import { X, ArrowUpRight, CheckCircle2, Calendar, User, Layers, Lightbulb, TrendingUp } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [project]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-[#1A1A1A] border border-white/15 text-[#F4F0EC] rounded-3xl sm:rounded-[36px] shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col my-auto">
        
        {/* Sticky Header */}
        <div className="p-6 sm:p-8 bg-[#151515] border-b border-white/10 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span className="font-display font-extrabold text-2xl text-[#FF6A00]">
              {project.number}
            </span>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF6A00]">
                CASE STUDY BREAKDOWN
              </span>
              <h2 className="font-display font-extrabold text-lg sm:text-2xl text-white leading-tight">
                {project.title}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/5 hover:bg-[#FF6A00] text-white hover:text-[#151515] transition-colors"
            aria-label="Close Case Study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-10 space-y-10 overflow-y-auto">
          
          {/* Main Visual Header */}
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-xl aspect-[16/9]">
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Quick Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 text-xs">
            <div>
              <p className="text-white/40 uppercase tracking-wider text-[10px] font-bold">MY ROLE</p>
              <p className="text-white font-semibold mt-1 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#FF6A00]" />
                {project.caseStudyDetails.role}
              </p>
            </div>
            <div>
              <p className="text-white/40 uppercase tracking-wider text-[10px] font-bold">TIMELINE</p>
              <p className="text-white font-semibold mt-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#FF6A00]" />
                {project.caseStudyDetails.timeline}
              </p>
            </div>
            <div>
              <p className="text-white/40 uppercase tracking-wider text-[10px] font-bold">CATEGORY</p>
              <p className="text-[#FF6A00] font-semibold mt-1">
                {project.category}
              </p>
            </div>
            <div>
              <p className="text-white/40 uppercase tracking-wider text-[10px] font-bold">STATUS</p>
              <p className="text-white font-semibold mt-1">
                {project.status}
              </p>
            </div>
          </div>

          {/* Overview & Tagline */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#FF6A00] mb-2">
              PROJECT OVERVIEW
            </h3>
            <p className="text-xl font-display font-bold text-white mb-4">
              “{project.tagline}”
            </p>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              {project.overview}
            </p>
          </div>

          {/* Problem vs Solution Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white/5 border border-red-500/20">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-400 mb-3">
                <Layers className="w-4 h-4" />
                <span>THE CHALLENGE & PROBLEM</span>
              </div>
              <p className="text-sm text-white/80 leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-[#FF6A00]/30">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF6A00] mb-3">
                <Lightbulb className="w-4 h-4" />
                <span>THE DESIGN SOLUTION</span>
              </div>
              <p className="text-sm text-white/80 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* User Research & Strategic Insights */}
          <div className="p-6 rounded-2xl bg-black/40 border border-white/10">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#FF6A00] mb-3">
              RESEARCH & DISCOVERY INSIGHTS
            </h3>
            <p className="text-sm text-white/75 leading-relaxed">
              {project.caseStudyDetails.userResearch}
            </p>
          </div>

          {/* Key Design Decisions */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#FF6A00] mb-4">
              KEY ARCHITECTURE & DESIGN DECISIONS
            </h3>
            <div className="space-y-3">
              {project.caseStudyDetails.designDecisions.map((decision, i) => (
                <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                  <span className="text-sm text-white/85">{decision}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Core Features */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#FF6A00] mb-4">
              FEATURE HIGHLIGHTS
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.keyFeatures.map((feat, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white/80">
                  • {feat}
                </div>
              ))}
            </div>
          </div>

          {/* Impact Statement */}
          <div className="p-6 rounded-2xl bg-[#FF6A00]/10 border border-[#FF6A00]/30 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#FF6A00] flex items-center justify-center shrink-0">
              <TrendingUp className="w-5 h-5 text-[#151515]" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF6A00] mb-1">
                OUTCOME & IMPACT
              </p>
              <p className="text-sm text-white/90 font-medium">
                {project.caseStudyDetails.impact}
              </p>
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/50 mb-3">
              TECHNOLOGIES & TOOLS USED
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-lg bg-white/10 text-white text-xs font-semibold"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-6 bg-[#151515] border-t border-white/10 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/20 transition-colors"
          >
            CLOSE
          </button>

          <a
            href={project.demoUrl || project.githubUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 rounded-full bg-[#FF6A00] text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-[#E55F00] transition-colors shadow-lg shadow-[#FF6A00]/25"
          >
            <span>VIEW PROJECT REPO / LIVE</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </div>
  );
};
