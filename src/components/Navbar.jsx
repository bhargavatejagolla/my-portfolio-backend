import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Download, Menu, X } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'hero', label: 'Studio' },
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onOpenCommandPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const els = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(Boolean);
    if (!els.length) return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best?.target?.id) setActiveId(best.target.id);
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.05, 0.25, 0.5] }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <nav
          className={`pointer-events-auto max-w-6xl mx-auto flex items-center justify-between gap-4 px-4 sm:px-5 py-2.5 rounded-full transition-all duration-300 ${
            scrolled
              ? 'glass-smoked shadow-[0_18px_45px_-12px_rgba(0,0,0,0.8)]'
              : 'bg-obsidian/45 backdrop-blur-md border border-white/[0.06]'
          }`}
        >
          {/* Brand Wordmark */}
          <a href="#hero" className="flex items-center gap-2.5 group flex-shrink-0">
            <span className="w-2 h-2 rounded-full bg-neural-mint shadow-[0_0_12px_rgba(97,220,163,0.9)] group-hover:scale-125 transition-transform" />
            <span className="font-display font-bold tracking-tight text-pearl text-sm sm:text-base">
              Bhargava<span className="text-titanium font-normal">.dev</span>
            </span>
          </a>

          {/* Desktop Smoked Glass Pill Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    active ? 'text-pearl' : 'text-titanium hover:text-pearl'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/[0.1] border border-white/[0.14]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open command palette"
                className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-titanium hover:text-pearl hover:border-white/25 transition-colors"
              >
                <Command size={11} />K
              </button>
            )}

            <a
              href={PROFILE.resumeUrl}
              download
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold glass-liquid text-pearl"
            >
              <Download size={13} /> Resume
            </a>

            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((o) => !o)}
              className="lg:hidden p-2 rounded-full bg-white/[0.05] border border-white/10 text-pearl"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 left-4 right-4 z-40 glass-smoked rounded-3xl p-6 flex flex-col gap-3 lg:hidden"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-base font-medium transition-colors ${
                  activeId === item.id
                    ? 'bg-white/10 text-pearl'
                    : 'text-titanium hover:text-pearl hover:bg-white/5'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="h-px bg-white/10 my-2" />
            <div className="flex items-center justify-between">
              <div className="flex gap-3">
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-white/5 text-pearl">
                  <FaGithub size={18} />
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-white/5 text-pearl">
                  <FaLinkedin size={18} />
                </a>
              </div>
              <a
                href={PROFILE.resumeUrl}
                download
                className="glass-liquid inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-pearl"
              >
                <Download size={14} /> Resume PDF
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
