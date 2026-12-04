import React from 'react';
import { 
  HeartHandshake, 
  Sparkles, 
  CheckCircle2, 
  Car, 
  Bath, 
  Users, 
  Flame, 
  Award,
  ArrowRight
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { RESTAURANT_INFO } from '../data/restaurantData';

export const AboutSection: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section id="about" className="py-20 sm:py-28 bg-charcoal-900 relative overflow-hidden border-t border-charcoal-800">
      {/* Decorative background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-leaf-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-3">
            <Sparkles className="w-4 h-4" />
            <span>{language === 'te' ? 'మా వారసత్వం' : 'Our Andhra Heritage'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-cream-50 leading-tight mb-3">
            {t('aboutHeading')}
          </h2>

          <p className="font-telugu text-gold-400 text-base sm:text-lg">
            ఆంధ్రప్రదేశ్ సంప్రదాయ కోనసీమ రుచులు • పిడుగురాళ్ల బైపాస్
          </p>
        </div>

        {/* 2-Column Story & Real Restaurant Photography Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center mb-20">
          {/* Left Column: Visual Showcase featuring Actual Restaurant Photos */}
          <div className="lg:col-span-6 relative">
            {/* Primary Real Interior Photograph (Image 2: Blue seating, yellow pillars, wooden flooring) */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gold-500/30 group">
              <img
                src="./images/restaurant-interior-hall.jpg"
                alt="Sri Konaseema Ruchulu Spacious Dining Hall with blue seating and yellow pillars"
                className="w-full h-[380px] sm:h-[440px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/20 to-transparent" />
              
              {/* Badge identifying real asset */}
              <div className="absolute top-4 left-4 bg-charcoal-950/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-gold-500/40 flex items-center space-x-1.5">
                <Award className="w-4 h-4 text-gold-400" />
                <span className="text-xs font-semibold text-cream-100">
                  {language === 'te' ? 'ప్రత్యక్ష రెస్టారెంట్ ఇంటీరియర్' : 'Spacious AC Dining Hall'}
                </span>
              </div>

              {/* Caption on primary photo */}
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <p className="text-cream-50 font-display font-semibold text-base sm:text-lg">
                  {language === 'te' ? 'నీలిరంగు కుషన్ సీట్లు & ఆధునిక లైటింగ్' : 'Blue Cushioned Seating & Modern Ambience'}
                </p>
                <p className="text-cream-300 text-xs sm:text-sm">
                  {language === 'te' ? 'కుటుంబాలకు, పెద్ద గ్రూపులకు విశాలమైన స్థలం' : 'Ample seating designed for family comfort and tour groups'}
                </p>
              </div>
            </div>

            {/* Overlapping Secondary Real Photo (Image 1: Dining environment with staff & guests) */}
            <div className="hidden sm:block absolute -bottom-8 -right-6 w-3/5 rounded-2xl overflow-hidden shadow-card-elevated border-2 border-copper-500/50 group bg-charcoal-950">
              <img
                src="./images/restaurant-dining-atmosphere.jpg"
                alt="Active family dining atmosphere and caring staff at Sri Konaseema Ruchulu"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent" />
              
              <div className="absolute bottom-2.5 left-3 right-3 text-left">
                <span className="text-[11px] font-semibold text-gold-400 block">
                  {language === 'te' ? 'ఆప్యాయమైన ఆతిథ్యం' : 'Warm Family Dining'}
                </span>
                <span className="text-[10px] text-cream-300">
                  {language === 'te' ? 'సేవా తత్పరత కలిగిన సిబ్బంది' : 'Friendly, attentive staff service'}
                </span>
              </div>
            </div>

            {/* Experience Pill Badge */}
            <div className="absolute -top-4 -right-2 sm:-right-4 bg-gradient-to-r from-copper-500 to-gold-600 text-charcoal-950 p-3.5 rounded-2xl shadow-gold-glow flex items-center space-x-2 font-bold text-xs sm:text-sm">
              <HeartHandshake className="w-5 h-5 text-charcoal-950" />
              <div className="text-left leading-tight">
                <div className="text-sm font-black">3,116+</div>
                <div className="text-[10px] uppercase tracking-wider">{language === 'te' ? 'సంతృప్తి చెందిన కస్టమర్లు' : 'Google Reviews'}</div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Story & Core Commitments */}
          <div className="lg:col-span-6 text-left space-y-6">
            <div className="border-l-4 border-gold-500 pl-4">
              <span className="text-xs font-semibold text-gold-400 uppercase tracking-widest">
                {language === 'te' ? 'సంప్రదాయం & నాణ్యత' : 'Culinary Traditions of Godavari'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-cream-50 mt-1">
                {language === 'te' ? 'కోనసీమ పల్లెటూరి రుచుల సమాహారం' : 'Bringing Godavari Delta Richness to Piduguralla'}
              </h3>
            </div>

            <p className="text-base text-cream-200 leading-relaxed font-light">
              {t('aboutDesc1')}
            </p>

            <p className="text-sm sm:text-base text-cream-300 leading-relaxed font-light">
              {t('aboutDesc2')}
            </p>

            {/* Key Quality Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="flex items-start space-x-3 p-3 rounded-xl bg-charcoal-850/80 border border-charcoal-700/60">
                <CheckCircle2 className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-cream-100">
                    {language === 'te' ? 'అసలైన స్థానిక మసాలాలు' : 'Authentic Andhra Spices'}
                  </h4>
                  <p className="text-xs text-cream-400 mt-0.5">
                    {language === 'te' ? 'గుంటూరు మిర్చి, తాజా గోంగూర' : 'Real Guntur chillies & freshly plucked Gongura'}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 rounded-xl bg-charcoal-850/80 border border-charcoal-700/60">
                <CheckCircle2 className="w-5 h-5 text-copper-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-cream-100">
                    {language === 'te' ? 'కుటుంబాలకు ప్రత్యేక ప్రాధాన్యత' : 'Family-Friendly Dining'}
                  </h4>
                  <p className="text-xs text-cream-400 mt-0.5">
                    {language === 'te' ? 'సౌకర్యవంతమైన ఏసీ క్యాబిన్లు' : 'Spacious seating, AC comfort, quiet ambience'}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 rounded-xl bg-charcoal-850/80 border border-charcoal-700/60">
                <CheckCircle2 className="w-5 h-5 text-leaf-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-cream-100">
                    {language === 'te' ? 'హైవే ప్రయాణికులకు అనుకూలం' : 'Highway Travellers Haven'}
                  </h4>
                  <p className="text-xs text-cream-400 mt-0.5">
                    {language === 'te' ? 'విశాలమైన పార్కింగ్ & శుభ్రమైన సౌకర్యాలు' : 'Ample parking, fast service, sanitised rest areas'}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 rounded-xl bg-charcoal-850/80 border border-charcoal-700/60">
                <CheckCircle2 className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-cream-100">
                    {language === 'te' ? 'రీజనబుల్ ధరలు' : 'Budget-Friendly Pricing'}
                  </h4>
                  <p className="text-xs text-cream-400 mt-0.5">
                    {language === 'te' ? 'సగటున ₹200–₹400 / వ్యక్తికి' : 'Average ₹200–₹400 per person value feast'}
                  </p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#reserve"
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-gold-500 text-charcoal-950 font-bold text-sm shadow-gold-glow hover:bg-gold-400 transition-colors"
              >
                <span>{t('navReserve')}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#gallery"
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-charcoal-800 text-cream-200 border border-charcoal-700 font-semibold text-sm hover:text-gold-400 hover:border-gold-500/40 transition-colors"
              >
                <span>{t('navGallery')}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 6 Special Restaurant Features Grid (Compact Mini Cards) */}
        <div className="mt-6">
          <div className="text-center mb-5">
            <h3 className="text-lg sm:text-xl font-display font-bold text-cream-50">
              {t('aboutHighlightsTitle')}
            </h3>
            <p className="text-[11px] sm:text-xs text-gold-400/90 font-telugu mt-0.5">
              శ్రీ కోనసీమ రుచులు అందించే విశేష సదుపాయాలు
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3 max-w-6xl mx-auto">
            {RESTAURANT_INFO.features.map((feat, idx) => {
              const FeatureIcons = [
                <Flame className="w-4 h-4 text-guntur-500 group-hover:scale-110 transition-transform" />,
                <Users className="w-4 h-4 text-copper-400 group-hover:scale-110 transition-transform" />,
                <Sparkles className="w-4 h-4 text-gold-400 group-hover:scale-110 transition-transform" />,
                <Car className="w-4 h-4 text-leaf-400 group-hover:scale-110 transition-transform" />,
                <Bath className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />,
                <HeartHandshake className="w-4 h-4 text-gold-300 group-hover:scale-110 transition-transform" />,
              ];

              return (
                <div 
                  key={idx}
                  title={feat.desc}
                  className="p-3 rounded-xl bg-charcoal-850/90 border border-charcoal-800 hover:border-gold-500/50 hover:bg-charcoal-800/80 transition-all duration-200 hover:-translate-y-0.5 group shadow-sm flex flex-col items-center text-center"
                >
                  <div className="w-8 h-8 rounded-lg bg-charcoal-900 border border-charcoal-700 flex items-center justify-center mb-2 group-hover:border-gold-500/60 transition-colors">
                    {FeatureIcons[idx]}
                  </div>

                  <h4 className="text-xs font-bold text-cream-50 leading-tight">
                    {language === 'te' ? feat.teluguTitle : feat.title}
                  </h4>
                  {language !== 'te' && (
                    <p className="text-[10px] font-telugu text-gold-500/85 mt-0.5 leading-tight">
                      {feat.teluguTitle}
                    </p>
                  )}
                  <p className="text-[10px] text-cream-300/85 leading-snug mt-1.5 line-clamp-2">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
