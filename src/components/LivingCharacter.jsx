import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const STATES = [
  { id: 'center', src: '/character/real-center.png', label: 'Looking at you' },
  { id: 'blink', src: '/character/real-blink.png', label: 'Looking at you' },
  { id: 'wave', src: '/character/real-wave.png', label: 'Hey there!' },
  { id: 'left', src: '/character/real-left.png', label: 'Looking left' },
  { id: 'right', src: '/character/real-right.png', label: 'Looking right' },
  { id: 'up', src: '/character/real-up.png', label: 'Looking up' },
  { id: 'down', src: '/character/real-down.png', label: 'Looking down' },
  { id: 'think', src: '/character/real-think.png', label: 'Curious' },
  { id: 'smile', src: '/character/real-smile.png', label: 'Say hello!' },
];

/**
 * Zero-Flicker Photorealistic Living Portrait Engine
 * - Uses an ALWAYS-SOLID previous-pose backing layer + incoming-pose fade-in on top,
 *   making mid-transition ghosting/disappearing mathematically IMPOSSIBLE!
 * - Pre-decodes every pose into GPU memory via img.decode() on mount (zero blank flash).
 * - Smooth organic human eye blinking, arrival wave greeting, click-to-wave,
 *   living chest breathing, and cursor-synced rim lighting.
 */
export default function LivingCharacter({
  activeState = 'center',
  pointerRef,
  onManualState,
}) {
  const [ready, setReady] = useState(false);
  const [introMood, setIntroMood] = useState('wave');
  const [isBlinking, setIsBlinking] = useState(false);
  const [wavePulse, setWavePulse] = useState(false);

  // Two-slot solid stack: baseState stays 100% opaque while topState smoothly settles on top!
  const [layerStack, setLayerStack] = useState({ base: 'center', top: 'center', key: 0 });
  const prevTargetRef = useRef('center');
  const settleTimerRef = useRef(null);

  const [motionState, setMotionState] = useState({
    rx: 0,
    ry: 0,
    tx: 0,
    ty: 0,
    lx: 50,
    ly: 35,
  });

  // 1. Pre-load & GPU-decode all 9 PNGs immediately so pose swaps never flash blank!
  useEffect(() => {
    let mounted = true;
    const promises = STATES.map((s) => {
      const img = new Image();
      img.src = s.src;
      return img.decode ? img.decode().catch(() => {}) : Promise.resolve();
    });
    Promise.all(promises).then(() => {
      if (mounted) setReady(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // 2. Arrival wave greeting choreography (after loader finishes)
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setIntroMood(null);
      return undefined;
    }
    const t1 = setTimeout(() => setIntroMood('smile'), 2700);
    const t2 = setTimeout(() => setIntroMood(null), 3600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // 3. Natural periodic human eye-blink (only when resting cleanly at center)
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    let timer;
    let unblink;
    const scheduleBlink = () => {
      const waitMs = 3200 + Math.random() * 3400;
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

  // 4. Smooth spring 2.5D head/torso parallax + cursor-synced optical rim light
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    let raf = 0;
    const smooth = { x: 0, y: 0 };
    const tick = () => {
      const targetX = pointerRef?.current?.x ?? 0;
      const targetY = pointerRef?.current?.y ?? 0;
      smooth.x += (targetX - smooth.x) * 0.08;
      smooth.y += (targetY - smooth.y) * 0.08;
      setMotionState({
        rx: -smooth.y * 4.5,
        ry: smooth.x * 6.5,
        tx: smooth.x * 10,
        ty: smooth.y * 5,
        lx: 50 + smooth.x * 28,
        ly: 34 - smooth.y * 22,
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [pointerRef]);

  const baseRequested = wavePulse ? 'wave' : introMood || activeState;
  const shouldBlink = isBlinking && baseRequested === 'center' && ready;
  const targetState = shouldBlink ? 'blink' : baseRequested;

  // Promote new target onto solid top layer without EVER dipping total opacity below 100%!
  useEffect(() => {
    if (targetState === prevTargetRef.current) return;
    const previous = prevTargetRef.current;
    prevTargetRef.current = targetState;

    // Never leave old pose as "blink" underneath something else
    const safeBase = previous === 'blink' ? 'center' : previous;
    setLayerStack((prev) => ({ base: safeBase, top: targetState, key: prev.key + 1 }));

    clearTimeout(settleTimerRef.current);
    settleTimerRef.current = setTimeout(() => {
      setLayerStack((prev) => ({ ...prev, base: targetState }));
    }, targetState === 'blink' ? 80 : 180);

    return () => clearTimeout(settleTimerRef.current);
  }, [targetState]);

  const getSrc = (id) => STATES.find((s) => s.id === id)?.src || STATES[0].src;
  const currentLabel =
    targetState === 'blink'
      ? 'Looking at you'
      : STATES.find((s) => s.id === targetState)?.label || 'Looking at you';

  const triggerWave = () => {
    setIntroMood(null);
    setWavePulse(true);
    setTimeout(() => setWavePulse(false), 1650);
  };

  const isWave = targetState === 'wave';

  return (
    <div className="relative flex flex-col items-center justify-center select-none w-full">
      {/* Dynamic cursor-tracked optical rim light halo behind shoulders */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle at ${motionState.lx.toFixed(1)}% ${motionState.ly.toFixed(1)}%, rgba(91,164,230,0.28), rgba(19,32,59,0.22) 45%, transparent 72%)`,
        }}
        className="pointer-events-none absolute w-[88%] aspect-square rounded-full blur-2xl"
      />
      {/* Mood glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute w-[68%] aspect-square rounded-full transition-opacity duration-500 blur-3xl ${
          targetState === 'smile' || isWave
            ? 'bg-[radial-gradient(circle,rgba(97,220,163,0.24),transparent_68%)] opacity-100'
            : targetState === 'think'
              ? 'bg-[radial-gradient(circle,rgba(91,164,230,0.28),transparent_68%)] opacity-100'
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
            isWave
              ? { y: [0, -6, -3, -5, 0], rotateZ: [0, 1.1, -0.9, 0.9, 0] }
              : { y: [0, -5, 0], rotateZ: [-0.3, 0.3, -0.3] }
          }
          transition={
            isWave
              ? { duration: 1.4, ease: 'easeInOut' }
              : { duration: 6.0, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{
            transform: `translate3d(${motionState.tx}px, ${motionState.ty}px, 0) rotateX(${motionState.rx}deg) rotateY(${motionState.ry}deg)`,
          }}
          className="relative w-full h-full will-change-transform"
        >
          {/* ALWAYS-100%-OPAQUE base layer: mathematically prevents any fade dip or disappearing! */}
          <img
            src={getSrc(layerStack.base)}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none drop-shadow-[0_26px_54px_rgba(0,0,0,0.72)]"
            draggable={false}
          />

          {/* Top incoming layer fades in cleanly over the solid base layer */}
          {layerStack.top !== layerStack.base && (
            <motion.img
              key={layerStack.key}
              src={getSrc(layerStack.top)}
              alt={`Photorealistic studio portrait of Golla Bhargava Teja — ${currentLabel}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: layerStack.top === 'blink' ? 0.055 : 0.16,
                ease: 'easeOut',
              }}
              className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none"
              draggable={false}
            />
          )}

          {/* Accessible label holder when layers are settled */}
          {layerStack.top === layerStack.base && (
            <img
              src={getSrc(layerStack.top)}
              alt={`Photorealistic studio portrait of Golla Bhargava Teja — ${currentLabel}`}
              className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none"
              draggable={false}
            />
          )}
        </motion.div>
      </div>

      {/* Sleek Smoked-Glass Live Gaze Telemetry & Interactive Controls (clean on mobile + desktop!) */}
      <div className="relative z-20 -mt-2 w-full max-w-[360px] sm:max-w-none sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-2xl sm:rounded-full glass-smoked">
        <span className="inline-flex items-center gap-1.5 sm:pr-2 sm:border-r sm:border-white/10 text-[10px] font-mono text-pearl/90 uppercase tracking-[0.12em]">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              targetState === 'smile' || isWave
                ? 'bg-neural-mint shadow-[0_0_8px_rgba(97,220,163,0.9)]'
                : 'bg-optical-blue shadow-[0_0_8px_rgba(91,164,230,0.9)]'
            }`}
          />
          {currentLabel}
        </span>
        <div className="flex items-center justify-center gap-0.5 sm:gap-1 flex-nowrap overflow-x-auto max-w-full">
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
              className={`px-2 py-1 sm:py-0.5 rounded-full text-[10px] font-mono whitespace-nowrap transition-colors ${
                targetState === btn.id
                  ? 'bg-white/15 text-pearl'
                  : 'text-titanium hover:text-pearl'
              }`}
            >
              {btn.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
