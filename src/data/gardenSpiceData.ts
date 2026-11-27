import {
  CateringPackage,
  DiningZone,
  GuestReview,
  HiTeaSpreadGroup,
  MenuCategory,
  MenuItem,
} from '../types/gardenSpice';

export const TGS_IMAGES = {
  heroGlasshouse: '/src/assets/images/tgs_hero_glasshouse_1795781423829.jpg',
  karahiBbq: '/src/assets/images/tgs_karahi_bbq_1795781424142.jpg',
  continentalSteak: '/src/assets/images/tgs_continental_steak_1795781424234.jpg',
  hiteaBuffet: '/src/assets/images/tgs_hitea_buffet_1795781424649.jpg',
  eventCatering: '/src/assets/images/tgs_event_catering_1795781424909.jpg',
};

export const TGS_CONTACT = {
  brandName: 'The Garden Spice',
  parentNursery: 'A Culinary Project of Faizan Nursery Farms',
  address: 'Canal Road, Adjacent to Green Forts 2 (Near DHA EME), Lahore, Pakistan',
  shortAddress: 'Canal Road, Adjacent to Green Forts 2, Lahore',
  phonePrimary: '0332-3619999',
  phoneSecondary: '0336-1111070',
  whatsappNumber: '923323619999',
  email: 'info@thegardenspice.pk',
  hoursDaily: '12:00 PM – 12:30 AM',
  hiteaTiming: '5:00 PM – 7:00 PM Daily',
  mapsUrl: 'https://maps.google.com/?q=The+Garden+Spice+Canal+Road+Green+Forts+2+Lahore',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'Pakistani & Karahi',
  'Live BBQ & Tandoor',
  'Continental & Steaks',
  'Pan Asian & Seafood',
  'Hi-Tea Buffet',
  'Mocktails & Desserts',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'karahi-peshawari-mutton',
    name: 'Garden Special Mutton Karahi',
    category: 'Pakistani & Karahi',
    pricePkr: 3850,
    serving: 'Full (1 kg)',
    spiceLevel: 'Classic Spice',
    description:
      'Tender desi mutton slow-simmered in a traditional iron karahi with crushed tomatoes, julienned ginger, green chillies, and aromatic whole spices.',
    image: TGS_IMAGES.karahiBbq,
    signature: true,
    availableForTakeaway: true,
  },
  {
    id: 'karahi-chicken-makhni',
    name: 'Chicken Makhni Handi',
    category: 'Pakistani & Karahi',
    pricePkr: 2450,
    serving: 'Serves 3',
    spiceLevel: 'Mild',
    description:
      'Char-grilled boneless chicken folded into velvety spiced tomato butter gravy finished with fresh cream and roasted kasuri methi.',
    image: TGS_IMAGES.karahiBbq,
    signature: true,
    availableForTakeaway: true,
  },
  {
    id: 'karahi-peshawari-chicken',
    name: 'Peshawari White Chicken Karahi',
    category: 'Pakistani & Karahi',
    pricePkr: 2590,
    serving: 'Full (1 kg)',
    spiceLevel: 'Medium',
    description:
      'Creamy yogurt-and-black-pepper wok reduction with fresh coriander, green chillies, and whole roasted cumin.',
    image: TGS_IMAGES.karahiBbq,
    availableForTakeaway: true,
  },
  {
    id: 'desi-sindhi-biryani',
    name: 'Dum Matka Chicken Biryani',
    category: 'Pakistani & Karahi',
    pricePkr: 1390,
    serving: 'Serves 2',
    spiceLevel: 'Classic Spice',
    description:
      'Aged basmati rice steamed under pastry seal with saffron, caramelized shallots, spiced chicken, and mint raita.',
    image: TGS_IMAGES.karahiBbq,
    availableForTakeaway: true,
  },
  {
    id: 'bbq-farmhouse-platter',
    name: 'Farmhouse Mixed BBQ Platter',
    category: 'Live BBQ & Tandoor',
    pricePkr: 4650,
    serving: 'Serves 4–5',
    spiceLevel: 'Medium',
    description:
      'Live charcoal assortment of Malai Boti, Reshmi Seekh Kebabs, Beef Bihari Boti, and Chicken Tikka served with Roghni Naan and tamarind chutney.',
    image: TGS_IMAGES.karahiBbq,
    signature: true,
    availableForTakeaway: true,
  },
  {
    id: 'bbq-malai-boti',
    name: 'Creamy Charcoal Malai Boti',
    category: 'Live BBQ & Tandoor',
    pricePkr: 1580,
    serving: '8 Pieces',
    spiceLevel: 'Mild',
    description:
      'Melt-in-mouth boneless chicken thigh marinated overnight in cream cheese, white pepper, and cardamom, seared over glowing coals.',
    image: TGS_IMAGES.karahiBbq,
    availableForTakeaway: true,
  },
  {
    id: 'bbq-gola-kabab',
    name: 'Sizzling Beef Gola Kabab',
    category: 'Live BBQ & Tandoor',
    pricePkr: 1650,
    serving: '6 Pieces',
    spiceLevel: 'Classic Spice',
    description:
      'Hand-minced beef spiced with roasted coriander seeds and smoked butter, served hot on a cast-iron sizzler.',
    image: TGS_IMAGES.karahiBbq,
    availableForTakeaway: true,
  },
  {
    id: 'cont-herb-steak',
    name: 'Tarragon & Herb Crusted Beef Steak',
    category: 'Continental & Steaks',
    pricePkr: 2950,
    serving: 'Single Platter',
    spiceLevel: 'Mild',
    description:
      'Prime beef tenderloin grilled to order, topped with garden herb butter, creamy tarragon reduction, garlic mash, and charred seasonal vegetables.',
    image: TGS_IMAGES.continentalSteak,
    signature: true,
    availableForTakeaway: true,
  },
  {
    id: 'cont-moroccan-chicken',
    name: 'Moroccan Spice Grilled Chicken',
    category: 'Continental & Steaks',
    pricePkr: 1990,
    serving: 'Single Platter',
    spiceLevel: 'Medium',
    description:
      'Dual chicken fillets brushed with smoky harissa glaze, served over herb pilaf rice with peppercorn sauce.',
    image: TGS_IMAGES.continentalSteak,
    availableForTakeaway: true,
  },
  {
    id: 'cont-alfredo-pasta',
    name: 'Fettuccine Alfredo with Charred Chicken',
    category: 'Continental & Steaks',
    pricePkr: 1750,
    serving: 'Generous Bowl',
    spiceLevel: 'Mild',
    description:
      'Silky parmesan and garlic cream sauce tossed with ribbon pasta, mushrooms, olives, and grilled chicken strips.',
    image: TGS_IMAGES.continentalSteak,
    availableForTakeaway: true,
  },
  {
    id: 'cont-brickoven-pizza',
    name: 'Garden Smokehouse Thin-Crust Pizza',
    category: 'Continental & Steaks',
    pricePkr: 1850,
    serving: '12-Inch',
    spiceLevel: 'Medium',
    description:
      'Wood-fired thin crust topped with smoked tikka chicken, roasted bell peppers, pickled jalapeños, and aged mozzarella.',
    image: TGS_IMAGES.continentalSteak,
    availableForTakeaway: true,
  },
  {
    id: 'asian-chowmein',
    name: 'Wok-Tossed Chicken Chow Mein',
    category: 'Pan Asian & Seafood',
    pricePkr: 1480,
    serving: 'Serves 2',
    spiceLevel: 'Medium',
    description:
      'High-flame wok noodles with shredded chicken, crisp bok choy, cabbage, scallions, and sesame soy glaze.',
    image: TGS_IMAGES.continentalSteak,
    availableForTakeaway: true,
  },
  {
    id: 'asian-finger-fish',
    name: 'Lahori Crumb-Fried Finger Fish',
    category: 'Pan Asian & Seafood',
    pricePkr: 1950,
    serving: '8 Fillets',
    spiceLevel: 'Medium',
    description:
      'Golden panko-crusted river fish fillets marinated with carom seeds and lemon, paired with house tartar and plum dip.',
    image: TGS_IMAGES.continentalSteak,
    signature: true,
    availableForTakeaway: true,
  },
  {
    id: 'asian-sweet-sour',
    name: 'Cashew & Chilli Dry Beef',
    category: 'Pan Asian & Seafood',
    pricePkr: 2150,
    serving: 'With Egg Fried Rice',
    spiceLevel: 'Classic Spice',
    description:
      'Crisp wok-seared beef strips tossed with toasted cashews, dried red chillies, and ginger garlic reduction.',
    image: TGS_IMAGES.continentalSteak,
    availableForTakeaway: true,
  },
  {
    id: 'hitea-buffet-adult',
    name: 'Garden Hi-Tea Buffet Pass (Adult)',
    category: 'Hi-Tea Buffet',
    pricePkr: 2499,
    serving: 'Per Person · 5:00–7:00 PM',
    spiceLevel: 'Medium',
    description:
      'Unlimited 35+ item glasshouse & lawn Hi-Tea buffet featuring live sliders, BBQ skewers, desi favourites, crisp salads, desserts, and botanical mocktails.',
    image: TGS_IMAGES.hiteaBuffet,
    signature: true,
    availableForTakeaway: false,
  },
  {
    id: 'hitea-buffet-child',
    name: 'Garden Hi-Tea Buffet Pass (Kids 4–10 Yrs)',
    category: 'Hi-Tea Buffet',
    pricePkr: 1350,
    serving: 'Per Child · 5:00–7:00 PM',
    spiceLevel: 'Mild',
    description:
      'Full Hi-Tea access for children including mini sliders, crisp nuggets, Alfredo pasta, pastries, and access to the family lawn.',
    image: TGS_IMAGES.hiteaBuffet,
    availableForTakeaway: false,
  },
  {
    id: 'drink-mint-margarita',
    name: 'Nursery Mint & Lime Margarita',
    category: 'Mocktails & Desserts',
    pricePkr: 580,
    serving: 'Chilled Tall Glass',
    spiceLevel: 'Sweet & Botanical',
    description:
      'Crushed garden-grown mint leaves muddled with fresh lime juice, black salt, and sparkling crushed ice.',
    image: TGS_IMAGES.hiteaBuffet,
    availableForTakeaway: true,
  },
  {
    id: 'drink-peach-iced-tea',
    name: 'Orchard Peach Botanical Iced Tea',
    category: 'Mocktails & Desserts',
    pricePkr: 620,
    serving: 'Chilled Carafe',
    spiceLevel: 'Sweet & Botanical',
    description:
      'Slow-brewed Ceylon tea infused with ripe peach nectar, basil blossom, and honey syrup.',
    image: TGS_IMAGES.hiteaBuffet,
    availableForTakeaway: true,
  },
  {
    id: 'dessert-gulab-jamun',
    name: 'Warm Cardamom Gulab Jamun & Rabri',
    category: 'Mocktails & Desserts',
    pricePkr: 790,
    serving: '4 Pieces',
    spiceLevel: 'Sweet & Botanical',
    description:
      'Golden khoya dumplings steeped in rose-cardamom syrup, served alongside chilled pistachio rabri.',
    image: TGS_IMAGES.hiteaBuffet,
    availableForTakeaway: true,
  },
];

export const HITEA_SPREAD_GROUPS: HiTeaSpreadGroup[] = [
  {
    title: 'Savory Starters & Live Sliders',
    timing: '5:00 PM Onwards',
    items: [
      'Charcoal Chicken & Beef Mini Sliders',
      'Crispy Dynamite Prawns & Finger Fish',
      'Chicken Cheese Stuffed Puff Patties',
      'Oven-Baked Margherita & Tikka Pizza Slices',
      'Assorted Club & Cucumber Dill Tea Sandwiches',
    ],
  },
  {
    title: 'Desi & Live BBQ Corner',
    timing: 'Fresh Off The Coals',
    items: [
      'Live Charcoal Chicken Malai Boti',
      'Reshmi Chicken Seekh Kebabs',
      'Lahori Fried Chana Chaat & Dahi Bhallay',
      'Chicken Makhni Handi with Roghni Naan',
      'Mini Kashmiri Mutton Pulao',
    ],
  },
  {
    title: 'Salads, Continental & Pastas',
    timing: 'Glasshouse Counter',
    items: [
      'Creamy Fettuccine Alfredo',
      'Thai Sweet Chilli Chicken Wings',
      'Classic Caesar & Mediterranean Chickpea Salads',
      'Fresh Seasonal Fruit & Chaat Platter',
    ],
  },
  {
    title: 'Pastries, Mithai & Botanical Sips',
    timing: 'Till 7:00 PM',
    items: [
      'Warm Belgian Chocolate Molten Tarts',
      'Lotus Biscoff & Classic Baked Cheesecake Bites',
      'Hot Cardamom Gulab Jamun',
      'Freshly Brewed Kashmiri Chai & Cardamom Tea',
      'Nursery Mint Margarita & Seasonal Cooler',
    ],
  },
];

export const DINING_ZONES: DiningZone[] = [
  {
    id: 'glasshouse',
    name: 'The Glasshouse Pavilion',
    capacity: 'Up to 110 Guests',
    setting: 'Climate-Controlled Botanical Conservatory',
    description:
      'Surrounded by cascading ferns, olive trees, and brass lantern lighting, the glasshouse offers panoramic views of Faizan Nursery Farms while keeping dining cool all year.',
    image: TGS_IMAGES.heroGlasshouse,
    highlights: [
      'Floor-to-ceiling glass overlooking nursery greens',
      'Full air-conditioned family comfort',
      'Signature evening Hi-Tea & candlelit dinners',
    ],
  },
  {
    id: 'lawn-pergola',
    name: 'Garden Lawn & Pergola',
    capacity: 'Up to 220 Guests',
    setting: 'Open-Air Farmhouse Courtyard',
    description:
      'Manicured emerald lawns framed by flowering bougainvillea, fairy-lit timber pergolas, and live charcoal BBQ aroma under the Lahore evening sky.',
    image: TGS_IMAGES.eventCatering,
    highlights: [
      'Open-air seating beneath pergola canopies',
      'Ideal for winter evenings, birthdays & private dinners',
      'Direct access to live BBQ & tandoor theatre',
    ],
  },
  {
    id: 'family-vr',
    name: 'Family Lounge & Kids VR Zone',
    capacity: 'Up to 65 Guests + Play Area',
    setting: 'Indoor Farmhouse Hall & Interactive Play',
    description:
      'Designed so parents can dine in calm while younger guests enjoy dedicated indoor entertainment, interactive VR stations, and safe supervised play.',
    image: TGS_IMAGES.hiteaBuffet,
    highlights: [
      'Dedicated Kids & VR Gaming Zone on premises',
      'Spacious group tables for extended families',
      'Stroller-friendly ground-level layout & ample parking',
    ],
  },
];

export const CATERING_PACKAGES: CateringPackage[] = [
  {
    id: 'cat-botanical-social',
    name: 'Botanical Gathering & Corporate Lunch',
    tier: 'Tier I · Intimate & Executive',
    pricePerHeadPkr: 3200,
    minGuests: 40,
    description:
      'Curated multi-cuisine buffet ideal for corporate luncheons, bridal showers, and milestone birthdays either on our lawns or at your venue.',
    includes: [
      '2 Welcome Mocktails & Seasonal Soup',
      '1 Signature Karahi or Handi + 2 Live BBQ Selections',
      '1 Continental Pasta or Grilled Fillet Entrée',
      'Basmati Pulao, Fresh Salads, Assorted Naan & 2 Desserts',
      'Full Chafing Setup, Bone China Crockery & Uniformed Servers',
    ],
    image: TGS_IMAGES.hiteaBuffet,
  },
  {
    id: 'cat-farmhouse-signature',
    name: 'Farmhouse Signature Mehndi & Dinner',
    tier: 'Tier II · Signature Celebration',
    pricePerHeadPkr: 4450,
    minGuests: 80,
    description:
      'Our most requested outdoor feast combining live tawa, charcoal tandoor theatre, Pan Asian woks, and custom succulent table centerpieces from Faizan Nursery.',
    includes: [
      'Live Charcoal BBQ, Tandoor & Chaat/Gol Gappa Station',
      'Mutton Karahi + Chicken Makhni Handi + Dum Biryani',
      'Pan Asian Stir-Fry & Herb-Grilled Continental Station',
      '4 Artisanal Salads, 3 Warm & Cold Desserts + Kashmiri Chai',
      'Signature Nursery Succulent Table Centerpieces & Dedicated Event Captain',
    ],
    image: TGS_IMAGES.eventCatering,
  },
  {
    id: 'cat-royal-walima',
    name: 'Grand Nursery Walima & Bespoke Estate',
    tier: 'Tier III · Grand Estate & Off-Site',
    pricePerHeadPkr: 5900,
    minGuests: 150,
    description:
      'White-glove culinary production for grand weddings, Walimas, and VIP corporate galas across Lahore with bespoke floral & botanical styling.',
    includes: [
      'Full Live Kitchen Brigade (Mutton Kunna, Whole Roast, Live BBQ)',
      'Continental Steak & Seafood Carving Counter',
      'Bespoke Artisan Dessert Table & Espresso/Kashmiri Chai Bar',
      'VIP Head-Table Plated Service & Acoustic Sound Coordination',
      'Custom Faizan Nursery Botanical Entrance & Pergola Decor Package',
    ],
    image: TGS_IMAGES.heroGlasshouse,
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    author: 'Ayesha & Tariq Mahmood',
    visitType: 'Glasshouse Dinner · DHA EME',
    rating: 5,
    quote:
      'Stepping off Canal Road feels like leaving the city altogether. The Mutton Karahi and Malai Boti came out piping hot inside the glasshouse, and the kids stayed happily busy in the VR zone.',
  },
  {
    id: 'rev-2',
    author: 'Hamza Qureshi',
    visitType: 'Evening Hi-Tea Buffet',
    rating: 5,
    quote:
      'Easily one of the best Hi-Tea spots on this side of Lahore. From 5 to 7 PM everything stays freshly replenished—especially the sliders, finger fish, and Kashmiri chai.',
  },
  {
    id: 'rev-3',
    author: 'Dr. Sana Farooq',
    visitType: 'Outdoor Engagement Catering (140 Guests)',
    rating: 5,
    quote:
      'The Garden Spice team handled our engagement dinner on the pergola lawn flawlessly. Every table had real succulents from their nursery and the live BBQ service never slowed down.',
  },
];
