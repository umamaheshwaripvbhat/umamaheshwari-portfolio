import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import entryImg from '@/assets/intro/intro-1-entry.jpg';
import walkImg from '@/assets/intro/intro-2-walk.jpg';
import seatedImg from '@/assets/intro/intro-3-seated.jpg';
import gazeImg from '@/assets/intro/intro-4-gaze.jpg';

interface CinematicIntroProps {
  onComplete: () => void;
}

type ShotIndex = 0 | 1 | 2 | 3;

const SHOTS = [
  {
    id: 'entry',
    src: entryImg,
    label: 'SHOT 01 · THE DOORS OPEN',
    initial: { scale: 1.05, x: -12, y: 4 },
    animate: { scale: 1.15, x: 8, y: -4 },
    duration: 2.3,
  },
  {
    id: 'walk',
    src: walkImg,
    label: 'SHOT 02 · COMMANDING THE FLOOR',
    initial: { scale: 1.08, x: 10, y: 6 },
    animate: { scale: 1.18, x: -8, y: -4 },
    duration: 2.3,
  },
  {
    id: 'seated',
    src: seatedImg,
    label: 'SHOT 03 · THE HEAD OF THE TABLE',
    initial: { scale: 1.04, x: 0, y: 6 },
    animate: { scale: 1.14, x: 0, y: -4 },
    duration: 2.2,
  },
  {
    id: 'gaze',
    src: gazeImg,
    label: 'SHOT 04 · UB & CO',
    initial: { scale: 1.04, x: 0, y: 4 },
    animate: { scale: 1.22, x: 0, y: -8 },
    duration: 2.4,
  },
] as const;

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const [shotIndex, setShotIndex] = useState<ShotIndex>(0);
  const [isDissolving, setIsDissolving] = useState(false);
  const completedRef = useRef(false);

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    document.body.style.overflow = 'unset';
    onComplete();
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const t1 = window.setTimeout(() => setShotIndex(1), 1850);
    const t2 = window.setTimeout(() => setShotIndex(2), 3750);
    const t3 = window.setTimeout(() => setShotIndex(3), 5550);
    const tDissolve = window.setTimeout(() => setIsDissolving(true), 7450);
    const tDone = window.setTimeout(() => finishIntro(), 8350);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tDissolve);
      window.clearTimeout(tDone);
      document.body.style.overflow = prevOverflow || 'unset';
    };
  }, []);

  const currentShot = SHOTS[shotIndex];

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isDissolving ? 0 : 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[120] bg-[#080808] overflow-hidden select-none"
      aria-label="UB & CO Cinematic Entrance"
    >
      {/* Chronological Photorealistic Cinema Shots with Overlapping Cross-Dissolve & Camera Dolly */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentShot.id}
          initial={{ opacity: shotIndex === 0 ? 1 : 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full overflow-hidden"
        >
          <motion.img
            src={currentShot.src}
            alt={currentShot.label}
            initial={currentShot.initial}
            animate={currentShot.animate}
            transition={{ duration: currentShot.duration, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full h-full object-cover object-center will-change-transform"
          />

          {/* Warm Luxury Vignette & Subtle Film Contrast */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 85% 75% at 50% 45%, transparent 35%, rgba(8,8,8,0.48) 78%, rgba(8,8,8,0.88) 100%)',
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Top Cinema Letterbox Bar */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: isDissolving ? '-100%' : 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 inset-x-0 h-10 sm:h-14 bg-[#080808] border-b border-[#C8A96A]/15 z-20 flex items-center justify-between px-6 sm:px-10"
      >
        <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#A69C90]">
          UB &amp; CO · EXECUTIVE BOARDROOM
        </span>
        <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#C8A96A]">
          THE CEO&apos;S ARRIVAL
        </span>
      </motion.div>

      {/* Editorial Narrative Signature */}
      <AnimatePresence>
        {!isDissolving && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-x-0 bottom-16 sm:bottom-20 z-20 px-6 sm:px-12 max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 pointer-events-none"
          >
            <div>
              <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#E8D7B7]/90 mb-1">
                {currentShot.label}
              </p>
              <h2 className="font-script text-4xl sm:text-6xl text-[#F3EFE7] leading-[1.2] drop-shadow-[0_4px_24px_rgba(0,0,0,0.92)]">
                Umamaheshwari{' '}
                <span className="font-display italic text-2xl sm:text-4xl text-[#C8A96A]">
                  PV Bhat
                </span>
              </h2>
            </div>

            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#E8D7B7]/70">
              THE DIGITAL ENGINEERING STUDIO
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Cinema Letterbox Bar + Progress + Skip */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: isDissolving ? '100%' : 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 inset-x-0 h-12 sm:h-16 bg-[#080808] border-t border-[#C8A96A]/15 z-20 flex items-center justify-between px-6 sm:px-10"
      >
        <div className="w-32 sm:w-48 h-[1px] bg-[#171412] overflow-hidden rounded-full">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 7.45, ease: 'linear' }}
            className="h-full origin-left bg-gradient-to-r from-[#C8A96A] to-[#E8D7B7]"
          />
        </div>

        <button
          type="button"
          onClick={finishIntro}
          className="pointer-events-auto font-mono text-[10px] tracking-[0.22em] uppercase text-[#E8D7B7]/80 hover:text-[#F3EFE7] px-3 py-1.5 rounded-full border border-[#C8A96A]/30 hover:border-[#C8A96A] transition-colors cursor-pointer"
        >
          Skip Intro →
        </button>
      </motion.div>
    </motion.div>
  );
};
