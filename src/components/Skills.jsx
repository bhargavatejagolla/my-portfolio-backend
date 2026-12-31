import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Cpu, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_CLUSTERS } from '../data/portfolioData';
import IridescentCard from './IridescentCard';
import KineticHeading, { KineticEyebrow } from './KineticText';

const ICONS = {
  programming: Code2,
  ai: BrainCircuit,
  web: Globe,
  data: Database,
  tooling: Wrench,
  cs: Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6 xl:pr-12 scroll-mt-24 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <KineticEyebrow className="text-optical-blue mb-3">
              04 / Technical Ecosystem
            </KineticEyebrow>
            <KineticHeading className="section-title text-4xl sm:text-5xl text-pearl leading-[1.06]">
              Stack &amp; <span className="editorial-italic text-optical-shimmer font-normal">Capabilities</span>
            </KineticHeading>
          </div>
          <p className="text-titanium text-sm sm:text-base max-w-md leading-relaxed">
            A cohesive toolkit spanning deep learning research, spatial databases, autonomous agents, and production web engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CLUSTERS.map((cluster, idx) => {
            const Icon = ICONS[cluster.id] || Code2;
            return (
              <motion.div
                key={cluster.id}
                initial={{ opacity: 0, y: 28, rotateX: 12 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  type: 'spring',
                  stiffness: 170,
                  damping: 22,
                  delay: idx * 0.06,
                }}
                style={{ perspective: '900px' }}
              >
                <IridescentCard className="p-7 h-full flex flex-col group">
                  {/* Animated top accent light rail */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.75, delay: 0.12 + idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      background: `linear-gradient(90deg, transparent, ${cluster.accent}, transparent)`,
                    }}
                    className="h-[2px] w-full mb-5 origin-left opacity-70"
                  />

                  <div className="flex items-center gap-3.5 mb-4">
                    <motion.div
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 3.6 + idx * 0.35, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/15 group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: `${cluster.accent}20`, color: cluster.accent }}
                    >
                      <Icon size={20} />
                    </motion.div>
                    <h3 className="text-xl font-bold text-pearl">{cluster.title}</h3>
                  </div>

                  <p className="text-xs text-titanium leading-relaxed mb-6">{cluster.summary}</p>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {cluster.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full bg-obsidian/75 border border-white/10 text-xs font-mono text-pearl/90 hover:border-optical-blue/60 hover:text-pearl hover:-translate-y-0.5 transition-all"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </IridescentCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
