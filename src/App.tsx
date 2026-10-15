import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { WorkProcess } from './components/WorkProcess';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import type { Project } from './data/portfolioData';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [preselectedService, setPreselectedService] = useState<string>('');

  // Scrollspy to accurately update active section for navigation highlight
  useEffect(() => {
    const sections = ['home', 'about', 'services', 'projects', 'skills', 'process', 'contact'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 240;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
  };

  return (
    <div className="min-h-screen bg-[#F4F0EC] text-[#151515] font-body selection:bg-[#FF6A00] selection:text-white relative antialiased">
      
      {/* Sticky Editorial Navbar */}
      <Navbar 
        activeSection={activeSection}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Main Portfolio Sections */}
      <main>
        {/* Hero Section (Section 4) */}
        <Hero />

        {/* About Me Section (Section 5) */}
        <AboutSection onOpenResume={() => setIsResumeOpen(true)} />

        {/* Services Section (Section 6) */}
        <ServicesSection onSelectServiceForQuote={handleSelectServiceForQuote} />

        {/* Featured Projects (Section 7) */}
        <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />

        {/* Skills Section (Section 8) */}
        <SkillsSection />

        {/* Work Process (Section 9) */}
        <WorkProcess />

        {/* Contact Section (Section 10) */}
        <ContactSection preselectedService={preselectedService} />
      </main>

      {/* Footer (Section 11) */}
      <Footer />

      {/* Interactive Case Study Modal */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />

      {/* Interactive CV Modal */}
      <ResumeModal 
        isOpen={isResumeOpen} 
        onClose={() => setIsResumeOpen(false)} 
      />

    </div>
  );
};

export default App;
