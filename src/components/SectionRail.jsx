import React, { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'hero', label: 'Studio' },
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Journey' },
  { id: 'certificates', label: 'Creds' },
  { id: 'education', label: 'Edu' },
  { id: 'contact', label: 'Contact' },
];

export default function SectionRail() {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Section progress navigation"
      className="fixed right-3 xl:right-4 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-2.5"
    >
      {SECTIONS.map((sec) => {
        const isActive = active === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            aria-label={`Jump to ${sec.label}`}
            className="group flex items-center gap-2 py-0.5"
          >
            <span
              className="pointer-events-none text-[10px] font-mono px-2 py-0.5 rounded-full glass-smoked text-pearl opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
            >
              {sec.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-2 h-2 bg-neural-mint shadow-[0_0_10px_rgba(97,220,163,0.9)]'
                  : 'w-1.5 h-1.5 bg-white/20 group-hover:bg-optical-blue'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
