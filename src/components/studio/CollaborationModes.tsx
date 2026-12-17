import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { portfolioConfig } from '@/config/portfolio.config';
import { Button } from '@/components/ui/Button';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { ScrollDynamicBlock } from '@/components/motion/ScrollDynamics';
import { navigateToPage } from '@/utilities/navigation';
import { cn } from '@/utilities/cn';

export const CollaborationModes: React.FC = () => {
  const { collaboration } = portfolioConfig.studio;

  return (
    <section
      id="collaborate"
      className="py-20 sm:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto scroll-mt-24 overflow-x-clip"
      aria-labelledby="collaboration-heading"
    >
      <ScrollDynamicBlock direction="up" distance={40}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 border-b border-[var(--border-subtle)]">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] text-[var(--accent-cyan)] tracking-[0.18em] uppercase">
              {collaboration.tag}
            </span>
            <h2
              id="collaboration-heading"
              className="font-script text-4xl sm:text-5xl lg:text-6xl tracking-normal leading-[1.2] text-[var(--text-primary)] mt-2 overflow-visible"
            >
              {collaboration.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md">
            {collaboration.subtitle}
          </p>
        </div>
      </ScrollDynamicBlock>

      <ScrollDynamicBlock direction="up" distance={58}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {collaboration.modes.map((mode) => (
            <SpotlightCard
              key={mode.id}
              active={Boolean(mode.featured)}
              className={cn('p-6 sm:p-8', mode.featured && 'shadow-xl gold-shimmer-card')}
            >
              {mode.featured && (
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[var(--accent-violet)] via-[var(--accent-cyan-light)] to-[var(--accent-violet)]" />
              )}

              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-widest uppercase text-[var(--accent-violet-light)]">
                    {mode.tierTag}
                  </span>
                  <span
                    className={cn(
                      'px-2.5 py-0.5 rounded-full font-mono text-[10px] border',
                      mode.featured
                        ? 'bg-[var(--status-available)]/10 border-[var(--status-available)]/30 text-[var(--status-available)]'
                        : 'bg-[var(--surface-base)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                    )}
                  >
                    {mode.availability}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]">
                    {mode.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {mode.description}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-[var(--border-subtle)]">
                  {mode.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                      <Check className="w-4 h-4 text-[var(--accent-cyan)] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <Button
                  variant={mode.featured ? 'primary' : 'secondary'}
                  size="md"
                  onClick={() => navigateToPage('contact')}
                  icon={<ArrowRight className="w-4 h-4" />}
                  className="w-full"
                >
                  {mode.ctaLabel}
                </Button>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </ScrollDynamicBlock>
    </section>
  );
};
