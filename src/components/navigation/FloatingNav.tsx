import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { navigationItems, portfolioConfig } from '@/config/portfolio.config';
import { Theme } from '@/hooks/useTheme';
import { PageId } from '@/utilities/navigation';
import { cn } from '@/utilities/cn';

interface FloatingNavProps {
  theme: Theme;
  onToggleTheme: () => void;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  isRevealed?: boolean;
}

export const FloatingNav: React.FC<FloatingNavProps> = ({
  theme,
  onToggleTheme,
  activePage,
  onNavigate,
  isRevealed = true,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const activeSection = activePage;

  useEffect(() => {
    setIsHidden(false);
    setIsScrolled(false);
  }, [activePage]);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 30);

      if (isMobileOpen) {
        setIsHidden(false);
        lastScrollY = currentY;
        return;
      }

      if (currentY <= 36) {
        setIsHidden(false);
      } else if (currentY > lastScrollY + 4) {
        // Scrolling down -> hide nav bar so view is unobstructed
        setIsHidden(true);
      } else if (currentY < lastScrollY - 6) {
        // Scrolling up -> reveal nav bar for quick navigation
        setIsHidden(false);
      }

      lastScrollY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobileOpen]);

  // Close mobile menu on Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileOpen) {
        setIsMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -110, opacity: 0, scale: 0.94 }}
        animate={{
          y: !isRevealed || isHidden ? -110 : 0,
          opacity: !isRevealed || isHidden ? 0 : 1,
          scale: !isRevealed ? 0.94 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 24,
        }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 py-4 md:py-6 pointer-events-none"
      >
        <nav 
          aria-label="Primary Navigation"
          className={cn(
            "pointer-events-auto flex items-center justify-between gap-3 px-4 py-2.5 rounded-full transition-all duration-300",
            "glass-panel shadow-lg shadow-black/10",
            isScrolled 
              ? "bg-[var(--surface-glass-heavy)] border-[var(--border-medium)] shadow-xl shadow-black/20 backdrop-blur-xl" 
              : "bg-[var(--surface-glass)] border-[var(--border-subtle)]"
          )}
        >
          {/* Desktop Navigation Links — Exact 5 Pages */}
          <div className="hidden md:flex items-center gap-1 px-1">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id as PageId)}
                  className={cn(
                    "relative px-4 py-1.5 text-xs font-medium rounded-full transition-colors duration-200 select-none cursor-pointer",
                    isActive 
                      ? "text-[var(--text-primary)]" 
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-[var(--surface-elevated)] border border-[var(--border-medium)] rounded-full -z-10 shadow-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Mobile Brand Dot */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="md:hidden flex items-center gap-2 pl-2 pr-2 py-1 focus-visible:outline-none cursor-pointer"
            aria-label={`${portfolioConfig.name} - Home`}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--status-available)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--status-available)]"></span>
            </span>
          </button>

          {/* Theme Switcher & Mobile Menu */}
          <div className="flex items-center gap-1.5 border-l border-[var(--border-subtle)] pl-2">
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] transition-colors focus-visible:outline-none cursor-pointer"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.div
                    key="moon"
                    initial={{ scale: 0.5, rotate: -90, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    exit={{ scale: 0.5, rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="w-4 h-4 text-[var(--accent-violet-light)]" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="sun"
                    initial={{ scale: 0.5, rotate: 90, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    exit={{ scale: 0.5, rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="w-4 h-4 text-amber-500" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] transition-colors cursor-pointer"
              aria-label={isMobileOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
              aria-expanded={isMobileOpen}
            >
              {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 md:hidden flex flex-col justify-start pt-24 px-6 bg-[var(--bg-primary)]/95 backdrop-blur-2xl"
          >
            <div className="flex flex-col gap-2 max-w-sm mx-auto w-full">
              <div className="text-[11px] font-mono tracking-widest text-[var(--text-muted)] uppercase mb-3 px-3">
                Studio Index
              </div>

              {navigationItems.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onNavigate(item.id as PageId);
                      setIsMobileOpen(false);
                    }}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={cn(
                      "flex items-center justify-between px-4 py-3.5 rounded-2xl text-base font-medium transition-all cursor-pointer",
                      isActive
                        ? "bg-[var(--surface-elevated)] border border-[var(--border-active)] text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-base)]"
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      0{item.part}
                    </span>
                  </motion.button>
                );
              })}

              <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                <span>LOCATION: {portfolioConfig.location.city}</span>
                <span className="flex items-center gap-1.5 text-[var(--status-available)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-available)]" />
                  AVAILABLE
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
