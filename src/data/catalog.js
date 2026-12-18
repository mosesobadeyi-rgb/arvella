export const BUSINESS_INFO = {
  name: 'Arvella',
  tagline: 'Agricultural Supply & Event Services',
  phone: '+234 800 000 0000',
  whatsappNumber: '2348000000000',
  email: 'enquiries@arvella.com',
  hours: 'Mon – Sat: 8:00 AM – 6:00 PM',
};

export const PRODUCTS = [
  {
    id: 'palm-oil',
    name: 'Palm Oil',
    category: 'Cooking Oils & Essentials',
    tagline: 'Pure, naturally pressed red palm oil with rich aroma and vibrant colour.',
    description:
      'High-quality palm oil for household, commercial, and food preparation needs.',
    longDescription:
      'Rich, naturally processed red palm oil sourced for authentic flavour, vibrant colour, and consistent culinary performance across home kitchens, restaurants, and food-processing operations.',
    availability: 'Available for Individual & Bulk Orders',
    supplyLeadTime: 'Same-day & scheduled wholesale dispatch',
    originNote: 'Carefully sourced & cleanly filtered',
    storageTip: 'Store sealed in a cool, dry place away from direct sunlight.',
    image: '/images/palm-oil.jpg',
    alt: 'Pure red palm oil in glass bottles and ceramic pouring bowl',
    highlights: [
      'Pure, unadulterated red palm oil with rich natural aroma',
      'Cleanly filtered and sealed for long shelf stability',
      'Consistent grade for both everyday cooking and commercial kitchens',
    ],
    culinaryUses: ['Traditional Stews & Soups', 'Commercial Food Prep', 'Retail Bottling'],
    packagingTiers: [
      { tier: 'Household', size: '1L – 5L Bottles', bestFor: 'Everyday home cooking & pantry stock' },
      { tier: 'Retail & Catering', size: '10L – 25L Jerrycans', bestFor: 'Restaurants, caterers & food stalls' },
      { tier: 'Wholesale Bulk', size: '200L+ Drums & Multi-Keg', bestFor: 'Distributors & commercial food processors' },
    ],
    idealFor: ['Households', 'Restaurants & Caterers', 'Food Retailers', 'Wholesale Buyers'],
    testimonials: [
      {
        quote:
          'The palm oil is always rich, clean, and consistent from keg to keg. Our kitchen relies on Arvella every week without a single bad batch.',
        author: 'Chef Funke Adeyemi',
        role: 'Head Caterer, Savour & Spice Kitchen',
        tier: '25L Jerrycans',
        rating: 5,
      },
      {
        quote:
          'Cleanly sealed bottles with authentic aroma and zero sediment. I started with a 5L household order and now buy monthly for my family.',
        author: 'Chidinma Okafor',
        role: 'Household Customer',
        tier: '5L Bottle',
        rating: 5,
      },
    ],
  },
  {
    id: 'fresh-vegetables',
    name: 'Fresh Vegetables',
    category: 'Farm-Fresh Produce',
    tagline: 'Crisp leafy greens, vine tomatoes, and peppers sorted daily for peak freshness.',
    description:
      'Fresh vegetables supplied for everyday cooking and commercial food businesses.',
    longDescription:
      'Crisp, farm-fresh leafy greens, tomatoes, peppers, and seasonal produce harvested and sorted for peak freshness, ready for family meals, market stalls, and high-volume catering.',
    availability: 'Fresh Supply Available',
    supplyLeadTime: 'Daily harvest & morning delivery',
    originNote: 'Morning-harvested & hand-sorted',
    storageTip: 'Keep ventilated and refrigerated promptly after delivery for maximum crispness.',
    image: '/images/fresh-vegetables.jpg',
    alt: 'Assortment of fresh leafy greens, tomatoes, and peppers in a woven basket',
    highlights: [
      'Sorted daily for freshness, firmness, and minimal waste',
      'Seasonal mix of leafy greens, tomatoes, peppers, and aromatics',
      'Hygienic crate handling from farm to kitchen or storefront',
    ],
    culinaryUses: ['Daily Home Meals', 'Event & Banquet Catering', 'Fresh Market Retail'],
    packagingTiers: [
      { tier: 'Household', size: 'Mixed Produce Basket', bestFor: 'Weekly family meal preparation' },
      { tier: 'Retail & Catering', size: 'Sorted Crates & Baskets', bestFor: 'Market traders, hotels & caterers' },
      { tier: 'Wholesale Bulk', size: 'Scheduled Bulk Crates', bestFor: 'High-volume restaurants & institutions' },
    ],
    idealFor: ['Households', 'Market Traders', 'Hotels & Caterers', 'Restaurants'],
    testimonials: [
      {
        quote:
          'Our morning vegetable crates arrive crisp, sorted, and ready for prep. Waste dropped noticeably once we switched our restaurant supply to Arvella.',
        author: 'Tunde Bakare',
        role: 'Procurement Lead, Bistro Verde',
        tier: 'Sorted Crates',
        rating: 5,
      },
      {
        quote:
          'Every mixed produce basket feels handpicked—firm tomatoes, vibrant peppers, and fresh leafy greens that stay crisp all week.',
        author: 'Ngozi Eze',
        role: 'Household Customer',
        tier: 'Mixed Produce Basket',
        rating: 5,
      },
    ],
  },
  {
    id: 'yellow-garri',
    name: 'Yellow Garri',
    category: 'Processed Cassava Staples',
    tagline: 'Golden, evenly roasted cassava grains infused with pure palm oil.',
    description:
      'Yellow garri suitable for different household and commercial food needs.',
    longDescription:
      'Crisp, aromatic yellow garri roasted to an even golden finish with palm oil, offering clean grains, balanced dryness, and dependable taste for soaking, eba, and commercial food service.',
    availability: 'Available for Individual & Bulk Orders',
    supplyLeadTime: 'Ready for immediate pickup or bulk dispatch',
    originNote: 'Cleanly sieved & evenly toasted',
    storageTip: 'Keep in an airtight container or dry sack off the floor to preserve crispness.',
    image: '/images/yellow-garri.jpg',
    alt: 'Golden yellow garri in a handcrafted wooden bowl beside a burlap sack',
    highlights: [
      'Evenly roasted golden grains with authentic palm-oil richness',
      'Low moisture, stone-free, and cleanly sieved',
      'Packs cleanly for retail shelves and bulk food prep',
    ],
    culinaryUses: ['Smooth Eba & Swallows', 'Chilled Soaking Garri', 'Canteen & Event Service'],
    packagingTiers: [
      { tier: 'Household', size: '2kg – 10kg Sealed Packs', bestFor: 'Home kitchens & family staples' },
      { tier: 'Retail & Catering', size: '25kg & 50kg Woven Sacks', bestFor: 'Food retailers, caterers & canteens' },
      { tier: 'Wholesale Bulk', size: 'Multi-Bag Pallet Lots', bestFor: 'Regional distributors & bulk buyers' },
    ],
    idealFor: ['Households', 'Food Retailers', 'Caterers & Canteens', 'Wholesalers'],
    testimonials: [
      {
        quote:
          'Stone-free, golden, and evenly roasted—our canteen customers notice the difference immediately. The 50kg sacks always arrive neatly sealed.',
        author: 'Amina Suleiman',
        role: 'Owner, Heritage Canteen & Grill',
        tier: '50kg Woven Sacks',
        rating: 5,
      },
      {
        quote:
          'Crisp enough for soaking and smooth for eba. It has become our go-to staple for family orders.',
        author: 'Segun Ogunleye',
        role: 'Household Customer',
        tier: '10kg Sealed Pack',
        rating: 5,
      },
    ],
  },
  {
    id: 'white-garri',
    name: 'White Garri',
    category: 'Processed Cassava Staples',
    tagline: 'Crisp, bright white cassava grains with fine, stone-free granulation.',
    description:
      'Quality white garri available for customers and bulk supply.',
    longDescription:
      'Clean, crisp white garri milled and toasted for a light texture, mild tangy profile, and smooth consistency—ideal for everyday household consumption, retail packaging, and bulk distribution.',
    availability: 'Available for Individual & Bulk Orders',
    supplyLeadTime: 'Ready for immediate pickup or bulk dispatch',
    originNote: 'Stone-free & moisture-balanced',
    storageTip: 'Store in a cool, dry pantry inside a tightly sealed bag or food-grade bin.',
    image: '/images/white-garri.jpg',
    alt: 'Crisp white garri in a ceramic bowl alongside a woven jute sack',
    highlights: [
      'Bright, clean white grains free of chaff and impurities',
      'Fine, consistent granulation with crisp crunch',
      'Long-lasting dry storage in sealed bags and sacks',
    ],
    culinaryUses: ['Crisp Soaking & Snacks', 'Light Eba Preparation', 'Supermarket Shelf Packs'],
    packagingTiers: [
      { tier: 'Household', size: '2kg – 10kg Sealed Packs', bestFor: 'Daily family use & pantry storage' },
      { tier: 'Retail & Catering', size: '25kg & 50kg Woven Sacks', bestFor: 'Supermarkets, traders & restaurants' },
      { tier: 'Wholesale Bulk', size: 'Multi-Bag Wholesale Supply', bestFor: 'Bulk distributors & institutions' },
    ],
    idealFor: ['Households', 'Supermarkets & Traders', 'Restaurants', 'Bulk Distributors'],
    testimonials: [
      {
        quote:
          'Bright, clean grains with zero chaff. Our supermarket customers ask for Arvella white garri by name because of how consistent the packs are.',
        author: 'Bola Adesina',
        role: 'Store Manager, FreshMart Express',
        tier: '25kg & 50kg Sacks',
        rating: 5,
      },
      {
        quote:
          'Very crisp and properly dried—it stays fresh in the pantry for months without losing its crunch.',
        author: 'Kemi Balogun',
        role: 'Household Customer',
        tier: '5kg Sealed Pack',
        rating: 5,
      },
    ],
  },
  {
    id: 'yams',
    name: 'Yams',
    category: 'Root & Tuber Staples',
    tagline: 'Firm, mature whole yam tubers selected for dense flesh and clean skin.',
    description:
      'Quality yams supplied to households, retailers, and bulk buyers.',
    longDescription:
      'Firm, mature, freshly harvested yam tubers selected for dense flesh, clean skin, and reliable cooking quality—whether boiled, pounded, roasted, or stocked for commercial resale.',
    availability: 'Available for Retail & Bulk Supply',
    supplyLeadTime: 'Same-day & scheduled bulk crate dispatch',
    originNote: 'Mature, hand-selected tubers',
    storageTip: 'Store in a cool, shaded, well-ventilated rack away from moisture.',
    image: '/images/yams.jpg',
    alt: 'Freshly harvested whole yam tubers stacked in a wooden crate',
    highlights: [
      'Hand-selected mature tubers with firm, wholesome flesh',
      'Carefully handled to prevent bruising during transit',
      'Consistent sizing options for household or commercial buyers',
    ],
    culinaryUses: ['Pounded Yam & Boiled Dishes', 'Roasted & Fried Yam', 'Event & Banquet Menus'],
    packagingTiers: [
      { tier: 'Household', size: 'Single Tubers & 5-Tuber Bundles', bestFor: 'Home kitchens & weekend cooking' },
      { tier: 'Retail & Catering', size: 'Half & Full Wooden Crates', bestFor: 'Market retailers & event caterers' },
      { tier: 'Wholesale Bulk', size: 'Bulk Tonnage Lots', bestFor: 'Commercial distributors & food halls' },
    ],
    idealFor: ['Households', 'Event Caterers', 'Market Retailers', 'Bulk Buyers'],
    testimonials: [
      {
        quote:
          'Every crate of yams we ordered for our weekend wedding banquets had firm, wholesome tubers—zero spoilage and smooth pounded yam.',
        author: 'Ibrahim Danjuma',
        role: 'Operations Director, Royal Crest Catering',
        tier: 'Full Wooden Crates',
        rating: 5,
      },
      {
        quote:
          'Clean skin, dense flesh, and great size consistency. Ordering a 5-tuber bundle saves me the stress of market haggling.',
        author: 'Damilola Fashola',
        role: 'Household Customer',
        tier: '5-Tuber Bundle',
        rating: 5,
      },
    ],
  },
];

export const SERVICES = [
  {
    id: 'event-planning',
    name: 'Event Planning',
    description:
      'Help customers plan and coordinate their occasions, from preparation to execution.',
    audience: 'Weddings, corporate gatherings & private celebrations',
    image: '/images/event-planning.jpg',
    alt: 'Elegantly coordinated event reception tables with linens and floral centerpieces',
  },
  {
    id: 'interior-decoration',
    name: 'Interior Decoration',
    description:
      'Create beautiful and well-arranged spaces for events, homes, and other environments.',
    audience: 'Event venues, residential homes & commercial spaces',
    image: '/images/interior-decoration.jpg',
    alt: 'Tastefully styled modern interior lounge with warm earth tones and botanicals',
  },
  {
    id: 'catering-services',
    name: 'Catering Services',
    description:
      'Provide food and catering services for different occasions and gatherings.',
    audience: 'Celebrations, corporate events & group gatherings',
    image: '/images/catering-services.jpg',
    alt: 'Refined catering buffet spread with serving platters and glassware',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Quality Products',
    description:
      'Carefully selected palm oil, fresh vegetables, garri, and yams that meet customer expectations.',
    icon: 'CheckCircle2',
  },
  {
    title: 'Reliable Supply',
    description:
      'Dependable service keeping household kitchens, retail stalls, and food businesses stocked on time.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Flexible Orders',
    description:
      'Support for both small individual orders and tailored bulk quotations for commercial buyers.',
    icon: 'PackageCheck',
  },
  {
    title: 'Customer Focus',
    description:
      'Clear communication and responsive support from first enquiry to fulfilment.',
    icon: 'HeartHandshake',
  },
  {
    title: 'Multiple Services',
    description:
      'Agricultural food supply alongside event planning, interior decoration, and catering under one roof.',
    icon: 'Layers',
  },
];
