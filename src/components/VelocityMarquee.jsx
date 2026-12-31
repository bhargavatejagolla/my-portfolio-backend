import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
} from 'framer-motion';

const TRACK_ITEMS = [
  'YOLOv8 Computer Vision',
  'FastAPI Pipelines',
  'PostGIS Spatial AI',
  'Gemini AI Triage',
  'x402 Micropayments',
  'Algorand Settlement',
  'LLM Architecture',
  'Three.js & GLSL',
  'React & Next.js',
  '58+ Open-Source Repos',
];

/**
 * Scroll-Velocity Reactive Editorial Marquee
 * - Drifts endlessly at a serene cinema pace
 * - Accelerates and subtly tilts in response to your actual scroll velocity!
 */
export default function VelocityMarquee({ className = '' }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 320 });
  const velocityFactor = useTransform(smoothVelocity, [-1800, 0, 1800], [-3.5, 0, 3.5]);
  const skewX = useTransform(smoothVelocity, [-1800, 0, 1800], [-4, 0, 4]);

  const directionRef = useRef(1);

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000;
    const vf = velocityFactor.get();
    if (vf < -0.1) directionRef.current = -1;
    else if (vf > 0.1) directionRef.current = 1;

    const moveBy = directionRef.current * (1.8 + Math.abs(vf) * 2.2) * dt;
    let next = baseX.get() - moveBy;
    if (next <= -50) next += 50;
    if (next >= 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  const row = [...TRACK_ITEMS, ...TRACK_ITEMS];

  return (
    <div
      className={`relative z-20 w-full overflow-hidden py-4 border-y border-white/[0.07] bg-obsidian select-none ${className}`}
      aria-hidden="true"
    >
      {/* Moving subtle optical light glint along top hairline */}
      <motion.div
        animate={{ x: ['-100%', '200%'] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-0 left-0 w-1/3 h-px bg-gradient-to-r from-transparent via-optical-blue/70 to-transparent"
      />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-[#04060b] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-[#04060b] to-transparent" />

      <motion.div
        style={{ x, skewX }}
        className="flex w-max items-center gap-10 will-change-transform"
      >
        {row.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-10 flex-shrink-0">
            <span className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-pearl/70 whitespace-nowrap">
              {label}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-optical-blue to-neural-mint opacity-80" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
