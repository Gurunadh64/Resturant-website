import React from 'react';
import { 
  Star, 
  ExternalLink, 
  CheckCircle, 
  ThumbsUp, 
  Sparkles, 
  MessageSquare,
  Car,
  Bath,
  Utensils
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { RESTAURANT_INFO, CUSTOMER_REVIEWS } from '../data/restaurantData';

export const ReviewsSection: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section id="reviews" className="py-20 bg-charcoal-900 relative border-t border-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-3">
            <Star className="w-4 h-4 fill-gold-400" />
            <span>{language === 'te' ? 'గూగుల్ రివ్యూలు & రేటింగ్స్' : 'Verified Google Feedback'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-cream-50 leading-tight mb-3">
            {t('reviewsTitle')}
          </h2>

          <p className="text-sm sm:text-base text-cream-300 max-w-xl mx-auto">
            {t('reviewsSubtitle')}
          </p>
        </div>

        {/* Rating Summary Scorecard Banner */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-charcoal-850 border border-charcoal-750 shadow-card-elevated">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Big Rating Block */}
            <div className="md:col-span-4 text-center md:text-left border-b md:border-b-0 md:border-r border-charcoal-750 pb-6 md:pb-0 md:pr-8">
              <div className="flex items-center justify-center md:justify-start space-x-3 mb-2">
                <span className="text-5xl sm:text-6xl font-black font-display text-cream-50">4.7</span>
                <div>
                  <div className="flex text-gold-400 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-gold-400 text-gold-400" />
                    ))}
                  </div>
                  <span className="text-xs text-cream-400 uppercase tracking-widest font-semibold">
                    out of 5.0
                  </span>
                </div>
              </div>

              <p className="text-sm font-bold text-gold-400">
                {t('overallRatingText')}
              </p>
              <p className="text-xs text-cream-400 mt-0.5">
                {t('basedOnGoogle')}
              </p>

              {/* Verified badge */}
              <div className="mt-4 inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-leaf-900/50 border border-leaf-600/40 text-leaf-400 text-xs font-semibold">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Verified Google Maps Listing</span>
              </div>
            </div>

            {/* Key Customer Feedback Themes Highlights */}
            <div className="md:col-span-8">
              <p className="text-xs font-bold text-gold-400 uppercase tracking-wider mb-3 text-left">
                {language === 'te' ? 'కస్టమర్ల నుండి ఎక్కువగా ప్రశంసించబడిన అంశాలు:' : 'Key Highlights from 3,116+ Customer Reviews:'}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-left">
                <div className="p-2.5 rounded-xl bg-charcoal-900 border border-charcoal-800 text-xs text-cream-200 flex items-center space-x-2">
                  <Utensils className="w-4 h-4 text-gold-400 flex-shrink-0" />
                  <span>{language === 'te' ? 'రుచికరమైన ఆంధ్రా భోజనం' : 'Authentic Andhra Food'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-charcoal-900 border border-charcoal-800 text-xs text-cream-200 flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-copper-400 flex-shrink-0" />
                  <span>{language === 'te' ? 'గోంగూర & చికెన్ బిర్యానీ' : 'Gongura & Chicken Biryani'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-charcoal-900 border border-charcoal-800 text-xs text-cream-200 flex items-center space-x-2">
                  <Star className="w-4 h-4 text-gold-400 flex-shrink-0" />
                  <span>{language === 'te' ? 'కమ్మని శాఖాహార థాలీ' : 'Flavourful Veg Thalis'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-charcoal-900 border border-charcoal-800 text-xs text-cream-200 flex items-center space-x-2">
                  <span className="text-xs font-black text-leaf-400">₹</span>
                  <span>{language === 'te' ? 'సరసమైన ధరలు (₹200–₹400)' : 'Reasonable Prices'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-charcoal-900 border border-charcoal-800 text-xs text-cream-200 flex items-center space-x-2">
                  <Car className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span>{language === 'te' ? 'విశాలమైన హైవే పార్కింగ్' : 'Ample Car Parking'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-charcoal-900 border border-charcoal-800 text-xs text-cream-200 flex items-center space-x-2">
                  <Bath className="w-4 h-4 text-leaf-400 flex-shrink-0" />
                  <span>{language === 'te' ? 'పరిశుభ్రమైన వాష్‌రూమ్‌లు' : 'Clean & Sanitised Restrooms'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {CUSTOMER_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="p-6 rounded-2xl bg-charcoal-850 border border-charcoal-800 hover:border-gold-500/40 transition-all duration-300 flex flex-col justify-between text-left group shadow-md"
            >
              <div>
                {/* Rating and Theme Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex text-gold-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-cream-400 font-medium">
                    {review.date}
                  </span>
                </div>

                {/* Theme Tag */}
                <div className="inline-block px-2.5 py-0.5 rounded-full bg-gold-500/10 text-gold-400 text-xs font-semibold mb-3 border border-gold-500/20">
                  {language === 'te' ? review.teluguTheme : review.theme}
                </div>

                {/* Review Body */}
                <p className="text-sm text-cream-200 leading-relaxed font-light italic">
                  "{language === 'te' ? review.teluguComment : review.comment}"
                </p>
              </div>

              {/* Author & Verified Tag */}
              <div className="mt-6 pt-4 border-t border-charcoal-750 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-cream-100">
                    {review.author}
                  </h4>
                  <span className="text-[11px] text-leaf-400 flex items-center mt-0.5">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    {t('verifiedCustomer')}
                  </span>
                </div>

                {review.likes && (
                  <span className="flex items-center text-xs text-cream-400 space-x-1">
                    <ThumbsUp className="w-3.5 h-3.5 text-copper-400" />
                    <span>{review.likes}</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Action Button: Read More Google Reviews */}
        <div className="text-center">
          <a
            href={RESTAURANT_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2.5 px-8 py-3.5 rounded-2xl bg-charcoal-850 border border-gold-500/60 text-gold-400 hover:bg-gold-500 hover:text-charcoal-950 font-bold text-sm sm:text-base transition-all duration-300 shadow-md hover:shadow-gold-glow"
          >
            <MessageSquare className="w-5 h-5 text-copper-400" />
            <span>{t('readMoreReviews')}</span>
            <ExternalLink className="w-4 h-4 ml-1" />
          </a>
          <p className="text-xs text-cream-400 mt-2">
            {language === 'te' ? 'గూగుల్ మ్యాప్స్ ధృవీకరించిన 3,116+ సమీక్షలను వీక్షించండి' : 'Opens verified Google Maps reviews for Sri Konaseema Ruchulu, Piduguralla'}
          </p>
        </div>
      </div>
    </section>
  );
};
