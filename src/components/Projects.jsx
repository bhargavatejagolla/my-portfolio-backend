import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MonitorPlay, BrainCircuit, Database, CloudSun, Leaf, Activity, ArrowUpRight, X, Layers } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import BorderGlow from './BorderGlow';
import AeroShards from './AeroShards';
import AeroShardsFallback from './AeroShardsFallback';

const CATEGORIES = ['All', 'AI & ML', 'Data & SQL', 'Full-Stack & IoT'];

export default function Projects() {
  const [webgpuAvailable, setWebgpuAvailable] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  const projects = [
    {
      title: "LAMINAR – AI Vision Monitoring",
      category: "AI & ML",
      desc: "High-performance AI vision monitoring system managing multiple camera streams for automated analysis. Custom backend architecture optimized for worker lifecycle and robust frame ingestion.",
      metrics: [
        "Supported 10+ concurrent HD camera streams",
        "Reduced processing latency by 35%",
        "Achieved 95% accuracy in anomaly detection"
      ],
      icon: <MonitorPlay size={32} />,
      tech: ["Python", "Computer Vision", "Backend", "AI"],
      link: "https://github.com/bhargavatejagolla/Laminar"
    },
    {
      title: "Deep Learning – Dog Vision",
      category: "AI & ML",
      desc: "End-to-end deep learning model for real-time dog breed classification. Engineered robust dataset preprocessing pipelines and applied transfer learning for optimization.",
      metrics: [
        "Achieved 93% top-1 accuracy across 120 breeds",
        "Processed and trained on 10,000+ images",
        "Optimized model size by 40% for faster inference"
      ],
      icon: <BrainCircuit size={32} />,
      tech: ["Python", "Neural Networks", "Colab"],
      link: "https://github.com/bhargavatejagolla/end-to-end-dog-vision-video.ipynb"
    },
    {
      title: "Movie Bookings SQL Analytics",
      category: "Data & SQL",
      desc: "Comprehensive SQL data architecture managing a robust movie bookings database. Handled complex joins, advanced aggregations, and business-critical analytics scenarios.",
      metrics: [
        "Optimized queries, reducing execution time by 50%",
        "Managed complex schemas for 1M+ simulated records",
        "Generated 20+ comprehensive analytical reports"
      ],
      icon: <Database size={32} />,
      tech: ["SQL", "Analytics", "Database Design"],
      link: "https://github.com/bhargavatejagolla/movie-bookings-sql-project"
    },
    {
      title: "Bulldozer Price Prediction",
      category: "AI & ML",
      desc: "End-to-end regression ML pipeline predicting heavy equipment auction prices. Comprehensive workflow from data cleaning and feature engineering to model evaluation.",
      metrics: [
        "Processed large dataset of 400,000+ auction records",
        "Engineered 30+ novel features from time-series data",
        "Achieved competitive RMSLE of 0.24 on validation"
      ],
      icon: <Activity size={32} />,
      tech: ["Python", "Scikit-Learn", "Regression"],
      link: "https://github.com/bhargavatejagolla/Bulldozer-Price-Prediction---End-to-End-Regression-Project"
    },
    {
      title: "WeatherSphere Pro",
      category: "Full-Stack & IoT",
      desc: "Fully responsive, performance-optimized weather application powered by OpenWeatherMap API. Features dynamic day/night themes, animated icons, and real-time forecasts.",
      metrics: [
        "Delivered <200ms API response integration",
        "Achieved 100% Lighthouse accessibility score",
        "Handled 5-day forecasts with dynamic UI rendering"
      ],
      icon: <CloudSun size={32} />,
      tech: ["HTML", "CSS", "JavaScript", "API"],
      link: "https://github.com/bhargavatejagolla/weather-sphere-pro"
    },
    {
      title: "Automatic Plant Watering System",
      category: "Full-Stack & IoT",
      desc: "IoT-based smart irrigation using Arduino and precision sensors. Implemented continuous soil moisture monitoring to trigger autonomous watering cycles.",
      metrics: [
        "Reduced water consumption by 30% via targeted irrigation",
        "Maintained soil moisture within optimal 60-80% range",
        "Operated autonomously for 3+ months continuously"
      ],
      icon: <Leaf size={32} />,
      tech: ["Arduino", "IoT", "C++"],
      link: "https://github.com/bhargavatejagolla"
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 relative border-t border-white/5 overflow-hidden">
      {/* WebGPU 3D Glass Shard Ribbon Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {webgpuAvailable ? (
            <AeroShards
              shardColor="#61dca3"
              accentColor="#61b3dc"
              placement="full"
              material="glass"
              markers="plus"
              count={1300}
              depthOfField={0.75}
              glow={0.5}
              vignette={0.3}
              mouseInteraction
              pulseOnClick
              holdToGather
              dpr={1.5}
              onError={(err) => {
                console.warn('AeroShards WebGPU fallback:', err);
                setWebgpuAvailable(false);
              }}
            />
          ) : (
            <AeroShardsFallback shardColor="#61dca3" accentColor="#61b3dc" count={460} />
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <h2 className="section-title text-4xl mb-4">Featured <span className="text-primary">Projects</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </div>

        {/* Interactive Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-mono transition-colors ${
                  isActive ? 'text-background font-bold' : 'text-gray-300 hover:text-white bg-white/5 border border-white/10'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-secondary shadow-[0_0_18px_rgba(97,220,163,0.4)]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
        
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {projects
              .filter((p) => activeCategory === 'All' || p.category === activeCategory)
              .map((project, idx) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6 }}
                  className="h-full"
                >
              <BorderGlow
                edgeSensitivity={30}
                glowColor="150 70 60" /* Greenish glow matching #61dca3 */
                backgroundColor="rgba(10, 14, 12, 0.72)"
                borderRadius={24}
                glowRadius={30}
                glowIntensity={1}
                coneSpread={30}
                animated={false}
                colors={['#61dca3', '#2b4539', '#61b3dc']}
                className="h-full flex flex-col backdrop-blur-md"
              >
                <div className="p-8 flex flex-col h-full bg-transparent">
                  <div className="flex justify-between items-start mb-6">
                    <div className="text-primary">{project.icon}</div>
                    <a href={project.link} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors relative z-10">
                      <FaGithub size={24} />
                    </a>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-4 text-sm leading-relaxed">{project.desc}</p>
                  
                  <ul className="mb-6 space-y-2 flex-grow">
                    {project.metrics.map((metric, i) => (
                      <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0"></span>
                        <span className="leading-relaxed">{metric}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-2 flex-wrap text-xs font-mono mt-auto mb-5">
                    {project.tech.map((t, i) => (
                      <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-gray-300">{t}</span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-primary/15 border border-white/10 hover:border-primary/40 text-xs font-mono text-gray-200 hover:text-primary transition-all flex items-center justify-center gap-2 relative z-10"
                  >
                    <Layers size={14} /> Inspect Case Study <ArrowUpRight size={14} />
                  </button>
                </div>
              </BorderGlow>
            </motion.div>
          ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 text-center">
          <a href="https://github.com/bhargavatejagolla" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 glass-panel px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-all">
            <FaGithub size={20} /> View All 30 Repositories
          </a>
        </div>
      </div>

      {/* Project Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl bg-[#0b100e]/95 border border-primary/30 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(97,220,163,0.15)] p-6 sm:p-8 relative"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-3 text-primary mb-4">
                <div className="p-3 rounded-2xl bg-primary/10 border border-primary/25">
                  {selectedProject.icon}
                </div>
                <span className="text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-white/5 border border-white/10 text-secondary">
                  {selectedProject.category}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold mb-3 text-white">{selectedProject.title}</h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">{selectedProject.desc}</p>

              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-3">Key Outcomes &amp; Impact</h4>
                <ul className="space-y-2.5">
                  {selectedProject.metrics.map((metric, i) => (
                    <li key={i} className="text-sm text-gray-200 flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl px-4 py-2.5">
                      <span className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0 shadow-[0_0_8px_rgba(97,220,163,0.8)]"></span>
                      <span>{metric}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mb-7">
                {selectedProject.tech.map((t, i) => (
                  <span key={i} className="px-3 py-1 bg-primary/10 border border-primary/25 rounded-full text-xs font-mono text-primary">
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={selectedProject.link}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-primary to-secondary text-background font-bold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(97,220,163,0.4)] transition-all"
              >
                <FaGithub size={18} /> View Source on GitHub <ArrowUpRight size={16} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
