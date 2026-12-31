import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Certificates from './components/Certificates';
import Education from './components/Education';
import Contact from './components/Contact';
import CommandPalette from './components/CommandPalette';
import SectionRail from './components/SectionRail';
import ScreenLoader from './components/ScreenLoader';
import AmbientRefractField from './components/AmbientRefractField';
import VelocityMarquee from './components/VelocityMarquee';
import OpticalCursor from './components/OpticalCursor';
import { PROFILE } from './data/portfolioData';
import SignatureFooter from './components/SignatureFooter';

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let raf = 0;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-obsidian text-pearl selection:bg-optical-blue/30 selection:text-pearl relative">
      {/* Living GLSL Optical Caustics Field behind EVERY glass panel! */}
      <AmbientRefractField />
      <div className="cinema-film-grain" aria-hidden="true" />
      <OpticalCursor />
      <ScreenLoader />

      {/* Optical Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-optical-blue via-pearl to-neural-mint origin-left z-[60] pointer-events-none"
      />

      <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <SectionRail />

      <main className="relative z-10">
        <Hero />

        {/* Transparent so the living GLSL optical caustics refract through every glass card */}
        <div className="relative z-10">
          <VelocityMarquee />
          <Projects />
          <About />
          <Skills />
          <Experience />
          <Certificates />
          <Education />
          <Contact />
        </div>
      </main>

      <SignatureFooter onOpenCommandPalette={() => setPaletteOpen(true)} />
    </div>
  );
}
