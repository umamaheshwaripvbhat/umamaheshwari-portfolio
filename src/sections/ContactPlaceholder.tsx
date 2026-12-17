import React, { useState } from 'react';
import { Mail, Phone, Send, Copy, Check } from 'lucide-react';
import { portfolioConfig } from '@/config/portfolio.config';
import { Button } from '@/components/ui/Button';
import { ScrollDynamicBlock } from '@/components/motion/ScrollDynamics';

const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

export const ContactPlaceholder: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const emailAddress = portfolioConfig.socials.email.replace('mailto:', '');
  const phoneNumber = portfolioConfig.socials.phone;

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto scroll-mt-24 overflow-x-clip"
      aria-label="Connect"
    >
      <ScrollDynamicBlock direction="scale" distance={48}>
        <div className="glass-panel-elevated gold-shimmer-card p-8 sm:p-14 rounded-xl border border-[var(--border-medium)] max-w-4xl mx-auto text-center relative overflow-hidden shadow-2xl">
          <div
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-[110px] pointer-events-none opacity-25"
            style={{ background: 'var(--accent-violet)' }}
          />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--status-available)] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-available)] animate-pulse" />
              <span>CONNECT · {portfolioConfig.status.responseTime}</span>
            </div>

            <h2 className="font-script text-4xl sm:text-5xl lg:text-6xl leading-[1.2] text-[var(--text-primary)] tracking-normal overflow-visible">
              Let’s Build Something{' '}
              <span className="gold-shimmer-text">
                Exceptional.
              </span>
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
              Open to engineering internships, software research collaborations, and ambitious creative technology projects.
            </p>

            {/* Primary Action Buttons: Phone -> Email -> GitHub */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Button
                variant="primary"
                size="lg"
                href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
                icon={<Phone className="w-4 h-4" />}
              >
                Call {phoneNumber}
              </Button>

              <Button
                variant="secondary"
                size="lg"
                href={portfolioConfig.socials.email}
                icon={<Send className="w-4 h-4" />}
              >
                Send Email
              </Button>

              <Button
                variant="glass"
                size="lg"
                href={portfolioConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                icon={<GithubIcon className="w-4 h-4" />}
              >
                GitHub
              </Button>
            </div>

            {/* Direct Connect Strip: Phone -> Email -> GitHub */}
            <div className="mt-12 pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--text-muted)]">
              <button
                type="button"
                onClick={() => handleCopy(phoneNumber, 'phone')}
                className="inline-flex items-center gap-2 hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                title="Copy phone number"
              >
                <Phone className="w-3.5 h-3.5 text-[var(--accent-violet-light)]" />
                <span>{phoneNumber}</span>
                {copiedField === 'phone' ? (
                  <Check className="w-3.5 h-3.5 text-[var(--status-available)]" />
                ) : (
                  <Copy className="w-3 h-3 opacity-60" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy(emailAddress, 'email')}
                className="inline-flex items-center gap-2 hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                title="Copy email address"
              >
                <Mail className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                <span>{emailAddress}</span>
                {copiedField === 'email' ? (
                  <Check className="w-3.5 h-3.5 text-[var(--status-available)]" />
                ) : (
                  <Copy className="w-3 h-3 opacity-60" />
                )}
              </button>

              <a
                href={portfolioConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[var(--text-primary)] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5 text-[var(--accent-violet-light)]" />
                <span>github.com/umamaheshwaripvbhat</span>
              </a>
            </div>
          </div>
        </div>
      </ScrollDynamicBlock>
    </section>
  );
};
