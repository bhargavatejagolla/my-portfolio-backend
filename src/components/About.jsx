import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Brain, Rocket, Target, Zap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import IridescentCard from './IridescentCard';
import KineticHeading, { KineticEyebrow } from './KineticText';

function CountUp({ target, decimals = 0, suffix = '', label, accent }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const duration = 1000;
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <div ref={ref} className="px-5 py-5 text-center">
      <div className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums" style={{ color: accent }}>
        {val.toFixed(decimals)}
        {suffix}
      </div>
      <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-titanium mt-1.5">
        {label}
      </div>
    </div>
  );
}

const PILLARS = [
  { icon: Brain, title: 'AI / ML Focus', desc: 'Deep learning, computer vision & LLM engineering', color: '#5ba4e6' },
  { icon: Rocket, title: 'Shipping Velocity', desc: '58+ public repositories on GitHub', color: '#61dca3' },
  { icon: Target, title: 'Competitive Edge', desc: 'CodeChef & national hackathons', color: '#8da4f7' },
  { icon: Zap, title: 'Academic Rigor', desc: '8.86 CGPA · B.Tech CS', color: '#f0b86c' },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6 xl:pr-12 scroll-mt-24 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <KineticEyebrow className="text-neural-mint mb-3">
              03 / Identity &amp; Philosophy
            </KineticEyebrow>
            <KineticHeading className="section-title text-4xl sm:text-5xl text-pearl leading-[1.08] mb-6">
              Real engineering meets{' '}
              <span className="editorial-italic text-optical-shimmer font-normal">crafted clarity</span>.
            </KineticHeading>

            <div className="glass-frosted p-7 sm:p-9 space-y-5">
              <p className="text-pearl/85 text-base sm:text-lg leading-relaxed font-light">
                {PROFILE.summary}
              </p>
              <p className="text-titanium text-sm sm:text-base leading-relaxed">
                Whether designing a multi-stream YOLOv8 smart-city pipeline, wiring x402 agent micropayments on Algorand, or refining an accessible React interface, I care about systems that feel effortless on the surface and disciplined underneath.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['Driven Builder', 'AI & Systems', 'Full-Stack Craft', 'Open Source'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-pearl/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Real Photograph Frame (pairs nicely with the 3D Felt Twin in Hero!) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-full border border-dashed border-optical-blue/25"
            />
            <IridescentCard tiltStrength={7.5} className="relative z-10 w-full max-w-sm rounded-3xl p-3 glass-optical">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-midnight">
                <img
                  src={PROFILE.portrait}
                  alt="Golla Bhargava Teja"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono">
                  <div>
                    <div className="text-pearl font-semibold">{PROFILE.name}</div>
                    <div className="text-titanium text-[10px]">THE REAL ENGINEER</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full glass-smoked text-neural-mint text-[10px]">
                    IST · India
                  </span>
                </div>
              </div>
            </IridescentCard>
          </motion.div>
        </div>

        {/* 4 Pillar Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
              >
                <IridescentCard className="p-6 h-full">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 border border-white/10"
                    style={{ backgroundColor: `${p.color}18`, color: p.color }}
                  >
                    <Icon size={20} />
                  </div>
                  <h3 className="font-bold text-pearl mb-1">{p.title}</h3>
                  <p className="text-xs text-titanium leading-relaxed">{p.desc}</p>
                </IridescentCard>
              </motion.div>
            );
          })}
        </div>

        {/* Metrics Bar */}
        <div className="glass-frosted grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
          <CountUp target={58} suffix="+" label="GitHub Repositories" accent="#61dca3" />
          <CountUp target={8.86} decimals={2} label="B.Tech CGPA" accent="#5ba4e6" />
          <CountUp target={64} suffix="+" label="Certifications" accent="#8da4f7" />
          <CountUp target={150} suffix="+" label="Hackathon Teams Faced" accent="#f0b86c" />
        </div>
      </div>
    </section>
  );
}
