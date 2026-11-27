import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function ScreenLoader() {
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const seen = sessionStorage.getItem('bt_intro_seen') === '1';
    return Boolean(reduced || seen);
  });
  const [progress, setProgress] = useState(0);

  const rootRef = useRef(null);
  const topRef = useRef(null);
  const bottomRef = useRef(null);
  const lineRef = useRef(null);
  const contentRef = useRef(null);
  const tlRef = useRef(null);

  const dismiss = () => {
    sessionStorage.setItem('bt_intro_seen', '1');
    setDone(true);
  };

  useEffect(() => {
    if (done) return undefined;

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: dismiss,
    });
    tlRef.current = tl;

    tl.fromTo(
      contentRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }
    )
      .to(
        counter,
        {
          val: 100,
          duration: 0.9,
          ease: 'power2.inOut',
          onUpdate: () => setProgress(Math.round(counter.val)),
        },
        '-=0.1'
      )
      .fromTo(
        lineRef.current,
        { scaleX: 0, opacity: 0.9 },
        { scaleX: 1, opacity: 1, duration: 0.7, ease: 'power2.inOut' },
        '<'
      )
      .to(contentRef.current, { opacity: 0, scale: 0.95, duration: 0.25, ease: 'power2.in' }, '+=0.1')
      .to(lineRef.current, { opacity: 0, duration: 0.2 }, '<')
      .to(
        topRef.current,
        { y: '-100%', duration: 0.85, ease: 'expo.inOut', force3D: true },
        '-=0.05'
      )
      .to(
        bottomRef.current,
        { y: '100%', duration: 0.85, ease: 'expo.inOut', force3D: true },
        '<'
      );

    return () => {
      tl.kill();
    };
  }, [done]);

  if (done) return null;

  return (
    <div ref={rootRef} className="fixed inset-0 z-[200] pointer-events-auto overflow-hidden select-none">
      {/* Top & Bottom Split Curtains */}
      <div
        ref={topRef}
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#040605] border-b border-white/5"
      />
      <div
        ref={bottomRef}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#040605] border-t border-white/5"
      />

      {/* Center Laser Line */}
      <div
        ref={lineRef}
        className="absolute top-1/2 left-0 right-0 h-[2px] -translate-y-1/2 origin-center bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_24px_rgba(97,220,163,0.9)]"
      />

      {/* Center Monogram + Sweeping Marquee + Live Percentage Pill */}
      <div
        ref={contentRef}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
      >
        <div className="w-full overflow-hidden opacity-15 mb-8">
          <div className="whitespace-nowrap text-3xl sm:text-5xl font-black tracking-tight text-white animate-pulse">
            AI &amp; ML ENGINEER &nbsp;•&nbsp; DEEP LEARNING &nbsp;•&nbsp; LLM ARCHITECTURE &nbsp;•&nbsp; FULL-STACK BUILDER
          </div>
        </div>

        <div className="inline-flex items-center gap-4 px-7 py-3.5 rounded-full bg-black/90 border border-primary/40 shadow-[0_0_35px_rgba(97,220,163,0.28)]">
          <span className="font-mono text-xs sm:text-sm tracking-[0.25em] text-gray-200 uppercase">
            LOADING
          </span>
          <span className="font-mono text-sm sm:text-base font-bold text-primary tabular-nums">
            {progress}%
          </span>
          <span className="w-2.5 h-4 bg-white/90 animate-pulse rounded-[2px]" />
        </div>

        <p className="font-mono text-xs text-gray-400 mt-5 tracking-widest uppercase">
          Golla Bhargava Teja
        </p>
      </div>

      {/* Skip Button */}
      <button
        type="button"
        onClick={() => {
          tlRef.current?.kill();
          dismiss();
        }}
        className="absolute bottom-8 right-8 z-10 px-4 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-gray-400 hover:text-white transition-colors"
      >
        Skip →
      </button>
    </div>
  );
}
