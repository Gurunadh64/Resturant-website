import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';

interface Translations {
  [key: string]: {
    en: string;
    te: string;
  };
}

export const translations: Translations = {
  // Navigation
  navHome: { en: "Home", te: "హోమ్" },
  navAbout: { en: "About Us", te: "మా గురించి" },
  navMenu: { en: "Our Menu", te: "మెనూ" },
  navGallery: { en: "Gallery", te: "గ్యాలరీ" },
  navReviews: { en: "Reviews", te: "రివ్యూలు" },
  navContact: { en: "Contact", te: "సంప్రదించండి" },
  navReserve: { en: "Reserve a Table", te: "టేబుల్ బుక్ చేయండి" },
  navOrderNow: { en: "Order Online", te: "ఆన్‌లైన్ ఆర్డర్" },

  // Hero Section
  heroTitle: { en: "Taste the Authentic Flavours of Konaseema", te: "కోనసీమ రుచుల అసలైన రుచిని ఆస్వాదించండి" },
  heroSubtitle: { en: "Experience the authentic taste of Andhra Pradesh with delicious traditional meals, flavourful biryanis, spicy chicken dishes, and freshly prepared family favourites.", te: "రుచికరమైన సంప్రదాయ భోజనం, సువాసనగల బిర్యానీలు, ఘాటైన చికెన్ వంటకాలు మరియు తాజాగా సిద్ధం చేసిన కుటుంబ అభిమాన వంటకాలతో ఆంధ్రప్రదేశ్ యొక్క అసలైన రుచిని అనుభవించండి." },
  exploreMenuBtn: { en: "Explore Our Menu", te: "మెనూ చూడండి" },
  callNowBtn: { en: "Call Now", te: "ఇప్పుడే కాల్ చేయండి" },
  getDirectionsBtn: { en: "Get Directions", te: "దారి చూడండి" },
  ratingLabel: { en: "Google Rating", te: "గూగుల్ రేటింగ్" },
  reviewsCount: { en: "3,116 Verified Reviews", te: "3,116 ధృవీకరించబడిన సమీక్షలు" },
  avgPriceBadge: { en: "Avg. ₹200–₹400 / person", te: "సగటున ₹200–₹400 / వ్యక్తికి" },
  locationBadge: { en: "Piduguralla Bypass, AP", te: "పిడుగురాళ్ల బైపాస్, ఆం.ప్ర." },

  // About Section
  aboutHeading: { en: "The Taste of Konaseema", te: "కోనసీమ అసలైన రుచులు" },
  aboutDesc1: { en: "Sri Konaseema Ruchulu Family Restaurants brings the traditional flavours of Andhra Pradesh to your dining experience. We aim to serve delicious food with authentic regional taste, quality ingredients, and warm hospitality.", te: "శ్రీ కోనసీమ రుచులు ఫ్యామిలీ రెస్టారెంట్ ఆంధ్రప్రదేశ్ యొక్క సంప్రదాయ రుచులను మీ భోజన అనుభవంలోకి తెస్తుంది. అసలైన ప్రాంతీయ రుచి, నాణ్యమైన పదార్థాలు మరియు ఆప్యాయమైన ఆతిథ్యంతో రుచికరమైన ఆహారాన్ని అందించడమే మా లక్ష్యం." },
  aboutDesc2: { en: "Whether you visit with family, friends, or colleagues, we welcome you to enjoy a memorable dining experience. Conveniently located on the Piduguralla Highway bypass, we are the preferred stop for thousands of travellers and food lovers alike.", te: "మీరు కుటుంబంతో, స్నేహితులతో లేదా సహోద్యోగులతో వచ్చినా, మరపురాని భోజన అనుభవాన్ని ఆస్వాదించడానికి మిమ్మల్ని సాదరంగా ఆహ్వానిస్తున్నాము. పిడుగురాళ్ల బైపాస్ రోడ్డులో ప్రయాణికులకు మరియు ఆహార ప్రియులకు ఇది సరైన విడిది." },
  aboutHighlightsTitle: { en: "Why Families Love Dining With Us", te: "కుటుంబాలు మమ్మల్ని ఎందుకు ఎంచుకుంటాయి" },

  // Menu Section
  menuSectionTitle: { en: "Special Food & Delicacies", te: "ప్రత్యేక రుచులు & వంటకాలు" },
  menuSectionSubtitle: { en: "Handcrafted traditional recipes prepared with authentic spices and fresh local produce", te: "అసలైన ఆంధ్ర మసాలాలు, తాజా పదార్థాలతో తయారుచేసిన సంప్రదాయ వంటకాలు" },
  searchPlaceholder: { en: "Search delicious dishes...", te: "వంటకాలను వెతకండి..." },
  allCategories: { en: "All Categories", te: "అన్ని రకాలు" },
  vegOnly: { en: "Veg Only", te: "శాకాహారం మాత్రమే" },
  spicyOnly: { en: "Spicy Specials", te: "కారమైన స్పెషల్స్" },
  bestsellerBadge: { en: "Bestseller", te: "బెస్ట్ సెల్లర్" },
  addToCart: { en: "Add to Cart", te: "కార్ట్‌కు చేర్చండి" },
  addedToCart: { en: "Added", te: "చేర్చబడింది" },
  priceNotice: { en: "Note: Displayed prices are editable placeholder estimates. Final bill will reflect restaurant standard rates.", te: "గమనిక: ఇక్కడ చూపిన ధరలు అంచనా మాత్రమే. తుది బిల్లు రెస్టారెంట్ ప్రామాణిక ధరలకు అనుగుణంగా ఉంటుంది." },

  // Signatures
  signaturesTitle: { en: "Konaseema Signature Specialties", te: "కోనసీమ ప్రత్యేక వంటకాలు" },
  signaturesSubtitle: { en: "Our most celebrated dishes loved by thousands of highway travellers and local families", te: "ప్రయాణికులు, స్థానిక కుటుంబాల అభిమానాన్ని చూరగొన్న ప్రసిద్ధ వంటకాలు" },

  // Gallery
  galleryTitle: { en: "Restaurant Gallery & Atmosphere", te: "రెస్టారెంట్ గ్యాలరీ & వాతావరణం" },
  gallerySubtitle: { en: "Take a visual tour of our spacious dining hall, lively family atmosphere, and authentic food", te: "మా విశాలమైన డైనింగ్ హాల్, కుటుంబ వాతావరణం మరియు రుచికరమైన ఆహారాన్ని వీక్షించండి" },
  allPhotos: { en: "All Photos", te: "అన్ని ఫోటోలు" },
  catInterior: { en: "Interior & Dining Hall", te: "డైనింగ్ హాల్" },
  catAtmosphere: { en: "Live Atmosphere", te: "ప్రత్యక్ష వాతావరణం" },
  catFood: { en: "Authentic Food", te: "ఆహారం" },
  catExterior: { en: "Entrance & Parking", te: "ప్రవేశం & పార్కింగ్" },
  realPhotoBadge: { en: "Actual Restaurant Photo", te: "నిజమైన రెస్టారెంట్ ఫోటో" },

  // Reviews
  reviewsTitle: { en: "What Our Guests Say", te: "మా అతిథులు ఏమంటున్నారు" },
  reviewsSubtitle: { en: "Over 3,116 happy guests have reviewed us on Google Maps with an outstanding 4.7 ★ score", te: "గూగుల్ మ్యాప్స్‌లో 3,116 మందికి పైగా అతిథుల నుండి 4.7 ★ అద్భుతమైన రేటింగ్" },
  overallRatingText: { en: "Outstanding Dining Experience", te: "అద్భుతమైన భోజన అనుభవం" },
  basedOnGoogle: { en: "Based on 3,116 Google reviews", te: "3,116 గూగుల్ సమీక్షల ఆధారంగా" },
  readMoreReviews: { en: "Read More Google Reviews", te: "మరిన్ని గూగుల్ రివ్యూలు చదవండి" },
  verifiedCustomer: { en: "Verified Customer", te: "ధృవీకరించబడిన కస్టమర్" },

  // Reservation
  reservationTitle: { en: "Reserve Your Table", te: "మీ టేబుల్ రిజర్వ్ చేసుకోండి" },
  reservationSubtitle: { en: "Skip the waiting queue. Book comfortable family seating in advance.", te: "వేచి ఉండే సమయం లేకుండా మీ కుటుంబం కోసం ముందుగానే టేబుల్ బుక్ చేసుకోండి." },
  nameLabel: { en: "Customer Name", te: "కస్టమర్ పేరు" },
  phoneLabel: { en: "Phone Number", te: "ఫోన్ నంబర్" },
  dateLabel: { en: "Reservation Date", te: "తేదీ" },
  timeLabel: { en: "Preferred Time", te: "సమయం" },
  guestsLabel: { en: "Number of Guests", te: "అతిథుల సంఖ్య" },
  seatingLabel: { en: "Seating Preference", te: "సీటింగ్ ప్రాధాన్యత" },
  requestsLabel: { en: "Special Requests (Optional)", te: "ప్రత్యేక అభ్యర్థనలు (ఐచ్ఛికం)" },
  reserveBtn: { en: "Reserve Your Table", te: "టేబుల్ బుక్ చేయండి" },
  reserveNote: { en: "Frontend booking form ready for backend reservation integration. Instant confirmation via WhatsApp provided.", te: "ఫ్రంటెండ్ బుకింగ్ ఫారం సిద్ధంగా ఉంది. వాట్సాప్ ద్వారా తక్షణ బుకింగ్ వివరాలు అందుతాయి." },

  // Contact
  contactTitle: { en: "Visit Us or Get in Touch", te: "మమ్మల్ని సందర్శించండి" },
  contactSubtitle: { en: "We are ideally situated right on the Piduguralla Bypass Road with dedicated parking", te: "పిడుగురాళ్ల బైపాస్ రోడ్డుపై విశాలమైన పార్కింగ్ సదుపాయంతో సులభంగా చేరుకోవచ్చు" },
  addressTitle: { en: "Our Address", te: "చిరునామా" },
  phoneTitle: { en: "Call For Enquiries / Orders", te: "విచారణ / ఆర్డర్లకు కాల్ చేయండి" },
  hoursTitle: { en: "Opening Hours", te: "పని వేళలు" },
  servicesTitle: { en: "Available Services", te: "అందుబాటులో ఉన్న సేవలు" },
  sendMessageTitle: { en: "Send us a Message", te: "సందేశం పంపండి" },
  messagePlaceholder: { en: "Your message, feedback or party enquiry...", te: "మీ సందేశం లేదా ఫీడ్‌బ్యాక్..." },
  sendMessageBtn: { en: "Send Inquiry", te: "విచారణ పంపండి" },

  // Cart / Ordering
  cartTitle: { en: "Your Order & Cart", te: "మీ ఆర్డర్ & కార్ట్" },
  cartEmpty: { en: "Your cart is currently empty", te: "మీ కార్ట్ ఖాళీగా ఉంది" },
  startAdding: { en: "Explore our menu and add your favourite Andhra delicacies", te: "మా మెనూని పరిశీలించి మీకు ఇష్టమైన వంటకాలను జోడించండి" },
  subtotal: { en: "Subtotal", te: "మొత్తం" },
  taxes: { en: "GST (5%)", te: "జీఎస్టీ (5%)" },
  deliveryCharges: { en: "Packaging / Delivery", te: "ప్యాకేజింగ్ / డెలివరీ" },
  grandTotal: { en: "Grand Total", te: "మొత్తం చెల్లించవలసినది" },
  checkoutWhatsApp: { en: "Order via WhatsApp", te: "వాట్సాప్ ద్వారా ఆర్డర్ చేయండి" },
  orderType: { en: "Service Mode", te: "సేవారూపం" },
  dineIn: { en: "Dine-in (Table Service)", te: "డైన్-ఇన్ (టేబుల్ సర్వీస్)" },
  takeaway: { en: "Takeaway (Self-Pickup)", te: "టేక్‌అవే (పార్శిల్)" },
  delivery: { en: "Home Delivery (Nearby)", te: "హోమ్ డెలివరీ" },
  addressPlaceholder: { en: "Delivery Address or Dine-in Table Number", te: "డెలివరీ చిరునామా లేదా టేబుల్ నంబర్" },

  // Payment
  paymentSectionTitle: { en: "Select Payment Method", te: "చెల్లింపు విధానం ఎంచుకోండి" },
  paymentUpi: { en: "UPI / QR Code", te: "యూపీఐ / క్యూఆర్ (GPay, PhonePe)" },
  paymentCard: { en: "Cards / NetBanking", te: "కార్డ్ / నెట్ బ్యాంకింగ్" },
  paymentCod: { en: "Cash on Table / Delivery", te: "క్యాష్ ఆన్ డెలివరీ / కౌంటర్ వద్ద నగదు" },
  payNowBtn: { en: "Confirm Order & Pay", te: "ఆర్డర్ ఖరారు చేసి చెల్లించండి" },
  orderSuccessTitle: { en: "Order Placed Successfully!", te: "మీ ఆర్డర్ విజయవంతంగా నమోదైంది!" },
  orderSuccessSubtitle: { en: "Your order has been confirmed and forwarded directly to our kitchen staff.", te: "మీ ఆర్డర్ వివరాలు నేరుగా కిచెన్‌కు మరియు రెస్టారెంట్ వాట్సాప్‌కు పంపబడ్డాయి." },

  // Footer
  footerAboutText: { en: "Serving authentic Konaseema and Andhra culinary traditions with the utmost care, premium spices, and hearty hospitality on the Piduguralla Highway bypass.", te: "పిడుగురాళ్ల హైవే బైపాస్‌లో అత్యుత్తమ నాణ్యత, స్వచ్ఛమైన మసాలాలు మరియు ఆత్మీయ ఆతిథ్యంతో అసలైన కోనసీమ, ఆంధ్ర వంటకాలను అందిస్తున్నాము." },
  quickLinks: { en: "Quick Links", te: "ముఖ్యమైన లింకులు" },
  openingTimes: { en: "Timings & Accessibility", te: "సమయాలు & సౌకర్యాలు" },
  allRightsReserved: { en: "All Rights Reserved. Sri Konaseema Ruchulu Family Restaurants.", te: "సర్వ హక్కులు ప్రత్యేకించబడ్డాయి. శ్రీ కోనసీమ రుచులు ఫ్యామిలీ రెస్టారెంట్." },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('skr_language');
    return (saved === 'te' || saved === 'en') ? saved : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('skr_language', lang);
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language] || translations[key]['en'];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
