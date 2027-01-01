import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const STATES = [
  { id: 'center', src: '/character/real-center.png', label: 'Looking at you' },
  { id: 'blink', src: '/character/real-blink.png', label: 'Live' },
  { id: 'wave', src: '/character/real-wave.png', label: 'Hey there!' },
  { id: 'left', src: '/character/real-left.png', label: 'Looking left' },
  { id: 'right', src: '/character/real-right.png', label: 'Looking right' },
  { id: 'up', src: '/character/real-up.png', label: 'Looking up' },
  { id: 'down', src: '/character/real-down.png', label: 'Looking down' },
  { id: 'think', src: '/character/real-think.png', label: 'Curious' },
  { id: 'smile', src: '/character/real-smile.png', label: 'Say hello!' },
];

/**
 * Lifelike 9-Pose Photorealistic Face & Body Animation Engine
 * - Real natural closed-eyelid human blinking at organic irregular intervals
 * - Friendly open-hand greeting wave on arrival & on click/tap
 * - Full 2D cursor gaze tracking (left / right / up / down / curious / smile / center)
 * - Continuous subtle breathing, shoulder weight shift & cursor-synced rim lighting
 */
export default function LivingCharacter({
  activeState = 'center',
  pointerRef,
  onManualState,
}) {
  const [loadedMap, setLoadedMap] = useState({});
  const [introMood, setIntroMood] = useState('wave');
  const [isBlinking, setIsBlinking] = useState(false);
  const [wavePulse, setWavePulse] = useState(false);
  const [motionState, setMotionState] = useState({
    rx: 0,
    ry: 0,
    tx: 0,
    ty: 0,
    lx: 50,
    ly: 35,
    vel: 0,
  });

  // 1. Alive welcome body greeting choreography on arrival
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setIntroMood(null);
      return undefined;
    }

    const t1 = setTimeout(() => setIntroMood('smile'), 1450);
    const t2 = setTimeout(() => setIntroMood('left'), 2150);
    const t3 = setTimeout(() => setIntroMood(null), 2950);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  // 2. Realistic irregular human eye-blink loop (only when facing center)
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    let timer;
    let unblink;
    const scheduleBlink = () => {
      const waitMs = 2800 + Math.random() * 3200;
      timer = setTimeout(() => {
        setIsBlinking(true);
        unblink = setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 145);
      }, waitMs);
    };
    scheduleBlink();
    return () => {
      clearTimeout(timer);
      clearTimeout(unblink);
    };
  }, []);

  // 3. Cancel intro gracefully when visitor moves pointer toward controls
  useEffect(() => {
    const onMove = () => setIntroMood((curr) => (curr === 'wave' ? curr : null));
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // 4. Smooth spring 2.5D head/body parallax + dynamic rim light sweep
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
        rx: -smooth.y * 6.0,
        ry: smooth.x * 8.2,
        tx: smooth.x * 12,
        ty: smooth.y * 6,
        lx: 50 + smooth.x * 32,
        ly: 34 - smooth.y * 24,
        vel,
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [pointerRef]);

  const baseRequested = wavePulse ? 'wave' : introMood || activeState;
  const shouldBlink = isBlinking && baseRequested === 'center' && loadedMap.blink;
  const requestedState = shouldBlink ? 'blink' : baseRequested;
  const effectiveState = loadedMap[requestedState] ? requestedState : 'center';

  const currentLabel =
    effectiveState === 'blink'
      ? 'Looking at you'
      : STATES.find((s) => s.id === effectiveState)?.label || 'Looking at you';

  const triggerWave = () => {
    setIntroMood(null);
    setWavePulse(true);
    setTimeout(() => setWavePulse(false), 1600);
  };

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
          effectiveState === 'smile' || effectiveState === 'wave'
            ? 'bg-[radial-gradient(circle,rgba(97,220,163,0.26),transparent_68%)] opacity-100'
            : effectiveState === 'think'
              ? 'bg-[radial-gradient(circle,rgba(91,164,230,0.32),transparent_68%)] opacity-100'
              : 'opacity-0'
        }`}
      />

      {/* 3D Perspective Living Studio Stage (Click portrait to wave hello!) */}
      <div
        onClick={triggerWave}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerWave();
          }
        }}
        aria-label="Click to make Bhargava wave hello"
        className="relative w-full max-w-[270px] sm:max-w-[370px] lg:max-w-[500px] aspect-[3/4] cursor-pointer focus:outline-none"
        style={{ perspective: '1150px' }}
      >
        <motion.div
          animate={
            effectiveState === 'wave'
              ? { y: [0, -8, -4, -7, 0], rotateZ: [0, 1.4, -1.2, 1.2, 0], scale: [1, 1.014, 1.01, 1.014, 1] }
              : { y: [0, -6, 0], rotateZ: [-0.4, 0.4, -0.4], scale: [1, 1.01, 1] }
          }
          transition={
            effectiveState === 'wave'
              ? { duration: 1.5, ease: 'easeInOut' }
              : { duration: 5.8, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{
            transform: `translate3d(${motionState.tx}px, ${motionState.ty}px, 0) rotateX(${motionState.rx}deg) rotateY(${motionState.ry}deg)`,
          }}
          className="relative w-full h-full will-change-transform"
        >
          <div className="relative w-full h-full">
            {STATES.map((state) => {
              const isVisible = state.id === effectiveState;
              const isInstant = state.id === 'blink' || effectiveState === 'blink';
              return (
                <img
                  key={state.id}
                  src={state.src}
                  alt={
                    isVisible
                      ? `Photorealistic studio portrait of Golla Bhargava Teja — ${currentLabel}`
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
                    transform: isVisible || isInstant ? 'scale(1)' : 'scale(1.014)',
                    transition: isInstant
                      ? 'opacity 60ms linear'
                      : 'opacity 240ms cubic-bezier(0.22, 1, 0.36, 1), transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none drop-shadow-[0_26px_54px_rgba(0,0,0,0.72)]"
                  draggable={false}
                />
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Sleek Smoked-Glass Live Gaze Telemetry & Quick Interactive Controls */}
      <div className="relative z-20 -mt-3 flex flex-wrap items-center justify-center gap-1.5 px-3 py-1.5 rounded-full glass-smoked">
        <span className="inline-flex items-center gap-1.5 pr-2 border-r border-white/10 text-[10px] font-mono text-pearl/90 uppercase tracking-[0.12em]">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              effectiveState === 'smile' || effectiveState === 'wave'
                ? 'bg-neural-mint shadow-[0_0_8px_rgba(97,220,163,0.9)]'
                : 'bg-optical-blue shadow-[0_0_8px_rgba(91,164,230,0.9)]'
            }`}
          />
          {currentLabel}
        </span>
        {[
          { id: 'wave', title: 'Wave', action: triggerWave },
          { id: 'center', title: 'Center' },
          { id: 'left', title: 'Left' },
          { id: 'right', title: 'Right' },
          { id: 'up', title: 'Up' },
          { id: 'smile', title: 'Smile' },
        ].map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => {
              if (btn.action) {
                btn.action();
              } else {
                setIntroMood(null);
                setWavePulse(false);
                onManualState?.(btn.id);
              }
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
