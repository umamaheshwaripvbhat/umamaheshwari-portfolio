import React from 'react';
import { ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { portfolioConfig } from '@/config/portfolio.config';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[var(--border-subtle)] py-10 px-4 sm:px-6 md:px-8 bg-[var(--surface-base)]/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-[var(--text-muted)]">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
          <span className="font-display font-semibold text-sm text-[var(--text-primary)]">
            {portfolioConfig.name}
          </span>
          <span className="hidden sm:inline text-[var(--border-subtle)]">|</span>
          <span className="font-mono">
            The Digital Engineering Studio &copy; {new Date().getFullYear()}
          </span>
        </div>

        <motion.button
          type="button"
          onClick={scrollToTop}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="btn-shimmer-sweep inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface-elevated)] border border-[var(--border-medium)] hover:border-[var(--border-active)] font-mono text-[11px] uppercase tracking-wider text-[var(--accent-violet-light)] transition-colors cursor-pointer"
          aria-label="Scroll back to top"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
        </motion.button>
      </div>
    </footer>
  );
};
