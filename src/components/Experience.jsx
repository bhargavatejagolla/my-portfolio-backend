import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Code2, Medal, Rocket, Trophy } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import KineticHeading, { KineticEyebrow } from './KineticText';

const ICONS = [Code2, Medal, Trophy, Rocket, Briefcase];

export default function Experience() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="experience" className="relative py-28 px-6 xl:pr-12 scroll-mt-24 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <KineticEyebrow className="text-neural-mint mb-3">
              05 / Milestones &amp; Track Record
            </KineticEyebrow>
            <KineticHeading className="section-title text-4xl sm:text-5xl text-pearl leading-[1.06]">
              Experience &amp; <span className="editorial-italic text-optical-shimmer font-normal">Recognition</span>
            </KineticHeading>
          </div>
          <p className="text-titanium text-sm max-w-sm leading-relaxed">
            Internships, national hackathon podiums, and sustained open-source engineering.
          </p>
        </div>

        <div ref={timelineRef} className="relative pl-6 sm:pl-10 space-y-6">
          {/* Base rail */}
          <div className="absolute left-0 top-2 bottom-2 w-px bg-white/10" aria-hidden="true" />
          {/* Scroll-drawn luminous beam */}
          <motion.div
            style={{ scaleY: lineScale }}
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-[2px] -ml-[0.5px] origin-top bg-gradient-to-b from-optical-blue via-neural-mint to-pearl shadow-[0_0_16px_rgba(97,220,163,0.75)]"
          />

          {EXPERIENCES.map((exp, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={`${exp.title}-${idx}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={`relative rounded-2xl p-6 sm:p-8 transition-all ${
                  exp.highlight
                    ? 'glass-optical bg-[#060c18]/72 border-neural-mint/35 shadow-[0_20px_60px_-20px_rgba(97,220,163,0.22)]'
                    : 'glass-frosted'
                }`}
              >
                <span
                  className={`absolute -left-[31px] sm:-left-[47px] top-8 w-3.5 h-3.5 rounded-full border-2 border-obsidian ${
                    exp.highlight
                      ? 'bg-neural-mint shadow-[0_0_16px_rgba(97,220,163,0.95)]'
                      : 'bg-optical-blue/85'
                  }`}
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-optical-blue flex-shrink-0">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-pearl">{exp.title}</h3>
                      <p className="text-xs font-mono text-titanium">
                        {exp.org} · {exp.location}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 self-start sm:self-center">
                    <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[10px] font-mono text-neural-mint">
                      {exp.badge}
                    </span>
                    <span className="text-xs font-mono text-titanium">{exp.year}</span>
                  </div>
                </div>

                <ul className="space-y-2 pl-1">
                  {exp.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-pearl/80 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-optical-blue/80 mt-2 flex-shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
