import React, { useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Command, Download } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiCodechef } from 'react-icons/si';
import { PROFILE } from '../data/portfolioData';

/**
 * Monumental Architectural Signature Footer
 * - Full-width edge-to-edge giant "GOLLA BHARGAVA TEJA" display wordmark
 * - Interactive pointer-tracked optical spotlight gliding across the letterforms
 * - Clean compact meta bar with quick navigation, palette trigger, and Back to Top
 */
export default function SignatureFooter({ onOpenCommandPalette }) {
  const markRef = useRef(null);

  const handleMove = useCallback((e) => {
    const el = markRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--fx', `${x.toFixed(1)}%`);
    el.style.setProperty('--fy', `${y.toFixed(1)}%`);
  }, []);

  return (
    <footer className="relative z-10 w-full border-t border-white/[0.08] bg-obsidian/92 backdrop-blur-2xl overflow-hidden">
      {/* Subtle top optical hairline */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-optical-blue/45 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-6 pt-12 pb-6">
        {/* Top Meta Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 pb-10 border-b border-white/[0.06] text-xs font-mono text-titanium">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-2 text-pearl font-semibold">
              <span className="w-2 h-2 rounded-full bg-neural-mint shadow-[0_0_10px_rgba(97,220,163,0.9)]" />
              {PROFILE.location}
            </span>
            <span className="hidden sm:inline text-white/20">·</span>
            <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {[
              { href: PROFILE.github, icon: FaGithub, label: 'GitHub' },
              { href: PROFILE.linkedin, icon: FaLinkedin, label: 'LinkedIn' },
              { href: PROFILE.codechef, icon: SiCodechef, label: 'CodeChef' },
              { href: PROFILE.resumeUrl, icon: Download, label: 'Resume', download: true },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  download={item.download || undefined}
                  target={item.download ? undefined : '_blank'}
                  rel={item.download ? undefined : 'noreferrer'}
                  aria-label={item.label}
                  className="p-2 rounded-full bg-white/[0.04] border border-white/10 text-titanium hover:text-pearl hover:border-optical-blue/50 transition-colors"
                >
                  <Icon size={14} />
                </a>
              );
            })}

            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-white/25 hover:text-pearl transition-all"
              >
                <Command size={12} /> K
              </button>
            )}

            <a
              href="#hero"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full glass-liquid text-pearl font-semibold transition-all"
            >
              Top <ArrowUp size={13} />
            </a>
          </div>
        </div>
      </div>

      {/* Monumental Edge-to-Edge Signature Wordmark */}
      <div
        ref={markRef}
        onPointerMove={handleMove}
        style={{ '--fx': '50%', '--fy': '50%' }}
        className="relative w-full px-3 sm:px-6 pt-6 pb-8 sm:pb-10 select-none overflow-hidden"
      >
        <motion.div
          initial={{ y: '32%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative text-center leading-[0.86]"
        >
          {/* Base Sculpted Architectural Wordmark */}
          <div
            aria-label="Golla Bhargava Teja"
            className="font-display font-black uppercase tracking-[-0.045em] text-[clamp(1.65rem,7.8vw,9.2rem)] whitespace-nowrap text-transparent bg-clip-text"
            style={{
              backgroundImage:
                'linear-gradient(180deg, rgba(243,245,248,0.96) 0%, rgba(154,167,184,0.52) 56%, rgba(12,20,38,0.18) 100%)',
            }}
          >
            GOLLA BHARGAVA TEJA
          </div>

          {/* Interactive Pointer-Tracked Optical Spotlight Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 font-display font-black uppercase tracking-[-0.045em] text-[clamp(1.65rem,7.8vw,9.2rem)] whitespace-nowrap text-transparent bg-clip-text"
            style={{
              backgroundImage:
                'radial-gradient(360px circle at var(--fx) var(--fy), rgba(97,220,163,0.95) 0%, rgba(91,164,230,0.85) 35%, transparent 72%)',
            }}
          >
            GOLLA BHARGAVA TEJA
          </div>
        </motion.div>

        <div className="mt-4 flex items-center justify-center gap-3 text-[10px] font-mono uppercase tracking-[0.28em] text-titanium/65">
          <span>AI / ML Engineer</span>
          <span className="w-1 h-1 rounded-full bg-optical-blue/70" />
          <span>Full-Stack Builder</span>
          <span className="hidden sm:inline w-1 h-1 rounded-full bg-neural-mint/70" />
          <span className="hidden sm:inline">Engineering The Invisible</span>
        </div>
      </div>
    </footer>
  );
}
