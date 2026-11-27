import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  Home,
  User,
  Cpu,
  FolderGit2,
  Trophy,
  Award,
  GraduationCap,
  Mail,
  Download,
  Copy,
  Check,
  ExternalLink,
  X
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const actions = useMemo(
    () => [
      { id: 'hero', label: 'Go to Home', group: 'Navigation', icon: <Home size={16} />, run: () => document.querySelector('#hero')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'about', label: 'Go to About Me', group: 'Navigation', icon: <User size={16} />, run: () => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'skills', label: 'Go to Technical Skills', group: 'Navigation', icon: <Cpu size={16} />, run: () => document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'projects', label: 'Go to Featured Projects', group: 'Navigation', icon: <FolderGit2 size={16} />, run: () => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'experience', label: 'Go to Experience & Achievements', group: 'Navigation', icon: <Trophy size={16} />, run: () => document.querySelector('#experience')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'certificates', label: 'Go to Certifications', group: 'Navigation', icon: <Award size={16} />, run: () => document.querySelector('#certificates')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'education', label: 'Go to Education & Timeline', group: 'Navigation', icon: <GraduationCap size={16} />, run: () => document.querySelector('#education')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'contact', label: 'Go to Contact', group: 'Navigation', icon: <Mail size={16} />, run: () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) },
      {
        id: 'copy-email',
        label: copied ? 'Copied bhargavatejagolla@gmail.com!' : 'Copy Email Address',
        group: 'Quick Actions',
        icon: copied ? <Check size={16} className="text-primary" /> : <Copy size={16} />,
        keepOpen: true,
        run: async () => {
          await navigator.clipboard?.writeText('bhargavatejagolla@gmail.com');
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        }
      },
      {
        id: 'resume',
        label: 'Download Resume (PDF)',
        group: 'Quick Actions',
        icon: <Download size={16} />,
        run: () => window.open('/Bhargava%20Teja-resume.pdf', '_blank', 'noreferrer')
      },
      {
        id: 'github',
        label: 'Open GitHub Profile',
        group: 'Links',
        icon: <FaGithub size={16} />,
        external: true,
        run: () => window.open('https://github.com/bhargavatejagolla', '_blank', 'noreferrer')
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn Profile',
        group: 'Links',
        icon: <FaLinkedin size={16} />,
        external: true,
        run: () => window.open('https://linkedin.com/in/golla-bhargava-teja', '_blank', 'noreferrer')
      }
    ],
    [copied]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) => item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return undefined;
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        const item = filtered[selectedIndex];
        item.run();
        if (!item.keepOpen) onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md flex items-start justify-center pt-[14vh] px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#0b0f0d]/95 border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(97,220,163,0.12)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search size={18} className="text-primary flex-shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, copy email, open GitHub..."
                className="w-full bg-transparent text-sm text-white placeholder-gray-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="text-gray-400 hover:text-white p-1 rounded-lg transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-gray-400 font-mono">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        item.run();
                        if (!item.keepOpen) onClose();
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm transition-colors ${
                        active
                          ? 'bg-primary/15 text-white border border-primary/30'
                          : 'text-gray-300 hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className={active ? 'text-primary' : 'text-gray-400'}>{item.icon}</span>
                        <span className="truncate font-medium">{item.label}</span>
                      </span>
                      <span className="flex items-center gap-2 text-[11px] font-mono text-gray-500 flex-shrink-0">
                        {item.group}
                        {item.external && <ExternalLink size={12} />}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-white/10 bg-black/30 flex items-center justify-between text-[11px] font-mono text-gray-500">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
