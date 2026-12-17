import React, { useEffect } from 'react';
import { PageId } from '@/utilities/navigation';

interface AboutPhosphorPageProps {
  onNavigate: (page: PageId) => void;
}

const VALID_PAGES: PageId[] = ['home', 'about', 'projects', 'certificates', 'journey', 'contact'];

export const AboutPhosphorPage: React.FC<AboutPhosphorPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data;
      if (
        data &&
        data.type === 'portfolio:navigate' &&
        typeof data.page === 'string' &&
        VALID_PAGES.includes(data.page as PageId)
      ) {
        onNavigate(data.page as PageId);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onNavigate]);

  return (
    <div className="fixed inset-0 z-10 h-screen w-full overflow-hidden bg-[#101010]">
      <iframe
        src="/about-phosphor.html"
        title="About Umamaheshwari — Compiling Systems"
        className="h-full w-full border-0 block"
        allow="autoplay; fullscreen"
      />
    </div>
  );
};
