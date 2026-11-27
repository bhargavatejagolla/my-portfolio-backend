import { useEffect, useRef } from 'react';

const TAU = Math.PI * 2;

const hexToRgb = (hex) => {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.replace(/./g, (c) => c + c) : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
};

const mixRgb = (a, b, t) => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
];

/**
 * High-fidelity Canvas 2D renderer matching AeroShards' multi-depth diagonal
 * glass ribbons, faceted specular shards, survey '+' markers, cursor reticle,
 * cursor repulsion, and click pulse waves when WebGPU is unavailable.
 */
export default function AeroShardsFallback({
  shardColor = '#61dca3',
  accentColor = '#61b3dc',
  count = 200,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const baseRgb = hexToRgb(shardColor);
    const accentRgb = hexToRgb(accentColor);

    let raf = 0;
    let width = 1;
    let height = 1;
    let visible = false;
    const pointer = { x: -9999, y: -9999, active: false };
    const pulses = [];

    // 4 diagonal ribbon streams at different depths (0 = farthest, 3 = closest)
    const ribbons = [
      { y0: 0.22, y1: 0.48, amp: 0.06, freq: 1.4, speed: 0.018, depth: 0.35, spread: 0.065, alpha: 0.22 },
      { y0: 0.78, y1: 0.54, amp: 0.055, freq: 1.7, speed: 0.024, depth: 0.55, spread: 0.075, alpha: 0.34 },
      { y0: 0.14, y1: 0.86, amp: 0.07, freq: 1.2, speed: 0.032, depth: 0.8, spread: 0.085, alpha: 0.52 },
      { y0: 0.42, y1: 0.76, amp: 0.05, freq: 1.5, speed: 0.042, depth: 1.0, spread: 0.095, alpha: 0.75 },
    ];

    const shards = Array.from({ length: count }, (_, i) => {
      const rIdx = i % ribbons.length;
      const r = ribbons[rIdx];
      const family = Math.random();
      let pts;
      if (family < 0.55) {
        // Sleek dart triangle
        const w = 0.28 + Math.random() * 0.22;
        pts = [
          [1, (Math.random() - 0.5) * 0.1],
          [-0.65, w],
          [-0.55, -w],
        ];
      } else if (family < 0.82) {
        // Faceted diamond / kite
        const w = 0.26 + Math.random() * 0.2;
        pts = [
          [1, 0],
          [0.05, w],
          [-0.75, 0],
          [0.05, -w],
        ];
      } else {
        // Sharp pentagon
        pts = [];
        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * TAU + (Math.random() - 0.5) * 0.35;
          pts.push([Math.cos(a) * 0.75, Math.sin(a) * 0.45]);
        }
      }

      const lane = (Math.random() * 2 - 1) * Math.pow(Math.random(), 0.45);
      return {
        rIdx,
        s: Math.random(),
        lane,
        size: (11 + Math.random() * 22) * r.depth,
        pts,
        twistPhase: Math.random() * TAU,
        twistSpeed: 0.6 + Math.random() * 0.9,
        tint: Math.random(),
        ox: 0,
        oy: 0,
        vx: 0,
        vy: 0,
        flash: 0,
      };
    });

    // Sort back-to-front so closer ribbons overlap farther ones cleanly
    shards.sort((a, b) => a.rIdx - b.rIdx);

    const markers = Array.from({ length: 28 }, () => ({
      x: 0.06 + Math.random() * 0.88,
      y: 0.08 + Math.random() * 0.84,
      phase: Math.random() * TAU,
      speed: 0.9 + Math.random() * 1.4,
      blink: Math.random() < 0.18,
    }));

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height;
    };

    const onDown = (e) => {
      if (e.button !== 0) return;
      if (e.target instanceof Element && e.target.closest('a, button, input, textarea')) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        pulses.push({ x, y, age: 0 });
        if (pulses.length > 4) pulses.shift();
      }
    };

    const onLeave = () => {
      pointer.active = false;
    };

    let last = performance.now();
    const tick = (now) => {
      if (!visible || document.hidden) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;

      ctx.clearRect(0, 0, width, height);

      // Update click pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        pulses[i].age += dt;
        if (pulses[i].age > 1.8) pulses.splice(i, 1);
      }

      // Draw survey '+' markers & nearest cursor target reticle
      let nearestIdx = -1;
      let nearestDist = 110;
      for (let i = 0; i < markers.length; i++) {
        const m = markers[i];
        const mx = m.x * width;
        const my = m.y * height;
        if (pointer.active) {
          const d = Math.hypot(mx - pointer.x, my - pointer.y);
          if (d < nearestDist) {
            nearestDist = d;
            nearestIdx = i;
          }
        }
        const wave = 0.5 + 0.5 * Math.sin(t * m.speed + m.phase);
        const alpha = m.blink ? 0.25 + 0.55 * wave : 0.18 + 0.14 * wave;
        ctx.strokeStyle = `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(mx - 4, my);
        ctx.lineTo(mx + 4, my);
        ctx.moveTo(mx, my - 4);
        ctx.lineTo(mx, my + 4);
        ctx.stroke();

        if (i === nearestIdx || (m.blink && wave > 0.85)) {
          const bAlpha = i === nearestIdx ? 0.75 : (wave - 0.85) * 3.5;
          const s = 9;
          const c = 4;
          ctx.strokeStyle = `rgba(255, 255, 255, ${bAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(mx - s, my - s + c); ctx.lineTo(mx - s, my - s); ctx.lineTo(mx - s + c, my - s);
          ctx.moveTo(mx + s - c, my - s); ctx.lineTo(mx + s, my - s); ctx.lineTo(mx + s, my - s + c);
          ctx.moveTo(mx - s, my + s - c); ctx.lineTo(mx - s, my + s); ctx.lineTo(mx - s + c, my + s);
          ctx.moveTo(mx + s - c, my + s); ctx.lineTo(mx + s, my + s); ctx.lineTo(mx + s, my + s - c);
          ctx.stroke();
        }
      }

      // Draw flowing 3D glass-shard ribbons
      for (let i = 0; i < shards.length; i++) {
        const sh = shards[i];
        const r = ribbons[sh.rIdx];
        sh.s = (sh.s + r.speed * dt) % 1;

        const u = sh.s;
        const xBase = (-0.08 + u * 1.16) * width;
        const curve =
          r.y0 +
          (r.y1 - r.y0) * u +
          Math.sin(u * TAU * r.freq - t * 0.45 + sh.rIdx * 1.4) * r.amp;
        const yBase = curve * height + sh.lane * r.spread * height;

        // Tangent angle along the ribbon
        const slope =
          (r.y1 - r.y0) +
          Math.cos(u * TAU * r.freq - t * 0.45 + sh.rIdx * 1.4) * r.amp * TAU * r.freq;
        const tangentAngle = Math.atan2(slope * height, 1.16 * width);

        // Cursor parting force
        let fx = 0;
        let fy = 0;
        if (pointer.active) {
          const dx = xBase + sh.ox - pointer.x;
          const dy = yBase + sh.oy - pointer.y;
          const dist = Math.hypot(dx, dy);
          const reach = 150 * r.depth;
          if (dist < reach && dist > 1) {
            const strength = Math.pow(1 - dist / reach, 1.6) * 140 * r.depth;
            fx += (dx / dist) * strength;
            fy += (dy / dist) * strength;
          }
        }

        // Click pulse ring wave
        for (const p of pulses) {
          const radius = p.age * 520;
          const dx = xBase + sh.ox - p.x;
          const dy = yBase + sh.oy - p.y;
          const dist = Math.hypot(dx, dy);
          const band = Math.exp(-Math.pow((dist - radius) / 55, 2));
          if (band > 0.02 && dist > 1) {
            sh.flash = Math.max(sh.flash, band);
            fx += (dx / dist) * band * 180;
            fy += (dy / dist) * band * 180;
          }
        }

        sh.vx += (fx - 18 * sh.ox - 6.5 * sh.vx) * dt;
        sh.vy += (fy - 18 * sh.oy - 6.5 * sh.vy) * dt;
        sh.ox += sh.vx * dt;
        sh.oy += sh.vy * dt;
        sh.flash *= Math.exp(-dt / 0.4);

        const px = xBase + sh.ox;
        const py = yBase + sh.oy;

        // 3D foreshortening twist along ribbon
        const twist = Math.sin(u * TAU * 2.1 + t * sh.twistSpeed + sh.twistPhase);
        const scaleY = 0.28 + 0.72 * Math.abs(twist);
        const rgb = mixRgb(baseRgb, accentRgb, sh.tint);
        const edgeFade = Math.sin(Math.min(1, Math.max(0, u)) * Math.PI);
        const alpha = r.alpha * (0.45 + 0.55 * edgeFade);

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(tangentAngle + twist * 0.25);
        ctx.scale(1, scaleY);

        ctx.beginPath();
        for (let k = 0; k < sh.pts.length; k++) {
          const sx = sh.pts[k][0] * sh.size;
          const sy = sh.pts[k][1] * sh.size;
          if (k === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.closePath();

        const fillAlpha = alpha * (0.16 + sh.flash * 0.25);
        const strokeAlpha = Math.min(1, alpha * (0.55 + Math.abs(twist) * 0.35) + sh.flash * 0.6);

        ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${fillAlpha.toFixed(3)})`;
        ctx.strokeStyle =
          sh.flash > 0.2
            ? `rgba(255, 255, 255, ${strokeAlpha.toFixed(3)})`
            : `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${strokeAlpha.toFixed(3)})`;
        ctx.lineWidth = r.depth > 0.7 ? 1.1 : 0.75;
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    };

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(canvas);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    resize();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [shardColor, accentColor, count]);

  return (
    <div className="relative w-full h-full">
      <canvas ref={canvasRef} className="w-full h-full block" aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 45%, rgba(5, 5, 5, 0.85) 100%)',
        }}
      />
    </div>
  );
}
