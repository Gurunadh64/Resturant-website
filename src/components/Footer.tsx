import React from 'react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Navigation, 
  Heart, 
  Star,
  ExternalLink
} from 'lucide-react';
import { Logo } from './Logo';
import { useLanguage } from '../context/LanguageContext';
import { RESTAURANT_INFO } from '../data/restaurantData';

export const Footer: React.FC = () => {
  const { language, t } = useLanguage();

  const socialLinks = [
    { name: 'Google Maps', url: RESTAURANT_INFO.googleMapsUrl, icon: '📍' },
    { name: 'WhatsApp', url: `https://wa.me/${RESTAURANT_INFO.whatsAppPhone}`, icon: '💬' },
    { name: 'Instagram', url: '#', icon: '📸' },
    { name: 'Facebook', url: '#', icon: '👍' }
  ];

  return (
    <footer className="bg-charcoal-950 text-cream-200 border-t border-charcoal-800 pt-16 pb-12 relative overflow-hidden">
      {/* Decorative top gold border line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-charcoal-850">
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 text-left space-y-4">
            <Logo size="lg" variant="full" />

            <p className="text-xs sm:text-sm text-cream-300 leading-relaxed font-light">
              {t('footerAboutText')}
            </p>

            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-charcoal-900 border border-charcoal-800 text-xs">
              <span className="flex text-gold-400">
                <Star className="w-3.5 h-3.5 fill-gold-400" />
              </span>
              <span className="font-bold text-cream-50">{RESTAURANT_INFO.rating}/5</span>
              <span className="text-cream-400">({RESTAURANT_INFO.totalReviews} Google Reviews)</span>
            </div>
          </div>

          {/* Col 2: Navigation Links (2 cols) */}
          <div className="lg:col-span-2 text-left space-y-3">
            <h4 className="text-xs font-bold text-gold-400 uppercase tracking-widest">
              {t('quickLinks')}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#home" className="text-cream-300 hover:text-gold-400 transition-colors">
                  {t('navHome')}
                </a>
              </li>
              <li>
                <a href="#about" className="text-cream-300 hover:text-gold-400 transition-colors">
                  {t('navAbout')}
                </a>
              </li>
              <li>
                <a href="#menu" className="text-cream-300 hover:text-gold-400 transition-colors">
                  {t('navMenu')}
                </a>
              </li>
              <li>
                <a href="#signatures" className="text-cream-300 hover:text-gold-400 transition-colors">
                  {language === 'te' ? 'సిగ్నేచర్ వంటకాలు' : 'Signature Dishes'}
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-cream-300 hover:text-gold-400 transition-colors">
                  {t('navGallery')}
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-cream-300 hover:text-gold-400 transition-colors">
                  {t('navReviews')}
                </a>
              </li>
              <li>
                <a href="#reserve" className="text-cream-300 hover:text-gold-400 transition-colors">
                  {t('navReserve')}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Operating Hours & Services (3 cols) */}
          <div className="lg:col-span-3 text-left space-y-3">
            <h4 className="text-xs font-bold text-gold-400 uppercase tracking-widest">
              {t('openingTimes')}
            </h4>
            <div className="space-y-2 text-xs sm:text-sm text-cream-300">
              <div className="flex items-start space-x-2">
                <Clock className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-cream-100">Everyday: 11:00 AM – 11:30 PM</p>
                  <p className="text-[11px] text-cream-400">Lunch, Dinner & Highway Parcels</p>
                </div>
              </div>

              <div className="pt-2 border-t border-charcoal-850">
                <span className="text-xs text-leaf-400 font-semibold block mb-1">
                  Highway Amenities:
                </span>
                <p className="text-xs text-cream-400">
                  Ample car parking, sanitized rest rooms, AC family dining, high chairs, tourist group seating.
                </p>
              </div>
            </div>
          </div>

          {/* Col 4: Address, Phone & Directions CTA (3 cols) */}
          <div className="lg:col-span-3 text-left space-y-3">
            <h4 className="text-xs font-bold text-gold-400 uppercase tracking-widest">
              {language === 'te' ? 'లొకేషన్ & కాంటాక్ట్' : 'Piduguralla Location'}
            </h4>
            <div className="space-y-2 text-xs text-cream-300">
              <p className="flex items-start">
                <MapPin className="w-4 h-4 text-copper-400 mr-2 mt-0.5 flex-shrink-0" />
                <span>{RESTAURANT_INFO.address}</span>
              </p>
              <p className="flex items-center">
                <Phone className="w-4 h-4 text-gold-400 mr-2 flex-shrink-0" />
                <a href={`tel:${RESTAURANT_INFO.rawPhone}`} className="text-cream-50 font-bold hover:text-gold-400 transition-colors">
                  {RESTAURANT_INFO.phone}
                </a>
              </p>
            </div>

            <div className="pt-2">
              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-charcoal-850 border border-gold-500/40 text-gold-400 hover:bg-gold-500 hover:text-charcoal-950 font-bold text-xs transition-colors shadow-sm"
              >
                <Navigation className="w-4 h-4" />
                <span>{language === 'te' ? 'గూగుల్ మ్యాప్స్ దారి' : 'Google Maps Directions'}</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1" />
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-2 pt-2">
              {socialLinks.map((s, idx) => (
                <a
                  key={idx}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-charcoal-850 border border-charcoal-700 flex items-center justify-center text-sm hover:border-gold-500 hover:bg-charcoal-800 transition-colors"
                  title={s.name}
                  aria-label={s.name}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-cream-400/80 gap-4">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {RESTAURANT_INFO.name} ({RESTAURANT_INFO.teluguName}). {t('allRightsReserved')}
          </p>
          <div className="flex items-center space-x-2 text-[11px] text-cream-400">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-guntur-500 fill-guntur-500" />
            <span>for Andhra Culinary Tradition</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
