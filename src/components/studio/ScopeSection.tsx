import React from 'react';
import { Check, Minus } from 'lucide-react';
import { portfolioConfig } from '@/config/portfolio.config';
import { ScrollDynamicBlock } from '@/components/motion/ScrollDynamics';
import { SpotlightCard } from '@/components/motion/SpotlightCard';

export const ScopeSection: React.FC = () => {
  const { scope } = portfolioConfig.studio;
  const { data } = scope;

  return (
    <section
      id="scope"
      className="py-20 sm:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto scroll-mt-24 overflow-x-clip"
      aria-labelledby="scope-heading"
    >
      <ScrollDynamicBlock direction="up" distance={40}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 border-b border-[var(--border-subtle)]">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] text-[var(--accent-violet-light)] tracking-[0.18em] uppercase">
              {scope.tag}
            </span>
            <h2
              id="scope-heading"
              className="font-script text-4xl sm:text-5xl lg:text-6xl tracking-normal leading-[1.2] text-[var(--text-primary)] mt-2 overflow-visible"
            >
              {scope.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md">
            {scope.subtitle}
          </p>
        </div>
      </ScrollDynamicBlock>

      {/* Two-Column Scope Comparison Matrix with Gold Spotlight & 4D Tilt */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <ScrollDynamicBlock direction="left" distance={45} className="lg:col-span-7">
          <SpotlightCard
            active
            className="h-full p-6 sm:p-8 gold-shimmer-card shadow-lg"
          >
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[var(--accent-violet)] via-[var(--accent-cyan-light)] to-[var(--accent-violet)]" />

            <div>
              <div className="pb-4 mb-5 border-b border-[var(--border-subtle)]">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]">
                  {data.includedTitle}
                </h3>
                <p className="font-mono text-xs text-[var(--accent-cyan)] mt-1">
                  {data.includedSubtitle}
                </p>
              </div>

              <ul className="space-y-3.5">
                {data.includedItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-primary)]"
                  >
                    <span className="mt-0.5 p-1 rounded-md bg-[var(--status-available)]/15 text-[var(--status-available)] shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightCard>
        </ScrollDynamicBlock>

        <ScrollDynamicBlock direction="right" distance={45} className="lg:col-span-5">
          <SpotlightCard className="h-full p-6 sm:p-8 gold-shimmer-card border-[var(--border-medium)] bg-[var(--surface-base)]/80">
            <div>
              <div className="pb-4 mb-5 border-b border-[var(--border-subtle)]">
                <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">
                  {data.excludedTitle}
                </h3>
                <p className="font-mono text-xs text-[var(--accent-violet-light)] mt-1">
                  {data.excludedSubtitle}
                </p>
              </div>

              <ul className="space-y-3.5">
                {data.excludedItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[var(--text-secondary)]"
                  >
                    <span className="mt-0.5 p-1 rounded-md bg-[var(--accent-violet)]/12 border border-[var(--border-subtle)] text-[var(--accent-violet-light)] shrink-0">
                      <Minus className="w-3.5 h-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-[var(--border-subtle)] font-mono text-[11px] text-[var(--text-secondary)]">
              Transparent boundaries ensure focused engineering quality.
            </div>
          </SpotlightCard>
        </ScrollDynamicBlock>
      </div>
    </section>
  );
};
