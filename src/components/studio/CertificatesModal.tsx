import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Award, ExternalLink, FileText, Image as ImageIcon, ShieldCheck } from 'lucide-react';
import { portfolioConfig } from '@/config/portfolio.config';
import { CertificateItem } from '@/types/portfolio.types';
import { cn } from '@/utilities/cn';

interface CertificatesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORIES: ('All' | CertificateItem['category'])[] = [
  'All',
  'AI & Automation',
  'Systems & Linux',
  'Web & Git',
  'Programming',
];

export const CertificatesModal: React.FC<CertificatesModalProps> = ({ isOpen, onClose }) => {
  const certs = portfolioConfig.certificates;
  const [filter, setFilter] = useState<'All' | CertificateItem['category']>('All');
  const [selectedCert, setSelectedCert] = useState<CertificateItem>(certs[0]);

  const filteredCerts =
    filter === 'All' ? certs : certs.filter((c) => c.category === filter);

  useEffect(() => {
    if (!filteredCerts.some((c) => c.id === selectedCert?.id) && filteredCerts[0]) {
      setSelectedCert(filteredCerts[0]);
    }
  }, [filter, filteredCerts, selectedCert]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 18 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            className="relative z-10 w-full max-w-6xl h-[88vh] flex flex-col glass-panel-elevated rounded-xl border border-[var(--border-medium)] shadow-2xl overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Verified Certifications Vault"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[var(--border-subtle)] bg-[var(--surface-base)]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[var(--accent-violet)]/12 border border-[var(--accent-violet)]/30 text-[var(--accent-violet-light)]">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text-primary)]">
                    Verified Certifications Vault
                  </h3>
                  <p className="font-mono text-[11px] text-[var(--accent-cyan)]">
                    {certs.length} Credentials · {portfolioConfig.name}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] transition-colors cursor-pointer"
                aria-label="Close Certifications Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Category Filter Bar */}
            <div className="flex flex-wrap items-center gap-1.5 px-5 sm:px-7 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60">
              {CATEGORIES.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={cn(
                      'px-3 py-1 rounded-lg font-mono text-[11px] transition-all cursor-pointer border',
                      active
                        ? 'bg-[var(--accent-violet)] text-[#050506] border-[var(--accent-violet)] font-semibold'
                        : 'bg-transparent border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    )}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Main Split Body: Certificate List (Left) + Live Previewer (Right) */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0">
              {/* Left List */}
              <div className="lg:col-span-5 overflow-y-auto border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)] max-h-[34vh] lg:max-h-none">
                {filteredCerts.map((cert, idx) => {
                  const isSelected = selectedCert?.id === cert.id;
                  return (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className={cn(
                        'w-full p-4 text-left transition-all flex items-start justify-between gap-3 cursor-pointer',
                        isSelected
                          ? 'bg-[var(--surface-elevated)] border-l-2 border-l-[var(--accent-violet)]'
                          : 'hover:bg-[var(--surface-base)]/60'
                      )}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 font-mono text-[10px] text-[var(--accent-cyan)]">
                          <span>0{idx + 1}</span>
                          <span>//</span>
                          <span className="truncate">{cert.issuer}</span>
                        </div>
                        <div className="font-display font-semibold text-sm text-[var(--text-primary)] leading-snug">
                          {cert.title}
                        </div>
                        <div className="font-mono text-[11px] text-[var(--text-muted)]">
                          {cert.date} · {cert.category}
                        </div>
                      </div>

                      <span className="p-1.5 rounded-md bg-[var(--surface-base)] border border-[var(--border-subtle)] text-[var(--text-muted)] shrink-0">
                        {cert.fileType === 'image' ? (
                          <ImageIcon className="w-3.5 h-3.5 text-[var(--accent-violet-light)]" />
                        ) : (
                          <FileText className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Live Certificate Previewer */}
              <div className="lg:col-span-7 flex flex-col bg-[var(--bg-primary)]/90 min-h-0">
                {selectedCert && (
                  <>
                    {/* Preview Toolbar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-[var(--border-subtle)] bg-[var(--surface-base)]/70">
                      <div className="min-w-0">
                        <div className="font-display font-semibold text-sm text-[var(--text-primary)] truncate">
                          {selectedCert.title}
                        </div>
                        <div className="font-mono text-[11px] text-[var(--text-muted)]">
                          {selectedCert.issuer} · {selectedCert.date}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {selectedCert.verifyUrl && (
                          <a
                            href={selectedCert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--status-available)]/12 border border-[var(--status-available)]/30 font-mono text-[11px] text-[var(--status-available)] hover:brightness-110 transition-all"
                          >
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>Credly Verify</span>
                          </a>
                        )}
                        <a
                          href={encodeURI(selectedCert.fileUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent-violet)] text-[#050506] font-mono text-[11px] font-semibold hover:brightness-110 transition-all"
                        >
                          <span>Open File</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    {/* Embedded Viewer (PNG Image or PDF Frame) */}
                    <div className="flex-1 p-4 overflow-auto flex items-center justify-center min-h-0">
                      {selectedCert.fileType === 'image' ? (
                        <img
                          src={encodeURI(selectedCert.fileUrl)}
                          alt={selectedCert.title}
                          className="max-w-full max-h-full object-contain rounded-lg border border-[var(--border-medium)] shadow-xl"
                        />
                      ) : (
                        <iframe
                          src={`${encodeURI(selectedCert.fileUrl)}#toolbar=0&navpanes=0`}
                          title={selectedCert.title}
                          className="w-full h-full min-h-[320px] rounded-lg border border-[var(--border-medium)] bg-white"
                        />
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
