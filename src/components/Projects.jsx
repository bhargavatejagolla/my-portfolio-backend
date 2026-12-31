import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { FLAGSHIP_PROJECTS, ARCHIVE_PROJECTS } from '../data/portfolioData';
import ProjectWorldView from './ProjectWorlds';
import IridescentCard from './IridescentCard';
import KineticHeading, { KineticEyebrow } from './KineticText';

const CATEGORIES = ['All', 'AI & ML', 'Full-Stack & IoT', 'Data & SQL'];

export default function Projects() {
  const [activeFlagship, setActiveFlagship] = useState(FLAGSHIP_PROJECTS[0].id);
  const [archiveFilter, setArchiveFilter] = useState('All');
  const [drawerProject, setDrawerProject] = useState(null);

  const currentFlagship =
    FLAGSHIP_PROJECTS.find((p) => p.id === activeFlagship) || FLAGSHIP_PROJECTS[0];

  const filteredArchive =
    archiveFilter === 'All'
      ? ARCHIVE_PROJECTS
      : ARCHIVE_PROJECTS.filter((p) => p.category === archiveFilter);

  useEffect(() => {
    if (!drawerProject) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerProject]);

  return (
    <section
      id="projects"
      className="relative py-24 px-6 xl:pr-12 scroll-mt-24 border-t border-white/[0.07] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <KineticEyebrow className="text-optical-blue mb-3">
              02 / Interactive Engineering Worlds
            </KineticEyebrow>
            <KineticHeading className="section-title text-4xl sm:text-5xl lg:text-6xl text-pearl leading-[1.04]">
              Selected <span className="editorial-italic text-optical-shimmer font-normal">Work</span>
            </KineticHeading>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-titanium text-sm sm:text-base max-w-md leading-relaxed"
          >
            Explore four flagship AI and full-stack systems through interactive 3D simulations — each grounded in real open-source repositories.
          </motion.p>
        </div>

        {/* ── Flagship Interactive World Switcher with smooth layoutId indicator ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
          {FLAGSHIP_PROJECTS.map((proj) => {
            const active = proj.id === currentFlagship.id;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => setActiveFlagship(proj.id)}
                className={`relative group text-left p-4 rounded-2xl border transition-all duration-300 overflow-hidden ${
                  active
                    ? 'border-pearl/30 shadow-[0_18px_45px_-16px_rgba(91,164,230,0.45)]'
                    : 'glass-smoked hover:border-white/25'
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="flagship-active-bg"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    className="absolute inset-0 bg-gradient-to-br from-white/[0.11] via-[#132240]/75 to-[#0b152a]/85 backdrop-blur-xl"
                  />
                )}
                <div className="relative z-10 flex items-center justify-between text-[10px] font-mono mb-2">
                  <span style={{ color: active ? proj.accent : '#9aa7b8' }}>
                    {proj.index} / {proj.codename}
                  </span>
                  <span
                    style={{ backgroundColor: proj.accent }}
                    className={`w-2 h-2 rounded-full transition-all ${
                      active ? 'opacity-100 scale-110 shadow-[0_0_10px_currentColor]' : 'opacity-30 group-hover:opacity-70'
                    }`}
                  />
                </div>
                <div className="relative z-10 text-base sm:text-lg font-bold text-pearl">{proj.title}</div>
                <div className="relative z-10 text-xs text-titanium truncate mt-0.5">{proj.subtitle}</div>
              </button>
            );
          })}
        </div>

        {/* ── Main Flagship Showcase Stage (GPU-only transition, zero blur lag!) ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentFlagship.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="glass-frosted p-5 sm:p-7 lg:p-8 mb-14"
          >
            <div className="grid grid-cols-1 xl:grid-cols-[0.82fr_1.35fr] gap-8 lg:gap-12 items-start">
              {/* Left Narrative Column */}
              <div className="flex flex-col justify-between h-full">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-titanium mb-5">
                    <span
                      style={{ backgroundColor: currentFlagship.accent }}
                      className="w-1.5 h-1.5 rounded-full"
                    />
                    {currentFlagship.category} · {currentFlagship.codename}
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-bold text-pearl tracking-tight">
                    {currentFlagship.title}
                  </h3>
                  <p className="text-sm font-mono text-optical-blue mt-1 mb-5">
                    {currentFlagship.subtitle}
                  </p>

                  <p className="text-pearl/80 text-sm sm:text-base leading-relaxed mb-6">
                    {currentFlagship.desc}
                  </p>

                  {/* Architecture Pipeline Strip */}
                  <div className="mb-6">
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-titanium mb-2.5 flex items-center gap-1.5">
                      <Layers size={12} /> System Pipeline
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {currentFlagship.architecture.map((step, i) => (
                        <span
                          key={step}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-obsidian/70 border border-white/10 text-[11px] font-mono text-pearl/85"
                        >
                          <span style={{ color: currentFlagship.accent }}>0{i + 1}</span>
                          {step}
                        </span>
                      ))}
                    </div>
                  </div>

                  <ul className="space-y-2 mb-7">
                    {currentFlagship.metrics.map((m) => (
                      <li key={m} className="flex items-start gap-2.5 text-sm text-titanium">
                        <span
                          style={{ backgroundColor: currentFlagship.accent }}
                          className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                        />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {currentFlagship.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-pearl/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={currentFlagship.link}
                      target="_blank"
                      rel="noreferrer"
                      className="glass-liquid inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-pearl"
                    >
                      <FaGithub size={16} /> View Repository <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Interactive World Simulation */}
              <div className="min-w-0">
                <ProjectWorldView projectId={currentFlagship.id} />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ── Additional Engineered Projects Archive ── */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-titanium mb-1">
              More Repositories (58+ Total on GitHub)
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold text-pearl">Engineering Archive</h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = archiveFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setArchiveFilter(cat)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors ${
                    active ? 'text-obsidian font-semibold' : 'glass-smoked text-titanium hover:text-pearl'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="archive-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-pearl"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredArchive.map((proj) => (
            <IridescentCard
              key={proj.id}
              as="button"
              type="button"
              onClick={() => setDrawerProject(proj)}
              className="p-6 text-left flex flex-col h-full cursor-pointer group"
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-titanium mb-4">
                <span>{proj.category}</span>
                <ArrowUpRight
                  size={15}
                  className="text-titanium group-hover:text-neural-mint group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </div>
              <h4 className="text-lg font-bold text-pearl mb-2 group-hover:text-optical-blue transition-colors">
                {proj.title}
              </h4>
              <p className="text-xs text-titanium leading-relaxed mb-5 flex-1">
                {proj.desc}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {proj.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[10px] font-mono text-pearl/75"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </IridescentCard>
          ))}
        </div>
      </div>

      {/* Case-Study Drawer Modal */}
      <AnimatePresence>
        {drawerProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setDrawerProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl glass-frosted p-8 relative"
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setDrawerProject(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/5 border border-white/10 text-titanium hover:text-pearl"
              >
                <X size={16} />
              </button>
              <span className="text-[11px] font-mono text-optical-blue uppercase tracking-wider">
                {drawerProject.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-pearl mt-2 mb-3">
                {drawerProject.title}
              </h3>
              <p className="text-sm text-pearl/80 leading-relaxed mb-6">{drawerProject.desc}</p>
              <ul className="space-y-2.5 mb-6">
                {drawerProject.metrics.map((m) => (
                  <li key={m} className="flex items-start gap-2.5 text-sm text-titanium">
                    <span className="w-1.5 h-1.5 rounded-full bg-neural-mint mt-2 flex-shrink-0" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mb-7">
                {drawerProject.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-pearl/85"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={drawerProject.link}
                target="_blank"
                rel="noreferrer"
                className="glass-liquid inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-pearl"
              >
                <FaGithub size={16} /> Open on GitHub <ArrowUpRight size={15} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
