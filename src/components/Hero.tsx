import React from 'react';
import { 
  Star, 
  MapPin, 
  Phone, 
  Utensils, 
  Navigation, 
  Users, 
  Clock, 
  Car, 
  ShieldCheck, 
  ChevronDown, 
  Headphones,
  Sparkles
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { RESTAURANT_INFO } from '../data/restaurantData';

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Dark & Light Vignette and Golden Ambiance */}
      <div className="absolute inset-0 z-0">
        <img
          src="./images/restaurant-dining-atmosphere.webp"
          alt="Sri Konaseema Ruchulu Family Restaurant Dining Environment"
          className="w-full h-full object-cover object-center transform scale-105 filter brightness-[0.4] dark:brightness-[0.35] contrast-[1.12]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/80 to-charcoal-950/50 dark:from-charcoal-950 dark:via-charcoal-950/85 dark:to-charcoal-950/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/90 via-transparent to-charcoal-950/80" />
        
        {/* Subtle decorative gold & copper glow orbs */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-copper-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        {/* Top Badges: Category & Highway Location */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 mb-6 animate-fadeIn">
          <span className="px-3.5 py-1 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase bg-gold-500/20 text-gold-300 border border-gold-500/40 backdrop-blur-md">
            {RESTAURANT_INFO.category}
          </span>
          <span className="px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium bg-charcoal-900/90 text-cream-100 border border-charcoal-700/80 backdrop-blur-md flex items-center">
            <MapPin className="w-3.5 h-3.5 mr-1.5 text-copper-400" />
            Piduguralla, Andhra Pradesh
          </span>
          <span className="px-3.5 py-1 rounded-full text-xs sm:text-sm font-semibold bg-leaf-900/70 text-leaf-300 border border-leaf-600/50 backdrop-blur-md">
            {RESTAURANT_INFO.averagePrice} per person
          </span>
        </div>

        {/* Prominent & Highly Attractive Restaurant Name Centerpiece */}
        <div className="mb-6 max-w-4xl mx-auto flex flex-col items-center">
          {/* Circular Brand Logo Emblem - Prominently Enlarged */}
          <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 mb-4 filter drop-shadow-[0_0_35px_rgba(212,175,55,0.6)] hover:scale-105 transition-transform duration-300">
            <img
              src="./images/logo.svg"
              alt="Sri Konaseema Ruchulu Family Restaurant Emblem Logo"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Royal Decorative Crown & Flourish */}
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="w-12 sm:w-20 h-0.5 bg-gradient-to-r from-transparent via-gold-500/80 to-gold-400" />
            <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-gold-500/15 border border-gold-500/40 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-gold-400 animate-spin-slow" />
              <span className="text-xs uppercase tracking-widest font-bold text-gold-300 font-serif">
                Authentic Andhra Dining
              </span>
              <Sparkles className="w-4 h-4 text-gold-400 animate-spin-slow" />
            </div>
            <span className="w-12 sm:w-20 h-0.5 bg-gradient-to-l from-transparent via-gold-500/80 to-gold-400" />
          </div>

          {/* Majestic Glowing Restaurant Name with Good Font Style */}
          <div className="relative inline-block py-2 px-4 sm:px-8">
            {/* Ambient gold glow behind the name */}
            <div className="absolute inset-0 bg-gold-500/15 rounded-3xl blur-2xl pointer-events-none" />
            
            <h1 className="relative font-cinzel font-bold text-3xl sm:text-5xl md:text-6xl lg:text-7xl uppercase tracking-wider leading-tight bg-gradient-to-r from-amber-100 via-gold-400 to-amber-500 bg-clip-text text-transparent drop-shadow-[0_4px_30px_rgba(212,175,55,0.6)]">
              Sri Konaseema Ruchulu
            </h1>
            
            {/* Styled "Family Restaurant" (Singular & Title Case in Cormorant Garamond) */}
            <div className="mt-2 sm:mt-3 flex items-center justify-center space-x-3 sm:space-x-4">
              <span className="w-8 sm:w-16 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
              <span className="font-cormorant italic font-medium text-xl sm:text-2xl md:text-3xl text-amber-200 drop-shadow-md tracking-wider">
                Family Restaurant
              </span>
              <span className="w-8 sm:w-16 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
            </div>
          </div>
        </div>

        {/* Tagline Heading - Scaled to balanced elegant proportion */}
        <h2 className="text-lg sm:text-2xl md:text-3xl font-display font-semibold text-white/95 leading-snug mb-4 max-w-2xl mx-auto drop-shadow-md">
          Taste the Authentic <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-copper-400">Flavours of Konaseema</span>
        </h2>

        {/* English Description */}
        <p className="text-sm sm:text-lg text-cream-100/90 max-w-2xl mx-auto mb-6 sm:mb-8 leading-relaxed font-light drop-shadow">
          Experience the authentic taste of Andhra Pradesh with delicious traditional meals, flavourful biryanis, spicy chicken dishes, and freshly prepared family favourites.
        </p>

        {/* Direct Call Assistant Pill Banner */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-charcoal-900/90 border border-gold-500/50 shadow-gold-glow mb-8 backdrop-blur-md">
          <Headphones className="w-4 h-4 text-gold-400 animate-pulse" />
          <span className="text-xs sm:text-sm text-cream-200">
            Direct Call Assistant:
          </span>
          <a
            href={`tel:${RESTAURANT_INFO.directCallAssistantRaw}`}
            className="text-xs sm:text-sm font-bold text-gold-400 hover:text-gold-300 hover:underline"
          >
            {RESTAURANT_INFO.directCallAssistant}
          </a>
        </div>

        {/* Google Rating & Trust Stats Card */}
        <div className="flex items-center justify-center p-3 sm:p-4 rounded-2xl bg-charcoal-900/85 border border-charcoal-700/80 backdrop-blur-md shadow-card-elevated mb-10 gap-4 sm:gap-8 flex-wrap max-w-2xl mx-auto">
          {/* Rating */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center bg-gold-500 text-charcoal-950 px-2.5 py-1 rounded-lg font-black text-sm sm:text-base shadow-sm">
              <span>{RESTAURANT_INFO.rating}</span>
              <Star className="w-4 h-4 fill-charcoal-950 ml-1" />
            </div>
            <div className="text-left">
              <div className="flex text-gold-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                ))}
              </div>
              <p className="text-xs text-cream-300 font-medium">
                Google Rating
              </p>
            </div>
          </div>

          <div className="hidden sm:block w-px h-8 bg-charcoal-700" />

          {/* Review Count */}
          <div className="text-left">
            <p className="text-sm sm:text-base font-bold text-white flex items-center">
              <Users className="w-4 h-4 text-copper-400 mr-1.5" />
              {RESTAURANT_INFO.totalReviews.toLocaleString()}
            </p>
            <p className="text-xs text-cream-300">
              Verified Reviews
            </p>
          </div>

          <div className="hidden sm:block w-px h-8 bg-charcoal-700" />

          {/* Pricing & Hours */}
          <div className="text-left">
            <p className="text-sm sm:text-base font-bold text-leaf-400 flex items-center">
              <Clock className="w-4 h-4 mr-1.5" />
              Closes at 11:30 PM
            </p>
            <p className="text-xs text-cream-300">
              Open Everyday
            </p>
          </div>
        </div>

        {/* 3 Prominent Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
          {/* 1. Explore Menu */}
          <a
            href="#menu"
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-gold-500 via-gold-600 to-copper-500 text-charcoal-950 font-bold text-sm sm:text-base shadow-gold-glow hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <Utensils className="w-5 h-5 text-charcoal-950" />
            <span>{t('exploreMenuBtn')}</span>
          </a>

          {/* 2. Call Now - Linked to Direct Call Assistant */}
          <a
            href={`tel:${RESTAURANT_INFO.directCallAssistantRaw}`}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-xl bg-charcoal-850/90 border border-gold-500/60 text-gold-400 font-bold text-sm sm:text-base hover:bg-gold-500 hover:text-charcoal-950 hover:border-gold-500 active:scale-95 transition-all duration-300 shadow-sm"
          >
            <Phone className="w-5 h-5 text-copper-400" />
            <span>Call: {RESTAURANT_INFO.directCallAssistant}</span>
          </a>

          {/* 3. Get Directions */}
          <a
            href={RESTAURANT_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-xl bg-leaf-700/90 border border-leaf-500/50 text-white font-bold text-sm sm:text-base hover:bg-leaf-600 active:scale-95 transition-all duration-300 shadow-leaf-glow"
          >
            <Navigation className="w-5 h-5 text-leaf-300" />
            <span>{t('getDirectionsBtn')}</span>
          </a>
        </div>

        {/* Feature Badges Strip (Highway Travellers & Families) */}
        <div className="mt-14 pt-8 border-t border-charcoal-800/80 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
          <div className="flex items-center space-x-3 p-3 rounded-xl bg-charcoal-900/60 border border-charcoal-800/80 backdrop-blur-sm">
            <div className="p-2 rounded-lg bg-gold-500/10 text-gold-400">
              <Utensils className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-cream-100">Authentic Andhra Taste</p>
              <p className="text-[11px] text-cream-400">Godavari Culinary Roots</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 rounded-xl bg-charcoal-900/60 border border-charcoal-800/80 backdrop-blur-sm">
            <div className="p-2 rounded-lg bg-copper-500/10 text-copper-400">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-cream-100">Spacious Family AC Hall</p>
              <p className="text-[11px] text-cream-400">Comfortable Blue Seating</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 rounded-xl bg-charcoal-900/60 border border-charcoal-800/80 backdrop-blur-sm">
            <div className="p-2 rounded-lg bg-leaf-500/10 text-leaf-400">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-cream-100">Ample Highway Parking</p>
              <p className="text-[11px] text-cream-400">Cars, SUVs & Buses</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 rounded-xl bg-charcoal-900/60 border border-charcoal-800/80 backdrop-blur-sm">
            <div className="p-2 rounded-lg bg-gold-500/10 text-gold-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-cream-100">Hygienic Clean Restrooms</p>
              <p className="text-[11px] text-cream-400">High Sanitisation Standards</p>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-8 flex justify-center">
          <a
            href="#about"
            className="text-cream-400 hover:text-gold-400 transition-colors animate-bounce p-1"
            aria-label="Scroll to About Section"
          >
            <ChevronDown className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
};

