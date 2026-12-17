import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { PageId } from '@/utilities/navigation';
import { GlobalTopNav } from '@/components/navigation/GlobalTopNav';
import { HomeLandingPage } from '@/sections/HomeLandingPage';
import { AboutPhosphorPage } from '@/sections/AboutPhosphorPage';
import { ProjectsDepotPage } from '@/sections/ProjectsDepotPage';
import { CertificatesPage } from '@/sections/CertificatesPage';
import { JourneyNorthlinePage } from '@/sections/JourneyNorthlinePage';
import { ContactNoctaraPage } from '@/sections/ContactNoctaraPage';

export const App: React.FC = () => {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [navVisible, setNavVisible] = useState<boolean>(true);

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage(page);
    setNavVisible(true);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });

    const onStudioNav = (e: Event) => {
      const custom = e as CustomEvent<PageId>;
      if (custom.detail) {
        handleNavigate(custom.detail);
      }
    };

    const onIframeMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data;
      if (data && data.type === 'portfolio:navVisibility' && typeof data.visible === 'boolean') {
        setNavVisible(data.visible);
      }
    };

    window.addEventListener('studio:navigate', onStudioNav);
    window.addEventListener('message', onIframeMessage);
    return () => {
      window.removeEventListener('studio:navigate', onStudioNav);
      window.removeEventListener('message', onIframeMessage);
    };
  }, [handleNavigate]);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black text-white">
      {/* Unified Global Top Bar — Visible ONLY at the top of each page, disappears on scroll */}
      <GlobalTopNav
        activePage={activePage}
        visible={navVisible}
        onNavigate={handleNavigate}
      />

      {/* Dedicated Single-Page View */}
      <main id="main-content" className="relative z-10 h-screen w-full">
        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <div key="page-home" className="h-screen w-full">
              <HomeLandingPage onNavigate={handleNavigate} />
            </div>
          )}

          {activePage === 'about' && (
            <div key="page-about" className="h-screen w-full">
              <AboutPhosphorPage onNavigate={handleNavigate} />
            </div>
          )}

          {activePage === 'projects' && (
            <div key="page-projects" className="h-screen w-full">
              <ProjectsDepotPage onNavigate={handleNavigate} />
            </div>
          )}

          {activePage === 'certificates' && (
            <div key="page-certificates" className="h-screen w-full">
              <CertificatesPage onNavigate={handleNavigate} />
            </div>
          )}

          {activePage === 'journey' && (
            <div key="page-journey" className="h-screen w-full">
              <JourneyNorthlinePage onNavigate={handleNavigate} />
            </div>
          )}

          {activePage === 'contact' && (
            <div key="page-contact" className="h-screen w-full">
              <ContactNoctaraPage onNavigate={handleNavigate} />
            </div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;
