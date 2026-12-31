import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';
import IridescentCard from './IridescentCard';
import KineticHeading, { KineticEyebrow } from './KineticText';

export default function Certificates() {
  return (
    <section id="certificates" className="relative py-24 px-6 xl:pr-12 scroll-mt-24 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <KineticEyebrow className="text-optical-blue mb-3">
              06 / Credentials
            </KineticEyebrow>
            <KineticHeading className="section-title text-3xl sm:text-4xl text-pearl">
              64+ Verified <span className="editorial-italic text-optical-shimmer font-normal">Certifications</span>
            </KineticHeading>
          </div>
          <p className="text-sm text-titanium max-w-sm">
            Highlights across CodeChef, Cisco, Deloitte, Tata (Forage), Udemy, and Cambridge Assessment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CERTIFICATES.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                type: 'spring',
                stiffness: 185,
                damping: 22,
                delay: i * 0.045,
              }}
            >
              <IridescentCard className="p-5 h-full flex flex-col justify-between group">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-optical-blue/10 border border-optical-blue/25 text-optical-blue group-hover:scale-110 transition-transform">
                    <Award size={16} />
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[10px] font-mono text-titanium">
                    {cert.date}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-pearl leading-snug mb-1.5 group-hover:text-optical-blue transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-mono text-titanium">{cert.issuer}</p>
                </div>
              </IridescentCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
