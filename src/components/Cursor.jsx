import React, { useEffect, useRef } from 'react';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const noHover = window.matchMedia?.('(hover: none)').matches;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (noHover || reduced) return undefined;

    const mouse = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let hoveringInteractive = false;
    let raf = 0;

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
        dotRef.current.style.opacity = '1';
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = '1';
      }
      const target = e.target instanceof Element ? e.target.closest('a, button, input, textarea, [role="button"]') : null;
      hoveringInteractive = Boolean(target);
    };

    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const tick = () => {
      ring.x += (mouse.x - ring.x) * 0.14;
      ring.y += (mouse.y - ring.y) * 0.14;
      if (ringRef.current) {
        const scale = hoveringInteractive ? 1.65 : 1;
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${scale})`;
        ringRef.current.style.borderColor = hoveringInteractive
          ? 'rgba(97, 220, 163, 0.85)'
          : 'rgba(97, 179, 220, 0.45)';
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[150] hidden md:block opacity-0 transition-opacity duration-200 will-change-transform bg-primary shadow-[0_0_12px_rgba(97,220,163,0.95)]"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[149] hidden md:block opacity-0 border transition-[opacity,border-color] duration-200 will-change-transform"
      />
    </>
  );
}
