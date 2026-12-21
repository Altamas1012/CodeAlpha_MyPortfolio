import React from 'react';
import Navbar from './components/Navbar';
import { GlobalAmbientBackground } from './components/AnimatedBackground';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import AboutStats from './components/AboutStats';
import ExperienceTimeline from './components/ExperienceTimeline';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0f] text-gray-100 overflow-x-clip">
      {/* Global floating neon purple dot background matching reference */}
      <GlobalAmbientBackground />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <TechMarquee />
          <AboutStats />
          <ExperienceTimeline />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
