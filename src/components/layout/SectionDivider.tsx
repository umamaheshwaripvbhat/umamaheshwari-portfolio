import React from 'react';
import { motion } from 'framer-motion';

interface SectionDividerProps {
  label?: string;
  index?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({ label, index }) => {
  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-4 select-none pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5 }}
        className="relative flex items-center justify-between gap-4"
      >
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="h-px flex-1 origin-left bg-gradient-to-r from-transparent via-[var(--border-medium)] to-[var(--border-subtle)]"
        />
        {(label || index) && (
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--text-muted)]">
            {index && <span className="text-[var(--accent-cyan)]">{index}</span>}
            {index && label && <span className="opacity-40">/</span>}
            {label && <span>{label}</span>}
          </div>
        )}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="h-px flex-1 origin-right bg-gradient-to-l from-transparent via-[var(--border-medium)] to-[var(--border-subtle)]"
        />
      </motion.div>
    </div>
  );
};
