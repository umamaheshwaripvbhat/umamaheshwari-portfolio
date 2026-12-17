import React, { useState, useRef, useEffect } from 'react';
import { PageId } from '@/utilities/navigation';

interface GlobalTopNavProps {
  activePage: PageId;
  visible: boolean;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export const GlobalTopNav: React.FC<GlobalTopNavProps> = ({ activePage, onNavigate }) => {
  const [hovered, setHovered] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const hideTimerRef = useRef<number | null>(null);

  const clearHideTimer = () => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  const revealBar = () => {
    clearHideTimer();
    setHovered(true);
  };

  const scheduleHideBar = () => {
    clearHideTimer();
    hideTimerRef.current = window.setTimeout(() => {
      setHovered(false);
    }, 260);
  };

  useEffect(() => {
    return () => clearHideTimer();
  }, []);

  const handleGo = (page: PageId) => {
    setDrawerOpen(false);
    onNavigate(page);
    scheduleHideBar();
  };

  const isLightHome = activePage === 'home';
  const showBar = hovered || drawerOpen;

  return (
    <>
      {/* Invisible Top-Edge Hover Sensor Strip (sits above iframes across ALL 6 pages!) */}
      <div
        onMouseEnter={revealBar}
        onClick={revealBar}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[36px] z-[98] flex items-start justify-center pt-[7px]"
        style={{ background: 'transparent' }}
      >
        {/* Ultra-subtle top handle pill hinting where to hover/tap */}
        <span
          className="block w-[46px] h-[3.5px] rounded-full transition-opacity duration-300"
          style={{
            background: isLightHome ? 'rgba(20, 17, 20, 0.28)' : 'rgba(255, 255, 255, 0.36)',
            opacity: showBar ? 0 : 1,
          }}
        />
      </div>

      {/* Hover-Reveal Unified Top Navigation Bar (Disappears when not hovering upper area) */}
      <header
        onMouseEnter={revealBar}
        onMouseLeave={scheduleHideBar}
        style={{
          fontFamily: "'Urbanist', -apple-system, BlinkMacSystemFont, sans-serif",
          padding: '0 clamp(20px, 6.5vw, 130px)',
          background: isLightHome
            ? 'rgba(253, 238, 243, 0.86)'
            : 'rgba(12, 12, 18, 0.72)',
          backdropFilter: 'blur(20px) saturate(160%)',
          WebkitBackdropFilter: 'blur(20px) saturate(160%)',
          borderBottom: isLightHome
            ? '1px solid rgba(20, 17, 20, 0.14)'
            : '1px solid rgba(255, 255, 255, 0.22)',
          color: isLightHome ? '#141114' : 'rgba(255, 255, 255, 0.94)',
          boxShadow: isLightHome
            ? '0 10px 30px rgba(120, 70, 90, 0.12)'
            : '0 14px 36px rgba(0, 0, 0, 0.45)',
          transform: showBar ? 'translateY(0)' : 'translateY(-105%)',
          opacity: showBar ? 1 : 0,
          pointerEvents: showBar ? 'auto' : 'none',
          transition:
            'transform 0.38s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.28s ease, background 0.35s ease, color 0.3s ease',
        }}
        className="fixed top-0 left-0 right-0 z-[100] h-[74px] flex items-center justify-between select-none"
      >
        {/* Left: Umamaheshwari | CSE '28 */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleGo('home')}
            className="text-[24px] sm:text-[26px] font-light tracking-[-0.01em] whitespace-nowrap hover:opacity-80 transition-opacity cursor-pointer"
          >
            Umamaheshwari
          </button>
          <span
            aria-hidden="true"
            className="hidden sm:block w-[1px] h-[42px] bg-current opacity-45 mx-[24px]"
          />
          <button
            type="button"
            onClick={() => handleGo('about')}
            className="hidden sm:inline-flex items-center gap-1.5 text-[12.5px] font-medium opacity-90 hover:opacity-100 transition-opacity cursor-pointer whitespace-nowrap"
          >
            <span>CSE &apos;28</span>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>

        {/* Center: All 6 Pages with Signature Wipe Underline */}
        <nav
          aria-label="Primary Portfolio Navigation"
          className="hidden lg:flex items-center gap-[28px] xl:gap-[38px] text-[14.5px] font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleGo(item.id)}
                className="group relative py-1 cursor-pointer whitespace-nowrap"
              >
                <span className={isActive ? 'opacity-100' : 'opacity-85 group-hover:opacity-100 transition-opacity'}>
                  {item.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-current transition-transform duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive
                      ? 'scale-x-100 origin-left'
                      : 'scale-x-0 origin-right group-hover:scale-x-100 group-hover:origin-left'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right: Menu Pill */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={drawerOpen}
            className="inline-flex items-center gap-[10px] py-[6px] pr-[8px] pl-[11px] border-[1.5px] border-current rounded-[9px] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 7h18M3 12h18M3 17h18" />
            </svg>
            <span
              className={`w-[22px] h-[22px] rounded-full inline-flex items-center justify-center ${
                isLightHome ? 'bg-[#141114] text-[#fdeef3]' : 'bg-white text-[#2c2529]'
              }`}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
              </svg>
            </span>
          </button>
        </div>
      </header>

      {/* Responsive / Quick-Access Navigation Drawer */}
      <div
        style={{ fontFamily: "'Urbanist', sans-serif" }}
        className={`fixed inset-0 z-[110] bg-[#141216]/95 backdrop-blur-xl flex flex-col justify-between p-8 sm:p-12 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!drawerOpen}
      >
        <div className="flex items-center justify-between border-b border-white/20 pb-5">
          <button
            type="button"
            onClick={() => handleGo('home')}
            className="text-[26px] font-light text-white tracking-[-0.01em] cursor-pointer"
          >
            Umamaheshwari
          </button>
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              setHovered(false);
            }}
            className="px-4 py-1.5 rounded-[9px] border border-white/35 text-sm text-white hover:bg-white hover:text-[#141216] transition-colors cursor-pointer"
          >
            Close &times;
          </button>
        </div>

        <nav className="flex flex-col items-center justify-center gap-6 flex-1">
          {NAV_ITEMS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleGo(item.id)}
              style={{ transitionDelay: drawerOpen ? `${70 + i * 45}ms` : '0ms' }}
              className={`text-3xl sm:text-4xl font-light tracking-wide transition-all duration-500 cursor-pointer ${
                activePage === item.id ? 'text-[#f7d9c6]' : 'text-white/85 hover:text-white'
              } ${drawerOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-white/60">
          <span>BMSCE &middot; CSE &apos;28 &middot; Bengaluru</span>
          <div className="flex items-center gap-5">
            <a href="mailto:umamaheshwaripvbhat2005@gmail.com" className="hover:text-white transition-colors">
              umamaheshwaripvbhat2005@gmail.com
            </a>
            <a
              href="https://github.com/umamaheshwaripvbhat"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub &nearr;
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
