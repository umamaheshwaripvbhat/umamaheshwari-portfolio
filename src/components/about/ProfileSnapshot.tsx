import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Braces } from 'lucide-react';
import { portfolioConfig } from '@/config/portfolio.config';

export const ProfileSnapshot: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const { snapshot } = portfolioConfig.about;

  const formattedJson = JSON.stringify(snapshot, null, 2);
  const lines = formattedJson.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = formattedJson;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const renderHighlightedLine = (line: string) => {
    const keyValMatch = line.match(/^(\s*)"([^"]+)":\s*(.+)$/);
    if (keyValMatch) {
      const [, indent, key, rest] = keyValMatch;
      const isArrayStart = rest === '[';
      const isNumberString = rest.includes(`"${snapshot.graduation}"`);
      return (
        <>
          <span>{indent}</span>
          <span className="text-[var(--accent-cyan-light)]">&quot;{key}&quot;</span>
          <span className="text-[var(--text-muted)]">: </span>
          {isArrayStart ? (
            <span className="text-[var(--text-muted)]">[</span>
          ) : (
            <span
              className={
                isNumberString
                  ? 'text-[var(--accent-violet-light)]'
                  : 'text-[var(--text-primary)]'
              }
            >
              {rest}
            </span>
          )}
        </>
      );
    }

    const arrayItemMatch = line.match(/^(\s*)"([^"]+)"(,?)$/);
    if (arrayItemMatch) {
      const [, indent, item, comma] = arrayItemMatch;
      return (
        <>
          <span>{indent}</span>
          <span className="text-[var(--status-available)]">&quot;{item}&quot;</span>
          <span className="text-[var(--text-muted)]">{comma}</span>
        </>
      );
    }

    return <span className="text-[var(--text-muted)]">{line}</span>;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45 }}
      className="border border-[var(--border-medium)] bg-[var(--surface-base)]/80 rounded-xl overflow-hidden"
    >
      {/* Inspector Header Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[var(--surface-elevated)]/80 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-medium)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-medium)]" />
          </div>
          <div className="flex items-center gap-1.5 pl-2 border-l border-[var(--border-subtle)]">
            <Braces className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
            <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
              profile.snapshot.json
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Profile snapshot copied' : 'Copy profile snapshot JSON'}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono bg-[var(--surface-base)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-active)] transition-all cursor-pointer"
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="copied"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="inline-flex items-center gap-1.5 text-[var(--status-available)]"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Copied!</span>
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="inline-flex items-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy JSON</span>
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Line-numbered Syntax Highlighted JSON */}
      <div className="p-3.5 sm:p-4 bg-[var(--surface-base)]/65 font-mono text-[11.5px] sm:text-[12.5px] leading-relaxed overflow-x-auto">
        {lines.map((line, i) => (
          <div key={i} className="flex items-start gap-3 sm:gap-4 hover:bg-[var(--surface-elevated)]/30 px-1 rounded">
            <span className="select-none text-[10px] text-[var(--text-muted)]/50 w-5 text-right shrink-0 pt-0.5">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="whitespace-pre-wrap break-words min-w-0 flex-1">
              {renderHighlightedLine(line)}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
