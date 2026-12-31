import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const STATES = [
  { id: 'center', src: '/character/real-center.png', label: 'Looking at you' },
  { id: 'left', src: '/character/real-left.png', label: 'Looking left' },
  { id: 'right', src: '/character/real-right.png', label: 'Looking right' },
  { id: 'down', src: '/character/real-down.png', label: 'Looking down' },
  { id: 'think', src: '/character/real-think.png', label: 'Curious' },
  { id: 'smile', src: '/character/real-smile.png', label: 'Say hello!' },
];

/**
 * Photorealistic Living Digital Twin Engine (Animated Cinema Edition)
 * - 6 hair-safe pixel-aligned studio portraits matching Golla Bhargava Teja's real face
 * - Auto-greeting welcome choreography on first load (left -> smile -> live tracking!)
 * - Silky 2D cursor-tracking gaze (left / right / down / think-up-left / center)
 * - Smooth spring head/torso parallax, living breathing, dynamic studio rim light sweep,
 *   and micro-scale focus transitions between expressions!
 */
export default function LivingCharacter({
  activeState = 'center',
  pointerRef,
  onManualState,
}) {
  const [loadedMap, setLoadedMap] = useState({});
  const [introMood, setIntroMood] = useState(null);
  const [motionState, setMotionState] = useState({
    rx: 0,
    ry: 0,
    tx: 0,
    ty: 0,
    lx: 50,
    ly: 35,
    vel: 0,
  });

  // Alive welcome greeting choreography on initial Hero arrival
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const t1 = setTimeout(() => setIntroMood('left'), 550);
    const t2 = setTimeout(() => setIntroMood('smile'), 1350);
    const t3 = setTimeout(() => setIntroMood(null), 2450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  // Cancel intro greeting immediately when visitor actively moves pointer
  useEffect(() => {
    const onMove = () => setIntroMood(null);
    window.addEventListener('pointermove', onMove, { once: true, passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    let raf = 0;
    const smooth = { x: 0, y: 0 };

    const tick = () => {
      const targetX = pointerRef?.current?.x ?? 0;
      const targetY = pointerRef?.current?.y ?? 0;
      const dx = targetX - smooth.x;
      const dy = targetY - smooth.y;
      smooth.x += dx * 0.095;
      smooth.y += dy * 0.095;
      const vel = Math.min(1, Math.hypot(dx, dy) * 8);

      setMotionState({
        rx: -smooth.y * 6.2,
        ry: smooth.x * 8.5,
        tx: smooth.x * 13,
        ty: smooth.y * 7,
        lx: 50 + smooth.x * 32,
        ly: 34 - smooth.y * 24,
        vel,
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [pointerRef]);

  const requestedState = introMood || activeState;
  const effectiveState = loadedMap[requestedState] ? requestedState : 'center';
  const currentLabel =
    STATES.find((s) => s.id === effectiveState)?.label || 'Looking at you';

  return (
    <div className="relative flex flex-col items-center justify-center select-none w-full">
      {/* Dynamic cursor-tracked optical rim light halo behind shoulders */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle at ${motionState.lx.toFixed(1)}% ${motionState.ly.toFixed(1)}%, rgba(91,164,230,${(0.3 + motionState.vel * 0.16).toFixed(2)}), rgba(19,32,59,0.22) 45%, transparent 72%)`,
        }}
        className="pointer-events-none absolute w-[88%] aspect-square rounded-full blur-2xl"
      />
      {/* Reaction mood glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute w-[68%] aspect-square rounded-full transition-opacity duration-500 blur-3xl ${
          effectiveState === 'smile'
            ? 'bg-[radial-gradient(circle,rgba(97,220,163,0.26),transparent_68%)] opacity-100'
            : effectiveState === 'think'
              ? 'bg-[radial-gradient(circle,rgba(91,164,230,0.32),transparent_68%)] opacity-100'
              : 'opacity-0'
        }`}
      />

      {/* 3D Perspective Living Studio Stage */}
      <div
        className="relative w-full max-w-[270px] sm:max-w-[370px] lg:max-w-[500px] aspect-[3/4]"
        style={{ perspective: '1150px' }}
      >
        <motion.div
          animate={{
            y: [0, -7, 0],
            rotateZ: [-0.35, 0.35, -0.35],
            scale: [1, 1.008, 1],
          }}
          transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transform: `translate3d(${motionState.tx}px, ${motionState.ty}px, 0) rotateX(${motionState.rx}deg) rotateY(${motionState.ry}deg)`,
          }}
          className="relative w-full h-full will-change-transform"
        >
          <div className="relative w-full h-full">
            {STATES.map((state) => {
              const isVisible = state.id === effectiveState;
              return (
                <img
                  key={state.id}
                  src={state.src}
                  alt={
                    isVisible
                      ? `Photorealistic studio portrait of Golla Bhargava Teja — ${state.label}`
                      : ''
                  }
                  aria-hidden={!isVisible}
                  loading="eager"
                  decoding="async"
                  onLoad={() =>
                    setLoadedMap((prev) =>
                      prev[state.id] ? prev : { ...prev, [state.id]: true }
                    )
                  }
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'scale(1)' : 'scale(1.016)',
                    transition:
                      'opacity 260ms cubic-bezier(0.22, 1, 0.36, 1), transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none drop-shadow-[0_26px_54px_rgba(0,0,0,0.72)]"
                  draggable={false}
                />
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Sleek Smoked-Glass Live Gaze Telemetry & Quick Interactive Switcher */}
      <div className="relative z-20 -mt-3 flex flex-wrap items-center justify-center gap-1.5 px-3 py-1.5 rounded-full glass-smoked">
        <span className="inline-flex items-center gap-1.5 pr-2 border-r border-white/10 text-[10px] font-mono text-pearl/90 uppercase tracking-[0.12em]">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              effectiveState === 'smile'
                ? 'bg-neural-mint shadow-[0_0_8px_rgba(97,220,163,0.9)]'
                : 'bg-optical-blue shadow-[0_0_8px_rgba(91,164,230,0.9)]'
            }`}
          />
          {currentLabel}
        </span>
        {[
          { id: 'center', title: 'Center' },
          { id: 'left', title: 'Left' },
          { id: 'right', title: 'Right' },
          { id: 'think', title: 'Curious' },
          { id: 'smile', title: 'Smile' },
        ].map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => {
              setIntroMood(null);
              onManualState?.(btn.id);
            }}
            className={`px-2 py-0.5 rounded-full text-[10px] font-mono transition-colors ${
              effectiveState === btn.id
                ? 'bg-white/15 text-pearl'
                : 'text-titanium hover:text-pearl'
            }`}
          >
            {btn.title}
          </button>
        ))}
      </div>
    </div>
  );
}
