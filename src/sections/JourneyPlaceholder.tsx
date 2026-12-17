import React, { useState } from 'react';
import { Milestone, Award, FileSpreadsheet, ArrowUpRight } from 'lucide-react';
import { portfolioConfig } from '@/config/portfolio.config';
import { ScrollDynamicBlock } from '@/components/motion/ScrollDynamics';
import { CertificatesModal } from '@/components/studio/CertificatesModal';

export const JourneyPlaceholder: React.FC = () => {
  const [isCertsOpen, setIsCertsOpen] = useState(false);

  return (
    <section 
      id="journey" 
      className="py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto scroll-mt-24 overflow-x-clip"
      aria-label="Engineering Journey Timeline"
    >
      <ScrollDynamicBlock direction="up" distance={44}>
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--accent-violet-light)] mb-4">
            <Milestone className="w-3.5 h-3.5" />
            <span>ROADMAP · PART 10 FOUNDATION</span>
          </div>
          <h2 className="font-script text-4xl sm:text-5xl lg:text-[3.35rem] tracking-normal leading-[1.2] text-[var(--text-primary)] overflow-visible">
            Engineering Trajectory &amp; Milestones
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)]">
            An evolving record of academic progression, verified certifications, and technical challenges.
          </p>
        </div>
      </ScrollDynamicBlock>

      <ScrollDynamicBlock direction="up" distance={52}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Interactive Verified Certifications Card */}
          <button
            type="button"
            onClick={() => setIsCertsOpen(true)}
            className="glass-panel gold-shimmer-card p-6 rounded-xl flex items-center justify-between gap-4 text-left border border-[var(--border-medium)] hover:border-[var(--border-active)] transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="p-3 rounded-xl bg-[var(--accent-violet)]/12 text-[var(--accent-violet-light)] shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display font-semibold text-base text-[var(--text-primary)] group-hover:text-[var(--accent-violet-light)] transition-colors">
                  Verified Certifications
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  Click to view all {portfolioConfig.certificates.length} verified engineering &amp; AI credentials.
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--surface-elevated)] border border-[var(--border-subtle)] font-mono text-[10px] text-[var(--accent-cyan)] shrink-0 group-hover:border-[var(--border-active)]">
              <span>View ({portfolioConfig.certificates.length})</span>
              <ArrowUpRight className="w-3 h-3" />
            </span>
          </button>

          <div className="glass-panel p-6 rounded-xl flex items-center gap-4">
            <div className="p-3 rounded-xl bg-[var(--accent-cyan)]/10 text-[var(--accent-cyan-light)] shrink-0">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-base text-[var(--text-primary)]">
                Interactive Résumé Experience
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Target graduation: {portfolioConfig.graduationYear} ({portfolioConfig.location.city}, {portfolioConfig.location.country}).
              </p>
            </div>
          </div>
        </div>
      </ScrollDynamicBlock>

      {/* Verified Certifications Vault Modal */}
      <CertificatesModal
        isOpen={isCertsOpen}
        onClose={() => setIsCertsOpen(false)}
      />
    </section>
  );
};
