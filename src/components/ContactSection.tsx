import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Send, 
  Navigation, 
  CheckCircle2, 
  UtensilsCrossed, 
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { RESTAURANT_INFO } from '../data/restaurantData';

export const ContactSection: React.FC = () => {
  const { language, t } = useLanguage();

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Enquiry',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.phone) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setForm({ name: '', phone: '', email: '', subject: 'General Enquiry', message: '' });
      }, 5000);
    }
  };

  return (
    <section id="contact" className="py-20 bg-charcoal-950 relative border-t border-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-3">
            <MapPin className="w-4 h-4 text-copper-400" />
            <span>{language === 'te' ? 'లొకేషన్ & కాంటాక్ట్' : 'Find & Connect With Us'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-cream-50 leading-tight mb-3">
            {t('contactTitle')}
          </h2>

          <p className="text-sm sm:text-base text-cream-300 max-w-xl mx-auto">
            {t('contactSubtitle')}
          </p>
        </div>

        {/* 2-Column Layout: Contact Cards & Map vs Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-14">
          {/* Left Column: Contact Cards + Live Map (7 Cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Address & Direct Actions Box */}
            <div className="p-6 sm:p-8 rounded-3xl bg-charcoal-900 border border-charcoal-800 shadow-card-elevated">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-charcoal-800 gap-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-cream-50">
                    {RESTAURANT_INFO.name}
                  </h3>
                  <p className="font-telugu text-gold-400 text-sm font-semibold mt-0.5">
                    {RESTAURANT_INFO.teluguName}
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <a
                    href={`tel:${RESTAURANT_INFO.rawPhone}`}
                    className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gold-500 text-charcoal-950 font-bold text-xs shadow-gold-glow hover:bg-gold-400 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{t('callNowBtn')}</span>
                  </a>

                  <a
                    href={RESTAURANT_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-leaf-700 text-cream-50 font-bold text-xs shadow-leaf-glow hover:bg-leaf-600 transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>{t('getDirectionsBtn')}</span>
                  </a>
                </div>
              </div>

              {/* Contact Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Address */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-charcoal-850 border border-charcoal-750 text-copper-400 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gold-400 uppercase tracking-wider mb-1">
                      {t('addressTitle')}
                    </h4>
                    <p className="text-xs sm:text-sm text-cream-100 leading-relaxed font-light">
                      {language === 'te' ? RESTAURANT_INFO.teluguAddress : RESTAURANT_INFO.address}
                    </p>
                    <span className="inline-block mt-1 text-[11px] text-cream-400">
                      Landmark: Near Pillutla Road Junction
                    </span>
                  </div>
                </div>

                {/* Phone & Order Desk */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-charcoal-850 border border-charcoal-750 text-gold-400 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gold-400 uppercase tracking-wider mb-1">
                      {t('phoneTitle')}
                    </h4>
                    <a
                      href={`tel:${RESTAURANT_INFO.rawPhone}`}
                      className="text-base font-bold text-cream-50 hover:text-gold-400 transition-colors block"
                    >
                      {RESTAURANT_INFO.phone}
                    </a>
                    <span className="text-xs text-cream-400 block mt-0.5">
                      {RESTAURANT_INFO.formattedPhone}
                    </span>
                    <span className="text-xs text-gold-400 block mt-1 font-medium">
                      {language === 'te' ? 'డైరెక్ట్ కాల్ అసిస్టెంట్:' : 'Direct Call Assistant:'}{' '}
                      <a href={`tel:${RESTAURANT_INFO.directCallAssistantRaw}`} className="underline font-semibold hover:text-gold-300">
                        {RESTAURANT_INFO.directCallAssistant}
                      </a>
                    </span>
                    <span className="text-[11px] text-leaf-400 block mt-1">
                      Available on WhatsApp for instant orders
                    </span>
                  </div>
                </div>

                {/* Timings */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-charcoal-850 border border-charcoal-750 text-leaf-400 flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gold-400 uppercase tracking-wider mb-1">
                      {t('hoursTitle')}
                    </h4>
                    <p className="text-xs sm:text-sm text-cream-100 font-semibold">
                      11:00 AM – 11:30 PM
                    </p>
                    <p className="text-xs text-cream-400 mt-0.5">
                      {language === 'te' ? 'సోమవారం నుండి ఆదివారం వరకు ప్రతిరోజూ' : 'Monday to Sunday (All 7 Days)'}
                    </p>
                    <span className="text-[11px] text-copper-400 block mt-1 font-medium">
                      Closing Time: 11:30 PM sharp
                    </span>
                  </div>
                </div>

                {/* Available Services */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-charcoal-850 border border-charcoal-750 text-gold-300 flex-shrink-0">
                    <UtensilsCrossed className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gold-400 uppercase tracking-wider mb-1">
                      {t('servicesTitle')}
                    </h4>
                    <ul className="text-xs text-cream-200 space-y-1 font-medium">
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mr-2" />
                        Dine-in (Family Hall & AC Cabins)
                      </li>
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-copper-400 mr-2" />
                        Takeaway / Parcel Counter
                      </li>
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-leaf-400 mr-2" />
                        Highway Tour Catering & Bulk Orders
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Google Map Embed */}
            <div className="rounded-3xl overflow-hidden border border-charcoal-800 bg-charcoal-900 shadow-card-elevated">
              <div className="p-4 bg-charcoal-850 border-b border-charcoal-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-cream-200 flex items-center">
                  <Navigation className="w-4 h-4 text-copper-400 mr-2" />
                  {RESTAURANT_INFO.mapsSearchLocation}
                </span>

                <a
                  href={RESTAURANT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-gold-400 hover:text-gold-300 font-bold flex items-center"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>

              <div className="relative h-72 w-full">
                <iframe
                  title="Sri Konaseema Ruchulu Family Restaurant Piduguralla Map Location"
                  src="https://maps.google.com/maps?q=Sri%20konaseema%20Ruchulu%20Family%20Restaurants%2C%20Piduguralla%2C%20Andhra%20Pradesh%20522413&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(85%) contrast(110%)' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-3xl bg-charcoal-900 border border-charcoal-800 shadow-card-elevated text-left">
              <h3 className="text-xl font-bold font-display text-cream-50 mb-1">
                {t('sendMessageTitle')}
              </h3>
              <p className="text-xs text-cream-400 mb-6">
                {language === 'te' ? 'కార్యక్రమాలు, పెద్ద పార్టీ ఆర్డర్లు లేదా ఫీడ్‌బ్యాక్ కోసం మాకు రాయండి' : 'Enquire about catering, highway tour stops, party dining or feedback'}
              </p>

              {isSubmitted ? (
                <div className="p-6 rounded-2xl bg-leaf-900/40 border border-leaf-600/50 text-center space-y-2">
                  <CheckCircle2 className="w-12 h-12 text-leaf-400 mx-auto" />
                  <h4 className="text-base font-bold text-cream-50">
                    {language === 'te' ? 'మీ సందేశం అందింది!' : 'Thank you for your message!'}
                  </h4>
                  <p className="text-xs text-cream-300">
                    {language === 'te' ? 'మా ప్రతినిధి త్వరలోనే మిమ్మల్ని సంప్రదిస్తారు.' : 'Our restaurant team at Piduguralla will get back to you shortly.'}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-cream-200 mb-1.5">
                      {t('nameLabel')} *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Satyanarayana Varma"
                      className="w-full px-4 py-2.5 rounded-xl bg-charcoal-850 border border-charcoal-700 text-cream-100 text-sm focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-cream-200 mb-1.5">
                      {t('phoneLabel')} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="e.g. 93478 63043"
                      className="w-full px-4 py-2.5 rounded-xl bg-charcoal-850 border border-charcoal-700 text-cream-100 text-sm focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-cream-200 mb-1.5">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="e.g. name@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-charcoal-850 border border-charcoal-700 text-cream-100 text-sm focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-cream-200 mb-1.5">
                      Inquiry Category
                    </label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-charcoal-850 border border-charcoal-700 text-cream-100 text-sm focus:outline-none focus:border-gold-500"
                    >
                      <option value="General Enquiry">General Information</option>
                      <option value="Tour Group Bulk Food">Highway Tour / Bus Bulk Meals</option>
                      <option value="Family Function">Birthday / Family Gathering</option>
                      <option value="Feedback">Customer Service Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-cream-200 mb-1.5">
                      Your Message *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder={t('messagePlaceholder')}
                      className="w-full px-4 py-2.5 rounded-xl bg-charcoal-850 border border-charcoal-700 text-cream-100 text-sm focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-bold text-sm shadow-gold-glow transition-all flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t('sendMessageBtn')}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
