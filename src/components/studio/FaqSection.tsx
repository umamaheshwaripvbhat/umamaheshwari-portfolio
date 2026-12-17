import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { portfolioConfig } from '@/config/portfolio.config';
import { ScrollDynamicBlock } from '@/components/motion/ScrollDynamics';
import { cn } from '@/utilities/cn';

export const FaqSection: React.FC = () => {
  const { faq } = portfolioConfig.studio;
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="py-20 sm:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto scroll-mt-24 overflow-x-clip"
      aria-labelledby="faq-heading"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <ScrollDynamicBlock direction="left" distance={44} className="lg:col-span-5 space-y-3">
          <span className="font-mono text-[11px] text-[var(--accent-violet-light)] tracking-[0.18em] uppercase">
            {faq.tag}
          </span>
          <h2
            id="faq-heading"
            className="font-script text-4xl sm:text-5xl lg:text-[3.25rem] tracking-normal leading-[1.2] text-[var(--text-primary)] overflow-visible"
          >
            {faq.title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {faq.subtitle}
          </p>
        </ScrollDynamicBlock>

        <ScrollDynamicBlock
          direction="right"
          distance={44}
          className="lg:col-span-7 border-t border-b border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]"
        >
          {faq.items.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full py-5 px-2 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none group"
                >
                  <div className="flex items-baseline gap-3.5 min-w-0">
                    <span className="font-mono text-xs text-[var(--accent-cyan)] shrink-0">
                      0{idx + 1}
                    </span>
                    <span
                      className={cn(
                        'font-display font-semibold text-base sm:text-lg transition-colors',
                        isOpen
                          ? 'text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'
                      )}
                    >
                      {item.question}
                    </span>
                  </div>

                  <span className="p-1.5 rounded-md border border-[var(--border-subtle)] text-[var(--text-muted)] shrink-0">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5 text-[var(--accent-violet-light)]" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24 }}
                      className="overflow-hidden"
                    >
                      <p className="pl-9 pr-4 pb-5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </ScrollDynamicBlock>
      </div>
    </section>
  );
};
