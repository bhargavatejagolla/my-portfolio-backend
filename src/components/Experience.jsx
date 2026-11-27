import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Rocket, Briefcase, Code2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import WorkExpParticles from './WorkExpParticles';

export default function Experience() {
  const experiences = [
    {
      year: "2026",
      title: "Full-Stack Developer Intern",
      subtitle: "Aethriz AI Healthcare & Research Pvt. Ltd. • Oct 2026 – Jan 2027 (Remote)",
      icon: <Code2 className="text-primary" size={24} />,
      points: [
        "Engineering an advanced, production-grade full-stack platform and applications for Aethriz AI Healthcare & Research.",
        "Building responsive, accessible frontend interfaces, server-side APIs, and scalable database integrations.",
        "Driving end-to-end testing, validation, security hardening, and technical documentation."
      ],
      highlight: true,
    },
    {
      year: "2026",
      title: "Bowers School of Entrepreneurship AI Hackathon",
      subtitle: "2nd Runner-Up • T-Hub, Hyderabad",
      icon: <Medal className="text-orange-400" size={24} />,
      points: [
        "Achieved 2nd Runner-Up position among 150 participating teams.",
        "Designed and developed AI-based solutions under strict hackathon timelines.",
        "Worked on data processing, model development, and presentation of results."
      ],
    },
    {
      year: "2025",
      title: "B2B College Competition — 3rd Place",
      subtitle: "CMR College of Engineering and Technology",
      icon: <Trophy className="text-yellow-400" size={24} />,
      points: [
        "Secured 3rd Prize in a Business-to-Business (B2B) innovation competition.",
        "Presented problem-solving ideas and technical solutions before judges.",
        "Collaborated with a team to develop and pitch a practical solution."
      ],
    },
    {
      year: "2025+",
      title: "Active Hackathon Participant",
      subtitle: "National-Level AI & SWE Competitions",
      icon: <Rocket className="text-secondary" size={24} />,
      points: [
        "Participated in multiple AI, ML, and software development hackathons.",
        "Reached shortlist/finalist stages in several national-level competitions.",
        "Built solutions involving Machine Learning, Deep Learning, Data Analytics, and Full-Stack Development."
      ],
    },
    {
      year: "58",
      title: "Open Source & GitHub Engineering",
      subtitle: "58 Public Repositories • AI, Agents & Full-Stack",
      icon: <FaGithub className="text-white" size={24} />,
      points: [
        "Maintained and shipped 58 public repositories including Laminar, LocalPulse, AgentBaazar-cloud, ResumePilotAI, and EstateOS.",
        "Built across Python, TypeScript, FastAPI, Next.js, YOLOv8, PostGIS, and Docker.",
        "Practiced clean version control, modular architecture, and automated QA workflows."
      ],
    },
    {
      year: "2027",
      title: "Open to AI/ML & Full-Stack Roles",
      subtitle: "Upcoming Internships & Collaborations",
      icon: <Briefcase className="text-primary" size={24} />,
      points: [
        "Available for upcoming Software Engineering, AI/ML, and Full-Stack opportunities post-internship.",
        "Focused on shipping high-impact intelligent systems and production web applications.",
        "Ready to collaborate with fast-moving engineering and research teams."
      ],
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 max-w-6xl mx-auto border-t border-white/5 relative z-10 overflow-hidden">
      <WorkExpParticles count={90} />

      <div className="text-center mb-20 relative z-10">
        <h2 className="section-title text-4xl mb-4">Experience &amp; <span className="text-primary">Achievements</span></h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
      </div>

      {/* Vertical Glowing Milestone Timeline */}
      <div className="relative z-10">
        {/* Center Vertical Line (Desktop) */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-primary/10 via-primary/60 to-secondary/10 shadow-[0_0_16px_rgba(97,220,163,0.4)]" />

        <div className="space-y-8 md:space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={`relative rounded-2xl border p-6 md:p-8 transition-all duration-300 group backdrop-blur-sm ${
                exp.highlight
                  ? 'bg-[#0b1613]/85 border-primary/40 shadow-[0_0_40px_rgba(97,220,163,0.14)]'
                  : 'bg-[#0a0e0d]/70 border-white/10 hover:border-primary/35 hover:bg-[#0b1411]/80'
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 md:gap-10 items-center">
                {/* Left: Title & Subtitle */}
                <div className="flex items-start gap-4 md:text-right md:flex-row-reverse">
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex-shrink-0 group-hover:scale-110 transition-transform">
                    {exp.icon}
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-primary transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-primary font-mono text-xs sm:text-sm mt-1">{exp.subtitle}</p>
                  </div>
                </div>

                {/* Center: Year + Glowing Node */}
                <div className="flex md:flex-col items-center gap-3 md:px-4">
                  <span className="text-2xl sm:text-3xl font-black tracking-tight text-white/90 font-mono">
                    {exp.year}
                  </span>
                  <span className="w-3.5 h-3.5 rounded-full bg-primary shadow-[0_0_14px_rgba(97,220,163,0.95)] ring-4 ring-primary/20" />
                </div>

                {/* Right: Key Highlights */}
                <ul className="space-y-2.5">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-gray-300 text-sm leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
