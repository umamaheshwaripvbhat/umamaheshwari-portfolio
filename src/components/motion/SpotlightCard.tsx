import React, { useRef, useState } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/utilities/cn';

interface SpotlightCardProps extends HTMLMotionProps<'article'> {
  children: React.ReactNode;
  active?: boolean;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className,
  active = false,
  ...props
}) => {
  const cardRef = useRef<HTMLElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });

    // Subtle 4D spatial tilt toward cursor
    const nx = (x / rect.width - 0.5) * 2;
    const ny = (y / rect.height - 0.5) * 2;
    setTilt({ rx: -ny * 3.5, ry: nx * 3.5 });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={{
        y: isHovered ? -4 : 0,
        rotateX: tilt.rx,
        rotateY: tilt.ry,
      }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      style={{
        transformPerspective: 950,
        boxShadow: isHovered
          ? '0 14px 40px -8px rgba(200, 169, 106, 0.26), 0 0 24px -4px rgba(232, 215, 183, 0.16)'
          : undefined,
      }}
      className={cn(
        'relative rounded-xl border overflow-hidden transition-all duration-300 will-change-transform',
        active
          ? 'border-[var(--border-active)] bg-[var(--surface-elevated)]/90'
          : 'border-[var(--border-subtle)] bg-[var(--surface-base)]/70 hover:border-[var(--border-active)]',
        className
      )}
      {...props}
    >
      {/* Cursor-Tracking Champagne Gold Glare */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(460px circle at ${coords.x}px ${coords.y}px, rgba(232, 215, 183, 0.2), rgba(200, 169, 106, 0.08) 42%, transparent 70%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </motion.article>
  );
};
