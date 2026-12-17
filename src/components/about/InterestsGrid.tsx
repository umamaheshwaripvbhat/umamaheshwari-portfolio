import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Lightbulb, Wrench, Layers } from 'lucide-react';
import { portfolioConfig } from '@/config/portfolio.config';
import { navigateToPage } from '@/utilities/navigation';
import { cn } from '@/utilities/cn';

export const InterestsGrid: React.FC = () => {
  const categories = portfolioConfig.about.interestedInBuilding;
  const [selectedId, setSelectedId] = useState<string>(categories[0]?.id ?? '');

  const activeCategory =
    categories.find((cat) => cat.id === selectedId) ?? categories[0];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[var(--border-subtle)]">
        <span className="font-mono text-[11px] text-[var(--accent-cyan)] tracking-[0.18em] uppercase">
          PRODUCT DIRECTION
        </span>
        <h3 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)] mt-1">
          What I&apos;m Interested in Building
        </h3>
        <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-2xl">
          Select a domain to inspect why it excites me, the problems worth solving, and the tools involved.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Category Selector Grid */}
        <div
          className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3"
          role="tablist"
          aria-label="Product domains of interest"
        >
          {categories.map((category, idx) => {
            const isSelected = category.id === activeCategory?.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`interest-panel-${category.id}`}
                onClick={() => setSelectedId(category.id)}
                className={cn(
                  'p-4 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between min-h-[100px] cursor-pointer focus-visible:outline-none',
                  isSelected
                    ? 'border-[var(--border-active)] bg-[var(--surface-elevated)]'
                    : 'border-[var(--border-subtle)] bg-[var(--surface-base)]/50 hover:border-[var(--border-medium)]'
                )}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span className="font-mono text-[10px] tracking-wider text-[var(--accent-cyan)]">
                    0{idx + 1} · {category.shortTag}
                  </span>
                  {isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-violet)]" />
                  )}
                </div>

                <div className="font-display font-bold text-base text-[var(--text-primary)] mt-3">
                  {category.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Detail Inspector Panel */}
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            {activeCategory && (
              <motion.div
                key={activeCategory.id}
                id={`interest-panel-${activeCategory.id}`}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="h-full p-6 sm:p-8 rounded-xl border border-[var(--border-medium)] bg-[var(--surface-base)]/80 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-5">
                  <div className="border-b border-[var(--border-subtle)] pb-4">
                    <span className="font-mono text-[11px] text-[var(--accent-violet-light)]">
                      {activeCategory.shortTag}
                    </span>
                    <h4 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)] mt-0.5">
                      {activeCategory.title}
                    </h4>
                  </div>

                  {/* Why It Interests Me */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-cyan)]">
                      <Lightbulb className="w-3.5 h-3.5" />
                      <span>WHY IT INTERESTS ME</span>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {activeCategory.whyItInterestsMe}
                    </p>
                  </div>

                  {/* Problems Worth Solving */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-violet-light)]">
                      <Layers className="w-3.5 h-3.5" />
                      <span>PROBLEMS IT CAN SOLVE</span>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {activeCategory.problemsToSolve}
                    </p>
                  </div>
                </div>

                {/* Footer: Technologies + Related Project */}
                <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>RELATED TECHNOLOGIES</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeCategory.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[var(--surface-elevated)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {activeCategory.relatedProject && (
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => navigateToPage('projects')}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-cyan)] hover:underline cursor-pointer"
                      >
                        <span>Explored in planned project: {activeCategory.relatedProject}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
