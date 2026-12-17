import React, { useState } from 'react';
import { portfolioConfig } from '@/config/portfolio.config';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { ScrollDynamicBlock } from '@/components/motion/ScrollDynamics';
import { cn } from '@/utilities/cn';

export const WorkflowSection: React.FC = () => {
  const { workflow } = portfolioConfig.studio;
  const [activeStep, setActiveStep] = useState<string>(workflow.steps[0]?.step ?? '01');

  return (
    <section
      id="workflow"
      className="py-20 sm:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto scroll-mt-24 overflow-x-clip"
      aria-labelledby="workflow-heading"
    >
      {/* Editorial Header */}
      <ScrollDynamicBlock direction="up" distance={40}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 border-b border-[var(--border-subtle)]">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] text-[var(--accent-cyan)] tracking-[0.18em] uppercase">
              {workflow.tag}
            </span>
            <h2
              id="workflow-heading"
              className="font-script text-4xl sm:text-5xl lg:text-6xl tracking-normal leading-[1.2] text-[var(--text-primary)] mt-2 overflow-visible"
            >
              {workflow.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md">
            {workflow.subtitle}
          </p>
        </div>
      </ScrollDynamicBlock>

      {/* 3-Step Interactive Engineering Pipeline with Scroll Dynamics */}
      <ScrollDynamicBlock direction="up" distance={60}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {workflow.steps.map((item) => {
            const isActive = activeStep === item.step;
            return (
              <SpotlightCard
                key={item.step}
                active={isActive}
                onMouseEnter={() => setActiveStep(item.step)}
                onClick={() => setActiveStep(item.step)}
                className="p-6 sm:p-7 cursor-pointer"
              >
              {/* Top Active Accent Line */}
              <div
                className={cn(
                  'absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300',
                  isActive
                    ? 'bg-gradient-to-r from-[var(--accent-violet)] to-[var(--accent-cyan)] opacity-100'
                    : 'opacity-0'
                )}
              />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      'font-mono text-2xl font-bold transition-colors',
                      isActive ? 'text-[var(--accent-cyan)]' : 'text-[var(--text-muted)]'
                    )}
                  >
                    {item.step}
                  </span>
                  <span className="font-mono text-[10px] tracking-widest uppercase text-[var(--text-muted)]">
                    {item.subtitle}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]">
                  {item.title}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
                {item.deliverables.map((del) => (
                  <span
                    key={del}
                    className="px-2.5 py-1 rounded-md bg-[var(--surface-base)] border border-[var(--border-subtle)] font-mono text-[11px] text-[var(--text-secondary)]"
                  >
                    {del}
                  </span>
                ))}
              </div>
            </SpotlightCard>
            );
          })}
        </div>
      </ScrollDynamicBlock>
    </section>
  );
};
