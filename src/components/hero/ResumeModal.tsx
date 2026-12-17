import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, Send, GraduationCap, Award, Globe } from 'lucide-react';
import { portfolioConfig } from '@/config/portfolio.config';
import { Button } from '@/components/ui/Button';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const { name, socials, location, resumeSummary } = portfolioConfig;

  // Lock background page scroll & bind Escape key while modal is open
  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Engineering Résumé Overview"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container with Isolated Scroll Body */}
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 16 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-2xl max-h-[85vh] flex flex-col glass-panel-elevated rounded-xl border border-[var(--border-medium)] shadow-2xl overflow-hidden"
          >
            {/* Fixed Header */}
            <div className="flex items-center justify-between gap-3 px-6 sm:px-8 pt-6 pb-4 border-b border-[var(--border-subtle)] shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-3 rounded-xl bg-[var(--accent-violet)]/10 border border-[var(--accent-violet)]/25 text-[var(--accent-violet-light)] shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text-primary)] truncate">
                    {name} — Résumé Overview
                  </h3>
                  <p className="font-mono text-xs text-[var(--accent-cyan)] truncate">
                    {location.label} · {socials.phone} · {socials.email.replace('mailto:', '')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] transition-colors cursor-pointer shrink-0"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Independently Scrollable Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-6 sm:px-8 py-5 space-y-5 text-sm text-[var(--text-secondary)]">
              {resumeSummary && (
                <>
                  {/* Education */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-violet-light)] uppercase tracking-wider">
                      <GraduationCap className="w-4 h-4" />
                      <span>Education</span>
                    </div>
                    <div className="space-y-2">
                      {resumeSummary.education.map((edu) => (
                        <div
                          key={edu.degree}
                          className="p-3 rounded-lg bg-[var(--surface-base)] border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                        >
                          <div>
                            <div className="font-semibold text-[var(--text-primary)] text-xs sm:text-sm">
                              {edu.degree}
                            </div>
                            <div className="text-xs text-[var(--text-muted)]">
                              {edu.institution}
                            </div>
                          </div>
                          <span className="font-mono text-[11px] text-[var(--accent-cyan)] shrink-0">
                            {edu.year}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Certifications */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-cyan)] uppercase tracking-wider">
                      <Award className="w-4 h-4" />
                      <span>Certifications</span>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {resumeSummary.certifications.map((cert) => (
                        <li
                          key={cert}
                          className="p-2.5 rounded-lg bg-[var(--surface-base)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)]"
                        >
                          {cert}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Languages */}
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border-subtle)]">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] mr-1">
                      <Globe className="w-3.5 h-3.5 text-[var(--accent-violet-light)]" />
                      Languages:
                    </span>
                    {resumeSummary.languages.map((lang) => (
                      <span
                        key={lang}
                        className="px-2.5 py-0.5 rounded-full bg-[var(--surface-elevated)] border border-[var(--border-subtle)] font-mono text-[11px] text-[var(--text-primary)]"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Fixed Footer */}
            <div className="flex flex-col sm:flex-row items-center justify-end gap-3 px-6 sm:px-8 py-4 border-t border-[var(--border-subtle)] bg-[var(--surface-base)]/60 shrink-0">
              <Button variant="secondary" size="md" onClick={onClose} className="w-full sm:w-auto">
                Close
              </Button>
              <Button
                variant="primary"
                size="md"
                href={socials.email}
                icon={<Send className="w-4 h-4" />}
                className="w-full sm:w-auto"
              >
                Email Direct
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
