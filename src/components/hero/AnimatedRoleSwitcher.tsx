import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AnimatedRoleSwitcherProps {
  roles: string[];
  intervalMs?: number;
}

export const AnimatedRoleSwitcher: React.FC<AnimatedRoleSwitcherProps> = ({
  roles,
  intervalMs = 3200,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (roles.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % roles.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [roles.length, intervalMs]);

  return (
    <div className="inline-flex items-center gap-2.5 h-9 overflow-hidden font-mono text-sm sm:text-base text-[var(--accent-cyan-light)]">
      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-violet)] shrink-0" />
      <div className="relative inline-block h-full min-w-[240px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ y: 24, opacity: 0, filter: 'blur(4px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: -24, opacity: 0, filter: 'blur(4px)' }}
            transition={{
              duration: 0.45,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="absolute inset-0 flex items-center font-medium tracking-wide"
          >
            {roles[currentIndex]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
