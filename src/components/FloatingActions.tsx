import React, { useState, useEffect } from 'react';
import { Phone, ArrowUp, MessageCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { useLanguage } from '../context/LanguageContext';

export const FloatingActions: React.FC = () => {
  const { language } = useLanguage();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Mobile Bottom Quick Action Sticky Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-charcoal-950/95 backdrop-blur-md border-t border-charcoal-800 p-2.5 sm:hidden flex items-center justify-between gap-2 shadow-2xl">
        {/* Call Now - Linked to Direct Call Assistant */}
        <a
          href={`tel:${RESTAURANT_INFO.directCallAssistantRaw}`}
          className="flex-1 py-2.5 px-3 rounded-xl bg-gold-500 text-charcoal-950 font-bold text-xs flex items-center justify-center space-x-1.5 shadow-gold-glow"
        >
          <Phone className="w-4 h-4" />
          <span>{language === 'te' ? 'కాల్ అసిస్టెంట్' : 'Call Assistant'}</span>
        </a>

        {/* WhatsApp Order */}
        <a
          href={`https://wa.me/${RESTAURANT_INFO.whatsAppPhone}?text=${encodeURIComponent("Hello Sri Konaseema Ruchulu, I would like to enquire about menu / place an order.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 px-3 rounded-xl bg-leaf-600 text-cream-50 font-bold text-xs flex items-center justify-center space-x-1.5 shadow-leaf-glow"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{language === 'te' ? 'వాట్సాప్' : 'WhatsApp'}</span>
        </a>
      </div>

      {/* Floating Desktop Actions (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex flex-col items-center space-y-3">
        {/* Back to Top */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-charcoal-850 text-gold-400 border border-charcoal-700 hover:border-gold-500 hover:bg-charcoal-800 transition-all shadow-lg hover:scale-105"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        {/* Floating Call Button */}
        <a
          href={`tel:${RESTAURANT_INFO.directCallAssistantRaw}`}
          className="p-3.5 rounded-full bg-gradient-to-r from-copper-500 to-gold-500 text-charcoal-950 shadow-gold-glow hover:scale-110 active:scale-95 transition-all flex items-center justify-center group"
          title={`Call Assistant ${RESTAURANT_INFO.directCallAssistant}`}
          aria-label={`Call Assistant ${RESTAURANT_INFO.directCallAssistant}`}
        >
          <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
        </a>
      </div>
    </>
  );
};
