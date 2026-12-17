import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/utilities/cn';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'secondary' | 'glass' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  href?: string;
  target?: string;
  rel?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  iconPosition = 'right',
  className,
  href,
  target,
  rel,
  ...props
}) => {
  const baseStyles =
    'group relative inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-violet)]';

  const sizeStyles = {
    sm: 'px-3.5 py-2 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-6 py-3 text-sm sm:text-base gap-2.5 font-semibold',
  };

  const variantStyles = {
    primary:
      'btn-shimmer-sweep bg-[var(--accent-violet)] text-[#050506] [data-theme=light]:text-white font-semibold hover:brightness-110 shadow-md shadow-[var(--accent-violet-glow)] hover:shadow-[0_0_26px_rgba(212,175,55,0.5)] active:scale-[0.98]',
    secondary:
      'bg-[var(--surface-elevated)] text-[var(--text-primary)] border border-[var(--border-medium)] hover:border-[var(--accent-violet)] hover:shadow-[0_0_22px_rgba(212,175,55,0.28)] active:scale-[0.98]',
    glass:
      'bg-transparent text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:border-[var(--border-active)] hover:bg-[var(--surface-base)]/60 hover:shadow-[0_0_20px_rgba(212,175,55,0.25)] active:scale-[0.98]',
    ghost:
      'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--border-subtle)] active:scale-[0.98]',
    outline:
      'bg-transparent border border-[var(--border-medium)] text-[var(--text-primary)] hover:border-[var(--accent-violet)] hover:text-[var(--accent-violet)] active:scale-[0.98]',
  };

  const content = (
    <>
      {icon && iconPosition === 'left' && (
        <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5">
          {icon}
        </span>
      )}
      <span>{children}</span>
      {icon && iconPosition === 'right' && (
        <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        whileTap={{ scale: 0.98 }}
        className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {content}
    </motion.button>
  );
};
