import React from 'react';
import { ThemeProvider } from '../contexts/ThemeContext';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { WorksSection } from '../components/WorksSection';
import { ContactSection } from '../components/ContactSection';
export function PortfolioPage() {
  return <ThemeProvider>
      <main className="w-full min-h-screen bg-[#fafaf9] dark:bg-[#0f172a] transition-colors duration-300">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <WorksSection />
        <ContactSection />
      </main>
    </ThemeProvider>;
}