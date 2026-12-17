import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioConfig } from '@/config/portfolio.config';
import { cn } from '@/utilities/cn';

export const DeveloperPhilosophy: React.FC = () => {
  const principles = portfolioConfig.about.philosophy;
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activePrinciple = principles[activeIndex] ?? principles[0];

  return (
    <div className="relative py-6 sm:py-10 border-t border-b border-[var(--border-subtle)]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left / Main Editorial Stage */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[var(--accent-violet-light)] tracking-wider uppercase">
              ENGINEERING ETHOS
            </span>
            <span className="h-px flex-1 max-w-[80px] bg-[var(--border-medium)]" />
          </div>

          <div className="min-h-[150px] sm:min-h-[170px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {activePrinciple && (
                <motion.div
                  key={activePrinciple.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="space-y-4"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-sm sm:text-base text-[var(--accent-cyan)]">
                      {activePrinciple.index}
                    </span>
                    <h3 className="font-display font-medium italic text-3xl sm:text-4xl lg:text-5xl tracking-[-0.015em] text-[var(--text-primary)] leading-[1.08]">
                      {activePrinciple.statement}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base lg:text-lg text-[var(--text-secondary)] leading-relaxed max-w-xl pl-8 sm:pl-10 border-l-2 border-[var(--accent-violet)]/50">
                    {activePrinciple.subtext}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Interactive Principle Index */}
        <div
          className="lg:col-span-5 flex flex-col gap-1.5"
          role="tablist"
          aria-label="Developer Philosophy Principles"
        >
          {principles.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={cn(
                  'w-full px-4 py-3 rounded-xl text-left transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none border',
                  isActive
                    ? 'bg-[var(--surface-elevated)] border-[var(--border-active)] text-[var(--text-primary)]'
                    : 'bg-transparent border-transparent text-[var(--text-secondary)] hover:bg-[var(--surface-base)]/60 hover:text-[var(--text-primary)]'
                )}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={cn(
                      'font-mono text-xs shrink-0',
                      isActive ? 'text-[var(--accent-cyan)]' : 'text-[var(--text-muted)]'
                    )}
                  >
                    {item.index}
                  </span>
                  <span className="font-display font-semibold text-sm sm:text-base truncate">
                    {item.statement}
                  </span>
                </div>

                <span
                  className={cn(
                    'w-1.5 h-1.5 rounded-full shrink-0 transition-all',
                    isActive
                      ? 'bg-[var(--accent-violet)] scale-125'
                      : 'bg-[var(--border-medium)]'
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
