import React, { useState } from 'react';
import { Layers, ArrowUpRight, Clock } from 'lucide-react';
import { portfolioConfig } from '@/config/portfolio.config';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { ScrollDynamicBlock } from '@/components/motion/ScrollDynamics';
import medfindImg from '@/assets/project-medfind.jpg';
import resumetricImg from '@/assets/project-resumetric.jpg';
import vihaaraImg from '@/assets/project-vihaara.jpg';
import mealmatrixImg from '@/assets/project-mealmatrix.jpg';

const PROJECT_VISUALS: Record<string, { image: string; accentLabel: string }> = {
  medfind: { image: medfindImg, accentLabel: 'MOBILE · NEARBY MEDS & PHARMACY' },
  resumetric: { image: resumetricImg, accentLabel: 'AI · RESUME & INTERVIEW PREP' },
  vihaara: { image: vihaaraImg, accentLabel: 'TRAVEL · TIME-BASED DISCOVERY' },
  mealmatrix: { image: mealmatrixImg, accentLabel: 'KITCHEN · SMART RECIPE ENGINE' },
};

export const ProjectsPlaceholder: React.FC = () => {
  const [activeProjectId, setActiveProjectId] = useState<string>(
    portfolioConfig.plannedProjects[0]?.id ?? ''
  );

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto scroll-mt-24 overflow-x-clip"
      aria-label="Selected Work and Planned Systems"
    >
      <ScrollDynamicBlock direction="up" distance={40}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 border-b border-[var(--border-subtle)]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--accent-violet-light)] tracking-[0.18em] uppercase mb-2">
              <Layers className="w-3.5 h-3.5" />
              <span>SELECTED WORK · PART 3 FOUNDATION</span>
            </div>
            <h2 className="font-script text-4xl sm:text-5xl lg:text-6xl tracking-normal leading-[1.2] text-[var(--text-primary)] overflow-visible">
              Engineered Systems &amp;{' '}
              <span className="gold-shimmer-text">
                Concepts
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md">
            Core software concepts exploring AI telemetry, intelligent planning, spatial UI, and analytics. Full interactive case studies unlock in Part 3.
          </p>
        </div>
      </ScrollDynamicBlock>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {portfolioConfig.plannedProjects.map((project, idx) => {
          const isSelected = activeProjectId === project.id;
          const visual = PROJECT_VISUALS[project.id];
          return (
            <ScrollDynamicBlock
              key={project.id}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              distance={42}
            >
              <SpotlightCard
                active={isSelected}
                onClick={() => setActiveProjectId(project.id)}
                className="p-5 sm:p-6 group cursor-pointer h-full gold-shimmer-card"
              >
                {/* 3D Hover-Zoom Custom Concept Illustration */}
                <div className="relative h-48 sm:h-52 mb-5 rounded-lg overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
                  {visual?.image && (
                    <img
                      src={visual.image}
                      alt={`${project.title} — ${visual.accentLabel}`}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute bottom-2.5 left-3 font-mono text-[10px] tracking-widest text-[#E8D7B7] uppercase">
                    {visual?.accentLabel ?? project.category}
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[11px] text-[var(--accent-cyan)] tracking-wider uppercase">
                      0{idx + 1} · {project.category}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-[var(--surface-base)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] group-hover:text-[var(--accent-violet-light)] group-hover:border-[var(--border-active)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-[var(--text-primary)] group-hover:text-[var(--accent-violet-light)] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.tagline}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-[var(--surface-base)] border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-muted)] uppercase">
                    <Clock className="w-3 h-3 text-[var(--accent-violet-light)]" />
                    Case Study Soon
                  </span>
                </div>
              </SpotlightCard>
            </ScrollDynamicBlock>
          );
        })}
      </div>
    </section>
  );
};
