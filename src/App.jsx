import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certificates from './components/Certificates';
import Education from './components/Education';
import Contact from './components/Contact';
import CommandPalette from './components/CommandPalette';
import SectionRail from './components/SectionRail';
import ScreenLoader from './components/ScreenLoader';
import Cursor from './components/Cursor';
import CinematicBokeh from './components/CinematicBokeh';

function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const auraRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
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
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let raf = 0;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch' || !auraRef.current) return;
      auraRef.current.style.background = `radial-gradient(520px circle at ${e.clientX}px ${e.clientY}px, rgba(97, 220, 163, 0.065), transparent 70%)`;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen text-white font-sans selection:bg-primary/30">
      <ScreenLoader />
      <Cursor />
      <CinematicBokeh />

      {/* Subtle Cursor Ambient Aura */}
      <div ref={auraRef} className="fixed inset-0 z-30 pointer-events-none hidden md:block transition-opacity duration-300" />

      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-secondary to-primary origin-left z-50 pointer-events-none shadow-[0_0_12px_rgba(97,220,163,0.6)]"
      />

      <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <SectionRail />

      <Hero />

      <div className="relative z-10 bg-background/98 border-t border-white/5 shadow-[0_-20px_50px_rgba(0,0,0,0.8)]">
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certificates />
        <Education />
        <Contact />

        <footer className="border-t border-white/5 py-8 px-6 max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-400">
          <p>
            © {new Date().getFullYear()} <span className="text-white font-semibold">Golla Bhargava Teja</span> · Engineered with React, WebGL2 &amp; Motion
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/5 border border-white/10 hover:border-secondary/50 hover:text-secondary transition-all"
            >
              ⌘K Palette
            </button>
            <a
              href="#hero"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-primary/50 hover:text-primary transition-all"
            >
              Back to Top <ArrowUp size={14} />
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
