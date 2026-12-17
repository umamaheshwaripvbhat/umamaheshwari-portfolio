import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { navigateToPage } from '@/utilities/navigation';

interface ScrollIndicatorProps {
  onExplore?: () => void;
}

export const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({ onExplore }) => {
  const [warping, setWarping] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setWarping(true);
    onExplore?.();

    setTimeout(() => {
      navigateToPage('about');
    }, 320);

    setTimeout(() => {
      setWarping(false);
    }, 1000);
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={handleClick}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="relative inline-flex flex-col items-center gap-2 select-none group cursor-pointer focus-visible:outline-none"
        aria-label="Enter About section with 3D portal transition"
      >
        <span className="font-mono text-[10px] tracking-widest uppercase text-[var(--text-muted)] group-hover:text-[var(--accent-violet-light)] transition-colors">
          Click to Explore
        </span>
        <div className="w-5 h-8 rounded-full border border-[var(--border-medium)] flex items-start justify-center p-1 group-hover:border-[var(--accent-violet)] transition-colors">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 rounded-full bg-[var(--accent-violet)]"
          />
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-violet)] -mt-1 animate-bounce" />
      </motion.button>

      {/* 3D Spatial Gold Portal Warp Overlay on Explore Click */}
      <AnimatePresence>
        {warping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[70] pointer-events-none flex items-center justify-center overflow-hidden"
            style={{ perspective: '900px' }}
            aria-hidden="true"
          >
            {[0, 1, 2].map((ringIdx) => (
              <motion.div
                key={ringIdx}
                initial={{ scale: 0.15, opacity: 0.9, rotateX: 55 }}
                animate={{ scale: 4.5, opacity: 0, rotateX: 0 }}
                transition={{
                  duration: 0.85,
                  delay: ringIdx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute w-64 h-64 rounded-full border-2 border-[var(--accent-violet-light)] shadow-[0_0_40px_rgba(212,175,55,0.45)]"
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
