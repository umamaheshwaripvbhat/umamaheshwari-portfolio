import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  Layers,
  Palette,
  Code2,
  Cpu,
  Smartphone,
  ArrowUpRight,
  GitBranch,
} from 'lucide-react';
import { portfolioConfig } from '@/config/portfolio.config';
import { ExplorationItem, ExplorationStatus } from '@/types/portfolio.types';
import { navigateToPage } from '@/utilities/navigation';
import { cn } from '@/utilities/cn';

const topicIconMap: Record<ExplorationItem['icon'], React.ReactNode> = {
  brain: <Brain className="w-4 h-4" />,
  layers: <Layers className="w-4 h-4" />,
  sparkles: <Palette className="w-4 h-4" />,
  code: <Code2 className="w-4 h-4" />,
  cpu: <Cpu className="w-4 h-4" />,
  smartphone: <Smartphone className="w-4 h-4" />,
};

const statusConfig: Record<
  ExplorationStatus,
  { label: string; shortLabel: string; badgeClass: string; dotClass: string }
> = {
  learning: {
    label: 'Currently Learning',
    shortLabel: 'Learning',
    badgeClass:
      'bg-[var(--accent-cyan)]/10 text-[var(--accent-cyan-light)] border-[var(--accent-cyan)]/30',
    dotClass: 'bg-[var(--accent-cyan)]',
  },
  experimenting: {
    label: 'Experimenting',
    shortLabel: 'Experimenting',
    badgeClass:
      'bg-[var(--accent-violet)]/12 text-[var(--accent-violet-light)] border-[var(--accent-violet)]/35',
    dotClass: 'bg-[var(--accent-violet)]',
  },
  interested: {
    label: 'Interested in Exploring',
    shortLabel: 'Interested',
    badgeClass:
      'bg-[var(--status-available)]/10 text-[var(--status-available)] border-[var(--status-available)]/30',
    dotClass: 'bg-[var(--status-available)]',
  },
};

export const CurrentlyExploring: React.FC = () => {
  const [filter, setFilter] = useState<'all' | ExplorationStatus>('all');
  const items = portfolioConfig.about.currentlyExploring;
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');

  const filteredItems =
    filter === 'all' ? items : items.filter((item) => item.status === filter);

  // Keep active selection valid when filter changes
  useEffect(() => {
    if (!filteredItems.some((i) => i.id === activeId)) {
      setActiveId(filteredItems[0]?.id ?? '');
    }
  }, [filter, filteredItems, activeId]);

  const activeItem =
    filteredItems.find((i) => i.id === activeId) ?? filteredItems[0];

  return (
    <div className="space-y-8">
      {/* Header + Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
        <div>
          <span className="font-mono text-[11px] text-[var(--accent-cyan)] tracking-[0.18em] uppercase">
            LIVING ECOSYSTEM
          </span>
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)] mt-1">
            Currently Exploring
          </h3>
          <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-xl">
            An active map of technologies, concepts, and systems under study and experimentation.
          </p>
        </div>

        {/* Stage Filter Pills */}
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter exploration topics by stage"
        >
          {(
            [
              { key: 'all', label: 'All Nodes' },
              { key: 'learning', label: 'Learning' },
              { key: 'experimenting', label: 'Experimenting' },
              { key: 'interested', label: 'Interested' },
            ] as const
          ).map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                aria-pressed={active}
                className={cn(
                  'px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer border',
                  active
                    ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-[var(--text-primary)] font-semibold'
                    : 'bg-transparent border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-medium)]'
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Ecosystem Split: Interactive Domain Index (Left) + Live Node Inspector (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left: Interactive Domain Index */}
        <div
          className="lg:col-span-6 border-t border-b border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)] flex flex-col justify-center"
          role="tablist"
          aria-label="Exploration Ecosystem Nodes"
        >
          {filteredItems.map((item, idx) => {
            const isSelected = item.id === activeItem?.id;
            const meta = statusConfig[item.status];
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(item.id)}
                onMouseEnter={() => setActiveId(item.id)}
                className={cn(
                  'w-full py-4 px-3 text-left transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none relative',
                  isSelected
                    ? 'bg-[var(--surface-elevated)]/70 text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--surface-base)]/40 hover:text-[var(--text-primary)]'
                )}
              >
                {/* Active left indicator bar */}
                {isSelected && (
                  <motion.span
                    layoutId="ecosystemActiveBar"
                    className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[var(--accent-violet)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}

                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="font-mono text-[11px] text-[var(--text-muted)] w-5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span
                    className={cn(
                      'shrink-0 transition-colors',
                      isSelected ? 'text-[var(--accent-violet-light)]' : 'text-[var(--text-muted)]'
                    )}
                  >
                    {topicIconMap[item.icon]}
                  </span>
                  <span className="font-display font-semibold text-base truncate">
                    {item.topic}
                  </span>
                </div>

                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono text-[10px] shrink-0',
                    meta.badgeClass
                  )}
                >
                  <span className={cn('w-1.5 h-1.5 rounded-full', meta.dotClass)} />
                  <span className="hidden sm:inline">{meta.shortLabel}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Live Ecosystem Connection Inspector */}
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            {activeItem && (
              <motion.div
                key={activeItem.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="h-full border border-[var(--border-medium)] bg-[var(--surface-base)]/80 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6 relative overflow-hidden"
              >
                {/* Top Node Telemetry Header */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-[var(--accent-cyan)]">
                        {topicIconMap[activeItem.icon]}
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        NODE · {activeItem.id}
                      </span>
                    </div>

                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-[10px]',
                        statusConfig[activeItem.status].badgeClass
                      )}
                    >
                      <span
                        className={cn(
                          'w-1.5 h-1.5 rounded-full',
                          statusConfig[activeItem.status].dotClass
                        )}
                      />
                      {statusConfig[activeItem.status].label}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)]">
                    {activeItem.topic}
                  </h4>

                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {activeItem.description}
                  </p>
                </div>

                {/* Connected Technologies & Project Links */}
                <div className="space-y-5 pt-4 border-t border-[var(--border-subtle)]">
                  {activeItem.technologies && activeItem.technologies.length > 0 && (
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                        <GitBranch className="w-3.5 h-3.5 text-[var(--accent-violet-light)]" />
                        <span>Connected Technologies</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activeItem.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-md bg-[var(--surface-elevated)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-primary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2">
                    {activeItem.relatedProject ? (
                      <button
                        type="button"
                        onClick={() => navigateToPage('projects')}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-cyan)] hover:underline cursor-pointer"
                      >
                        <span>Applied in planned project: {activeItem.relatedProject}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        Independent study &amp; prototyping track
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
