import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ChevronDown, Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiCodechef } from 'react-icons/si';
import { PROFILE } from '../data/portfolioData';
import OpticalStudioCanvas from './OpticalStudioCanvas';
import LivingCharacter from './LivingCharacter';
import MagneticWrap from './MagneticWrap';

function HeroClock() {
  const [label, setLabel] = useState('');
  useEffect(() => {
    const update = () => {
      try {
        setLabel(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }).format(new Date())
        );
      } catch {
        setLabel('');
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);
  return label ? <span className="tabular-nums text-titanium">{label} IST</span> : null;
}

export default function Hero() {
  const sectionRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const idleTimerRef = useRef(null);
  const gazeDebounceRef = useRef(null);
  const pendingGazeRef = useRef('center');

  const [hoverMood, setHoverMood] = useState(null);
  const [gazeMood, setGazeMood] = useState('center');
  const [manualMood, setManualMood] = useState(null);

  useEffect(() => {
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      pointerRef.current = { x: nx, y: ny };

      setManualMood(null);

      // True 2D cursor gaze tracking with generous deadzone + debounce (eliminates jitter thrashing!)
      const cx = window.innerWidth >= 1024 ? 0.42 : 0;
      const cy = 0.05;
      const dx = nx - cx;
      const dy = ny - cy;

      let next = 'center';
      if (Math.abs(dx) < 0.2 && Math.abs(dy) < 0.24) {
        next = 'center';
      } else if (dy > 0.36 && dx > -0.15) {
        next = 'up';
      } else if (dy > 0.36 && dx <= -0.15) {
        next = 'think';
      } else if (dy < -0.36 && Math.abs(dx) < 0.48) {
        next = 'down';
      } else if (dx < 0) {
        next = 'left';
      } else {
        next = 'right';
      }

      if (next !== pendingGazeRef.current) {
        pendingGazeRef.current = next;
        clearTimeout(gazeDebounceRef.current);
        gazeDebounceRef.current = setTimeout(() => {
          setGazeMood(next);
        }, 95);
      }

      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => {
        pendingGazeRef.current = 'center';
        setGazeMood('center');
      }, 4200);
    };

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1)));
      scrollProgressRef.current = progress;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      clearTimeout(idleTimerRef.current);
      clearTimeout(gazeDebounceRef.current);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const characterState = manualMood || hoverMood || gazeMood;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative isolate min-h-[92vh] lg:min-h-screen w-full flex flex-col justify-center overflow-hidden bg-obsidian pt-24 pb-12 sm:pb-16 px-5 sm:px-6 z-20"
    >
      {/* Environmental Obsidian → Midnight Navy Studio Light (seamless fade into global dark field!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_56%_56%_at_72%_46%,rgba(19,32,59,0.58),rgba(4,6,11,0.0)_74%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 optical-grain opacity-45" />

      {/* Genuine Three.js + GLSL Refractive Optical Rings & Prisms */}
      <OpticalStudioCanvas
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        className="absolute inset-0 z-0"
      />

      {/* Main Editorial Grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto xl:pr-10 grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-8 items-center">
        {/* Left Editorial Column (headline & CTAs FIRST on mobile so primary value is above the fold!) */}
        <div className="text-left min-w-0 order-1">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-smoked text-[11px] font-mono mb-7"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neural-mint opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neural-mint" />
            </span>
            <span className="text-pearl/90">{PROFILE.badge}</span>
            <span className="hidden sm:inline text-white/20">·</span>
            <span className="hidden sm:inline">
              <HeroClock />
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-optical-blue mb-4"
          >
            {PROFILE.name} — Portfolio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-extrabold text-pearl text-[2.35rem] sm:text-6xl xl:text-[4.85rem] leading-[1.0] tracking-[-0.04em] mb-4 sm:mb-6"
          >
            Engineering
            <br />
            the invisible.
            <br />
            <span className="editorial-italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-optical-blue via-pearl to-neural-mint">
              Making intelligence visible.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-titanium text-base sm:text-lg leading-relaxed max-w-xl mb-9 font-light"
          >
            AI/ML Engineer &amp; Full-Stack Developer building computer vision pipelines, autonomous agent networks, geospatial AI systems, and expressive interactive interfaces.
          </motion.p>

          {/* Interactive CTAs (wired to character reaction engine + magnetic physics!) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3.5 mb-9"
          >
            <MagneticWrap strength={0.22}>
              <a
                href="#projects"
                onPointerEnter={() => setHoverMood('think')}
                onPointerLeave={() => setHoverMood(null)}
                onFocus={() => setHoverMood('think')}
                onBlur={() => setHoverMood(null)}
                className="glass-liquid inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-pearl"
              >
                Explore Work <ArrowDownRight size={16} />
              </a>
            </MagneticWrap>

            <MagneticWrap strength={0.22}>
              <a
                href="#contact"
                onPointerEnter={() => setHoverMood('smile')}
                onPointerLeave={() => setHoverMood(null)}
                onFocus={() => setHoverMood('smile')}
                onBlur={() => setHoverMood(null)}
                className="glass-smoked inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-pearl hover:border-neural-mint/50 transition-colors"
              >
                Contact Me
              </a>
            </MagneticWrap>

            <MagneticWrap strength={0.18}>
              <a
                href={PROFILE.resumeUrl}
                download
                onPointerEnter={() => setHoverMood('left')}
                onPointerLeave={() => setHoverMood(null)}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm font-medium text-titanium hover:text-pearl transition-colors"
              >
                <Download size={15} /> Resume
              </a>
            </MagneticWrap>
          </motion.div>

          {/* Minimal Proof Line + Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-5"
          >
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-titanium">
              <span>
                <strong className="text-pearl font-semibold">58+</strong> GitHub Repos
              </span>
              <span>
                <strong className="text-pearl font-semibold">8.86</strong> CGPA
              </span>
              <span>
                <strong className="text-neural-mint font-semibold">2nd Runner-Up</strong> T-Hub AI Hackathon
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              {[
                { href: PROFILE.github, label: 'GitHub', icon: FaGithub },
                { href: PROFILE.linkedin, label: 'LinkedIn', icon: FaLinkedin },
                { href: PROFILE.codechef, label: 'CodeChef', icon: SiCodechef },
                { href: `mailto:${PROFILE.email}`, label: 'Email', icon: Mail },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.label === 'Email' ? undefined : '_blank'}
                    rel={item.label === 'Email' ? undefined : 'noreferrer'}
                    aria-label={item.label}
                    onPointerEnter={() => setHoverMood('smile')}
                    onPointerLeave={() => setHoverMood(null)}
                    className="p-2.5 rounded-full glass-smoked text-titanium hover:text-pearl hover:border-optical-blue/50 transition-all"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Right Living Character Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex items-center justify-center"
        >
          <LivingCharacter
            activeState={characterState}
            pointerRef={pointerRef}
            onManualState={(id) => {
              setManualMood(id);
              clearTimeout(idleTimerRef.current);
              idleTimerRef.current = setTimeout(() => setManualMood(null), 5000);
            }}
          />
        </motion.div>
      </div>

      {/* Subtle Scroll Cue */}
      <motion.a
        href="#projects"
        aria-label="Scroll to interactive project worlds"
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
        className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1 text-[10px] font-mono uppercase tracking-[0.2em] text-titanium/70 hover:text-pearl transition-colors"
      >
        <span>Scroll to refract</span>
        <ChevronDown size={16} />
      </motion.a>

      {/* Subtle seamless dissolve (no opaque black wall!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 z-[5] bg-gradient-to-t from-[#04060b]/80 to-transparent"
      />
    </section>
  );
}
