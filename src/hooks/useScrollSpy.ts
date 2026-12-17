import { useState, useEffect } from 'react';

export function useScrollSpy(sectionIds: readonly string[], offset: number = 140): string {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] || '');
  const key = sectionIds.join(',');

  useEffect(() => {
    const ids = key ? key.split(',') : [];
    if (ids.length === 0) return;

    let ticking = false;

    const updateActive = () => {
      ticking = false;
      const scrollY = window.scrollY;
      const viewportMarker = scrollY + offset;

      // If near the very bottom of the page, activate the last visible section
      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection(ids[ids.length - 1]);
        return;
      }

      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          const elementTop = rect.top + scrollY;
          if (viewportMarker >= elementTop) {
            setActiveSection(ids[i]);
            return;
          }
        }
      }

      setActiveSection(ids[0]);
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActive);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateActive();

    return () => window.removeEventListener('scroll', onScroll);
  }, [key, offset]);

  return activeSection;
}
