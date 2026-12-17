import React, { useEffect } from 'react';
import { PageId } from '@/utilities/navigation';

interface ContactNoctaraPageProps {
  onNavigate: (page: PageId) => void;
}

const VALID_PAGES: PageId[] = ['home', 'about', 'projects', 'certificates', 'journey', 'contact'];

export const ContactNoctaraPage: React.FC<ContactNoctaraPageProps> = ({ onNavigate }) => {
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
    <div className="fixed inset-0 z-10 h-screen w-full overflow-hidden bg-[#141415]">
      <iframe
        src="/contact-noctara.html"
        title="Umamaheshwari — Contact Studio"
        className="h-full w-full border-0 block"
        allow="autoplay; clipboard-write"
      />
    </div>
  );
};
