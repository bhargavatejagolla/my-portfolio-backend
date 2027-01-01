import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * Cinema-Grade Optical Entry Curtain (Awwwards-style)
 * - Fast ~1.35s choreography (never holds the visitor hostage, instant Skip)
 * - Massive masked editorial wordmark + live 00→100% precision counter
 * - Sweeping optical-blue → neural-mint laser progress bar
 * - Dramatic split-shutter curtain parting to unveil the live Hero!
 */
export default function ScreenLoader() {
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const seen = sessionStorage.getItem('refract_entry_v3') === '1';
    if (reduced || seen) return 'done';
    return 'loading';
  });
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (phase !== 'loading') return undefined;

    const start = performance.now();
    const duration = 1150;
    let raf = 0;

    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      // Crisp ease-out-quart feel
      const eased = 1 - Math.pow(1 - p, 3);
      setPct(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setPhase('opening'), 140);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'opening') return undefined;
    const t = setTimeout(() => {
      sessionStorage.setItem('refract_entry_v3', '1');
      setPhase('done');
    }, 780);
    return () => clearTimeout(t);
  }, [phase]);

  const skip = () => {
    sessionStorage.setItem('refract_entry_v3', '1');
    setPhase('done');
  };

  if (phase === 'done') return null;

  const isOpening = phase === 'opening';

  return (
    <div
      onClick={skip}
      role="presentation"
      className="fixed inset-0 z-[200] select-none cursor-pointer overflow-hidden pointer-events-auto"
    >
      {/* Top & Bottom Precision Split-Shutter Curtains */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isOpening ? '-100%' : '0%' }}
        transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#04060b] border-b border-white/[0.06]"
      />
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isOpening ? '100%' : '0%' }}
        transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#04060b] border-t border-white/[0.06]"
      />

      {/* Subtle Ambient Radial Glow */}
      <motion.div
        animate={{ opacity: isOpening ? 0 : 1 }}
        transition={{ duration: 0.28 }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_52%_42%_at_50%_50%,rgba(91,164,230,0.14),transparent_72%)] pointer-events-none"
      />

      {/* Center Editorial Reveal + Live Laser Progress */}
      <AnimatePresence>
        {!isOpening && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
          >
            {/* Top Micro Telemetry */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-3 mb-5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-titanium"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-neural-mint shadow-[0_0_10px_rgba(97,220,163,0.95)]" />
              <span>AI / ML &amp; Full-Stack Studio</span>
              <span className="hidden sm:inline text-white/25">·</span>
              <span className="hidden sm:inline text-pearl/80 tabular-nums">
                {String(pct).padStart(2, '0')}%
              </span>
            </motion.div>

            {/* Monumental Masked Wordmark */}
            <div className="overflow-hidden py-1">
              <motion.h1
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-black uppercase tracking-[-0.04em] text-4xl sm:text-6xl lg:text-7xl leading-none text-transparent bg-clip-text"
                style={{
                  backgroundImage:
                    'linear-gradient(105deg, #f3f5f8 0%, #8bc4ff 42%, #f3f5f8 68%, #61dca3 100%)',
                }}
              >
                Bhargava Teja
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="editorial-italic text-lg sm:text-xl text-pearl/65 mt-2 mb-10"
            >
              Engineering the invisible. Making intelligence visible.
            </motion.p>

            {/* Precision Optical Laser Progress Line */}
            <div className="w-full max-w-md h-[2px] bg-white/[0.08] rounded-full overflow-hidden relative">
              <div
                style={{ width: `${pct}%` }}
                className="h-full bg-gradient-to-r from-optical-blue via-pearl to-neural-mint shadow-[0_0_18px_rgba(91,164,230,0.9)] transition-[width] duration-75"
              />
            </div>

            <div className="w-full max-w-md flex items-center justify-between mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-titanium/70">
              <span>Initializing Optics</span>
              <span className="text-pearl font-bold tabular-nums">{pct}%</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instant Skip Hint */}
      {!isOpening && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            skip();
          }}
          className="absolute bottom-7 right-7 z-10 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-[10px] font-mono uppercase tracking-[0.18em] text-titanium hover:text-pearl hover:border-white/25 transition-colors"
        >
          Skip →
        </button>
      )}
    </div>
  );
}
