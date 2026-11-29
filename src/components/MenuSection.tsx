import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Flame, 
  Plus, 
  Minus, 
  AlertCircle, 
  Sparkles,
  ShoppingBag,
  Filter,
  Eye,
  X
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { MENU_CATEGORIES, MENU_ITEMS, RESTAURANT_INFO } from '../data/restaurantData';
import { MenuCategory } from '../types';

export const MenuSection: React.FC = () => {
  const { language, t } = useLanguage();
  const { addToCart, updateQuantity, getItemQuantity, setIsCartOpen } = useCart();

  const [dietaryMode, setDietaryMode] = useState<'all' | 'veg' | 'non-veg'>('all');
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSpicyOnly, setFilterSpicyOnly] = useState(false);
  const [previewItem, setPreviewItem] = useState<typeof MENU_ITEMS[0] | null>(null);

  // Filter categories based on active dietary mode
  const availableCategories = useMemo(() => {
    if (dietaryMode === 'all') return MENU_CATEGORIES;
    return MENU_CATEGORIES.filter((cat) => {
      if (cat.id === 'all') return true;
      const hasMatchingItems = MENU_ITEMS.some((item) => {
        if (item.category !== cat.id) return false;
        return dietaryMode === 'veg' ? item.isVeg : !item.isVeg;
      });
      return hasMatchingItems;
    });
  }, [dietaryMode]);

  // Filtered menu items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category filter
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      // Primary Dietary filter: Veg vs Non-Veg
      if (dietaryMode === 'veg' && !item.isVeg) {
        return false;
      }
      if (dietaryMode === 'non-veg' && item.isVeg) {
        return false;
      }
      // Spicy filter
      if (filterSpicyOnly && !item.isSpicy) {
        return false;
      }
      // Search query filter (matches English name, Telugu name, or description)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesTelugu = item.teluguName.includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        return matchesName || matchesTelugu || matchesDesc;
      }
      return true;
    });
  }, [activeCategory, dietaryMode, filterSpicyOnly, searchQuery]);

  return (
    <section id="menu" className="py-20 bg-charcoal-900 relative border-t border-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-3">
            <Sparkles className="w-4 h-4" />
            <span>{language === 'te' ? 'రుచికరమైన మెనూ' : 'Authentic Andhra & Konaseema Fare'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-cream-50 leading-tight mb-3">
            {t('menuSectionTitle')}
          </h2>

          <p className="text-sm sm:text-base text-cream-300 max-w-xl mx-auto">
            {t('menuSectionSubtitle')}
          </p>
        </div>

        {/* Pricing Notice */}
        <div className="max-w-3xl mx-auto mb-8 p-3 rounded-xl bg-charcoal-850 border border-copper-500/30 text-xs text-cream-300 flex items-start space-x-2.5">
          <AlertCircle className="w-4 h-4 text-copper-400 flex-shrink-0 mt-0.5" />
          <p>
            <span className="font-semibold text-gold-400">
              {language === 'te' ? 'ధరల సూచన: ' : 'Pricing Note: '}
            </span>
            {t('priceNotice')}
          </p>
        </div>

        {/* PRIMARY DIETARY MENU TOGGLE: ALL / VEG MENU / NON-VEG MENU */}
        <div className="flex flex-col items-center justify-center mb-8">
          <div className="inline-flex p-1.5 rounded-2xl bg-charcoal-850/90 border border-gold-500/30 shadow-xl backdrop-blur-md max-w-full overflow-x-auto">
            {/* All Dishes */}
            <button
              onClick={() => {
                setDietaryMode('all');
                setActiveCategory('all');
              }}
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center space-x-2 whitespace-nowrap ${
                dietaryMode === 'all'
                  ? 'bg-gradient-to-r from-gold-500 via-gold-600 to-copper-500 text-charcoal-950 shadow-gold-glow'
                  : 'text-cream-300 hover:text-gold-400 hover:bg-charcoal-800'
              }`}
            >
              <span>{language === 'te' ? 'అన్ని వంటకాలు' : 'All Dishes'}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-charcoal-950/40 text-cream-100 font-extrabold">
                {MENU_ITEMS.length}
              </span>
            </button>

            {/* Veg Menu */}
            <button
              onClick={() => {
                setDietaryMode('veg');
                setActiveCategory('all');
              }}
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center space-x-2 whitespace-nowrap ${
                dietaryMode === 'veg'
                  ? 'bg-leaf-600 text-white shadow-leaf-glow ring-2 ring-leaf-400/50'
                  : 'text-cream-300 hover:text-leaf-400 hover:bg-charcoal-800'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-leaf-400 ring-2 ring-white/50" />
              <span>{language === 'te' ? 'వెజ్ మెనూ (శాకాహారం)' : 'Veg Menu'}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-black/30 text-white font-extrabold">
                {MENU_ITEMS.filter((i) => i.isVeg).length}
              </span>
            </button>

            {/* Non-Veg Menu */}
            <button
              onClick={() => {
                setDietaryMode('non-veg');
                setActiveCategory('all');
              }}
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center space-x-2 whitespace-nowrap ${
                dietaryMode === 'non-veg'
                  ? 'bg-gradient-to-r from-guntur-600 to-copper-600 text-white shadow-md ring-2 ring-guntur-400/50'
                  : 'text-cream-300 hover:text-guntur-400 hover:bg-charcoal-800'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-guntur-400 ring-2 ring-white/50" />
              <span>{language === 'te' ? 'నాన్-వెజ్ మెనూ (మాంసాహారం)' : 'Non-Veg Menu'}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-black/30 text-white font-extrabold">
                {MENU_ITEMS.filter((i) => !i.isVeg).length}
              </span>
            </button>
          </div>

          {/* Dynamic Menu Type Descriptive Sub-banner */}
          <div className="mt-4 text-center">
            {dietaryMode === 'veg' && (
              <span className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-leaf-950/70 border border-leaf-500/40 text-leaf-300 text-xs font-semibold animate-in fade-in duration-300">
                <span className="w-2 h-2 rounded-full bg-leaf-400 animate-pulse" />
                <span>
                  {language === 'te'
                    ? '🌿 ప్యూర్ వెజ్ మెనూ — తాజా అరటి ఆకు భోజనం, క్రిస్పీ దోశలు, పనీర్ స్టార్టర్స్ & సంప్రదాయ వంటకాలు'
                    : '🌿 Pure Vegetarian Menu — Authentic Andhra meals, crispy dosas, paneer specialties & fresh starters'}
                </span>
              </span>
            )}
            {dietaryMode === 'non-veg' && (
              <span className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-guntur-950/70 border border-guntur-500/40 text-guntur-300 text-xs font-semibold animate-in fade-in duration-300">
                <Flame className="w-3.5 h-3.5 text-guntur-400" />
                <span>
                  {language === 'te'
                    ? '🍗 నాన్-వెజ్ స్పెషల్స్ — దమ్ బిర్యానీలు, గుంటూరు కోడి వేపుడు, నాటుకోడి పులుసు, రొయ్యలు & మటన్ కూరలు'
                    : '🍗 Non-Veg Specialties — Dum Biryanis, Guntur Chicken Fry, Natukodi Pulusu, Prawns & Mutton Curries'}
                </span>
              </span>
            )}
            {dietaryMode === 'all' && (
              <span className="text-xs text-cream-400">
                {language === 'te' 
                  ? 'అన్ని వంటకాలను అన్వేషించండి లేదా పైన వెజ్ / నాన్-వెజ్ ఎంచుకోండి' 
                  : 'Showing all authentic specialties. Select Veg or Non-Veg above for dedicated menus.'}
              </span>
            )}
          </div>
        </div>

        {/* Search & Spicy Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-cream-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-charcoal-850 border border-charcoal-700 text-cream-100 text-sm placeholder-cream-400/60 focus:outline-none focus:border-gold-500 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-cream-400 hover:text-cream-100"
              >
                Clear
              </button>
            )}
          </div>

          {/* Spicy Filter */}
          <div className="flex items-center space-x-2 w-full md:w-auto">
            <button
              onClick={() => setFilterSpicyOnly(!filterSpicyOnly)}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors border ${
                filterSpicyOnly
                  ? 'bg-guntur-700/80 text-cream-50 border-guntur-500 shadow-sm'
                  : 'bg-charcoal-850 text-cream-300 border-charcoal-700 hover:text-guntur-400'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-guntur-500" />
              <span>{t('spicyOnly')}</span>
            </button>
          </div>
        </div>

        {/* Category Tabs (Filtered dynamically based on Veg / Non-Veg mode) */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-10 scrollbar-thin scrollbar-thumb-charcoal-700 scrollbar-track-transparent">
          {availableCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as MenuCategory)}
                className={`flex-shrink-0 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                  isActive
                    ? 'bg-gradient-to-r from-gold-500 to-copper-500 text-charcoal-950 border-gold-400 shadow-gold-glow'
                    : 'bg-charcoal-850 text-cream-200 border-charcoal-750 hover:border-gold-500/40 hover:text-gold-400'
                }`}
              >
                <span>{language === 'te' ? cat.teluguName : cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center bg-charcoal-850 rounded-2xl border border-charcoal-800">
            <Filter className="w-12 h-12 text-cream-400/40 mx-auto mb-3" />
            <p className="text-lg font-bold text-cream-100">
              {language === 'te' ? 'ఏ వంటకాలు కనుగొనబడలేదు' : 'No dishes matched your filters'}
            </p>
            <p className="text-xs text-cream-400 mt-1">
              {language === 'te' ? 'దయచేసి మీ శోధనను మార్చి చూడండి.' : 'Try clearing your search term or selecting another category.'}
            </p>
            <button
              onClick={() => {
                setDietaryMode('all');
                setActiveCategory('all');
                setSearchQuery('');
                setFilterSpicyOnly(false);
              }}
              className="mt-4 px-4 py-2 bg-gold-500 text-charcoal-950 font-bold text-xs rounded-xl"
            >
              {language === 'te' ? 'ఫిల్టర్లు క్లియర్ చేయండి' : 'Reset All Filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const qty = getItemQuantity(item.id);

              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-charcoal-850 border border-charcoal-800 hover:border-gold-500/40 transition-all duration-300 flex flex-col justify-between overflow-hidden group shadow-md hover:-translate-y-1"
                >
                  {/* Top Image + Indicators */}
                  <div 
                    onClick={() => setPreviewItem(item)}
                    className="relative h-56 sm:h-60 overflow-hidden bg-charcoal-900 cursor-pointer group/img select-none"
                    title={language === 'te' ? 'చిత్రాన్ని పెద్దదిగా చూడండి' : 'Click to view full photo'}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-850 via-charcoal-950/20 to-transparent" />

                    {/* Hover Zoom Prompt */}
                    <div className="absolute inset-0 bg-charcoal-950/40 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                      <span className="px-3.5 py-1.5 rounded-full bg-charcoal-900/90 border border-gold-500/60 text-gold-300 text-xs font-semibold flex items-center space-x-1.5 shadow-xl transform translate-y-2 group-hover/img:translate-y-0 transition-transform duration-300 backdrop-blur-sm">
                        <Eye className="w-3.5 h-3.5 text-gold-400" />
                        <span>{language === 'te' ? 'పెద్దదిగా చూడండి' : 'Quick Preview'}</span>
                      </span>
                    </div>

                    {/* Veg / Non-Veg Indicator */}
                    <div className="absolute top-3 left-3 bg-charcoal-950/85 backdrop-blur-sm p-1.5 rounded-lg border border-charcoal-700 flex items-center space-x-1.5 shadow-md">
                      <span className={`w-3 h-3 rounded-full flex items-center justify-center border ${
                        item.isVeg ? 'border-leaf-400 bg-leaf-500/20' : 'border-guntur-500 bg-guntur-500/20'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-leaf-400' : 'bg-guntur-500'}`} />
                      </span>
                      <span className="text-[10px] font-bold text-cream-200 uppercase">
                        {item.isVeg ? (language === 'te' ? 'వెజ్' : 'Veg') : (language === 'te' ? 'నాన్-వెజ్' : 'Non-Veg')}
                      </span>
                    </div>

                    {/* Spice Indicator */}
                    {item.isSpicy && (
                      <div className="absolute top-3 right-3 bg-charcoal-950/85 backdrop-blur-sm px-2 py-1 rounded-lg border border-guntur-500/30 flex items-center space-x-0.5 shadow-md">
                        {[...Array(item.spiceLevel || 2)].map((_, i) => (
                          <Flame key={i} className="w-3 h-3 text-guntur-500 fill-guntur-500" />
                        ))}
                      </div>
                    )}

                    {/* Bestseller Badge */}
                    {item.isBestseller && (
                      <div className="absolute bottom-3 left-3 bg-gradient-to-r from-amber-500 to-gold-500 text-charcoal-950 px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider shadow-md flex items-center space-x-1">
                        <Sparkles className="w-3 h-3" />
                        <span>{t('bestsellerBadge')}</span>
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex flex-col justify-between flex-grow">
                    <div>
                      <p className="font-telugu text-gold-400 text-xs font-semibold mb-0.5">
                        {item.teluguName}
                      </p>
                      <h3 className="font-display font-bold text-lg text-cream-50 group-hover:text-gold-300 transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs text-cream-300 mt-2 line-clamp-3 leading-relaxed">
                        {language === 'te' ? item.teluguDescription : item.description}
                      </p>
                    </div>

                    {/* Bottom Action Section: Price & Cart Control */}
                    <div className="mt-5 pt-4 border-t border-charcoal-750 flex items-center justify-between">
                      <div>
                        <div className="flex items-baseline space-x-1">
                          <span className="text-xs text-gold-400 font-semibold">₹</span>
                          <span className="text-xl font-extrabold text-cream-50">{item.price}</span>
                          <span className="text-[10px] text-cream-400">
                            {language === 'te' ? 'అంచనా' : 'est.'}
                          </span>
                        </div>
                        {item.portion && (
                          <span className="text-[10px] text-cream-400 block">
                            {item.portion}
                          </span>
                        )}
                      </div>

                      {/* Add to Cart or Quantity Controls */}
                      {qty === 0 ? (
                        <button
                          onClick={() => addToCart(item, 1)}
                          className="inline-flex items-center space-x-1 px-3.5 py-2 rounded-xl bg-gold-500 text-charcoal-950 font-bold text-xs hover:bg-gold-400 active:scale-95 transition-all shadow-sm"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{t('addToCart')}</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center space-x-2 bg-charcoal-900 border border-gold-500/40 rounded-xl p-1">
                          <button
                            onClick={() => updateQuantity(item.id, qty - 1)}
                            className="p-1 rounded-lg text-cream-300 hover:text-gold-400 hover:bg-charcoal-800 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold text-gold-400 px-1 min-w-[1.25rem] text-center">
                            {qty}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, qty + 1)}
                            className="p-1 rounded-lg text-cream-300 hover:text-gold-400 hover:bg-charcoal-800 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Floating Cart Open Reminder Bar when items are in cart */}
        <div className="mt-12 p-4 rounded-2xl bg-charcoal-850 border border-gold-500/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-cream-50">
                {language === 'te' ? 'ఆన్‌లైన్ ఆర్డర్ & టేబుల్ సర్వీస్' : 'Online Ordering & Table Service Available'}
              </p>
              <p className="text-xs text-cream-400">
                {language === 'te' ? `డైన్-ఇన్, పార్శిల్ మరియు సమీప ప్రాంతాల్లో హోమ్ డెలివరీ (${RESTAURANT_INFO.phone})` : `Direct WhatsApp checkout to ${RESTAURANT_INFO.formattedPhone} with instant itemized bill`}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gold-500 text-charcoal-950 font-bold text-xs sm:text-sm hover:bg-gold-400 shadow-gold-glow transition-all"
          >
            {language === 'te' ? 'కార్ట్ మరియు బిల్లు చూడండి' : 'Open Cart & Checkout'}
          </button>
        </div>

        {/* Dish High-Res Culinary Preview Modal */}
        {previewItem && (
          <div 
            className="fixed inset-0 z-50 bg-charcoal-950/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
            onClick={() => setPreviewItem(null)}
          >
            <div 
              className="relative max-w-xl w-full bg-charcoal-900 border border-gold-500/50 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Image Header */}
              <div className="relative h-64 sm:h-80 w-full bg-charcoal-950 overflow-hidden">
                <img
                  src={previewItem.image}
                  alt={previewItem.name}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-black/40" />

                {/* Close Button */}
                <button
                  onClick={() => setPreviewItem(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-charcoal-950/80 hover:bg-gold-500 hover:text-charcoal-950 text-cream-100 flex items-center justify-center border border-charcoal-700 transition-colors shadow-lg z-10"
                  aria-label="Close preview"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Veg / Non-Veg badge */}
                <div className="absolute top-4 left-4 bg-charcoal-950/90 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-charcoal-700 flex items-center space-x-1.5 shadow-md">
                  <span className={`w-3 h-3 rounded-full flex items-center justify-center border ${
                    previewItem.isVeg ? 'border-leaf-400 bg-leaf-500/20' : 'border-guntur-500 bg-guntur-500/20'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${previewItem.isVeg ? 'bg-leaf-400' : 'bg-guntur-500'}`} />
                  </span>
                  <span className="text-xs font-bold text-cream-200 uppercase">
                    {previewItem.isVeg ? (language === 'te' ? 'వెజిటేరియన్' : 'Vegetarian') : (language === 'te' ? 'నాన్-వెజ్' : 'Non-Veg')}
                  </span>
                </div>

                {/* Bestseller Badge */}
                {previewItem.isBestseller && (
                  <div className="absolute bottom-4 left-4 bg-gradient-to-r from-amber-500 to-gold-500 text-charcoal-950 px-3 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wider shadow-lg flex items-center space-x-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{t('bestsellerBadge')}</span>
                  </div>
                )}
              </div>

              {/* Modal Body */}
              <div className="p-6">
                <p className="font-telugu text-gold-400 text-sm font-semibold mb-1">
                  {previewItem.teluguName}
                </p>
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-2xl text-cream-50">
                    {previewItem.name}
                  </h3>
                  {previewItem.isSpicy && (
                    <div className="flex items-center space-x-1 bg-guntur-500/10 px-2.5 py-1 rounded-lg border border-guntur-500/30">
                      {[...Array(previewItem.spiceLevel || 2)].map((_, i) => (
                        <Flame key={i} className="w-4 h-4 text-guntur-500 fill-guntur-500" />
                      ))}
                      <span className="text-xs font-bold text-guntur-400 ml-1">
                        {language === 'te' ? 'ఆంధ్ర కారం' : 'Andhra Spicy'}
                      </span>
                    </div>
                  )}
                </div>

                <p className="text-sm text-cream-200 mt-3 leading-relaxed">
                  {language === 'te' ? previewItem.teluguDescription : previewItem.description}
                </p>

                {/* Modal Footer: Price & Add to Cart */}
                <div className="mt-6 pt-5 border-t border-charcoal-800 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-cream-400 block">
                      {previewItem.portion || (language === 'te' ? '1 ప్లేట్' : 'Standard Portion')}
                    </span>
                    <div className="flex items-baseline space-x-1 mt-0.5">
                      <span className="text-sm text-gold-400 font-semibold">₹</span>
                      <span className="text-2xl font-black text-cream-50">{previewItem.price}</span>
                    </div>
                  </div>

                  {(() => {
                    const previewQty = getItemQuantity(previewItem.id);
                    return previewQty === 0 ? (
                      <button
                        onClick={() => addToCart(previewItem, 1)}
                        className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gold-500 text-charcoal-950 font-bold text-sm hover:bg-gold-400 active:scale-95 transition-all shadow-gold-glow"
                      >
                        <Plus className="w-4 h-4" />
                        <span>{t('addToCart')}</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center space-x-3 bg-charcoal-950 border border-gold-500/50 rounded-xl px-2 py-1.5 shadow-md">
                        <button
                          onClick={() => updateQuantity(previewItem.id, previewQty - 1)}
                          className="p-1 rounded-lg text-cream-300 hover:text-gold-400 hover:bg-charcoal-800 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-sm font-bold text-gold-400 px-2 min-w-[1.5rem] text-center">
                          {previewQty}
                        </span>
                        <button
                          onClick={() => updateQuantity(previewItem.id, previewQty + 1)}
                          className="p-1 rounded-lg text-cream-300 hover:text-gold-400 hover:bg-charcoal-800 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
