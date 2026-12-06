import React, { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { SiteConfigType } from '../../config/siteConfig';

interface FloatingActionsProps {
  siteConfig: SiteConfigType;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ siteConfig }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showWhatsApp =
    siteConfig.contact.isConfigured &&
    siteConfig.contact.whatsappNumber.trim().length > 0;

  const cleanWhatsapp = siteConfig.contact.whatsappNumber.replace(/[^0-9]/g, '');

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {/* Discreet Floating WhatsApp Button — Only visible when genuine contact info is configured */}
      {showWhatsApp && (
        <a
          href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
            'Hello RAM TECH, I would like to inquire about your technology solutions.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with RAM TECH on WhatsApp"
          className="group inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-black/50 border border-emerald-400/30 transition-all"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          <span className="text-sm font-medium hidden sm:inline">Chat on WhatsApp</span>
        </a>
      )}

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="p-3 rounded-full bg-[#0B1B32]/90 hover:bg-[#2563EB] text-white border border-[#1E293B] hover:border-[#06B6D4] shadow-lg shadow-black/50 transition-all cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
