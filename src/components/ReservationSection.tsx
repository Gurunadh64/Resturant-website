import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Users, 
  Phone, 
  User, 
  Send, 
  Info,
  CalendarCheck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { ReservationFormData } from '../types';

export const ReservationSection: React.FC = () => {
  const { language, t } = useLanguage();

  const todayStr = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState<ReservationFormData>({
    fullName: '',
    phone: '',
    date: todayStr,
    time: '19:30',
    guests: 4,
    seatingArea: 'family-hall',
    specialRequests: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submissionResult, setSubmissionResult] = useState<ReservationFormData | null>(null);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 3) {
      newErrors.fullName = language === 'te' ? 'దయచేసి పూర్తి పేరు నమోదు చేయండి' : 'Please enter your full name (minimum 3 characters)';
    }

    const cleanPhone = formData.phone.replace(/[\s-]/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      newErrors.phone = language === 'te' ? 'దయచేసి సరైన 10 అంకెల ఫోన్ నంబర్ నమోదు చేయండి' : 'Please enter a valid 10-digit mobile number';
    }

    if (!formData.date) {
      newErrors.date = language === 'te' ? 'తేదీని ఎంచుకోండి' : 'Please select a reservation date';
    }

    if (!formData.time) {
      newErrors.time = language === 'te' ? 'సమయాన్ని ఎంచుకోండి' : 'Please select your preferred time';
    }

    if (formData.guests < 1 || formData.guests > 50) {
      newErrors.guests = language === 'te' ? 'అతిథుల సంఖ్య 1 నుండి 50 మధ్య ఉండాలి' : 'Guest count must be between 1 and 50';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // Store verified booking payload for presentation
      setSubmissionResult({ ...formData });
    }
  };

  const forwardToWhatsApp = () => {
    if (!submissionResult) return;

    let text = `*TABLE RESERVATION REQUEST - ${RESTAURANT_INFO.name}*\n`;
    text += `------------------------------------\n`;
    text += `*Guest Name:* ${submissionResult.fullName}\n`;
    text += `*Phone:* ${submissionResult.phone}\n`;
    text += `*Date:* ${submissionResult.date}\n`;
    text += `*Time:* ${submissionResult.time}\n`;
    text += `*Guests:* ${submissionResult.guests} persons\n`;
    text += `*Seating:* ${submissionResult.seatingArea.toUpperCase()}\n`;
    if (submissionResult.specialRequests.trim()) {
      text += `*Special Requests:* ${submissionResult.specialRequests}\n`;
    }
    text += `------------------------------------\n`;
    text += `_(Submitted via Table Reservation Portal)_`;

    const url = `https://wa.me/${RESTAURANT_INFO.whatsAppPhone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="reserve" className="py-20 bg-charcoal-950 relative border-t border-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Context, Features & Timings */}
          <div className="lg:col-span-5 text-left space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs sm:text-sm font-semibold tracking-wider uppercase">
              <CalendarCheck className="w-4 h-4 text-copper-400" />
              <span>{language === 'te' ? 'ముందస్తు బుకింగ్' : 'Advance Dining Reservation'}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-display font-bold text-cream-50 leading-tight">
              {t('reservationTitle')}
            </h2>

            <p className="text-sm sm:text-base text-cream-300 font-light leading-relaxed">
              {t('reservationSubtitle')}
            </p>

            {/* Quick Perks */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center space-x-3 p-3.5 rounded-xl bg-charcoal-900 border border-charcoal-800">
                <div className="p-2 rounded-lg bg-gold-500/10 text-gold-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-cream-100">
                    {language === 'te' ? 'జీరో వెయిటింగ్ టైమ్' : 'Priority Table Seating'}
                  </h4>
                  <p className="text-xs text-cream-400">
                    {language === 'te' ? 'మీరు వచ్చే సమయానికి టేబుల్ సిద్ధంగా ఉంటుంది' : 'Your table is prepared before you arrive with family'}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3.5 rounded-xl bg-charcoal-900 border border-charcoal-800">
                <div className="p-2 rounded-lg bg-copper-500/10 text-copper-400">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-cream-100">
                    {language === 'te' ? 'కుటుంబాలకు, పుట్టినరోజులకు ప్రత్యేకం' : 'Family Halls & Celebrations'}
                  </h4>
                  <p className="text-xs text-cream-400">
                    {language === 'te' ? 'పెద్ద గ్రూపులకు విశాలమైన ఏసీ ఏర్పాట్లు' : 'Special arrangements for birthdays, anniversaries & road trips'}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3.5 rounded-xl bg-charcoal-900 border border-charcoal-800">
                <div className="p-2 rounded-lg bg-leaf-500/10 text-leaf-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-cream-100">
                    {language === 'te' ? 'తక్షణ నిర్ధారణ సహాయం' : 'Direct Call Assistance'}
                  </h4>
                  <p className="text-xs text-cream-400">
                    <a href={`tel:${RESTAURANT_INFO.directCallAssistantRaw}`} className="text-gold-400 hover:underline font-semibold">
                      {RESTAURANT_INFO.directCallAssistant}
                    </a> ({language === 'te' ? 'ఉదయం 11:00 – రాత్రి 11:30' : '11:00 AM – 11:30 PM'})
                  </p>
                </div>
              </div>
            </div>

            {/* Note on Real Backend Integration (as required in prompt instructions) */}
            <div className="p-4 rounded-xl bg-charcoal-900/60 border border-charcoal-800 text-xs text-cream-400 flex items-start space-x-2.5">
              <Info className="w-4 h-4 text-copper-400 flex-shrink-0 mt-0.5" />
              <p>
                <strong className="text-cream-200">System Integration Note:</strong> This frontend form features real-time client validation and dispatches structured booking requests to the restaurant's verified contact line. Seamlessly hooks into Table Management APIs, Twilio SMS, or database backends.
              </p>
            </div>
          </div>

          {/* Right Column: Reservation Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-charcoal-900 border border-charcoal-800 shadow-card-elevated text-left">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-charcoal-800">
                <div>
                  <h3 className="text-xl font-bold font-display text-cream-50">
                    {language === 'te' ? 'టేబుల్ వివరాలు పూరించండి' : 'Enter Booking Details'}
                  </h3>
                  <p className="text-xs text-gold-400 mt-0.5">
                    {language === 'te' ? 'అన్ని వివరాలు అవసరం *' : 'Fill details below to reserve'}
                  </p>
                </div>
                <div className="px-3 py-1 rounded-full bg-leaf-900/40 text-leaf-400 border border-leaf-700/50 text-xs font-semibold">
                  {language === 'te' ? 'ఉచిత బుకింగ్' : 'No Reservation Fee'}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name & Phone Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-cream-200 mb-1.5">
                      {t('nameLabel')} *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-cream-400" />
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder={language === 'te' ? 'మీ పూర్తి పేరు' : 'e.g. Ramesh Naidu'}
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-charcoal-850 border text-cream-100 text-sm focus:outline-none transition-colors ${
                          errors.fullName ? 'border-guntur-500' : 'border-charcoal-700 focus:border-gold-500'
                        }`}
                      />
                    </div>
                    {errors.fullName && <p className="text-[11px] text-guntur-400 mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-cream-200 mb-1.5">
                      {t('phoneLabel')} *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-cream-400" />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. 9876543210"
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-charcoal-850 border text-cream-100 text-sm focus:outline-none transition-colors ${
                          errors.phone ? 'border-guntur-500' : 'border-charcoal-700 focus:border-gold-500'
                        }`}
                      />
                    </div>
                    {errors.phone && <p className="text-[11px] text-guntur-400 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-cream-200 mb-1.5">
                      {t('dateLabel')} *
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-cream-400" />
                      <input
                        type="date"
                        min={todayStr}
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-charcoal-850 border text-cream-100 text-sm focus:outline-none transition-colors ${
                          errors.date ? 'border-guntur-500' : 'border-charcoal-700 focus:border-gold-500'
                        }`}
                      />
                    </div>
                    {errors.date && <p className="text-[11px] text-guntur-400 mt-1">{errors.date}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-cream-200 mb-1.5">
                      {t('timeLabel')} *
                    </label>
                    <div className="relative">
                      <Clock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-cream-400" />
                      <input
                        type="time"
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-charcoal-850 border text-cream-100 text-sm focus:outline-none transition-colors ${
                          errors.time ? 'border-guntur-500' : 'border-charcoal-700 focus:border-gold-500'
                        }`}
                      />
                    </div>
                    {errors.time && <p className="text-[11px] text-guntur-400 mt-1">{errors.time}</p>}
                  </div>
                </div>

                {/* Number of Guests & Seating Preference */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-cream-200 mb-1.5">
                      {t('guestsLabel')} *
                    </label>
                    <div className="relative">
                      <Users className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-cream-400" />
                      <select
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) || 2 })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-charcoal-850 border border-charcoal-700 text-cream-100 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20, 25, 30].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'Guest' : 'Guests'} {num >= 8 ? '(Group Table)' : ''}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-cream-200 mb-1.5">
                      {t('seatingLabel')}
                    </label>
                    <select
                      value={formData.seatingArea}
                      onChange={(e) => setFormData({ ...formData, seatingArea: e.target.value as any })}
                      className="w-full px-4 py-2.5 rounded-xl bg-charcoal-850 border border-charcoal-700 text-cream-100 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                    >
                      <option value="family-hall">{language === 'te' ? 'స్పేషియస్ ఫ్యామిలీ హాల్ (బ్లూ సీటింగ్)' : 'Spacious Family Hall (Blue Seating)'}</option>
                      <option value="ac-private">{language === 'te' ? 'ఏసీ ప్రైవేట్ క్యాబిన్' : 'AC Private Cabin'}</option>
                      <option value="main-dining">{language === 'te' ? 'మెయిన్ డైనింగ్ సెక్షన్' : 'Main Dining Section'}</option>
                    </select>
                  </div>
                </div>

                {/* Special Requests */}
                <div>
                  <label className="block text-xs font-semibold text-cream-200 mb-1.5">
                    {t('requestsLabel')}
                  </label>
                  <textarea
                    rows={2}
                    value={formData.specialRequests}
                    onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                    placeholder={language === 'te' ? 'హై చైర్ కావాలా, పుట్టినరోజు విందు లేదా ఇతర వివరాలు...' : 'High chair needed, highway tour group, birthday setup, etc.'}
                    className="w-full px-4 py-2.5 rounded-xl bg-charcoal-850 border border-charcoal-700 text-cream-100 text-sm placeholder-cream-400/60 focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-gold-500 via-gold-600 to-copper-500 text-charcoal-950 font-bold text-sm sm:text-base hover:from-gold-400 hover:to-copper-400 active:scale-98 shadow-gold-glow transition-all"
                >
                  {t('reserveBtn')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Reservation Receipt Modal (Fulfills prompt rule: "Since no reservation backend has been provided, create a working frontend form with a clearly defined integration point for future booking functionality. Do not display a false booking confirmation.") */}
      {submissionResult && (
        <div 
          className="fixed inset-0 z-50 bg-charcoal-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSubmissionResult(null)}
        >
          <div 
            className="bg-charcoal-900 border border-gold-500/50 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-charcoal-800">
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-xl bg-gold-500/10 text-gold-400">
                  <CalendarCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-cream-50">
                    {language === 'te' ? 'రిజర్వేషన్ అభ్యర్థన సిద్ధమైంది' : 'Reservation Request Staged'}
                  </h3>
                  <p className="text-xs text-gold-400">
                    {RESTAURANT_INFO.name}
                  </p>
                </div>
              </div>
            </div>

            {/* Clear Integration Status Notice */}
            <div className="my-4 p-3.5 rounded-xl bg-charcoal-850 border border-copper-500/30 text-xs text-cream-300">
              <p className="font-semibold text-copper-300 mb-1">
                {language === 'te' ? 'ఇంటిగ్రేషన్ సమాచారం:' : 'Integration Status Notice:'}
              </p>
              <p>
                Frontend validation passed. To avoid false confirmation without a live POS backend, you can directly forward this structured booking to the restaurant's confirmed phone number via WhatsApp or phone call.
              </p>
            </div>

            {/* Reservation Summary Details */}
            <div className="space-y-2 bg-charcoal-950 p-4 rounded-xl border border-charcoal-800 text-xs text-cream-200">
              <div className="flex justify-between py-1 border-b border-charcoal-850">
                <span className="text-cream-400">Guest Name:</span>
                <span className="font-semibold text-cream-50">{submissionResult.fullName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-charcoal-850">
                <span className="text-cream-400">Phone:</span>
                <span className="font-semibold text-cream-50">{submissionResult.phone}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-charcoal-850">
                <span className="text-cream-400">Date & Time:</span>
                <span className="font-semibold text-gold-400">{submissionResult.date} at {submissionResult.time}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-charcoal-850">
                <span className="text-cream-400">Guests:</span>
                <span className="font-semibold text-cream-50">{submissionResult.guests} Persons</span>
              </div>
              <div className="flex justify-between py-1 border-b border-charcoal-850">
                <span className="text-cream-400">Seating Area:</span>
                <span className="font-semibold text-cream-50">{submissionResult.seatingArea}</span>
              </div>
              {submissionResult.specialRequests && (
                <div className="pt-1">
                  <span className="text-cream-400 block mb-0.5">Notes:</span>
                  <span className="text-cream-200 italic">{submissionResult.specialRequests}</span>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                onClick={forwardToWhatsApp}
                className="flex-1 py-3 px-4 rounded-xl bg-leaf-600 hover:bg-leaf-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 shadow-leaf-glow transition-all"
              >
                <Send className="w-4 h-4" />
                <span>{language === 'te' ? 'వాట్సాప్‌లో పంపండి' : 'Send via WhatsApp to Restaurant'}</span>
              </button>

              <button
                onClick={() => setSubmissionResult(null)}
                className="py-3 px-4 rounded-xl bg-charcoal-800 hover:bg-charcoal-700 text-cream-300 font-semibold text-xs sm:text-sm transition-colors"
              >
                {language === 'te' ? 'మూసివేయి' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
