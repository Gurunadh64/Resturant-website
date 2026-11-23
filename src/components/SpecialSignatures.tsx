import React from 'react';
import { 
  Flame, 
  Star, 
  Plus, 
  Check,
  ChevronRight
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { MENU_ITEMS } from '../data/restaurantData';

export const SpecialSignatures: React.FC = () => {
  const { language, t } = useLanguage();
  const { addToCart, getItemQuantity } = useCart();

  // Specifically filter the requested 7 signature dishes
  const signatureDishes = MENU_ITEMS.filter((item) => 
    [
      'South Indian Thali',
      'Green Chilli Chicken Fry',
      'Mutton Curry with Basmati Rice',
      'Chicken Dum Biryani',
      'Gongura Chicken Biryani',
      'Mutton Biryani (Special Dum)',
      'Ragi Mudda with Natukodi Pulusu'
    ].includes(item.name)
  );

  return (
    <section id="signatures" className="py-20 bg-charcoal-950 relative border-t border-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-3">
            <Flame className="w-4 h-4 text-guntur-500" />
            <span>{language === 'te' ? 'ప్రత్యేక సిగ్నేచర్ వంటకాలు' : "Konaseema's Most Celebrated"}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-cream-50 leading-tight mb-3">
            {t('signaturesTitle')}
          </h2>

          <p className="text-sm sm:text-base text-cream-300 max-w-xl mx-auto">
            {t('signaturesSubtitle')}
          </p>
        </div>

        {/* Carousel / Grid of 7 Known Popular Dishes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {signatureDishes.map((item, idx) => {
            const qty = getItemQuantity(item.id);
            const isFeaturedBig = idx === 0; // Highlight South Indian Thali or first item prominently

            return (
              <div
                key={item.id}
                className={`group relative rounded-2xl bg-charcoal-900 border border-charcoal-800 hover:border-gold-500/50 transition-all duration-300 flex flex-col overflow-hidden shadow-card-elevated hover:-translate-y-1 ${
                  isFeaturedBig ? 'md:col-span-2 lg:col-span-2 xl:col-span-2 flex-col sm:flex-row' : ''
                }`}
              >
                {/* Image Section */}
                <div className={`relative overflow-hidden ${isFeaturedBig ? 'sm:w-1/2 h-64 sm:h-auto' : 'h-52 w-full'}`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent" />

                  {/* Veg / Non-Veg Indicator */}
                  <div className="absolute top-3 left-3 bg-charcoal-950/80 backdrop-blur-sm p-1.5 rounded-lg border border-charcoal-700 flex items-center space-x-1.5">
                    <span className={`w-3 h-3 rounded-full flex items-center justify-center border ${
                      item.isVeg ? 'border-leaf-400 bg-leaf-500/20' : 'border-guntur-500 bg-guntur-500/20'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-leaf-400' : 'bg-guntur-500'}`} />
                    </span>
                    <span className="text-[10px] font-bold text-cream-200 uppercase">
                      {item.isVeg ? (language === 'te' ? 'వెజ్' : 'Veg') : (language === 'te' ? 'నాన్-వెజ్' : 'Non-Veg')}
                    </span>
                  </div>

                  {/* Spice Level Indicator */}
                  {item.isSpicy && (
                    <div className="absolute top-3 right-3 bg-charcoal-950/80 backdrop-blur-sm px-2 py-1 rounded-lg border border-guntur-500/30 flex items-center space-x-0.5">
                      {[...Array(item.spiceLevel || 2)].map((_, i) => (
                        <Flame key={i} className="w-3 h-3 text-guntur-500 fill-guntur-500" />
                      ))}
                      <span className="text-[10px] font-semibold text-guntur-400 ml-1">
                        {language === 'te' ? 'స్పైసీ' : 'Spicy'}
                      </span>
                    </div>
                  )}

                  {/* Popular Tag */}
                  <div className="absolute bottom-3 left-3 bg-gold-500 text-charcoal-950 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold flex items-center space-x-1 shadow-sm">
                    <Star className="w-3 h-3 fill-charcoal-950" />
                    <span>{language === 'te' ? 'ప్రసిద్ధ వంటకం' : 'Most Popular'}</span>
                  </div>
                </div>

                {/* Content Section */}
                <div className={`p-5 flex flex-col justify-between flex-grow ${isFeaturedBig ? 'sm:w-1/2' : ''}`}>
                  <div>
                    {/* Telugu & English Dish Title */}
                    <p className="font-telugu text-gold-400 text-sm font-bold mb-1">
                      {item.teluguName}
                    </p>
                    <h3 className="font-display font-bold text-lg text-cream-50 group-hover:text-gold-300 transition-colors">
                      {item.name}
                    </h3>

                    {/* Short Description */}
                    <p className="text-xs text-cream-300 mt-2 leading-relaxed line-clamp-3">
                      {language === 'te' ? item.teluguDescription : item.description}
                    </p>

                    {item.portion && (
                      <span className="inline-block mt-2 text-[11px] text-copper-300 bg-copper-500/10 px-2 py-0.5 rounded border border-copper-500/20 font-medium">
                        {item.portion}
                      </span>
                    )}
                  </div>

                  {/* Bottom: Price & Add To Cart Button */}
                  <div className="mt-5 pt-4 border-t border-charcoal-800 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline space-x-1">
                        <span className="text-xs text-gold-400 font-semibold">₹</span>
                        <span className="text-xl font-extrabold text-cream-50">{item.price}</span>
                        <span className="text-[10px] text-cream-400 ml-1">
                          {language === 'te' ? '(అంచనా)' : '(est.)'}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => addToCart(item, 1)}
                      className={`inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl font-bold text-xs transition-all duration-200 ${
                        qty > 0
                          ? 'bg-leaf-700 text-cream-50 border border-leaf-500/60 shadow-leaf-glow'
                          : 'bg-gold-500 text-charcoal-950 hover:bg-gold-400 shadow-gold-glow'
                      }`}
                    >
                      {qty > 0 ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{language === 'te' ? `చేర్చబడింది (${qty})` : `In Cart (${qty})`}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>{t('addToCart')}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View Full Menu Banner */}
        <div className="mt-12 text-center">
          <a
            href="#menu"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-charcoal-900 border border-gold-500/40 text-gold-400 font-semibold text-sm hover:bg-gold-500 hover:text-charcoal-950 transition-all duration-300"
          >
            <span>{language === 'te' ? 'మొత్తం మెనూ మరియు అన్ని రకాల వంటకాలను చూడండి' : 'View Full Menu & All Categories'}</span>
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
