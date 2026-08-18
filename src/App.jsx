import React, { useState, useEffect } from 'react';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

import CanteenSimulatorModal from './components/CanteenSimulatorModal';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isLightMode, setIsLightMode] = useState(false);
  const [isCanteenDemoOpen, setIsCanteenDemoOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    if (isLightMode) {
      document.documentElement.classList.add('light-theme');
    } else {
      document.documentElement.classList.remove('light-theme');
    }
  }, [isLightMode]);

  return (
    <div className="min-h-screen relative font-sans text-slate-100 light-theme:text-slate-900 selection:bg-cyan-500 selection:text-slate-950">
      {/* Dynamic Neural Canvas Particle Background */}
      <ParticleBackground isLightMode={isLightMode} />

      {/* Main Navbar */}
      <Navbar
        isLightMode={isLightMode}
        setIsLightMode={setIsLightMode}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Hero Section */}
      <Hero
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Experience Section */}
      <Experience />

      {/* Projects Showcase & Interactive Demos */}
      <Projects
        onOpenCanteenDemo={() => setIsCanteenDemoOpen(true)}
      />

      {/* Skills & Technical Matrix */}
      <Skills />

      {/* Education & Achievements */}
      <Education />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />

      {/* Modals & Interactive Playgrounds */}
      <CanteenSimulatorModal
        isOpen={isCanteenDemoOpen}
        onClose={() => setIsCanteenDemoOpen(false)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
