import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Compass, Terminal } from 'lucide-react';
import { portfolioConfig } from '@/config/portfolio.config';

export const AvailabilityWidget: React.FC = () => {
  const { status, location } = portfolioConfig;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      className="w-full border-t border-b border-[var(--border-subtle)] py-3.5 space-y-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--status-available)] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--status-available)]" />
          </span>
          <span className="font-mono text-[11px] font-medium text-[var(--status-available)] tracking-wider uppercase">
            {status.availabilityBadge}
          </span>
        </div>

        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
          <MapPin className="w-3 h-3 text-[var(--accent-cyan)]" />
          {location.label}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <Compass className="w-3.5 h-3.5 text-[var(--accent-violet-light)] shrink-0" />
          <span className="text-[var(--text-muted)] font-mono text-[10px] shrink-0">FOCUS /</span>
          <span className="text-[var(--text-secondary)] truncate">
            {status.currentFocus}
          </span>
        </div>

        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="w-3.5 h-3.5 text-[var(--accent-cyan)] shrink-0" />
          <span className="text-[var(--text-muted)] font-mono text-[10px] shrink-0">BUILD /</span>
          <span className="text-[var(--text-secondary)] truncate">
            {status.currentProject}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
