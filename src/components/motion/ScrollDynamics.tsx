import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { cn } from '@/utilities/cn';

interface ScrollDynamicBlockProps {
  children: React.ReactNode;
  direction?: 'up' | 'left' | 'right' | 'scale';
  distance?: number;
  className?: string;
}

export const ScrollDynamicBlock: React.FC<ScrollDynamicBlockProps> = ({
  children,
  direction = 'up',
  distance = 58,
  className,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.99', 'start 0.78'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 22,
    mass: 1.1,
    restDelta: 0.001,
  });

  const y = useTransform(
    smoothProgress,
    [0, 1],
    direction === 'up' ? [distance, 0] : [0, 0]
  );
  const x = useTransform(
    smoothProgress,
    [0, 1],
    direction === 'left'
      ? [-distance, 0]
      : direction === 'right'
        ? [distance, 0]
        : [0, 0]
  );
  // 4D Spatial Torsion & Unfolding Perspective
  const rotateX = useTransform(
    smoothProgress,
    [0, 1],
    direction === 'up' || direction === 'scale' ? [16, 0] : [8, 0]
  );
  const rotateY = useTransform(
    smoothProgress,
    [0, 1],
    direction === 'left' ? [-14, 0] : direction === 'right' ? [14, 0] : [0, 0]
  );
  const rotateZ = useTransform(
    smoothProgress,
    [0, 1],
    direction === 'left' ? [-1.5, 0] : direction === 'right' ? [1.5, 0] : [0, 0]
  );
  const scale = useTransform(
    smoothProgress,
    [0, 1],
    direction === 'scale' ? [0.89, 1] : [0.94, 1]
  );
  const opacity = useTransform(smoothProgress, [0, 0.85], [0.12, 1]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{
        transformPerspective: 1050,
        x,
        y,
        rotateX,
        rotateY,
        rotateZ,
        scale,
        opacity,
      }}
      className={cn('will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
};

interface ScrollParallaxProps {
  children: React.ReactNode;
  offset?: number;
  scaleRange?: [number, number];
  className?: string;
}

export const ScrollParallax: React.FC<ScrollParallaxProps> = ({
  children,
  offset = 30,
  scaleRange = [0.95, 1.03],
  className,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 34,
    damping: 24,
    mass: 1.35,
    restDelta: 0.001,
  });

  const y = useTransform(smoothProgress, [0, 1], [offset, -offset]);
  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], [8, 0, -8]);
  const rotateY = useTransform(smoothProgress, [0, 0.5, 1], [-5, 0, 5]);
  const scale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [scaleRange[0], scaleRange[1], scaleRange[0]]
  );

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ transformPerspective: 1050, y, rotateX, rotateY, scale }}
      className={cn('will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
};
