import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  GraduationCap,
  Calendar,
  MapPin,
  Compass,
  Layers,
  Plus,
  Minus,
} from 'lucide-react';
import { portfolioConfig } from '@/config/portfolio.config';
import { InteractiveProfileItem } from '@/types/portfolio.types';
import { cn } from '@/utilities/cn';

const iconMap: Record<InteractiveProfileItem['icon'], React.ReactNode> = {
  building: <Building2 className="w-3.5 h-3.5" />,
  graduation: <GraduationCap className="w-3.5 h-3.5" />,
  calendar: <Calendar className="w-3.5 h-3.5" />,
  'map-pin': <MapPin className="w-3.5 h-3.5" />,
  compass: <Compass className="w-3.5 h-3.5" />,
  sparkles: <Layers className="w-3.5 h-3.5" />,
};

export const ProfileCard: React.FC = () => {
  const { name, college, graduationYear, location, department, about } = portfolioConfig;
  const [imageError, setImageError] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(about.interactiveInfo[0]?.id ?? null);

  const hasImage = Boolean(about.profileImage) && !imageError;

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-6">
      {/* Architectural Identity Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
        className="border border-[var(--border-medium)] bg-[var(--surface-base)]/75 rounded-xl p-4 sm:p-5 relative group gold-shimmer-card"
      >
        {/* Top Calibration Strip */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border-subtle)] font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--text-muted)]">
          <span>IDENTITY · UPB-{graduationYear}</span>
          <span className="flex items-center gap-1.5 text-[var(--accent-cyan)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-available)]" />
            {location.city}
          </span>
        </div>

        {/* Portrait + Identity Metadata */}
        <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-5">
          {/* Compact Studio Portrait Aperture */}
          <div className="relative w-32 h-40 sm:w-36 sm:h-44 shrink-0 rounded-lg p-1 bg-[var(--bg-primary)] border border-[var(--border-medium)] overflow-hidden">
            <div className="relative w-full h-full rounded-md overflow-hidden bg-[var(--surface-elevated)]">
              {hasImage ? (
                <>
                  <img
                    src={about.profileImage}
                    alt={`${name} — Computer Science & Engineering student at ${college}`}
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      boxShadow: 'inset 0 0 28px rgba(6, 7, 10, 0.58)',
                    }}
                  />
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-3 bg-tech-grid text-center">
                  <span className="font-display font-semibold text-2xl text-gradient-violet-cyan">
                    UPB
                  </span>
                  <span className="font-mono text-[9px] text-[var(--text-muted)] mt-1">
                    {graduationYear}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Identity Details */}
          <div className="flex-1 flex flex-col justify-between text-center sm:text-left py-0.5 min-w-0">
            <div className="space-y-1.5">
              <span className="inline-block font-mono text-[10px] text-[var(--accent-violet-light)] tracking-[0.16em] uppercase">
                CSE Undergraduate
              </span>
              <h3 className="font-display font-bold text-xl text-[var(--text-primary)] leading-snug">
                {name}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                {college}
              </p>
              <p className="font-mono text-[11px] text-[var(--text-muted)]">
                {department}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-center sm:justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
              <span>{location.label}</span>
              <span className="text-[var(--accent-cyan)]">Class of {graduationYear}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Hairline-Divided Interactive Specification Table */}
      <div
        className="border-t border-b border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]"
        role="region"
        aria-label="Interactive Profile Specifications"
      >
        {about.interactiveInfo.map((item) => {
          const isExpanded = expandedId === item.id;
          const panelId = `profile-spec-panel-${item.id}`;
          return (
            <div key={item.id} className="transition-colors duration-200">
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-expanded={isExpanded}
                aria-controls={panelId}
                className={cn(
                  'w-full py-3.5 px-2 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none transition-colors',
                  isExpanded
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={cn(
                      'shrink-0 transition-colors',
                      isExpanded ? 'text-[var(--accent-violet-light)]' : 'text-[var(--text-muted)]'
                    )}
                  >
                    {iconMap[item.icon]}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] w-28 sm:w-36 shrink-0">
                    {item.label}
                  </span>
                  <span className="font-display font-medium text-sm text-[var(--text-primary)] truncate">
                    {item.value}
                  </span>
                </div>

                <span className="text-[var(--text-muted)] shrink-0">
                  {isExpanded ? (
                    <Minus className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <p className="pl-9 pr-4 pb-4 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.detail}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
