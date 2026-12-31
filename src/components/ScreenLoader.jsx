import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function ScreenLoader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const seen = sessionStorage.getItem('refract_intro_v2') === '1';
    return !reduced && !seen;
  });

  useEffect(() => {
    if (!visible) return undefined;
    const timer = setTimeout(() => {
      sessionStorage.setItem('refract_intro_v2', '1');
      setVisible(false);
    }, 950);
    return () => clearTimeout(timer);
  }, [visible]);

  const dismiss = () => {
    sessionStorage.setItem('refract_intro_v2', '1');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          onClick={dismiss}
          className="fixed inset-0 z-[200] bg-obsidian flex flex-col items-center justify-center cursor-pointer select-none"
        >
          <div className="relative flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.65, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="w-24 h-24 rounded-full border border-optical-blue/40 shadow-[0_0_50px_rgba(91,164,230,0.22)]"
            />
            <motion.div
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="absolute w-12 h-12 rounded-full border border-neural-mint/50"
            />
            <span className="absolute w-2 h-2 rounded-full bg-pearl shadow-[0_0_14px_rgba(243,245,248,0.9)]" />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-6 font-mono text-[11px] tracking-[0.3em] uppercase text-titanium"
          >
            Golla Bhargava Teja · Studio
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
