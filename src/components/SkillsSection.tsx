import React, { useState } from 'react';
import { SKILLS_DATA } from '../data/portfolioData';
import { Sparkles, PenTool, Flame, Cpu, CheckCircle2 } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'All' | 'Design' | 'Creative' | 'Technology'>('All');

  const filteredGroups = activeTab === 'All'
    ? SKILLS_DATA
    : SKILLS_DATA.filter((group) => group.category === activeTab);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Design':
        return <PenTool className="w-5 h-5 text-[#FF6A00]" />;
      case 'Creative':
        return <Flame className="w-5 h-5 text-[#FF6A00]" />;
      case 'Technology':
      default:
        return <Cpu className="w-5 h-5 text-[#FF6A00]" />;
    }
  };

  return (
    <section
      id="skills"
      className="relative w-full bg-[#F4F0EC] py-24 sm:py-32 overflow-hidden bg-warm-grid"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 border-b border-[#151515]/15 pb-8 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#FF6A00]" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#FF6A00]">
                CAPABILITIES & TOOLSET
              </span>
            </div>
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-[#151515] uppercase tracking-tight">
              SKILLS & DISCIPLINES
            </h2>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-[#151515]/5 border border-[#151515]/10">
            {(['All', 'Design', 'Creative', 'Technology'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  activeTab === tab
                    ? 'bg-[#151515] text-[#F4F0EC] shadow-sm'
                    : 'text-[#151515]/70 hover:text-[#FF6A00] hover:bg-[#151515]/5'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredGroups.map((group) => (
            <div
              key={group.category}
              className="bg-[#151515] text-[#F4F0EC] p-8 sm:p-10 rounded-3xl border border-[#151515] hover:border-[#FF6A00] transition-all duration-300 hover:-translate-y-1.5 shadow-xl flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                      {getCategoryIcon(group.category)}
                    </div>
                    <div>
                      <h3 className="font-display font-extrabold text-2xl text-white tracking-wide uppercase">
                        {group.category}
                      </h3>
                      <span className="text-[11px] font-mono text-[#FF6A00] uppercase tracking-wider">
                        {group.skills.length} COMPETENCIES
                      </span>
                    </div>
                  </div>
                </div>

                {/* Subtitle */}
                <p className="text-xs text-white/60 mb-8 leading-relaxed">
                  {group.description}
                </p>

                {/* Skills List */}
                <div className="space-y-4">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group/item p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#FF6A00]/60 hover:bg-white/[0.08] transition-all duration-200"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#FF6A00] shrink-0" />
                          <h4 className="text-sm font-bold text-white group-hover/item:text-[#FF6A00] transition-colors">
                            {skill.name}
                          </h4>
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-white/70">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-xs text-white/50 mt-1 pl-6">
                        {skill.highlight}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Footer Indicator */}
              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF6A00]" />
                  Verified Hands-On Practice
                </span>
                <span className="font-mono text-[10px]">2026</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
