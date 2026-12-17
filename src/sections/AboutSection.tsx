import React from 'react';
import { User } from 'lucide-react';
import { portfolioConfig } from '@/config/portfolio.config';
import { ProfileCard } from '@/components/about/ProfileCard';
import { ProfileSnapshot } from '@/components/about/ProfileSnapshot';
import { CurrentlyExploring } from '@/components/about/ExploringCard';
import { DeveloperPhilosophy } from '@/components/about/DeveloperPhilosophy';
import { InterestsGrid } from '@/components/about/InterestsGrid';
import { ScrollDynamicBlock, ScrollParallax } from '@/components/motion/ScrollDynamics';

export const AboutSection: React.FC = () => {
  const { about, name, degree, college, graduationYear, location } = portfolioConfig;

  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto scroll-mt-24 space-y-20 sm:space-y-24 overflow-x-clip"
      aria-labelledby="about-heading"
    >
      {/* Top Asymmetric Editorial Split: Introduction + Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Narrative Intro & Snapshot (Col 6) */}
        <ScrollDynamicBlock direction="left" distance={44} className="lg:col-span-6 space-y-7">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--accent-cyan)]">
              <User className="w-3.5 h-3.5" />
              <span>{about.sectionTag}</span>
            </div>

            <h2
              id="about-heading"
              className="font-script text-4xl sm:text-5xl lg:text-6xl tracking-normal leading-[1.2] text-[var(--text-primary)] overflow-visible"
            >
              {about.headline}{' '}
              <span className="text-gradient-violet-cyan">
                {about.headlineHighlight}
              </span>
            </h2>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[var(--text-muted)] pt-1">
              <span className="text-[var(--text-primary)] font-semibold">{name}</span>
              <span>/</span>
              <span>{degree}</span>
              <span>/</span>
              <span>{college}</span>
              <span>/</span>
              <span>{location.city}</span>
              <span>/</span>
              <span className="text-[var(--accent-violet-light)]">&apos;{String(graduationYear).slice(-2)}</span>
            </div>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {about.introParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <ProfileSnapshot />
        </ScrollDynamicBlock>

        {/* Right Column: Parallax Portrait Dossier + Interactive Specs (Col 6) */}
        <ScrollDynamicBlock direction="right" distance={44} className="lg:col-span-6">
          <ScrollParallax offset={24} scaleRange={[0.97, 1.01]}>
            <ProfileCard />
          </ScrollParallax>
        </ScrollDynamicBlock>
      </div>

      {/* Subsection: Currently Exploring (Living Ecosystem) */}
      <ScrollDynamicBlock direction="up" distance={52}>
        <CurrentlyExploring />
      </ScrollDynamicBlock>

      {/* Subsection: Developer Philosophy (Editorial Manifesto) */}
      <ScrollDynamicBlock direction="scale" distance={40}>
        <DeveloperPhilosophy />
      </ScrollDynamicBlock>

      {/* Subsection: What I'm Interested in Building */}
      <ScrollDynamicBlock direction="up" distance={52}>
        <InterestsGrid />
      </ScrollDynamicBlock>
    </section>
  );
};
