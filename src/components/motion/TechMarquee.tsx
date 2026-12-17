import React from 'react';
import { portfolioConfig } from '@/config/portfolio.config';

const MARQUEE_ITEMS = [
  'SOFTWARE ENGINEERING',
  'AI-INTEGRATED SYSTEMS',
  'FULL-STACK ARCHITECTURE',
  'INTERACTIVE 3D & WEBGL',
  'UI/UX & MOTION DESIGN',
  `${portfolioConfig.college.toUpperCase()} · CLASS OF ${portfolioConfig.graduationYear}`,
  'BENGALURU, INDIA',
];

export const TechMarquee: React.FC = () => {
  return (
    <div
      className="relative w-full border-t border-b border-[var(--border-subtle)] bg-[var(--surface-base)]/50 py-3.5 overflow-hidden select-none group"
      aria-label="Engineering Capabilities Ticker"
    >
      {/* Edge Fade Masks */}
      <div className="absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />

      <div className="animate-marquee items-center">
        {[0, 1].map((dupIdx) => (
          <div key={dupIdx} className="flex items-center shrink-0">
            {MARQUEE_ITEMS.map((item, idx) => (
              <div key={`${dupIdx}-${idx}`} className="flex items-center">
                <span className="font-mono text-[11px] sm:text-xs tracking-[0.22em] text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors px-6 sm:px-8 whitespace-nowrap">
                  {item}
                </span>
                <span
                  className="w-1.5 h-1.5 rotate-45 bg-[var(--accent-violet)] opacity-80 shrink-0"
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
