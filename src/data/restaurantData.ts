import { MenuItem, ReviewItem, GalleryItem } from '../types';

export const RESTAURANT_INFO = {
  name: "Sri Konaseema Ruchulu Family Restaurant",
  teluguName: "à°¶à±à°°à±€ à°•à±‹à°¨à°¸à±€à°® à°°à±à°šà±à°²à± à°«à±à°¯à°¾à°®à°¿à°²à±€ à°°à±†à°¸à±à°Ÿà°¾à°°à±†à°‚à°Ÿà±",
  tagline: "Taste the Authentic Flavours of Konaseema",
  teluguTagline: "à°•à±‹à°¨à°¸à±€à°® à°°à±à°šà±à°² à°…à°¸à°²à±ˆà°¨ à°°à±à°šà°¿à°¨à°¿ à°†à°¸à±à°µà°¾à°¦à°¿à°‚à°šà°‚à°¡à°¿",
  description: "Experience the authentic taste of Andhra Pradesh with delicious traditional meals, flavourful biryanis, spicy chicken dishes, and freshly prepared family favourites.",
  teluguDescription: "à°°à±à°šà°¿à°•à°°à°®à±ˆà°¨ à°¸à°¾à°‚à°ªà±à°°à°¦à°¾à°¯ à°­à±‹à°œà°¨à°‚, à°¸à±à°µà°¾à°¸à°¨à°—à°² à°¬à°¿à°°à±à°¯à°¾à°¨à±€à°²à±, à°˜à°¾à°Ÿà±ˆà°¨ à°šà°¿à°•à±†à°¨à± à°µà°‚à°Ÿà°•à°¾à°²à± à°®à°°à°¿à°¯à± à°¤à°¾à°œà°¾à°—à°¾ à°¸à°¿à°¦à±à°§à°‚ à°šà±‡à°¸à°¿à°¨ à°•à±à°Ÿà±à°‚à°¬ à°…à°­à°¿à°®à°¾à°¨ à°µà°‚à°Ÿà°•à°¾à°²à°¤à±‹ à°†à°‚à°§à±à°°à°ªà±à°°à°¦à±‡à°¶à± à°¯à±Šà°•à±à°• à°…à°¸à°²à±ˆà°¨ à°°à±à°šà°¿à°¨à°¿ à°…à°¨à±à°­à°µà°¿à°‚à°šà°‚à°¡à°¿.",
  category: "Family Restaurant",
  teluguCategory: "à°«à±à°¯à°¾à°®à°¿à°²à±€ à°°à±†à°¸à±à°Ÿà°¾à°°à±†à°‚à°Ÿà±",
  rating: 4.7,
  totalReviews: 3116,
  averagePrice: "â‚¹200â€“â‚¹400",
  address: "Guntur National Hyderabad - Guntur Road, Piduguralla Bypass Road, near Pillutla Road, Piduguralla, Andhra Pradesh â€“ 522413, India.",
  teluguAddress: "à°—à±à°‚à°Ÿà±‚à°°à± à°¨à±‡à°·à°¨à°²à± à°¹à±ˆà°¦à°°à°¾à°¬à°¾à°¦à± - à°—à±à°‚à°Ÿà±‚à°°à± à°°à±‹à°¡à±, à°ªà°¿à°¡à±à°—à±à°°à°¾à°³à±à°² à°¬à±ˆà°ªà°¾à°¸à± à°°à±‹à°¡à±, à°ªà°¿à°²à±à°²à±à°Ÿà±à°² à°°à±‹à°¡à± à°¸à°®à±€à°ªà°‚à°²à±‹, à°ªà°¿à°¡à±à°—à±à°°à°¾à°³à±à°², à°†à°‚à°§à±à°°à°ªà±à°°à°¦à±‡à°¶à± - 522413, à°­à°¾à°°à°¤à°¦à±‡à°¶à°‚.",
  phone: "93478 63043",
  formattedPhone: "+91 93478 63043",
  rawPhone: "+919347863043",
  whatsAppPhone: "919347863043",
  directCallAssistant: "+91 93478 63043",
  directCallAssistantRaw: "+919347863043",
  openingTime: "11:00 AM",
  closingTime: "11:30 PM",
  hoursText: "Monday â€“ Sunday: 11:00 AM â€“ 11:30 PM",
  teluguHoursText: "à°¸à±‹à°®à°µà°¾à°°à°‚ â€“ à°†à°¦à°¿à°µà°¾à°°à°‚: à°‰à°¦à°¯à°‚ 11:00 â€“ à°°à°¾à°¤à±à°°à°¿ 11:30",
  googleMapsUrl: "https://www.google.com/maps/place/Sri+konaseema+Ruchulu+Family+Restaurants/@16.4862608,79.8924357,17z/data=!3m1!4b1!4m6!3m5!1s0x3a356f75fcf7acc5:0xe7e485779421ec72!8m2!3d16.4862608!4d79.8924357!16s%2Fg%2F11kk64r91s?entry=ttu",
  mapsSearchLocation: "Sri Konaseema Ruchulu Family Restaurants, Piduguralla, Andhra Pradesh 522413, India",
  coordinates: {
    lat: 16.4862608,
    lng: 79.8924357,
  },
  services: [
    { id: 'dine-in', name: 'Dine-in', teluguName: 'à°¡à±ˆà°¨à±-à°‡à°¨à± (à°°à±†à°¸à±à°Ÿà°¾à°°à±†à°‚à°Ÿà± à°­à±‹à°œà°¨à°‚)' },
    { id: 'takeaway', name: 'Takeaway', teluguName: 'à°Ÿà±‡à°•à±â€Œà°…à°µà±‡ (à°ªà°¾à°°à±à°¶à°¿à°²à±)' },
    { id: 'delivery', name: 'Home Delivery', teluguName: 'à°¹à±‹à°®à± à°¡à±†à°²à°¿à°µà°°à±€' },
  ],
  features: [
    { title: "Authentic Andhra Spices", teluguTitle: "à°…à°¸à°²à±ˆà°¨ à°†à°‚à°§à±à°° à°®à°¸à°¾à°²à°¾à°²à±", desc: "Hand-pounded Guntur chillies, fragrant Godavari cloves, and traditional Konaseema recipes." },
    { title: "Family-Friendly Dining", teluguTitle: "à°•à±à°Ÿà±à°‚à°¬ à°…à°¨à±à°•à±‚à°² à°µà°¾à°¤à°¾à°µà°°à°£à°‚", desc: "Spacious seating, AC private cabins, and peaceful environment for loved ones." },
    { title: "Comfortable Modern Ambiance", teluguTitle: "à°¹à°¾à°¯à°¿à°—à°¾ à°‰à°‚à°¡à±‡ à°†à°§à±à°¨à°¿à°• à°µà°¾à°¤à°¾à°µà°°à°£à°‚", desc: "Elegant lighting, blue cushioned seating, polished wooden flooring, and warm hospitality." },
    { title: "Ample Highway Parking", teluguTitle: "à°µà°¿à°¶à°¾à°²à°®à±ˆà°¨ à°ªà°¾à°°à±à°•à°¿à°‚à°—à± à°¸à°¦à±à°ªà°¾à°¯à°‚", desc: "Hassle-free parking for cars and tourist buses directly off Piduguralla Bypass." },
    { title: "Clean & Hygienic Washrooms", teluguTitle: "à°ªà°°à°¿à°¶à±à°­à±à°°à°®à±ˆà°¨ à°µà°¾à°·à±â€Œà°°à±‚à°®à±â€Œà°²à±", desc: "Meticulously maintained, sanitised rest facilities for highway travellers and families." },
    { title: "Attentive Hospitality", teluguTitle: "à°¸à±à°¨à±‡à°¹à°ªà±‚à°°à±à°µà°• à°¸à±‡à°µà°¾ à°¸à°¿à°¬à±à°¬à°‚à°¦à°¿", desc: "Prompt, warm service ensuring every guest leaves delighted and satisfied." }
  ]
};

export const MENU_CATEGORIES = [
  { id: 'all', name: 'All Dishes', teluguName: 'à°…à°¨à±à°¨à°¿ à°µà°‚à°Ÿà°•à°¾à°²à±' },
  { id: 'veg-starters', name: 'Veg Starters', teluguName: 'à°µà±†à°œà± à°¸à±à°Ÿà°¾à°°à±à°Ÿà°°à±à°¸à±' },
  { id: 'non-veg-starters', name: 'Non-Veg Starters', teluguName: 'à°¨à°¾à°¨à±-à°µà±†à°œà± à°¸à±à°Ÿà°¾à°°à±à°Ÿà°°à±à°¸à±' },
  { id: 'chicken-specials', name: 'Chicken Specials', teluguName: 'à°šà°¿à°•à±†à°¨à± à°¸à±à°ªà±†à°·à°²à±à°¸à±' },
  { id: 'mutton-specials', name: 'Mutton Specials', teluguName: 'à°®à°Ÿà°¨à± à°¸à±à°ªà±†à°·à°²à±à°¸à±' },
  { id: 'biryani', name: 'Biryani', teluguName: 'à°¬à°¿à°°à±à°¯à°¾à°¨à±€' },
  { id: 'andhra-meals', name: 'Andhra Meals', teluguName: 'à°†à°‚à°§à±à°° à°­à±‹à°œà°¨à°‚' },
  { id: 'south-indian', name: 'South Indian', teluguName: 'à°¸à±Œà°¤à± à°‡à°‚à°¡à°¿à°¯à°¨à±' },
  { id: 'rice-noodles', name: 'Rice & Noodles', teluguName: 'à°°à±ˆà°¸à± & à°¨à±‚à°¡à±à°²à±à°¸à±' },
  { id: 'beverages', name: 'Beverages', teluguName: 'à°ªà°¾à°¨à±€à°¯à°¾à°²à±' },
  { id: 'desserts', name: 'Desserts', teluguName: 'à°¸à±à°µà±€à°Ÿà±à°²à± & à°¡à±†à°œà°°à±à°Ÿà±à°¸à±' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Andhra Meals & South Indian
  {
    id: 'm1',
    name: 'South Indian Thali',
    teluguName: 'à°¸à±Œà°¤à± à°‡à°‚à°¡à°¿à°¯à°¨à± à°¶à°¾à°•à°¾à°¹à°¾à°° à°­à±‹à°œà°¨à°‚ (à°¤à°¾à°³à±€)',
    category: 'andhra-meals',
    price: 180, // Editable placeholder price
    description: 'Traditional Andhra platter served with hot steamed rice, flavoured Sambar, Konaseema Majjiga Pulusu, Rasam, seasonal Palya/Veppudu, Pappu, Gongura pachadi, curd, appadam & sweet.',
    teluguDescription: 'à°µà±‡à°¡à°¿ à°…à°¨à±à°¨à°‚, à°¸à°¾à°‚à°¬à°¾à°°à±, à°®à°œà±à°œà°¿à°— à°ªà±à°²à±à°¸à±, à°°à°¸à°‚, à°•à°®à±à°®à°¨à°¿ à°ªà°ªà±à°ªà±, à°—à±‹à°‚à°—à±‚à°° à°ªà°šà±à°šà°¡à°¿, à°µà±‡à°ªà±à°¡à±, à°—à°¡à±à°¡ à°ªà±†à°°à±à°—à±, à°…à°ªà±à°ªà°¡à°‚ à°®à°°à°¿à°¯à± à°¤à±€à°ªà°¿à°¤à±‹ à°•à±‚à°¡à°¿à°¨ à°¸à°‚à°ªà±à°°à°¦à°¾à°¯ à°†à°‚à°§à±à°° à°µà°¿à°‚à°¦à± à°­à±‹à°œà°¨à°‚.',
    isVeg: true,
    isSpicy: false,
    spiceLevel: 1,
    isBestseller: true,
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=75',
    portion: 'Unlimited on leaf (Dine-in)'
  },
  {
    id: 'm2',
    name: 'Ragi Mudda with Natukodi Pulusu',
    teluguName: 'à°°à°¾à°—à°¿ à°®à±à°¦à±à°¦ & à°¨à°¾à°Ÿà±à°•à±‹à°¡à°¿ à°ªà±à°²à±à°¸à±',
    category: 'andhra-meals',
    price: 320, // Editable placeholder price
    description: 'Authentic Konaseema wholesome steamed ragi ball served with rich, fiery country chicken gravy (Natukodi) simmered with fresh ground spices.',
    teluguDescription: 'à°¸à°‚à°ªà±à°°à°¦à°¾à°¯ à°ªà°¦à±à°§à°¤à°¿à°²à±‹ à°¤à°¯à°¾à°°à±ˆà°¨ à°¬à°²à°µà°°à±à°§à°• à°°à°¾à°—à°¿ à°®à±à°¦à±à°¦, à°˜à°¾à°Ÿà±ˆà°¨ à°¨à°¾à°Ÿà±à°•à±‹à°¡à°¿ à°•à±‚à°° à°ªà±à°²à±à°¸à±à°¤à±‹ à°…à°¸à°²à±ˆà°¨ à°ªà°²à±à°²à±†à°Ÿà±‚à°°à°¿ à°°à±à°šà°¿.',
    isVeg: false,
    isSpicy: true,
    spiceLevel: 3,
    isBestseller: true,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=75',
    portion: 'Serves 1-2'
  },
  {
    id: 'm3',
    name: 'Special Andhra Non-Veg Full Meals',
    teluguName: 'à°¸à±à°ªà±†à°·à°²à± à°†à°‚à°§à±à°° à°¨à°¾à°¨à±-à°µà±†à°œà± à°­à±‹à°œà°¨à°‚',
    category: 'andhra-meals',
    price: 280,
    description: 'Complete feast featuring steamed rice, spicy Chicken curry, Mutton gravy, aromatic Rasam, Andhra Pappu, Gunpowder podi with ghee, curd and dessert.',
    teluguDescription: 'à°šà°¿à°•à±†à°¨à± à°•à±‚à°°, à°®à°Ÿà°¨à± à°—à±à°°à±‡à°µà±€, à°†à°‚à°§à±à°° à°ªà°ªà±à°ªà±, à°¨à±‡à°¤à°¿ à°•à°¾à°°à°ªà±à°ªà±Šà°¡à°¿, à°°à°¸à°‚, à°ªà±†à°°à±à°—à± à°®à°°à°¿à°¯à± à°ªà°¾à°¯à°¸à°‚à°¤à±‹ à°•à±‚à°¡à°¿à°¨ à°¸à°‚à°ªà±‚à°°à±à°£ à°µà°¿à°‚à°¦à±.',
    isVeg: false,
    isSpicy: true,
    spiceLevel: 2,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=75',
    portion: 'Full Thali'
  },

  // Biryanis
  {
    id: 'b1',
    name: 'Chicken Dum Biryani',
    teluguName: 'à°¸à±à°ªà±†à°·à°²à± à°šà°¿à°•à±†à°¨à± à°¦à°®à± à°¬à°¿à°°à±à°¯à°¾à°¨à±€',
    category: 'biryani',
    price: 260, // Editable placeholder price
    description: 'Long-grain aromatic basmati rice slow-cooked on dum with tender marinated chicken pieces, rich saffron, fried onions, and homemade garam masala. Served with Mirchi ka Salan and Raitha.',
    teluguDescription: 'à°¸à°¨à±à°¨à°¨à°¿ à°¬à°¾à°¸à±à°®à°¤à±€ à°¬à°¿à°¯à±à°¯à°‚à°¤à±‹, à°¨à°¾à°£à±à°¯à°®à±ˆà°¨ à°šà°¿à°•à±†à°¨à± à°®à±à°•à±à°•à°²à± à°®à°°à°¿à°¯à± à°¸à±à°µà°¾à°¸à°¨à°—à°² à°¦à°®à± à°®à°¸à°¾à°²à°¾à°¤à±‹ à°¨à±†à°®à±à°®à°¦à°¿à°—à°¾ à°‰à°¡à°¿à°•à°¿à°‚à°šà°¿à°¨ à°¬à°¿à°°à±à°¯à°¾à°¨à±€. à°¸à°¾à°²à°¨à±, à°°à±ˆà°¤à°¾à°¤à±‹ à°µà°¡à±à°¡à°¿à°¸à±à°¤à°¾à°°à±.',
    isVeg: false,
    isSpicy: true,
    spiceLevel: 2,
    isBestseller: true,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=75',
    portion: 'Single / Family Pack'
  },
  {
    id: 'b2',
    name: 'Gongura Chicken Biryani',
    teluguName: 'à°•à±‹à°¨à°¸à±€à°® à°—à±‹à°‚à°—à±‚à°° à°šà°¿à°•à±†à°¨à± à°¬à°¿à°°à±à°¯à°¾à°¨à±€',
    category: 'biryani',
    price: 290, // Editable placeholder price
    description: 'Iconic Andhra specialty infused with tangy sorrel leaves (Gongura), fiery Guntur green chillies, and juicy chicken, creating an unforgettable sour-spicy explosion.',
    teluguDescription: 'à°ªà±à°²à±à°²à°Ÿà°¿ à°¤à°¾à°œà°¾ à°—à±‹à°‚à°—à±‚à°°, à°—à±à°‚à°Ÿà±‚à°°à± à°ªà°šà±à°šà°¿à°®à°¿à°°à±à°šà°¿ à°®à°°à°¿à°¯à± à°šà°¿à°•à±†à°¨à± à°®à±à°•à±à°•à°²à°¤à±‹ à°¤à°¯à°¾à°°à±à°šà±‡à°¸à°¿à°¨ à°•à±‹à°¨à°¸à±€à°® à°¸à°¿à°—à±à°¨à±‡à°šà°°à± à°—à±‹à°‚à°—à±‚à°° à°¬à°¿à°°à±à°¯à°¾à°¨à±€.',
    isVeg: false,
    isSpicy: true,
    spiceLevel: 3,
    isBestseller: true,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=75',
    portion: 'Serves 1-2'
  },
  {
    id: 'b3',
    name: 'Mutton Biryani (Special Dum)',
    teluguName: 'à°¸à±à°ªà±†à°·à°²à± à°®à°Ÿà°¨à± à°¦à°®à± à°¬à°¿à°°à±à°¯à°¾à°¨à±€',
    category: 'biryani',
    price: 360, // Editable placeholder price
    description: 'Succulent cuts of fresh tender mutton layered with fragrant basmati, fried cashews, saffron, and slow-dum spices cooked to melt-in-the-mouth perfection.',
    teluguDescription: 'à°¤à°¾à°œà°¾ à°²à±‡à°¤ à°®à°Ÿà°¨à± à°®à±à°•à±à°•à°²à±, à°œà±€à°¡à°¿à°ªà°ªà±à°ªà±, à°•à±à°‚à°•à±à°®à°ªà±à°µà±à°µà± à°®à°°à°¿à°¯à± à°¸à±à°—à°‚à°§ à°¦à±à°°à°µà±à°¯à°¾à°²à°¤à±‹ à°¸à°¾à°‚à°ªà±à°°à°¦à°¾à°¯ à°¦à°®à± à°ªà°¦à±à°§à°¤à°¿à°²à±‹ à°µà°‚à°¡à°¿à°¨ à°®à°Ÿà°¨à± à°¬à°¿à°°à±à°¯à°¾à°¨à±€.',
    isVeg: false,
    isSpicy: true,
    spiceLevel: 2,
    isBestseller: true,
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=75',
    portion: 'Serves 1-2'
  },
  {
    id: 'b4',
    name: 'Konaseema Royyala (Prawns) Biryani',
    teluguName: 'à°•à±‹à°¨à°¸à±€à°® à°°à±Šà°¯à±à°¯à°² à°¬à°¿à°°à±à°¯à°¾à°¨à±€',
    category: 'biryani',
    price: 340,
    description: 'Fresh Godavari prawns tossed in crushed shallots, black pepper, and curry leaves, tossed with rich basmati biryani rice.',
    teluguDescription: 'à°¤à°¾à°œà°¾ à°—à±‹à°¦à°¾à°µà°°à°¿ à°°à±Šà°¯à±à°¯à°²à±, à°¨à°²à±à°² à°®à°¿à°°à°¿à°¯à°¾à°²à±, à°•à°°à°¿à°µà±‡à°ªà°¾à°•à± à°¸à±à°µà°¾à°¸à°¨à°²à°¤à±‹ à°•à±‚à°¡à°¿à°¨ à°ªà±à°°à°¤à±à°¯à±‡à°• à°°à±Šà°¯à±à°¯à°² à°¬à°¿à°°à±à°¯à°¾à°¨à±€.',
    isVeg: false,
    isSpicy: true,
    spiceLevel: 2,
    image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=75',
    portion: 'Serves 1-2'
  },
  {
    id: 'b5',
    name: 'Kaju Paneer Dum Biryani',
    teluguName: 'à°•à°¾à°œà±‚ à°ªà°¨à±€à°°à± à°¦à°®à± à°¬à°¿à°°à±à°¯à°¾à°¨à±€',
    category: 'biryani',
    price: 240,
    description: 'Creamy malai paneer cubes and golden roasted cashews marinated with curd, mint, and saffron layered with fragrant rice.',
    teluguDescription: 'à°¤à°¾à°œà°¾ à°ªà°¨à±€à°°à± à°®à±à°•à±à°•à°²à±, à°¨à±‡à°¤à°¿à°²à±‹ à°µà±‡à°¯à°¿à°‚à°šà°¿à°¨ à°œà±€à°¡à°¿à°ªà°ªà±à°ªà±, à°ªà±à°¦à±€à°¨à°¾ à°®à°°à°¿à°¯à± à°•à±à°‚à°•à±à°®à°ªà±à°µà±à°µà±à°¤à±‹ à°¤à°¯à°¾à°°à±ˆà°¨ à°¶à°¾à°•à°¾à°¹à°¾à°° à°¬à°¿à°°à±à°¯à°¾à°¨à±€.',
    isVeg: true,
    isSpicy: false,
    spiceLevel: 1,
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=75',
    portion: 'Serves 1-2'
  },

  // Starters & Specials
  {
    id: 's1',
    name: 'Green Chilli Chicken Fry',
    teluguName: 'à°†à°‚à°§à±à°°à°¾ à°—à±à°°à±€à°¨à± à°šà°¿à°²à±à°²à±€ à°šà°¿à°•à±†à°¨à± à°«à±à°°à±ˆ',
    category: 'non-veg-starters',
    price: 250, // Editable placeholder price
    description: 'Crispy fried boneless chicken tossed with slit Guntur green chillies, aromatic curry leaves, crushed garlic, and black pepper.',
    teluguDescription: 'à°—à±à°‚à°Ÿà±‚à°°à± à°ªà°šà±à°šà°¿à°®à°¿à°°à±à°šà°¿, à°µà±†à°²à±à°²à±à°²à±à°²à°¿, à°•à°°à°¿à°µà±‡à°ªà°¾à°•à±à°¤à±‹ à°•à°°à°•à°°à°²à°¾à°¡à±‡ à°šà°¿à°•à±†à°¨à± à°«à±à°°à±ˆ. à°­à±‹à°œà°¨ à°ªà±à°°à°¿à°¯à±à°² à°…à°­à°¿à°®à°¾à°¨ à°¸à±à°Ÿà°¾à°°à±à°Ÿà°°à±.',
    isVeg: false,
    isSpicy: true,
    spiceLevel: 3,
    isBestseller: true,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=75',
    portion: 'Platter'
  },
  {
    id: 's2',
    name: 'Chicken 65 (Konaseema Style)',
    teluguName: 'à°•à±‹à°¨à°¸à±€à°® à°¸à±à°ªà±†à°·à°²à± à°šà°¿à°•à±†à°¨à± 65',
    category: 'non-veg-starters',
    price: 230,
    description: 'Tender chicken marinated in spicy curd blend, deep-fried to crisp perfection and tempered with mustard, curry leaves, and green chillies.',
    teluguDescription: 'à°ªà±†à°°à±à°—à±, à°…à°²à±à°²à°‚-à°µà±†à°²à±à°²à±à°²à±à°²à°¿ à°®à°°à°¿à°¯à± à°ªà±à°°à°¤à±à°¯à±‡à°• à°®à°¸à°¾à°²à°¾à°²à°¤à±‹ à°®à±à°¯à°¾à°°à°¿à°¨à±‡à°Ÿà± à°šà±‡à°¸à°¿ à°µà±‡à°¯à°¿à°‚à°šà°¿à°¨ à°˜à±à°®à°˜à±à°®à°²à°¾à°¡à±‡ à°šà°¿à°•à±†à°¨à± 65.',
    isVeg: false,
    isSpicy: true,
    spiceLevel: 2,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=75',
    portion: 'Regular'
  },
  {
    id: 's4',
    name: 'Apollo Fish Fry',
    teluguName: 'à°…à°ªà±‹à°²à±‹ à°«à°¿à°·à± à°«à±à°°à±ˆ',
    category: 'non-veg-starters',
    price: 280,
    description: 'Boneless tender fish fillets coated in seasoned batter, deep fried and tossed with garlic, curry leaves, and yogurt sauce.',
    teluguDescription: 'à°®à±à°³à±à°³à± à°²à±‡à°¨à°¿ à°šà±‡à°ª à°®à±à°•à±à°•à°²à°¨à± à°µà±†à°²à±à°²à±à°²à±à°²à°¿, à°ªà±†à°°à±à°—à± à°®à°°à°¿à°¯à± à°•à°°à°¿à°µà±‡à°ªà°¾à°•à± à°¸à°¾à°¸à±â€Œà°²à±‹ à°µà±‡à°¯à°¿à°‚à°šà°¿à°¨ à°ªà±à°°à°¸à°¿à°¦à±à°§ à°«à°¿à°·à± à°«à±à°°à±ˆ.',
    isVeg: false,
    isSpicy: true,
    spiceLevel: 2,
    isBestseller: true,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=75',
    portion: 'Platter'
  },
  {
    id: 's5',
    name: 'Chicken Lollipop (Andhra Special)',
    teluguName: 'à°¸à±à°ªà±†à°·à°²à± à°šà°¿à°•à±†à°¨à± à°²à°¾à°²à±€à°ªà°¾à°ªà±',
    category: 'non-veg-starters',
    price: 260,
    description: 'Crispy fried frenched chicken winglets seasoned with ginger, garlic, and red chili glaze, served with fresh mint raitha.',
    teluguDescription: 'à°•à°°à°•à°°à°²à°¾à°¡à±‡ à°šà°¿à°•à±†à°¨à± à°µà°¿à°‚à°—à±à°²à±†à°Ÿà±à°¸à±, à°ªà±à°°à°¤à±à°¯à±‡à°• à°®à°¸à°¾à°²à°¾à°²à± à°®à°°à°¿à°¯à± à°ªà±à°¦à±€à°¨à°¾ à°šà°Ÿà±à°¨à±€à°¤à±‹.',
    isVeg: false,
    isSpicy: true,
    spiceLevel: 2,
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=75',
    portion: '5 Pcs'
  },
  {
    id: 's3',
    name: 'Guntur Kodi Vepudu (Dry Roast)',
    teluguName: 'à°—à±à°‚à°Ÿà±‚à°°à± à°•à±‹à°¡à°¿ à°µà±‡à°ªà±à°¡à±',
    category: 'chicken-specials',
    price: 260,
    description: 'Dry roasted bone-in chicken slow cooked with roasted coriander, cumin, dry red chillies, and caramelized onions.',
    teluguDescription: 'à°—à±à°‚à°Ÿà±‚à°°à± à°Žà°‚à°¡à±à°®à°¿à°°à±à°šà°¿, à°§à°¨à°¿à°¯à°¾à°² à°ªà±Šà°¡à°¿, à°‰à°²à±à°²à°¿à°ªà°¾à°¯à°²à°¤à±‹ à°•à°³à°¾à°¯à°¿à°²à±‹ à°¦à°Ÿà±à°Ÿà°‚à°—à°¾ à°µà±‡à°¯à°¿à°‚à°šà°¿à°¨ à°¨à°¾à°Ÿà± à°¸à±à°Ÿà±ˆà°²à± à°•à±‹à°¡à°¿ à°µà±‡à°ªà±à°¡à±.',
    isVeg: false,
    isSpicy: true,
    spiceLevel: 3,
    image: 'https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?auto=format&fit=crop&w=800&q=75',
    portion: 'Serves 2'
  },
  {
    id: 'm4',
    name: 'Mutton Curry with Basmati Rice',
    teluguName: 'à°®à°Ÿà°¨à± à°•à°°à±à°°à±€ à°µà°¿à°¤à± à°¬à°¾à°¸à±à°®à°¤à±€ à°°à±ˆà°¸à±',
    category: 'mutton-specials',
    price: 350, // Editable placeholder price
    description: 'Homestyle Andhra mutton curry cooked with bone-in tender goat meat, rich onion-tomato gravy, and fresh ground masala, accompanied by fragrant steamed Basmati rice.',
    teluguDescription: 'à°¸à°‚à°ªà±à°°à°¦à°¾à°¯ à°®à°¸à°¾à°²à°¾à°²à°¤à±‹ à°¨à±†à°®à±à°®à°¦à°¿à°—à°¾ à°‰à°¡à°¿à°•à°¿à°‚à°šà°¿à°¨ à°²à±‡à°¤ à°®à°Ÿà°¨à± à°ªà±à°²à±à°¸à± à°•à±‚à°°, à°¸à±à°µà°¾à°¸à°¨à°—à°² à°¬à°¾à°¸à±à°®à°¤à±€ à°…à°¨à±à°¨à°‚à°¤à±‹ à°…à°¦à±à°­à±à°¤à°®à±ˆà°¨ à°•à°²à°¯à°¿à°•.',
    isVeg: false,
    isSpicy: true,
    spiceLevel: 2,
    isBestseller: true,
    image: 'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=75',
    portion: 'Serves 1-2'
  },
  {
    id: 'm5',
    name: 'Konaseema Mutton Chukka',
    teluguName: 'à°•à±‹à°¨à°¸à±€à°® à°®à°Ÿà°¨à± à°šà±à°•à±à°•à°¾ à°«à±à°°à±ˆ',
    category: 'mutton-specials',
    price: 360,
    description: 'Tender baby lamb cubes braised and dry-sautÃ©ed with black pepper, crushed fennel seeds, and crisp curry leaves.',
    teluguDescription: 'à°®à°¿à°°à°¿à°¯à°¾à°² à°ªà±Šà°¡à°¿, à°¸à±‹à°‚à°ªà±, à°•à°°à°¿à°µà±‡à°ªà°¾à°•à± à°¸à±à°µà°¾à°¸à°¨à°²à°¤à±‹ à°µà±‡à°¯à°¿à°‚à°šà°¿à°¨ à°•à°®à±à°®à°¨à°¿ à°®à°Ÿà°¨à± à°šà±à°•à±à°•à°¾.',
    isVeg: false,
    isSpicy: true,
    spiceLevel: 3,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=75',
    portion: 'Starter Bowl'
  },
  {
    id: 'm6',
    name: 'Gongura Mutton Curry',
    teluguName: 'à°•à±‹à°¨à°¸à±€à°® à°—à±‹à°‚à°—à±‚à°° à°®à°Ÿà°¨à± à°•à±‚à°°',
    category: 'mutton-specials',
    price: 380,
    description: 'Tender baby mutton simmered slowly with sour sorrel leaves (Gongura), fiery Guntur red chillies, and garlic cloves.',
    teluguDescription: 'à°ªà±à°²à±à°²à°Ÿà°¿ à°—à±‹à°‚à°—à±‚à°° à°®à°°à°¿à°¯à± à°—à±à°‚à°Ÿà±‚à°°à± à°Žà°‚à°¡à±à°®à°¿à°°à±à°šà°¿à°¤à±‹ à°˜à±à°®à°˜à±à°®à°²à°¾à°¡à±‡ à°¸à°¾à°‚à°ªà±à°°à°¦à°¾à°¯ à°®à°Ÿà°¨à± à°•à±‚à°°.',
    isVeg: false,
    isSpicy: true,
    spiceLevel: 3,
    isBestseller: true,
    image: 'https://images.unsplash.com/photo-1606471191009-63994c53433b?auto=format&fit=crop&w=800&q=75',
    portion: 'Serves 1-2'
  },

  // Veg Starters
  {
    id: 'vs1',
    name: 'Crispy Corn Pepper Salt',
    teluguName: 'à°•à±à°°à°¿à°¸à±à°ªà±€ à°•à°¾à°°à±à°¨à± à°ªà±†à°ªà±à°ªà°°à± à°«à±à°°à±ˆ',
    category: 'veg-starters',
    price: 180,
    description: 'Golden sweet corn kernels tossed with freshly ground Tellicherry black pepper, spring onions, and bell peppers.',
    teluguDescription: 'à°¤à±€à°ªà°¿ à°®à±Šà°•à±à°•à°œà±Šà°¨à±à°¨ à°—à°¿à°‚à°œà°²à± à°®à°¿à°°à°¿à°¯à°¾à°² à°ªà±Šà°¡à°¿, à°‰à°²à±à°²à°¿à°•à°¾à°¡à°²à°¤à±‹ à°•à°°à°•à°°à°²à°¾à°¡à±‡à°²à°¾ à°µà±‡à°¯à°¿à°‚à°šà°¿à°¨ à°¸à±à°Ÿà°¾à°°à±à°Ÿà°°à±.',
    isVeg: true,
    isSpicy: false,
    spiceLevel: 1,
    image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=800&q=75',
    portion: 'Platter'
  },
  {
    id: 'vs2',
    name: 'Paneer Majestic',
    teluguName: 'à°ªà°¨à±€à°°à± à°®à±†à°œà±†à°¸à±à°Ÿà°¿à°•à±',
    category: 'veg-starters',
    price: 220,
    description: 'Soft cottage cheese batons tossed with a creamy spiced yogurt sauce, fresh mint, and whole green chillies.',
    teluguDescription: 'à°¤à°¾à°œà°¾ à°ªà°¨à±€à°°à± à°®à±à°•à±à°•à°²à°¨à± à°ªà±†à°°à±à°—à±, à°ªà±à°¦à±€à°¨à°¾ à°®à°°à°¿à°¯à± à°ªà°šà±à°šà°¿à°®à°¿à°°à±à°šà°¿ à°¸à°¾à°¸à±â€Œà°²à±‹ à°°à±à°šà°¿à°•à°°à°‚à°—à°¾ à°µà±‡à°¯à°¿à°‚à°šà°¿à°¨ à°¸à±à°ªà±†à°·à°²à±.',
    isVeg: true,
    isSpicy: true,
    spiceLevel: 2,
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=75',
    portion: 'Platter'
  },
  {
    id: 'vs3',
    name: 'Veg Manchurian Wet/Dry',
    teluguName: 'à°µà±†à°œà± à°®à°‚à°šà±‚à°°à°¿à°¯à°¾',
    category: 'veg-starters',
    price: 170,
    description: 'Finely minced garden vegetable dumplings tossed in tangy Indo-Chinese garlic soy sauce and scallions.',
    teluguDescription: 'à°•à±‚à°°à°—à°¾à°¯à°² à°®à±à°¦à±à°¦à°²à°¨à± à°µà±†à°²à±à°²à±à°²à±à°²à°¿, à°¸à±‹à°¯à°¾ à°¸à°¾à°¸à± à°•à°²à°¯à°¿à°•à°²à±‹ à°µà±‡à°¯à°¿à°‚à°šà°¿à°¨ à°šà±ˆà°¨à±€à°¸à± à°¸à±à°Ÿà°¾à°°à±à°Ÿà°°à±.',
    isVeg: true,
    isSpicy: false,
    spiceLevel: 1,
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=800&q=75',
    portion: 'Bowl'
  },
  {
    id: 'vs4',
    name: 'Mushroom Pepper Roast',
    teluguName: 'à°®à°·à±à°°à±‚à°®à± à°ªà±†à°ªà±à°ªà°°à± à°°à±‹à°¸à±à°Ÿà±',
    category: 'veg-starters',
    price: 210,
    description: 'Fresh button mushrooms tossed with crushed black pepper, caramelized onions, curry leaves, and Konaseema spices.',
    teluguDescription: 'à°¤à°¾à°œà°¾ à°ªà±à°Ÿà±à°Ÿà°—à±Šà°¡à±à°—à±à°²à°¨à± à°®à°¿à°°à°¿à°¯à°¾à°² à°ªà±Šà°¡à°¿, à°‰à°²à±à°²à°¿à°ªà°¾à°¯à°²à±, à°•à°°à°¿à°µà±‡à°ªà°¾à°•à±à°¤à±‹ à°¦à°Ÿà±à°Ÿà°‚à°—à°¾ à°µà±‡à°¯à°¿à°‚à°šà°¿à°¨ à°¶à°¾à°•à°¾à°¹à°¾à°° à°¸à±à°Ÿà°¾à°°à±à°Ÿà°°à±.',
    isVeg: true,
    isSpicy: true,
    spiceLevel: 2,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=75',
    portion: 'Platter'
  },
  {
    id: 'vs5',
    name: 'Paneer Butter Masala',
    teluguName: 'à°ªà°¨à±€à°°à± à°¬à°Ÿà±à°Ÿà°°à± à°®à°¸à°¾à°²à°¾',
    category: 'veg-starters',
    price: 230,
    description: 'Soft malai paneer cubes simmered in a velvety tomato and cashew butter gravy with aromatic dried fenugreek.',
    teluguDescription: 'à°µà±†à°¨à±à°¨, à°Ÿà°®à°¾à°Ÿà±‹ à°®à°°à°¿à°¯à± à°œà±€à°¡à°¿à°ªà°ªà±à°ªà± à°—à±à°°à±‡à°µà±€à°²à±‹ à°®à±†à°¤à±à°¤à°Ÿà°¿ à°ªà°¨à±€à°°à± à°®à±à°•à±à°•à°²à°¤à±‹ à°šà±‡à°¸à°¿à°¨ à°°à±à°šà°¿à°•à°°à°®à±ˆà°¨ à°•à±‚à°°.',
    isVeg: true,
    isSpicy: false,
    spiceLevel: 1,
    isBestseller: true,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=75',
    portion: 'Bowl'
  },
  {
    id: 'vs6',
    name: 'Gobi 65 (Crispy Cauliflower)',
    teluguName: 'à°—à±‹à°¬à±€ 65 à°•à±à°°à°¿à°¸à±à°ªà±€ à°«à±à°°à±ˆ',
    category: 'veg-starters',
    price: 160,
    description: 'Crisp fried cauliflower florets tossed in spiced yogurt batter, curry leaves, and green chillies.',
    teluguDescription: 'à°•à°°à°¿à°µà±‡à°ªà°¾à°•à±, à°ªà°šà±à°šà°¿à°®à°¿à°°à±à°šà°¿à°¤à±‹ à°•à°°à°•à°°à°²à°¾à°¡à±‡à°²à°¾ à°µà±‡à°¯à°¿à°‚à°šà°¿à°¨ à°—à±‹à°¬à±€ 65.',
    isVeg: true,
    isSpicy: true,
    spiceLevel: 2,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=75',
    portion: 'Platter'
  },

  // South Indian Tiffins
  {
    id: 'si1',
    name: 'Ghee Karam Dosa',
    teluguName: 'à°¸à±à°ªà±†à°·à°²à± à°¨à±†à°¯à±à°¯à°¿ à°•à°¾à°°à°‚ à°¦à±‹à°¶',
    category: 'south-indian',
    price: 90,
    description: 'Crispy golden crepe smeared with generous pure desi ghee, authentic Andhra red chilli garlic chutney, served with potato kurma & chutneys.',
    teluguDescription: 'à°¸à±à°µà°šà±à°›à°®à±ˆà°¨ à°¨à±†à°¯à±à°¯à°¿, à°Žà°°à±à°°à°Ÿà°¿ à°•à°¾à°°à°ªà±à°ªà±Šà°¡à°¿à°¤à±‹ à°ªà±†à°¨à°‚à°ªà±ˆ à°•à±à°°à°¿à°¸à±à°ªà±€à°—à°¾ à°•à°¾à°²à±à°šà°¿à°¨ à°¸à±à°ªà±†à°·à°²à± à°¦à±‹à°¶.',
    isVeg: true,
    isSpicy: true,
    spiceLevel: 2,
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=75',
    portion: '1 Plate'
  },
  {
    id: 'si2',
    name: 'Babai Ghee Idli with Podi',
    teluguName: 'à°¬à°¾à°¬à°¾à°¯à± à°¨à±†à°¯à±à°¯à°¿ à°‡à°¡à±à°²à±€ & à°•à°¾à°°à°ªà±à°ªà±Šà°¡à°¿',
    category: 'south-indian',
    price: 80,
    description: 'Steaming soft button idlis drenched in hot homemade ghee, topped with spicy Nallakaram powder, coconut & peanut chutneys.',
    teluguDescription: 'à°®à°²à±à°²à±†à°ªà±‚à°µà± à°²à°¾à°‚à°Ÿà°¿ à°®à±†à°¤à±à°¤à°Ÿà°¿ à°‡à°¡à±à°²à±€à°²à±, à°µà±‡à°¡à°¿ à°¨à±†à°¯à±à°¯à°¿ à°®à°°à°¿à°¯à± à°†à°‚à°§à±à°° à°¨à°²à±à°²à°•à°¾à°°à°‚à°¤à±‹ à°…à°¦à±à°­à±à°¤à°®à±ˆà°¨ à°‰à°¦à°¯à°‚ à°Ÿà°¿à°«à°¿à°¨à±.',
    isVeg: true,
    isSpicy: false,
    spiceLevel: 1,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=75',
    portion: '4 Pcs'
  },

  // Rice & Noodles
  {
    id: 'rn1',
    name: 'Chicken Fried Rice & Chilli Chicken Gravy',
    teluguName: 'à°šà°¿à°•à±†à°¨à± à°«à±à°°à±ˆà°¡à± à°°à±ˆà°¸à± & à°šà°¿à°²à±à°²à±€ à°šà°¿à°•à±†à°¨à±',
    category: 'rice-noodles',
    price: 240,
    description: 'Wok-tossed basmati rice with eggs, shredded chicken, and fresh greens, served alongside saucy Andhra-Chinese chilli chicken.',
    teluguDescription: 'à°•à±‹à°¡à°¿à°—à±à°¡à±à°¡à±, à°šà°¿à°•à±†à°¨à± à°®à±à°•à±à°•à°²à°¤à±‹ à°•à°¡à°¾à°¯à°¿à°²à±‹ à°µà±‡à°¯à°¿à°‚à°šà°¿à°¨ à°«à±à°°à±ˆà°¡à± à°°à±ˆà°¸à±, à°šà°¿à°²à±à°²à±€ à°šà°¿à°•à±†à°¨à± à°—à±à°°à±‡à°µà±€à°¤à±‹.',
    isVeg: false,
    isSpicy: true,
    spiceLevel: 2,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=75',
    portion: 'Serves 1-2'
  },
  {
    id: 'rn2',
    name: 'Veg Hakka Noodles',
    teluguName: 'à°µà±†à°œà± à°¹à°•à±à°•à°¾ à°¨à±‚à°¡à±à°²à±à°¸à±',
    category: 'rice-noodles',
    price: 180,
    description: 'Stir fried noodles with julienned cabbage, carrots, bell peppers, light soy sauce, and aromatic garlic.',
    teluguDescription: 'à°¤à°¾à°œà°¾ à°•à±‚à°°à°—à°¾à°¯à°²à±, à°µà±†à°²à±à°²à±à°²à±à°²à°¿ à°¸à±à°µà°¾à°¸à°¨à°¤à±‹ à°¤à±à°µà°°à°—à°¾ à°µà±‡à°¯à°¿à°‚à°šà°¿à°¨ à°¸à±à°²à°­à°®à±ˆà°¨ à°šà±ˆà°¨à±€à°¸à± à°¨à±‚à°¡à±à°²à±à°¸à±.',
    isVeg: true,
    isSpicy: false,
    spiceLevel: 1,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=75',
    portion: 'Serves 1-2'
  },

  // Beverages
  {
    id: 'bv1',
    name: 'Konaseema Majjiga (Spiced Buttermilk)',
    teluguName: 'à°•à±‹à°¨à°¸à±€à°® à°®à°¸à°¾à°²à°¾ à°®à°œà±à°œà°¿à°—',
    category: 'beverages',
    price: 40,
    description: 'Cooling churned curd tempered with green chillies, ginger, fresh coriander, curry leaves, and pink salt. Best after spicy meals.',
    teluguDescription: 'à°…à°²à±à°²à°‚, à°ªà°šà±à°šà°¿à°®à°¿à°°à±à°šà°¿, à°•à±Šà°¤à±à°¤à°¿à°®à±€à°°, à°•à°°à°¿à°µà±‡à°ªà°¾à°•à± à°¤à°¿à°°à°—à°®à°¾à°¤à°¤à±‹ à°šà°²à±à°²à°¨à°¿ à°•à°®à±à°®à°¨à°¿ à°®à°¸à°¾à°²à°¾ à°®à°œà±à°œà°¿à°—.',
    isVeg: true,
    isSpicy: false,
    image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=75',
    portion: 'Tall Glass'
  },
  {
    id: 'bv2',
    name: 'Authentic South Indian Filter Coffee',
    teluguName: 'à°¸à±à°ªà±†à°·à°²à± à°¡à°¿à°—à±à°°à±€ à°«à°¿à°²à±à°Ÿà°°à± à°•à°¾à°«à±€',
    category: 'beverages',
    price: 35,
    description: 'Freshly decocted chicory blend poured with frothy boiled buffalo milk in a traditional brass dabarah and tumbler.',
    teluguDescription: 'à°¸à°‚à°ªà±à°°à°¦à°¾à°¯ à°‡à°¤à±à°¤à°¡à°¿ à°—à°¿à°¨à±à°¨à±†à°²à±‹ à°¨à±à°°à±à°—à±à°¤à±‹ à°˜à±à°®à°˜à±à°®à°²à°¾à°¡à±‡ à°¤à°¾à°œà°¾ à°«à°¿à°²à±à°Ÿà°°à± à°•à°¾à°«à±€.',
    isVeg: true,
    isSpicy: false,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=75',
    portion: '1 Tumbler'
  },

  // Desserts
  {
    id: 'd1',
    name: 'Gulab Jamun with Rabri',
    teluguName: 'à°—à±à°²à°¾à°¬à± à°œà°¾à°®à±‚à°¨à± à°µà°¿à°¤à± à°°à°¬à±à°°à±€',
    category: 'desserts',
    price: 110,
    description: 'Warm, melt-in-mouth milk-solid dumplings soaked in rose saffron syrup, served over chilled slow-reduced thickened milk rabri.',
    teluguDescription: 'à°°à±‹à°œà± à°µà°¾à°Ÿà°°à±, à°¯à°¾à°²à°•à±à°² à°ªà°¾à°•à°‚à°²à±‹ à°¨à°¾à°¨à°¿à°¨ à°µà±‡à°¡à°¿ à°—à±à°²à°¾à°¬à± à°œà°¾à°®à±‚à°¨à±à°²à±, à°šà°²à±à°²à°¨à°¿ à°šà°¿à°•à±à°•à°Ÿà°¿ à°°à°¬à±à°°à±€à°¤à±‹.',
    isVeg: true,
    isSpicy: false,
    isBestseller: true,
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=75',
    portion: '2 Pcs'
  },
  {
    id: 'd2',
    name: 'Apricot Delight (Qubani Special)',
    teluguName: 'à°–à±à°¬à°¾à°¨à±€ à°¡à±†à°²à±ˆà°Ÿà± (à°†à°ªà±à°°à°¿à°•à°¾à°Ÿà± à°¸à±à°µà±€à°Ÿà±)',
    category: 'desserts',
    price: 140,
    description: 'Slow-stewed dried apricots infused with royal saffron and almond crunch, topped with a scoop of vanilla ice cream.',
    teluguDescription: 'à°•à±à°‚à°•à±à°®à°ªà±à°µà±à°µà±, à°¬à°¾à°¦à°‚ à°ªà°²à±à°•à±à°²à°¤à±‹ à°‰à°¡à°¿à°•à°¿à°‚à°šà°¿à°¨ à°†à°ªà±à°°à°¿à°•à°¾à°Ÿà± à°¸à±à°µà±€à°Ÿà±, à°µà°¨à°¿à°²à±à°²à°¾ à°à°¸à± à°•à±à°°à±€à°®à± à°•à°²à°¯à°¿à°•.',
    isVeg: true,
    isSpicy: false,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=75',
    portion: '1 Cup'
  }
];

export const GALLERY_IMAGES: GalleryItem[] = [
  {
    id: 'g-interior-1',
    title: 'Spacious Family Dining Hall',
    teluguTitle: 'à°µà°¿à°¶à°¾à°²à°®à±ˆà°¨ à°«à±à°¯à°¾à°®à°¿à°²à±€ à°¡à±ˆà°¨à°¿à°‚à°—à± à°¹à°¾à°²à±',
    category: 'interior',
    imageUrl: './images/restaurant-interior-hall.webp',
    description: 'Our primary air-conditioned dining hall featuring comfortable blue cushioned seating, golden yellow pillars, polished wooden flooring, and warm ambient ceiling lights.',
    teluguDescription: 'à°¨à±€à°²à°¿à°°à°‚à°—à± à°•à±à°·à°¨à± à°¸à±€à°Ÿà±à°²à±, à°ªà°¸à±à°ªà± à°¸à±à°¤à°‚à°­à°¾à°²à±, à°šà±†à°•à±à°• à°«à±à°²à±‹à°°à°¿à°‚à°—à± à°®à°°à°¿à°¯à± à°†à°§à±à°¨à°¿à°• à°²à±ˆà°Ÿà°¿à°‚à°—à±â€Œà°¤à±‹ à°•à±‚à°¡à°¿à°¨ à°µà°¿à°¶à°¾à°²à°®à±ˆà°¨ à°à°¸à±€ à°¡à±ˆà°¨à°¿à°‚à°—à± à°¹à°¾à°²à±.',
    isRealAsset: true
  },
  {
    id: 'g-atmosphere-1',
    title: 'Lively Dining Atmosphere & Caring Staff',
    teluguTitle: 'à°¹à°¾à°¯à°¿à°—à°¾ à°‰à°‚à°¡à±‡ à°µà°¾à°¤à°¾à°µà°°à°£à°‚ à°®à°°à°¿à°¯à± à°¶à±à°°à°¦à±à°§à°—à°² à°¸à°¿à°¬à±à°¬à°‚à°¦à°¿',
    category: 'atmosphere',
    imageUrl: './images/restaurant-dining-atmosphere.webp',
    description: 'Our vibrant dining environment showing happy families, travellers, and our attentive team delivering warm Andhra hospitality.',
    teluguDescription: 'à°¸à°‚à°¤à±‹à°·à°•à°°à°®à±ˆà°¨ à°•à±à°Ÿà±à°‚à°¬à°¾à°²à±, à°ªà±à°°à°¯à°¾à°£à°¿à°•à±à°²à± à°®à°°à°¿à°¯à± à°¸à±à°¨à±‡à°¹à°ªà±‚à°°à±à°µà°• à°¸à±‡à°µà°¾ à°¸à°¿à°¬à±à°¬à°‚à°¦à°¿à°¤à±‹ à°•à±‚à°¡à°¿à°¨ à°ªà±à°°à°¤à±à°¯à°•à±à°· à°°à±†à°¸à±à°Ÿà°¾à°°à±†à°‚à°Ÿà± à°µà°¾à°¤à°¾à°µà°°à°£à°‚.',
    isRealAsset: true
  },
  {
    id: 'g-exterior-1',
    title: 'Bypass Road Entrance & Ample Parking',
    teluguTitle: 'à°¬à±ˆà°ªà°¾à°¸à± à°°à±‹à°¡à± à°ªà±à°°à°µà±‡à°¶à°¦à±à°µà°¾à°°à°‚ & à°µà°¿à°¶à°¾à°² à°ªà°¾à°°à±à°•à°¿à°‚à°—à±',
    category: 'exterior',
    imageUrl: './images/restaurant-exterior-entrance.webp',
    description: 'Conveniently located on the Piduguralla Bypass Road with dedicated, wide parking space for family cars, SUVs, and highway travellers.',
    teluguDescription: 'à°ªà°¿à°¡à±à°—à±à°°à°¾à°³à±à°² à°¬à±ˆà°ªà°¾à°¸à± à°°à±‹à°¡à±â€Œà°²à±‹ à°•à°¾à°°à±à°²à±, à°µà°¾à°¹à°¨à°¾à°² à°•à±‹à°¸à°‚ à°µà°¿à°¶à°¾à°²à°®à±ˆà°¨ à°ªà°¾à°°à±à°•à°¿à°‚à°—à± à°¸à°¦à±à°ªà°¾à°¯à°‚à°¤à±‹ à°¸à±à°²à°­à°®à±ˆà°¨ à°ªà±à°°à°µà±‡à°¶à°‚.',
    isRealAsset: true
  },
  {
    id: 'g-food-1',
    title: 'Signature Andhra Banana Leaf Thali',
    teluguTitle: 'à°¸à°‚à°ªà±à°°à°¦à°¾à°¯ à°†à°‚à°§à±à°° à°…à°°à°Ÿà°¿ à°†à°•à± à°­à±‹à°œà°¨à°‚',
    category: 'food',
    imageUrl: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=75',
    description: 'Authentic South Indian vegetarian spread served with steaming sona masoori rice, fresh ghee, pappu, and seasonal curries.',
    teluguDescription: 'à°µà±‡à°¡à°¿ à°…à°¨à±à°¨à°‚, à°¸à±à°µà°šà±à°›à°®à±ˆà°¨ à°¨à±†à°¯à±à°¯à°¿, à°ªà°ªà±à°ªà± à°®à°°à°¿à°¯à± à°•à±‚à°°à°²à°¤à±‹ à°…à°°à°Ÿà°¿ à°†à°•à±à°ªà±ˆ à°¸à°‚à°ªà±à°°à°¦à°¾à°¯ à°­à±‹à°œà°¨à°‚.',
  },
  {
    id: 'g-food-2',
    title: 'Clay Handi Chicken Dum Biryani',
    teluguTitle: 'à°•à±à°‚à°¡à°²à±‹ à°‰à°¡à°¿à°•à°¿à°‚à°šà°¿à°¨ à°šà°¿à°•à±†à°¨à± à°¦à°®à± à°¬à°¿à°°à±à°¯à°¾à°¨à±€',
    category: 'food',
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=75',
    description: 'Slow-cooked layered aromatic biryani with juicy tender meat, saffron, and roasted spices.',
    teluguDescription: 'à°¸à±à°—à°‚à°§ à°¦à±à°°à°µà±à°¯à°¾à°²à°¤à±‹ à°•à±à°‚à°¡à°²à±‹ à°¦à°®à± à°šà±‡à°¸à°¿à°¨ à°°à±à°šà°¿à°•à°°à°®à±ˆà°¨ à°¬à°¿à°°à±à°¯à°¾à°¨à±€.',
  },
  {
    id: 'g-food-3',
    title: 'Fiery Green Chilli Chicken Fry',
    teluguTitle: 'à°˜à°¾à°Ÿà±ˆà°¨ à°—à±à°°à±€à°¨à± à°šà°¿à°²à±à°²à±€ à°šà°¿à°•à±†à°¨à± à°«à±à°°à±ˆ',
    category: 'food',
    imageUrl: 'https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?auto=format&fit=crop&w=800&q=75',
    description: 'Popular Andhra roadside-style spicy chicken fry tossed with curry leaves and green chillies.',
    teluguDescription: 'à°•à°°à°¿à°µà±‡à°ªà°¾à°•à±, à°ªà°šà±à°šà°¿à°®à°¿à°°à±à°šà°¿à°¤à±‹ à°µà±‡à°¯à°¿à°‚à°šà°¿à°¨ à°˜à°¾à°Ÿà±ˆà°¨ à°šà°¿à°•à±†à°¨à± à°µà±‡à°ªà±à°¡à±.',
  },
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Venkata Rao K.',
    rating: 5,
    date: '1 week ago',
    theme: 'Gongura Biryani & Authentic Taste',
    teluguTheme: 'à°—à±‹à°‚à°—à±‚à°° à°¬à°¿à°°à±à°¯à°¾à°¨à±€ & à°…à°¸à°²à±ˆà°¨ à°°à±à°šà°¿',
    comment: 'Stopped here while driving from Hyderabad to Guntur. The Gongura Chicken Biryani and Green Chilli Chicken are simply out of this world! Perfect spice level and genuine Konaseema taste. A must-visit highway stop.',
    teluguComment: 'à°¹à±ˆà°¦à°°à°¾à°¬à°¾à°¦à± à°¨à±à°‚à°¡à°¿ à°—à±à°‚à°Ÿà±‚à°°à± à°µà±†à°³à±à°²à±‡ à°¦à°¾à°°à°¿à°²à±‹ à°‡à°•à±à°•à°¡ à°†à°—à°¾à°®à±. à°—à±‹à°‚à°—à±‚à°° à°šà°¿à°•à±†à°¨à± à°¬à°¿à°°à±à°¯à°¾à°¨à±€, à°—à±à°°à±€à°¨à± à°šà°¿à°²à±à°²à±€ à°šà°¿à°•à±†à°¨à± à°…à°¦à±à°­à±à°¤à°‚! à°¸à°°à±ˆà°¨ à°•à°¾à°°à°‚, à°•à±‹à°¨à°¸à±€à°® à°°à±à°šà°¿. à°–à°šà±à°šà°¿à°¤à°‚à°—à°¾ à°µà±†à°³à±à°²à°µà°²à°¸à°¿à°¨ à°°à±†à°¸à±à°Ÿà°¾à°°à±†à°‚à°Ÿà±.',
    verified: true,
    likes: 42
  },
  {
    id: 'r2',
    author: 'Sravani Pulivarthi',
    rating: 5,
    date: '2 weeks ago',
    theme: 'Family-Friendly & Clean Washrooms',
    teluguTheme: 'à°•à±à°Ÿà±à°‚à°¬ à°µà°¾à°¤à°¾à°µà°°à°£à°‚ & à°¶à±à°­à±à°°à°®à±ˆà°¨ à°µà°¾à°·à±â€Œà°°à±‚à°®à±â€Œà°²à±',
    comment: 'Very family-friendly environment with blue cushioned seating and spacious AC hall. Travelling with kids and elderly parents, we were especially relieved by how clean the washrooms were and the ample car parking.',
    teluguComment: 'à°•à±à°Ÿà±à°‚à°¬à°‚à°¤à±‹ à°­à±‹à°œà°¨à°‚ à°šà±‡à°¯à°¡à°¾à°¨à°¿à°•à°¿ à°šà°¾à°²à°¾ à°®à°‚à°šà°¿ à°ªà±à°°à°¦à±‡à°¶à°‚. à°ªà°¿à°²à±à°²à°²à±, à°ªà±†à°¦à±à°¦à°µà°¾à°°à°¿à°¤à±‹ à°ªà±à°°à°¯à°¾à°£à°¿à°¸à±à°¤à±à°¨à±à°¨à°ªà±à°ªà±à°¡à± à°µà°¾à°·à±â€Œà°°à±‚à°®à±â€Œà°²à± à°šà°¾à°²à°¾ à°¶à±à°­à±à°°à°‚à°—à°¾ à°‰à°¨à±à°¨à°¾à°¯à°¿. à°ªà°¾à°°à±à°•à°¿à°‚à°—à± à°•à±‚à°¡à°¾ à°šà°¾à°²à°¾ à°…à°¨à±à°•à±‚à°²à°‚à°—à°¾ à°‰à°‚à°¦à°¿.',
    verified: true,
    likes: 38
  },
  {
    id: 'r3',
    author: 'Rajesh Naidu',
    rating: 5,
    date: '3 weeks ago',
    theme: 'Flavourful Vegetarian Thali & Reasonable Prices',
    teluguTheme: 'à°•à°®à±à°®à°¨à°¿ à°¶à°¾à°–à°¾à°¹à°¾à°° à°­à±‹à°œà°¨à°‚ & à°°à±€à°œà°¨à°¬à±à°²à± à°§à°°à°²à±',
    comment: 'The South Indian Thali served with steaming rice, authentic Pappu, and Rasam was wholesome. Per person cost came around â‚¹250 which is super reasonable for this quality and neatness.',
    teluguComment: 'à°µà±‡à°¡à°¿ à°…à°¨à±à°¨à°‚, à°•à°®à±à°®à°¨à°¿ à°ªà°ªà±à°ªà±, à°°à°¸à°‚à°¤à±‹ à°•à±‚à°¡à°¿à°¨ à°¸à±Œà°¤à± à°‡à°‚à°¡à°¿à°¯à°¨à± à°­à±‹à°œà°¨à°‚ à°Žà°‚à°¤à±‹ à°¬à°¾à°—à±à°‚à°¦à°¿. à°’à°•à±à°•à±Šà°•à±à°•à°°à°¿à°•à°¿ â‚¹250 à°²à±‹à°ªà±‡ à°–à°°à±à°šà°¯à°¿à°‚à°¦à°¿. à°‡à°‚à°¤ à°®à°‚à°šà°¿ à°¨à°¾à°£à±à°¯à°¤à°•à± à°§à°°à°²à± à°šà°¾à°²à°¾ à°°à±€à°œà°¨à°¬à±à°²à±.',
    verified: true,
    likes: 29
  },
  {
    id: 'r4',
    author: 'Kiran Kumar Reddy',
    rating: 5,
    date: '1 month ago',
    theme: 'Chicken Dum Biryani & Prompt Service',
    teluguTheme: 'à°šà°¿à°•à±†à°¨à± à°¦à°®à± à°¬à°¿à°°à±à°¯à°¾à°¨à±€ & à°µà±‡à°—à°µà°‚à°¤à°®à±ˆà°¨ à°¸à°°à±à°µà±€à°¸à±',
    comment: 'Chicken Dum Biryani was fragrant with long grain basmati and tender chicken pieces. The staff was polite and served our large group of 8 people within 10 minutes. Highly recommended on Piduguralla bypass!',
    teluguComment: 'à°šà°¿à°•à±†à°¨à± à°¦à°®à± à°¬à°¿à°°à±à°¯à°¾à°¨à±€ à°šà°¾à°²à°¾ à°¬à°¾à°—à±à°‚à°¦à°¿. à°®à±à°•à±à°•à°²à± à°®à±†à°¤à±à°¤à°—à°¾, à°¸à±à°µà°¾à°¸à°¨à°¤à±‹ à°‰à°¨à±à°¨à°¾à°¯à°¿. à°¸à°¿à°¬à±à°¬à°‚à°¦à°¿ à°šà°¾à°²à°¾ à°®à°°à±à°¯à°¾à°¦à°—à°¾ à°‰à°¨à±à°¨à°¾à°°à±, à°†à°°à±à°¡à°°à± à°¤à±à°µà°°à°—à°¾ à°µà°šà±à°šà°¿à°‚à°¦à°¿. à°¤à°ªà±à°ªà°•à±à°‚à°¡à°¾ à°¸à°¿à°«à°¾à°°à±à°¸à± à°šà±‡à°¸à±à°¤à±à°¨à±à°¨à°¾à°¨à±!',
    verified: true,
    likes: 19
  },
  {
    id: 'r5',
    author: 'Lakshmi Prasanna',
    rating: 5,
    date: '1 month ago',
    theme: 'Ragi Mudda & Natukodi Gravy',
    teluguTheme: 'à°°à°¾à°—à°¿ à°®à±à°¦à±à°¦ & à°¨à°¾à°Ÿà±à°•à±‹à°¡à°¿ à°ªà±à°²à±à°¸à±',
    comment: 'Finding genuine Ragi Mudda with Natukodi on this highway route was an unexpected delight. Traditional wooden flooring and modern lights give a premium look to the restaurant.',
    teluguComment: 'à°¹à±ˆà°µà±‡ à°®à°¾à°°à±à°—à°‚à°²à±‹ à°…à°¸à°²à±ˆà°¨ à°°à°¾à°—à°¿ à°®à±à°¦à±à°¦, à°¨à°¾à°Ÿà±à°•à±‹à°¡à°¿ à°ªà±à°²à±à°¸à± à°¦à±Šà°°à°•à°¡à°‚ à°šà°¾à°²à°¾ à°¸à°‚à°¤à±‹à°·à°¾à°¨à±à°¨à°¿à°šà±à°šà°¿à°‚à°¦à°¿. à°°à±†à°¸à±à°Ÿà°¾à°°à±†à°‚à°Ÿà± à°‡à°‚à°Ÿà±€à°°à°¿à°¯à°°à± à°•à±‚à°¡à°¾ à°šà°¾à°²à°¾ à°ªà±à°°à±€à°®à°¿à°¯à°‚à°—à°¾ à°‰à°‚à°¦à°¿.',
    verified: true,
    likes: 31
  }
];


