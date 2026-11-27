import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Target, Zap, Rocket, Brain } from 'lucide-react';
import ScrambledText from './ScrambledText';
import TextPressure from './TextPressure';
import NeuralConstellation from './NeuralConstellation';

function CountUpStat({ target, decimals = 0, suffix = '', label, accentClass }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const duration = 1100;
    const start = performance.now();
    let raf = 0;
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <div ref={ref} className="text-center px-4 py-3">
      <div className={`text-3xl sm:text-4xl font-black tracking-tight ${accentClass}`}>
        {val.toFixed(decimals)}
        {suffix}
      </div>
      <div className="text-xs font-mono text-gray-400 mt-1 uppercase tracking-wider">{label}</div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative z-10 border-t border-white/5 overflow-hidden">
      <NeuralConstellation nodeCount={46} />
      <div className="text-center mb-16 relative z-10">
        <div style={{ position: 'relative', height: '100px', width: '100%', maxWidth: '600px', margin: '0 auto' }}>
          <TextPressure
            text="ABOUT ME"
            flex={false}
            alpha={false}
            stroke={false}
            width={true}
            weight={true}
            italic={true}
            textColor="#ffffff"
            strokeColor="#61dca3"
            minFontSize={48}
          />
        </div>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-4"></div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel p-8 h-full relative group hover:border-primary/50 transition-colors"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-10 group-hover:bg-primary/20 transition-colors"></div>
          <ScrambledText radius={120} duration={1.2} speed={0.4} scrambleChars=".:/\\_<>{}[]+=-*&^%$#@!~" className="text-gray-300 leading-relaxed mb-6 font-mono text-[15px]">
            Motivated Computer Science undergraduate with strong academic performance and a deep interest in Artificial Intelligence, Machine Learning, and data-driven technologies. Actively develops practical solutions through hands-on projects in machine learning, deep learning, and full-stack development. Maintains an active GitHub portfolio showcasing technical implementations and continuous learning. Interested in applying computational techniques to real-world problems and contributing to research-oriented environments.
          </ScrambledText>
          
          <div className="flex gap-4 flex-wrap mt-8">
            <span className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-semibold hover:scale-105 transition-transform cursor-pointer">Driven Builder</span>
            <span className="px-4 py-2 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-sm font-semibold hover:scale-105 transition-transform cursor-pointer">Fast Learner</span>
            <span className="px-4 py-2 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-full text-sm font-semibold hover:scale-105 transition-transform cursor-pointer">Ambitious</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {[
            { icon: <Brain className="text-primary mx-auto mb-4" size={32} />, title: "AI / ML Focus", desc: "Deep learning & LLM Engineering", hover: "hover:border-primary/50 hover:shadow-[0_0_30px_rgba(97,220,163,0.3)]" },
            { icon: <Rocket className="text-secondary mx-auto mb-4" size={32} />, title: "Active Builder", desc: "58+ GitHub Repositories", hover: "hover:border-secondary/50 hover:shadow-[0_0_30px_rgba(97,179,220,0.3)]" },
            { icon: <Target className="text-purple-400 mx-auto mb-4" size={32} />, title: "Competitive", desc: "CodeChef & Hackathons", hover: "hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(192,132,252,0.3)]" },
            { icon: <Zap className="text-yellow-400 mx-auto mb-4" size={32} />, title: "High Achiever", desc: "8.86 CGPA", hover: "hover:border-yellow-400/50 hover:shadow-[0_0_30px_rgba(250,204,21,0.3)]" }
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`glass-panel p-6 text-center transition-colors duration-300 border border-white/5 shadow-[0_0_0_transparent] ${card.hover}`}
            >
              {card.icon}
              <h3 className="font-bold mb-2">{card.title}</h3>
              <p className="text-xs text-gray-400">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Animated Engineering Metrics Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-6xl mx-auto mt-10 glass-panel border border-white/10 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10 py-4"
      >
        <CountUpStat target={58} suffix="+" label="GitHub Repositories" accentClass="text-primary" />
        <CountUpStat target={8.86} decimals={2} label="B.Tech CGPA" accentClass="text-secondary" />
        <CountUpStat target={64} suffix="+" label="Certifications" accentClass="text-purple-400" />
        <CountUpStat target={150} suffix="+" label="Hackathon Teams Faced" accentClass="text-yellow-400" />
      </motion.div>
    </section>
  );
}
