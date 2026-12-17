import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MessageSquare, FileText } from 'lucide-react';
import { portfolioConfig } from '@/config/portfolio.config';
import { AnimatedRoleSwitcher } from '@/components/hero/AnimatedRoleSwitcher';
import { HeroVisualCenterpiece } from '@/components/hero/HeroVisualCenterpiece';
import { AvailabilityWidget } from '@/components/hero/AvailabilityWidget';
import { ResumeModal } from '@/components/hero/ResumeModal';
import { ScrollIndicator } from '@/components/hero/ScrollIndicator';
import { Button } from '@/components/ui/Button';
import { Theme } from '@/hooks/useTheme';
import { navigateToPage } from '@/utilities/navigation';

interface HeroSectionProps {
  theme?: Theme;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ theme = 'dark' }) => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const { hero, name, college, graduationYear, location } = portfolioConfig;
  const firstName = name.split(' ')[0] ?? name;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const sculptureY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const sculptureScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const sculptureRotateX = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 42]);

  const handleResumeClick = () => {
    if (hero.ctaResume.isAvailable && hero.ctaResume.url) {
      window.open(hero.ctaResume.url, '_blank', 'noopener,noreferrer');
    } else {
      setIsResumeModalOpen(true);
    }
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-6 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto overflow-hidden"
      aria-label="Studio Hero Introduction"
    >
      {/* Top Studio Metadata Hairline */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)] font-mono text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-[var(--text-muted)]"
      >
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-violet)] animate-pulse" />
          <span className="text-[var(--text-primary)] font-medium">Software Engineering Studio</span>
        </div>
        <div className="hidden sm:block">
          {college} · CSE &apos;{String(graduationYear).slice(-2)}
        </div>
        <div>{location.city}, {location.country}</div>
      </motion.div>

      {/* Oversized Editorial Headline Stage with Scroll Parallax & Metallic Shimmer */}
      <motion.div
        style={{ y: headlineY }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="pt-6 sm:pt-8 pb-2"
      >
        <h1 className="font-script text-[2.85rem] sm:text-[4.25rem] lg:text-[5.45rem] xl:text-[6.2rem] tracking-normal leading-[1.2] text-[var(--text-primary)] max-w-5xl overflow-visible">
          <span className="gold-shimmer-text">
            {firstName}
          </span>{' '}
          <span className="text-[var(--text-primary)]">
            {name.replace(/^Umamaheshwari\s*/i, '')}
          </span>
        </h1>
      </motion.div>

      {/* Spatial Asymmetric Lower Stage: Interactive Details + Kinetic 3D Sculpture */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center my-auto py-2">
        {/* Left: Role Switcher, Narrative, CTAs, Telemetry */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex flex-col items-start space-y-6"
        >
          <AnimatedRoleSwitcher roles={hero.animatedRoles} />

          <p className="text-sm sm:text-base lg:text-[17px] text-[var(--text-secondary)] leading-relaxed max-w-xl font-sans">
            {hero.subheadline}
          </p>

          {/* Refined Action Row with Shimmer Sweep */}
          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            <Button
              variant="primary"
              size="md"
              onClick={() => navigateToPage('projects')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              {hero.ctaPrimary.label}
            </Button>

            <Button
              variant="secondary"
              size="md"
              onClick={() => navigateToPage('contact')}
              icon={<MessageSquare className="w-4 h-4" />}
            >
              {hero.ctaSecondary.label}
            </Button>

            <Button
              variant="glass"
              size="md"
              onClick={handleResumeClick}
              icon={<FileText className="w-4 h-4" />}
            >
              {hero.ctaResume.label}
            </Button>
          </div>

          <AvailabilityWidget />
        </motion.div>

        {/* Right: 4D Kinetic Tesseract Centerpiece with 3D Scroll Depth */}
        <motion.div
          style={{
            transformPerspective: 1100,
            y: sculptureY,
            scale: sculptureScale,
            rotateX: sculptureRotateX,
          }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex items-center justify-center relative"
        >
          <HeroVisualCenterpiece theme={theme} />
        </motion.div>
      </div>

      {/* Bottom Scroll Prompt */}
      <div className="flex justify-center pt-2">
        <ScrollIndicator />
      </div>

      {/* Résumé Modal Fallback */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </section>
  );
};
