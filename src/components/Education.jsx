import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, School } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import IridescentCard from './IridescentCard';
import KineticHeading, { KineticEyebrow } from './KineticText';

export default function Education() {
  return (
    <section id="education" className="relative py-24 px-6 xl:pr-12 scroll-mt-24 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <KineticEyebrow className="text-neural-mint mb-3">
            07 / Academic Foundation
          </KineticEyebrow>
          <KineticHeading className="section-title text-3xl sm:text-4xl text-pearl">
            Education
          </KineticHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION.map((edu, idx) => {
            const Icon = idx === 0 ? GraduationCap : School;
            return (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <IridescentCard className="p-8 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center border border-white/10"
                        style={{ backgroundColor: `${edu.accent}18`, color: edu.accent }}
                      >
                        <Icon size={24} />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-titanium">
                        {edu.period}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-pearl mb-1">{edu.degree}</h3>
                    <p className="text-sm font-medium text-optical-blue">{edu.institution}</p>
                    <p className="text-xs font-mono text-titanium mt-0.5 mb-5">{edu.location}</p>
                    <p className="text-sm text-pearl/75 leading-relaxed mb-6">{edu.focus}</p>
                  </div>

                  <div className="pt-5 border-t border-white/[0.08] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono uppercase tracking-[0.16em] text-titanium">
                        {edu.scoreLabel}
                      </span>
                      <span className="text-3xl font-extrabold tabular-nums" style={{ color: edu.accent }}>
                        {edu.score}
                      </span>
                    </div>
                    {/* Animated score fill gauge */}
                    <div className="h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: idx === 0 ? 0.886 : 0.97 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                          background: `linear-gradient(90deg, ${edu.accent}88, ${edu.accent})`,
                          boxShadow: `0 0 14px ${edu.accent}80`,
                        }}
                        className="h-full w-full origin-left rounded-full"
                      />
                    </div>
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
