import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, Mail, MapPin, Phone, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiCodechef } from 'react-icons/si';
import { PROFILE } from '../data/portfolioData';
import KineticHeading, { KineticEyebrow } from './KineticText';

function LiveClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime(new Date().toLocaleTimeString());
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return <span className="tabular-nums">{time || '--:--:--'} IST</span>;
}

export default function Contact({ onHoverContact }) {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const copyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    await navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    const form = e.target;
    const formData = new FormData(form);
    const object = Object.fromEntries(formData);
    object.access_key = '511786e3-f754-460f-8ac6-dae1a4d9d762';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(object),
      });
      const data = await response.json();
      if (!data.success) throw new Error(data.message);
      setStatus('sent');
      form.reset();
      setTimeout(() => setStatus('idle'), 3200);
    } catch (err) {
      console.error(err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3200);
    }
  };

  return (
    <section
      id="contact"
      onPointerEnter={() => onHoverContact?.(true)}
      onPointerLeave={() => onHoverContact?.(false)}
      className="relative py-28 px-6 xl:pr-12 scroll-mt-24 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Calm horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[360px] bg-[radial-gradient(ellipse_at_bottom,rgba(91,164,230,0.12),transparent_70%)]"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-12 items-start">
          {/* Left calm narrative */}
          <div>
            <KineticEyebrow className="text-optical-blue mb-3">
              08 / Let&apos;s Collaborate
            </KineticEyebrow>
            <KineticHeading className="section-title text-4xl sm:text-5xl lg:text-6xl text-pearl leading-[1.06] mb-6">
              Let&apos;s build something{' '}
              <span className="editorial-italic text-optical-shimmer font-normal">unforgettable</span>.
            </KineticHeading>
            <p className="text-titanium text-base leading-relaxed max-w-md mb-8">
              Open to AI/ML engineering roles, full-stack collaborations, research opportunities, and ambitious product builds.
            </p>

            {/* Live Studio Status */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-smoked text-xs font-mono text-pearl mb-8">
              <span className="w-2 h-2 rounded-full bg-neural-mint animate-pulse shadow-[0_0_10px_rgba(97,220,163,0.9)]" />
              <span>Hyderabad, IN</span>
              <span className="text-white/20">|</span>
              <LiveClock />
            </div>

            <div className="space-y-3 mb-8">
              <div className="glass-frosted p-4 flex items-center justify-between gap-4">
                <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-4 min-w-0 flex-1 group">
                  <div className="p-3 rounded-xl bg-optical-blue/10 text-optical-blue border border-optical-blue/20">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase text-titanium">Email</div>
                    <div className="text-sm sm:text-base font-semibold text-pearl group-hover:text-optical-blue transition-colors truncate">
                      {PROFILE.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-pearl hover:border-optical-blue/50 flex items-center gap-1.5 flex-shrink-0"
                >
                  {copied ? <Check size={13} className="text-neural-mint" /> : <Copy size={13} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <a href={PROFILE.telHref} className="glass-frosted p-4 flex items-center gap-4 group">
                <div className="p-3 rounded-xl bg-neural-mint/10 text-neural-mint border border-neural-mint/20">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-titanium">Phone</div>
                  <div className="text-sm sm:text-base font-semibold text-pearl group-hover:text-neural-mint transition-colors">
                    {PROFILE.phone}
                  </div>
                </div>
              </a>

              <div className="glass-frosted p-4 flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white/5 text-pearl border border-white/10">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-titanium">Location</div>
                  <div className="text-sm sm:text-base font-semibold text-pearl">
                    {PROFILE.location}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {[
                { href: PROFILE.github, icon: FaGithub, label: 'GitHub' },
                { href: PROFILE.linkedin, icon: FaLinkedin, label: 'LinkedIn' },
                { href: PROFILE.codechef, icon: SiCodechef, label: 'CodeChef' },
                { href: PROFILE.resumeUrl, icon: Download, label: 'Resume', download: true },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    download={s.download || undefined}
                    target={s.download ? undefined : '_blank'}
                    rel={s.download ? undefined : 'noreferrer'}
                    className="glass-smoked px-4 py-2.5 rounded-full text-xs font-mono text-pearl/90 hover:text-pearl hover:border-optical-blue/50 inline-flex items-center gap-2 transition-all"
                  >
                    <Icon size={14} /> {s.label}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="glass-frosted p-8 sm:p-10 space-y-5"
          >
            <div>
              <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-[0.14em] text-titanium mb-2">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                required
                placeholder="Priya Sharma"
                className="w-full rounded-xl bg-obsidian/70 border border-white/10 px-4 py-3 text-sm text-pearl placeholder:text-titanium/50 focus:outline-none focus:border-optical-blue transition-colors"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-[0.14em] text-titanium mb-2">
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                required
                placeholder="priya@company.com"
                className="w-full rounded-xl bg-obsidian/70 border border-white/10 px-4 py-3 text-sm text-pearl placeholder:text-titanium/50 focus:outline-none focus:border-optical-blue transition-colors"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-[0.14em] text-titanium mb-2">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="Tell me about your project, role, or idea..."
                className="w-full rounded-xl bg-obsidian/70 border border-white/10 px-4 py-3 text-sm text-pearl placeholder:text-titanium/50 focus:outline-none focus:border-optical-blue transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className={`w-full py-3.5 px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                status === 'sent'
                  ? 'bg-neural-mint text-obsidian'
                  : status === 'error'
                    ? 'bg-red-500/80 text-white'
                    : 'glass-liquid text-pearl'
              }`}
            >
              {status === 'sending' && 'Sending...'}
              {status === 'sent' && 'Message Sent Successfully!'}
              {status === 'error' && 'Error — Please Try Again'}
              {status === 'idle' && (
                <>
                  Send Message <Send size={15} />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
