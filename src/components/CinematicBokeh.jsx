import React, { useEffect, useRef } from 'react';

const COLORS = [
  [97, 220, 163],
  [97, 179, 220],
  [168, 85, 247],
];

export default function CinematicBokeh() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let raf = 0;

    const orbs = Array.from({ length: 18 }, (_, i) => ({
      ox: Math.random(),
      oy: Math.random(),
      r: 90 + Math.random() * 140,
      ax: 0.03 + Math.random() * 0.05,
      ay: 0.03 + Math.random() * 0.05,
      wx: (Math.PI * 2) / (12 + Math.random() * 14),
      wy: (Math.PI * 2) / (10 + Math.random() * 12),
      phase: Math.random() * Math.PI * 2,
      alpha: 0.025 + Math.random() * 0.035,
      color: COLORS[i % COLORS.length],
    }));

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const onMove = (e) => {
      mouse.tx = e.clientX / Math.max(1, width) - 0.5;
      mouse.ty = e.clientY / Math.max(1, height) - 0.5;
    };

    const start = performance.now();
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (document.hidden) return;
      const t = (now - start) / 1000;

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      for (const orb of orbs) {
        const x = (orb.ox + Math.sin(t * orb.wx + orb.phase) * orb.ax - mouse.x * 0.04) * width;
        const y = (orb.oy + Math.cos(t * orb.wy + orb.phase) * orb.ay - mouse.y * 0.04) * height;
        const [r, g, b] = orb.color;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, orb.r);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${orb.alpha})`);
        grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${(orb.alpha * 0.35).toFixed(4)})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-20 pointer-events-none w-full h-full"
    />
  );
}
