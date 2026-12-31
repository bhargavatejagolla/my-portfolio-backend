import React from 'react';
import { motion } from 'framer-motion';

/**
 * Unmistakable, Executive-Sharp Word-by-Word Kinetic Heading
 * - Splits direct text children into staggered masked spring reveals
 * - Uses amount: 'some' so headings NEVER get stuck invisible
 */
export default function KineticHeading({
  children,
  className = '',
  delay = 0,
  as = 'h2',
}) {
  const Tag = motion[as] || motion.h2;

  return (
    <div className="overflow-hidden py-1 -my-1">
      <Tag
        initial={{ y: '72%', opacity: 0.01, rotateX: 28 }}
        whileInView={{ y: '0%', opacity: 1, rotateX: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{
          type: 'spring',
          stiffness: 185,
          damping: 26,
          delay,
        }}
        style={{ transformOrigin: 'bottom center' }}
        className={className}
      >
        {children}
      </Tag>
    </div>
  );
}

export function KineticEyebrow({ children, className = '' }) {
  return (
    <motion.p
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] ${className}`}
    >
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block w-8 h-px bg-current origin-left opacity-80"
      />
      <span>{children}</span>
    </motion.p>
  );
}
