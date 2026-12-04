import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ShoppingBag, 
  Clock, 
  MapPin, 
  CalendarDays,
  Globe,
  Sun,
  Moon,
  Headphones,
  ChevronRight,
  Bike
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { useOrderTracking } from '../context/OrderTrackingContext';
import { RESTAURANT_INFO } from '../data/restaurantData';

export const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { totalItems, setIsCartOpen } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { activeOrder, openTrackerForOrder, setIsTrackingModalOpen } = useOrderTracking();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t('navHome') },
    { href: '#about', label: t('navAbout') },
    { href: '#menu', label: t('navMenu') },
    { href: '#signatures', label: language === 'te' ? 'సిగ్నేచర్స్' : 'Signatures' },
    { href: '#gallery', label: t('navGallery') },
    { href: '#reviews', label: t('navReviews') },
    { href: '#contact', label: t('navContact') },
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'te' : 'en');
  };

  return (
    <>
      {/* 1. Slim Highway Top Bar */}
      <div className="bg-charcoal-950/95 border-b border-charcoal-800/80 text-[11px] py-1.5 px-4 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-cream-300">
          <div className="flex items-center space-x-5">
            <span className="flex items-center text-gold-400 font-medium">
              <MapPin className="w-3 h-3 mr-1 text-copper-400 flex-shrink-0" />
              <span>Piduguralla Bypass Road, Andhra Pradesh</span>
            </span>
            <span className="flex items-center text-cream-300">
              <span className="w-1.5 h-1.5 rounded-full bg-leaf-500 animate-pulse mr-1.5" />
              <Clock className="w-3 h-3 mr-1 text-gold-400" />
              <span>Open Daily: 11:00 AM – 11:30 PM</span>
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <a 
              href={`tel:${RESTAURANT_INFO.directCallAssistantRaw}`} 
              className="flex items-center text-gold-400 hover:text-gold-300 transition-colors font-semibold"
              title="Call Direct Assistant"
            >
              <Headphones className="w-3 h-3 mr-1 text-copper-400 animate-pulse" />
              <span>Call Assistant: {RESTAURANT_INFO.directCallAssistant}</span>
            </a>
            <span className="text-charcoal-700">|</span>
            <span className="text-leaf-400 font-medium text-[11px]">
              Dine-in • Takeaway • Delivery
            </span>
          </div>
        </div>
      </div>

      {/* 2. Main Luxury Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-charcoal-950/95 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.6)] border-b border-gold-500/25 py-2 sm:py-2.5'
            : 'bg-charcoal-950/85 backdrop-blur-md border-b border-charcoal-800/80 py-3 sm:py-3.5'
        }`}
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            
            {/* 1. Brand Logo & Title - Aligned to the Left */}
            <div className="flex items-center flex-shrink-0">
              <a href="#home" className="flex items-center space-x-3 group text-left">
                {/* Circular Emblem Logo */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 transition-transform duration-300 group-hover:scale-105 filter drop-shadow-[0_2px_8px_rgba(212,175,55,0.4)]">
                  <img
                    src="./images/logo.svg"
                    alt="Sri Konaseema Ruchulu Logo"
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Refined Brand Typography */}
                <div className="flex flex-col">
                  <span className="font-cinzel font-bold text-sm sm:text-base lg:text-lg tracking-wide bg-gradient-to-r from-amber-100 via-gold-400 to-amber-500 bg-clip-text text-transparent group-hover:from-white group-hover:to-gold-300 transition-all leading-tight drop-shadow-[0_1px_4px_rgba(212,175,55,0.3)]">
                    Sri Konaseema Ruchulu
                  </span>
                  <span className="font-cormorant italic text-xs font-semibold text-copper-300 tracking-wider">
                    Family Restaurant
                  </span>
                </div>
              </a>
            </div>

            {/* 2. Desktop Navigation Links (Centered in the Navbar) */}
            <nav className="hidden xl:flex items-center space-x-1 lg:space-x-2 justify-center flex-1 mx-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase text-cream-200 hover:text-gold-300 hover:bg-charcoal-900/80 transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* 3. Action Toolbar: Utility Capsule + Reservation Section Adjusted to the Right */}
            <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0 ml-auto">
              {/* Frosted Utility Capsule (Language, Theme, Cart) */}
              <div className="flex items-center p-1 rounded-full bg-charcoal-900/90 border border-charcoal-800 shadow-inner space-x-1">
                {/* Unified Language Toggle Button */}
                <button
                  onClick={toggleLanguage}
                  className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-charcoal-850 hover:bg-charcoal-800 text-[11px] font-semibold text-cream-100 hover:text-gold-300 border border-charcoal-700 hover:border-gold-500/50 transition-all"
                  title={language === 'en' ? 'Click for తెలుగు' : 'Click for English'}
                  aria-label="Toggle language"
                >
                  <Globe className="w-3 h-3 text-gold-400" />
                  <span>{language === 'en' ? 'EN' : 'తెలుగు'}</span>
                </button>

                {/* Dark & Lighting Mode Toggle Button */}
                <button
                  onClick={toggleTheme}
                  className="p-1.5 rounded-full text-gold-400 hover:text-gold-300 hover:bg-charcoal-800 transition-colors"
                  title={theme === 'dark' ? 'Switch to Lighting Mode' : 'Switch to Dark Mode'}
                  aria-label="Toggle Dark and Lighting mode"
                >
                  {theme === 'dark' ? (
                    <Sun className="w-3.5 h-3.5 text-gold-400 hover:rotate-90 transition-transform" />
                  ) : (
                    <Moon className="w-3.5 h-3.5 text-copper-400 hover:-rotate-12 transition-transform" />
                  )}
                </button>

                {/* Food Cart Icon with Notification Badge */}
                <button
                  onClick={() => setIsCartOpen(true)}
                  className="relative p-1.5 rounded-full text-gold-400 hover:text-gold-300 hover:bg-charcoal-800 transition-colors"
                  aria-label="Open Cart"
                >
                  <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-guntur-500 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center animate-bounce shadow">
                      {totalItems}
                    </span>
                  )}
                </button>
              </div>

              {/* Live Order Tracker Button */}
              <button
                onClick={() => {
                  if (activeOrder) {
                    setIsTrackingModalOpen(true);
                  } else {
                    openTrackerForOrder('SKR-842910');
                  }
                }}
                className="flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-charcoal-850 hover:bg-charcoal-800 text-[11px] font-semibold text-leaf-300 hover:text-leaf-200 border border-leaf-500/40 hover:border-leaf-400 transition-all shadow-sm"
                title="Track Order Delivery Status"
                aria-label="Track Order Delivery"
              >
                <Bike className="w-3.5 h-3.5 text-leaf-400 animate-pulse" />
                <span className="hidden sm:inline">{language === 'te' ? 'ఆర్డర్ ట్రాకింగ్' : 'Track Order'}</span>
              </button>

              {/* Table Reservation Section - Adjusted slightly to the right with distinct separation */}
              <div className="pl-1 sm:pl-2">
                <a
                  href="#reserve"
                  className="hidden md:inline-flex items-center space-x-2 px-4 sm:px-5 py-2 rounded-full bg-gradient-to-r from-copper-500 via-gold-500 to-amber-500 text-charcoal-950 font-bold text-xs tracking-wider uppercase shadow-gold-glow hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <CalendarDays className="w-3.5 h-3.5 text-charcoal-950" />
                  <span>{t('navReserve')}</span>
                </a>
              </div>

              {/* Mobile Hamburger Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden p-2 rounded-xl bg-charcoal-900 border border-charcoal-800 text-cream-200 hover:text-gold-400 transition-colors"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* 3. Mobile Slide-Down Navigation Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-charcoal-950/98 backdrop-blur-xl border-b border-charcoal-800 px-5 pt-4 pb-6 animate-fadeIn">
            <div className="space-y-1 mb-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-cream-100 hover:bg-charcoal-900 hover:text-gold-400 transition-colors"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-cream-400/60" />
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-charcoal-800 space-y-2.5">
              {/* Mobile Language Switcher */}
              <button
                onClick={toggleLanguage}
                className="w-full flex items-center justify-between px-4 py-2 rounded-xl bg-charcoal-900 border border-charcoal-800 text-xs text-cream-100 font-semibold"
              >
                <span className="flex items-center space-x-2">
                  <Globe className="w-3.5 h-3.5 text-gold-400" />
                  <span>Language / భాష: {language === 'en' ? 'English' : 'తెలుగు'}</span>
                </span>
                <span className="px-2 py-0.5 rounded bg-gold-500/15 text-gold-400 border border-gold-500/30 text-[10px]">
                  Switch to {language === 'en' ? 'తెలుగు' : 'English'}
                </span>
              </button>

              {/* Mobile Theme Switcher */}
              <button
                onClick={toggleTheme}
                className="w-full flex items-center justify-between px-4 py-2 rounded-xl bg-charcoal-900 border border-charcoal-800 text-xs text-cream-100 font-semibold"
              >
                <span className="flex items-center space-x-2">
                  {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-gold-400" /> : <Moon className="w-3.5 h-3.5 text-copper-400" />}
                  <span>Mode: {theme === 'dark' ? 'Dark Atmosphere' : 'Lighting Mode'}</span>
                </span>
                <span className="px-2 py-0.5 rounded bg-charcoal-800 text-cream-300 border border-charcoal-700 text-[10px]">
                  {theme === 'dark' ? 'Turn on Light' : 'Turn on Dark'}
                </span>
              </button>

              {/* Mobile Order Tracker CTA */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (activeOrder) {
                    setIsTrackingModalOpen(true);
                  } else {
                    openTrackerForOrder('SKR-842910');
                  }
                }}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-charcoal-900 border border-leaf-500/50 text-leaf-300 font-bold text-xs"
              >
                <Bike className="w-4 h-4 text-leaf-400" />
                <span>{language === 'te' ? 'లైవ్ ఆర్డర్ డెలివరీ ట్రాకింగ్' : 'Live Order Delivery Tracking'}</span>
              </button>

              {/* Mobile Reservation CTA */}
              <a
                href="#reserve"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-copper-500 to-gold-500 text-charcoal-950 font-bold text-xs shadow-gold-glow"
              >
                <CalendarDays className="w-4 h-4" />
                <span>{t('navReserve')}</span>
              </a>

              {/* Mobile Call Assistant Button */}
              <a
                href={`tel:${RESTAURANT_INFO.directCallAssistantRaw}`}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2 rounded-xl bg-charcoal-900 border border-gold-500/40 text-gold-400 font-semibold text-xs"
              >
                <Headphones className="w-3.5 h-3.5 text-copper-400" />
                <span>Call Assistant: {RESTAURANT_INFO.directCallAssistant}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
