import React, { useEffect, useRef } from 'react';

const COLORS = [
  'rgba(255, 255, 255, 0.45)',
  'rgba(97, 220, 163, 0.5)',
  'rgba(97, 179, 220, 0.5)',
];

export default function AmbientStarfield({ density = 0.7 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 1;
    let height = 1;
    let raf = 0;
    let visible = false;

    const stars = Array.from({ length: Math.round(55 * density) }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.8 + Math.random() * 1.4,
      speed: 0.008 + Math.random() * 0.016,
      phase: Math.random() * Math.PI * 2,
      color: COLORS[i % COLORS.length],
    }));

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = width;
      canvas.height = height;
    };

    const onMove = (e) => {
      if (!visible) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouse.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    let last = performance.now();
    const start = last;
    const tick = (now) => {
      if (!visible || document.hidden) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = (now - start) / 1000;

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        s.y -= s.speed * dt;
        if (s.y < -0.05) s.y = 1.05;
        const sx = (s.x + Math.sin(t * 0.6 + s.phase) * 0.015 - mouse.x * 0.035) * width;
        const sy = (s.y - mouse.y * 0.035) * height;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const startLoop = () => {
      if (!raf && visible && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) startLoop();
    });
    io.observe(canvas);

    window.addEventListener('pointermove', onMove, { passive: true });
    resize();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
