import React, { useEffect, useRef, useState } from 'react';

/**
 * Context-Aware Optical Halo Cursor (keeps native cursor visible!)
 * - Silky lag-interpolated glass ring
 * - Displays crisp contextual pill (DRAG / EXPLORE / OPEN) when hovering 3D canvases & CTAs
 * - Automatically disabled on touch devices and prefers-reduced-motion
 */
export default function OpticalCursor() {
  const ringRef = useRef(null);
  const [label, setLabel] = useState('');

  useEffect(() => {
    const noHover = window.matchMedia?.('(hover: none)').matches;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (noHover || reduced) return undefined;

    const target = { x: -120, y: -120 };
    const current = { x: -120, y: -120 };
    let activeScale = 1;
    let raf = 0;

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (ringRef.current) ringRef.current.style.opacity = '1';

      const node = e.target instanceof Element ? e.target : null;
      const canvas = node?.closest('canvas');
      const interactive = node?.closest('a, button');

      if (canvas && node?.closest('#projects')) {
        setLabel('DRAG 3D');
        activeScale = 2.1;
      } else if (interactive) {
        setLabel('');
        activeScale = 1.65;
      } else {
        setLabel('');
        activeScale = 1;
      }
    };

    const onLeave = () => {
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%) scale(${activeScale})`;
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
    <div
      ref={ringRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[140] hidden md:flex items-center justify-center w-9 h-9 rounded-full border border-optical-blue/60 bg-transparent pointer-events-none opacity-0 transition-[opacity,border-color,background-color] duration-200 will-change-transform"
    >
      {label && (
        <span className="text-[4.5px] font-mono font-bold tracking-[0.14em] text-pearl whitespace-nowrap">
          {label}
        </span>
      )}
    </div>
  );
}
