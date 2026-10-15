import React from 'react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import { ArrowUpRight, BookOpen, Sparkles } from 'lucide-react';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  return (
    <section
      id="projects"
      className="relative w-full bg-[#F4F0EC] text-[#151515] py-24 sm:py-32 overflow-hidden bg-warm-grid"
    >
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#FF6A00] mb-2 flex items-center justify-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            PORTFOLIO SHOWCASE
          </p>
          <h2 className="font-display font-extrabold text-5xl sm:text-7xl text-[#151515] uppercase tracking-tight">
            Featured Projects
          </h2>
          <p className="max-w-xl mx-auto text-sm sm:text-base text-[#151515]/60 mt-3 font-normal">
            A curated selection of user experience designs, mobile applications, e-commerce storefronts, and creative media productions.
          </p>
        </div>

        {/* Project Cards List */}
        <div className="space-y-16 sm:space-y-24">
          {FEATURED_PROJECTS.map((project, index) => {
            const isReversed = index % 2 !== 0;

            return (
              <div
                key={project.id}
                className="group relative bg-white rounded-3xl sm:rounded-[36px] border border-[#151515]/10 hover:border-[#FF6A00] transition-all duration-500 overflow-hidden shadow-xl hover:shadow-2xl p-6 sm:p-10 lg:p-12"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                  isReversed ? 'lg:flex-row-reverse' : ''
                }`}>
                  
                  {/* Project Screenshot / Media Column */}
                  <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-[#151515]/5 border border-[#151515]/10 group-hover:border-[#FF6A00]/50 transition-colors shadow-lg">
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      
                      {/* Floating Category & Status Badges */}
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#151515]/90 backdrop-blur-md text-[11px] font-bold uppercase tracking-wider text-white">
                          {project.category}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-[#FF6A00] text-white text-[11px] font-extrabold uppercase tracking-wider shadow-md">
                          {project.status}
                        </span>
                      </div>

                      {/* Number Overlay on Image Corner */}
                      <div className="absolute bottom-4 right-4">
                        <span className="font-display font-extrabold text-5xl sm:text-6xl text-white/40 group-hover:text-[#FF6A00] transition-colors drop-shadow-md">
                          {project.number}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Project Details Column */}
                  <div className={`lg:col-span-5 flex flex-col justify-between ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}>
                    <div>
                      {/* Sub-label */}
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs font-mono text-[#FF6A00] font-bold tracking-wider">
                          PROJ_{project.number}
                        </span>
                        <span className="text-[#151515]/30">•</span>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#151515]/60">
                          {project.status}
                        </span>
                      </div>

                      {/* Project Title */}
                      <h3 className="font-display font-extrabold text-3xl sm:text-5xl text-[#151515] group-hover:text-[#FF6A00] transition-colors mb-3 leading-tight uppercase">
                        {project.title}
                      </h3>

                      {/* Tagline */}
                      <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#FF6A00] mb-4">
                        {project.tagline}
                      </p>

                      {/* Description */}
                      <p className="text-sm sm:text-base text-[#151515]/70 leading-relaxed mb-6 font-normal">
                        {project.shortDescription}
                      </p>

                      {/* Technology Tags */}
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-semibold px-3 py-1 rounded-lg bg-[#151515]/5 text-[#151515]/80 border border-[#151515]/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons: VIEW PROJECT & CASE STUDY */}
                    <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-[#151515]/10">
                      <button
                        onClick={() => onSelectProject(project)}
                        className="px-6 py-3 rounded-full bg-[#151515] text-[#F4F0EC] text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-[#FF6A00] transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-[#FF6A00]/25 hover:scale-105 active:scale-95 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>CASE STUDY</span>
                      </button>

                      <a
                        href={project.demoUrl || project.githubUrl || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 rounded-full bg-white text-[#151515] border border-[#151515]/20 text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:border-[#FF6A00] hover:text-[#FF6A00] transition-all duration-200 hover:scale-105"
                      >
                        <span>VIEW PROJECT</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#FF6A00]" />
                      </a>
                    </div>

                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
