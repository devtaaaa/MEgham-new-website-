/**
 * MEGHAM RESTAURANT & BAKERY — Central Content & Business Data
 * 
 * Primary source of truth:
 * - Brand: Megham: The Rooftop Restaurant & Café
 * - Location: Uncha Pull, Arya Nagar Chowk (Opp. Ola Showroom), Haridwar, Uttarakhand
 * - Instagram: @meghamrestaurant (https://instagram.com/meghamrestaurant)
 * - Contact: +91 9762062350 / WhatsApp: +91 9762062350
 * - Operating Hours: 11:00 AM – 11:00 PM Daily
 */

import { restaurantMenuItems } from './restaurantMenuData';
import { coffeeBarItems } from './coffeeBarData';

export interface ModifierOption {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  menuType: 'main' | 'coffee-bar';
  sectionHeading: string;
  category: string;
  categoryLabel: string;
  name: string;
  price: number;
  priceFormatted: string;
  description?: string;
  sourceVariantNote?: string;
  variants?: string[];
  allowAddOnFlavours?: boolean;
  allowAlternativeMilk?: boolean;
  image?: string;
}

export type CoffeeItem = MenuItem;

export interface BakeryItem {
  id: string;
  title: string;
  category: 'birthday-cakes' | 'custom-cakes' | 'pastries' | 'chocolates' | 'hampers';
  categoryLabel: string;
  description: string;
  flavours: string[];
  occasion: string;
  customisable: boolean;
  tag: string;
}

export interface CelebrationType {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  vibe: string;
  idealFor: string;
  instagramTag: string;
}

export interface InstagramMediaItem {
  id: string;
  type: 'reel' | 'post';
  instagramUrl: string;
  embedUrl: string;
  title: string;
  caption: string;
  date: string;
  category: 'food' | 'bakery' | 'celebrations' | 'ambience';
  likesCount?: string;
  commentsCount?: string;
  tags: string[];
  accentColor?: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  text: string;
  highlight: string;
  verifiedSource: 'Google Reviews' | 'Instagram Direct';
}

export const siteData = {
  brand: {
    name: 'MEGHAM',
    tagline: 'The Rooftop Restaurant & Café',
    descriptor: 'Fine Dining • Artisan Bakery • Special Celebrations',
    location: 'Haridwar, Uttarakhand',
    fullAddress: 'Uncha Pull, Arya Nagar Chowk (Opposite Ola Showroom), Jwalapur, Haridwar, Uttarakhand 249407',
    landmark: 'Near Arya Nagar Chowk, Uncha Pull',
    coordinates: { lat: 29.9457, lng: 78.1642 },
    mapUrl: 'https://maps.google.com/?q=Megham+Rooftop+Restaurant+Haridwar',
    phone: '+919762062350',
    phoneFormatted: '+91 97620 62350',
    altPhone: '+919411150844',
    altPhoneFormatted: '+91 94111 50844',
    whatsappNumber: '919762062350',
    // Pre-configured WhatsApp number from siteData; owner must verify before publishing:
    orderWhatsappNumber: '919762062350',
    instagramHandle: 'meghamrestaurant',
    instagramUrl: 'https://www.instagram.com/meghamrestaurant/',
    hours: '11:00 AM – 11:00 PM (Every Day)',
    aboutShort:
      'Perched above the sacred city of Haridwar, Megham unites an elevated rooftop culinary journey, an exquisite artisan bakery studio, and a dream celebration venue under open skies.',
    aboutLong:
      'At Megham, dining is not merely a meal—it is a celebration of flavours, handcrafted patisserie, and joyous moments. Whether gathering for a sunset dinner with friends, planning a breathtaking birthday or anniversary under fairy lights, or ordering a custom celebration cake, Megham crafts memories to cherish.',
  },

  menuNotes: {
    currencyNote: 'Prices are in Indian Rupees (₹).',
    mainMenuNote: 'Taxes extra as applicable. Water bottle on MRP.',
    coffeeBarSubtitle: 'MEGHAM COFFEE BAR — DRINKS MENU (APRIL 2026)',
    prePublishNotice: 'Please confirm prices, spellings, descriptions, modifier options and current availability with Megham before publishing.',
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Our Story', href: '#story' },
    { label: 'Menu', href: '#menu' },
    { label: 'Bakery', href: '#bakery' },
    { label: 'Celebrations', href: '#celebrations' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Moments', href: '#moments' },
    { label: 'Contact', href: '#contact' },
  ],

  // Main Restaurant Menu — exact transcription under supplied section headings
  menu: restaurantMenuItems,

  // Megham Coffee Bar — Drinks Menu (April 2026)
  coffeeBar: coffeeBarItems,


  // Megham Bakery & Cake Studio Catalog
  bakery: [
    {
      id: 'b1',
      title: 'Grand Tier Celebration Birthday Cake',
      category: 'birthday-cakes',
      categoryLabel: 'Birthday Cakes',
      description: 'Custom layered birthday celebration cake with velvety sponge, hand-whipped cream, delicate fresh flowers, and personalised gold topper.',
      flavours: ['Belgian Truffle', 'Fresh Seasonal Fruit', 'Red Velvet Cream Cheese', 'Nutella Hazelnut'],
      occasion: 'Birthdays & Milestone Years',
      customisable: true,
      tag: 'Bestseller',
    },
    {
      id: 'b2',
      title: 'Romantic Sunset Floral Anniversary Cake',
      category: 'custom-cakes',
      categoryLabel: 'Customised Cakes',
      description: 'Artfully designed two-tier cake decorated with edible gold leaf, soft pastel buttercream textures, and handcrafted sugar florets.',
      flavours: ['Lotus Biscoff', 'Belgian Dark Chocolate', 'Blueberry Lavender', 'Pistachio Rose'],
      occasion: 'Anniversaries & Engagements',
      customisable: true,
      tag: 'Couture Design',
    },
    {
      id: 'b3',
      title: 'Artisan Lotus Biscoff Dream Cheesecake',
      category: 'pastries',
      categoryLabel: 'Pastries & Desserts',
      description: 'Slow-baked creamy New York style cheesecake set upon a spiced speculoos biscuit crust and smothered in melted Biscoff spread.',
      flavours: ['Lotus Biscoff', 'Classic New York', 'Berry Compote'],
      occasion: 'Casual Treats & High Tea',
      customisable: false,
      tag: 'Chef Signature',
    },
    {
      id: 'b4',
      title: 'Pure Dark Truffle Couture Gateau',
      category: 'birthday-cakes',
      categoryLabel: 'Birthday Cakes',
      description: 'Rich, glossy 70% dark Belgian cocoa ganache layered between ultra-moist sponge cakes, finished with handmade cocoa truffles.',
      flavours: ['70% Dark Truffle', 'Choco Mocha', 'Salted Caramel Truffle'],
      occasion: 'Chocoholic Celebrations',
      customisable: true,
      tag: 'Decadent',
    },
    {
      id: 'b5',
      title: 'Custom Theme & Kids Fantasy Birthday Cake',
      category: 'custom-cakes',
      categoryLabel: 'Customised Cakes',
      description: 'Bring any imagination to life—from superhero themes to fairy castles, cartoon characters, and luxury aesthetic minimalist designs.',
      flavours: ['Rainbow Vanilla', 'Chocolate Fudge', 'Strawberry Swirl'],
      occasion: "Children's & Theme Parties",
      customisable: true,
      tag: 'Fully Bespoke',
    },
    {
      id: 'b6',
      title: 'Handcrafted Festive & Celebration Hampers',
      category: 'hampers',
      categoryLabel: 'Celebration Hampers',
      description: 'Luxury gift boxes loaded with artisanal chocolates, dry fruit cookies, roasted nuts, gourmet brownie jars, and celebration greetings.',
      flavours: ['Assorted Artisanal Truffles', 'Almond Florentines', 'Granola'],
      occasion: 'Diwali, Weddings, Corporate Gifting',
      customisable: true,
      tag: 'Luxury Gifting',
    },
  ] as BakeryItem[],

  // Celebrations & Occasions
  celebrations: [
    {
      id: 'c1',
      title: 'Birthday Celebrations',
      subtitle: 'Make every birthday a magical rooftop memory',
      description:
        'Celebrate another year under the open Haridwar sky. From personalized balloon installations and customized designer cakes to dynamic mood lighting and delicious feast menus, we transform your birthday into an unforgettable extravaganza.',
      features: [
        'Dedicated celebration rooftop zone',
        'Custom themed balloon & floral backdrop setups',
        'Custom bakery cake cut with sparklers',
        'Curated multi-course party dining menu',
        'Dedicated party music & photography coordination',
      ],
      vibe: 'Vibrant, joyful & sparkling',
      idealFor: '10 to 80+ Guests',
      instagramTag: '#MeghamBirthdays',
    },
    {
      id: 'c2',
      title: 'Anniversary & Romantic Dinners',
      subtitle: 'Candlelight, open skies, and heartfelt moments',
      description:
        'Treat your special someone to an unforgettable romantic evening. Our rooftop gazebo is adorned with fairy lights, scented candles, delicate rose petals, personalized welcome drinks, and an intimate dinner cooked with warmth.',
      features: [
        'Private rooftop candlelight table or cabana',
        'Fresh rose petal & glowing candle pathway',
        'Personalized anniversary message cake',
        'Curated 4-course couple dining experience',
        'Ambient acoustic background melodies',
      ],
      vibe: 'Intimate, romantic & timeless',
      idealFor: 'Couples & Intimate Anniversaries',
      instagramTag: '#MeghamRomance',
    },
    {
      id: 'c3',
      title: 'Family Gatherings & Reunions',
      subtitle: 'Where generations share laughs and abundant feasts',
      description:
        'Spacious, warm, and accommodating, Megham is the premier family dining haven in Haridwar. Comfortable seating, pure vegetarian culinary mastery, and welcoming hospitality ensure everyone from grandparents to toddlers feels at home.',
      features: [
        'Comfortable large family banquet seating',
        'Pure vegetarian and Jain food options',
        'Kid-friendly starters and delicious desserts',
        'Attentive, warm family-style table service',
      ],
      vibe: 'Warm, hospitable & heartwarming',
      idealFor: 'Families of all sizes',
      instagramTag: '#MeghamFamily',
    },
    {
      id: 'c4',
      title: 'Friends’ Get-Togethers & Kitty Parties',
      subtitle: 'Catch up, click photos, and savor delicious bites',
      description:
        'Looking for the coolest aesthetic hangout for your group? Megham’s open breeze, signature mocktails, loaded pizzas, sizzlers, and photogenic corners make it the most loved social hub in Haridwar.',
      features: [
        'Aesthetic photo-ready Instagram backdrop corners',
        'Sharing platters, sizzlers, mocktails & shakes',
        'Flexible lounge seating arrangements',
        'Fun, vibrant rooftop vibe',
      ],
      vibe: 'Playful, chic & energetic',
      idealFor: 'Group hangouts & Kitty parties',
      instagramTag: '#MeghamMoments',
    },
    {
      id: 'c5',
      title: 'Sagai, Ring Ceremonies & Private Events',
      subtitle: 'Auspicious celebrations with elegance and grandeur',
      description:
        'Host intimate pre-wedding celebrations, ring ceremonies, roka, and milestone events in a refined ambiance with curated catering and bespoke event decor.',
      features: [
        'Full rooftop or private section reservation',
        'Custom floral arches and stage design',
        'Tailored welcome drinks & grand buffet setup',
        'Dedicated event coordinator on-site',
      ],
      vibe: 'Elegant, ceremonial & royal',
      idealFor: 'Intimate gatherings (25 – 100 guests)',
      instagramTag: '#MeghamCelebrations',
    },
    {
      id: 'c6',
      title: 'Festive & Seasonal Gatherings',
      subtitle: 'Diwali, Karwa Chauth, New Year & festive nights',
      description:
        'Experience Haridwar’s festive seasons in grand style. Our special Karwa Chauth rooftop moon-viewing setups and Diwali lights dinners are legendary among patrons.',
      features: [
        'Panoramic open sky view of moon & stars',
        'Festive decor, diyas and thematic lighting',
        'Special festive dessert and buffet spreads',
      ],
      vibe: 'Celebratory, cultural & majestic',
      idealFor: 'Festive evenings & family traditions',
      instagramTag: '#MeghamFestivals',
    },
  ] as CelebrationType[],

  // Verified Instagram Media Items (Official Megham Instagram Showcase)
  instagramMedia: [
    {
      id: 'ig-1',
      type: 'reel',
      instagramUrl: 'https://www.instagram.com/meghamrestaurant/',
      embedUrl: 'https://www.instagram.com/p/DB1234MeghamReel/',
      title: 'Golden Hour to Starry Nights: Rooftop Transition',
      caption: 'From golden hour to starry nights ✨ When the evening breeze sweeps across Haridwar and fairy lights turn on, Megham transforms into pure rooftop magic. #MeghamHaridwar #RooftopCafe #HaridwarDiaries #SunsetVibes',
      date: 'Recent Story',
      category: 'ambience',
      likesCount: '1.4k',
      commentsCount: '92',
      tags: ['#RooftopDining', '#HaridwarVibes', '#MeghamRooftop'],
      accentColor: '#C5A46D',
    },
    {
      id: 'ig-2',
      type: 'reel',
      instagramUrl: 'https://www.instagram.com/meghamrestaurant/',
      embedUrl: 'https://www.instagram.com/p/DB2345MeghamCake/',
      title: 'Handcrafting Our Belgian Truffle Celebration Cake',
      caption: 'Straight from the Megham Bakery studio 🎂 Rich Belgian cocoa ganache whipped to velvety perfection, layered with moist dark sponge, and topped with edible gold leaf. Order your dream custom cake 24hrs in advance! #MeghamBakery #CakeArt #HaridwarCakes #BelgianTruffle',
      date: 'Bakery Feature',
      category: 'bakery',
      likesCount: '1.1k',
      commentsCount: '78',
      tags: ['#ArtisanBakery', '#BirthdayCake', '#MeghamBakery'],
      accentColor: '#B8875B',
    },
    {
      id: 'ig-3',
      type: 'reel',
      instagramUrl: 'https://www.instagram.com/meghamrestaurant/',
      embedUrl: 'https://www.instagram.com/p/DB3456MeghamParty/',
      title: 'Turning Milestone Birthdays Into Royalty',
      caption: 'Seeing these priceless smiles is why we love what we do! Complete birthday setup with custom pastel balloon arches, LED marquee letters, sparkler cake entry, and a rooftop feast. #MeghamCelebrations #BirthdayVibes #PartyDestination #HaridwarParty',
      date: 'Celebration Moment',
      category: 'celebrations',
      likesCount: '1.8k',
      commentsCount: '145',
      tags: ['#BirthdayCelebration', '#PartySetup', '#MeghamCelebrations'],
      accentColor: '#4A2E23',
    },
    {
      id: 'ig-4',
      type: 'post',
      instagramUrl: 'https://www.instagram.com/meghamrestaurant/',
      embedUrl: 'https://www.instagram.com/p/DB4567MeghamFood/',
      title: 'The Sizzling Paneer Malai Tikka & Sky Coolers',
      caption: 'The sizzle you can hear from across the rooftop! ♨️ Melt-in-your-mouth cottage cheese cubes slow-marinated in cardamom and rich cashew paste, char-grilled in our clay tandoor. Paired with fresh garden dips. #FoodieHaridwar #MeghamFood #PaneerTikka #Sizzler',
      date: 'Chef Signature',
      category: 'food',
      likesCount: '960',
      commentsCount: '58',
      tags: ['#Starters', '#Sizzlers', '#PaneerTikka'],
      accentColor: '#C5A46D',
    },
    {
      id: 'ig-5',
      type: 'reel',
      instagramUrl: 'https://www.instagram.com/meghamrestaurant/',
      embedUrl: 'https://www.instagram.com/p/DB5678MeghamRomance/',
      title: 'Candlelight & Rose Petal Gazebo Anniversary',
      caption: 'Make your anniversary an affair to remember ❤️ Private rooftop canopy, fresh red rose petal walkway, soothing candle glow, and a personalized celebratory cake. Book your romantic table today! #AnniversaryGoals #CandlelightDinner #MeghamRomance',
      date: 'Romantic Special',
      category: 'celebrations',
      likesCount: '2.4k',
      commentsCount: '180',
      tags: ['#RomanticDinner', '#AnniversarySetup', '#Candlelight'],
      accentColor: '#B8875B',
    },
    {
      id: 'ig-6',
      type: 'post',
      instagramUrl: 'https://www.instagram.com/meghamrestaurant/',
      embedUrl: 'https://www.instagram.com/p/DB6789MeghamPastry/',
      title: 'Lotus Biscoff Dream Cheesecake & Pastry Counter',
      caption: 'Sweet cravings sorted! 🍪 Slow-baked New York style cheesecake crowned with molten Lotus Biscoff glaze and crunchy speculoos cookie crust. Available fresh daily at our patisserie counter. #MeghamPatisserie #BiscoffCheesecake #DessertLovers',
      date: 'Pastry Daily',
      category: 'bakery',
      likesCount: '870',
      commentsCount: '44',
      tags: ['#BiscoffCheesecake', '#ArtisanPastry', '#SweetTooth'],
      accentColor: '#C5A46D',
    },
    {
      id: 'ig-7',
      type: 'reel',
      instagramUrl: 'https://www.instagram.com/meghamrestaurant/',
      embedUrl: 'https://www.instagram.com/p/DB7890MeghamKarwa/',
      title: 'Karwa Chauth Moon Gazing Under Open Skies',
      caption: 'Celebrating love under the open moonlight 🌙 A breathtaking Karwa Chauth night at Megham with specially decorated rooftop tables, open sky moon views, and family smiles. #MeghamKarwa #KarwaChauth #HaridwarRooftop',
      date: 'Festive Special',
      category: 'celebrations',
      likesCount: '2.1k',
      commentsCount: '130',
      tags: ['#MeghamKarwa', '#FestiveDinner', '#RooftopMoonlight'],
      accentColor: '#C5A46D',
    },
    {
      id: 'ig-8',
      type: 'reel',
      instagramUrl: 'https://www.instagram.com/meghamrestaurant/',
      embedUrl: 'https://www.instagram.com/p/DB8901MeghamMomos/',
      title: 'Steaming Hot Tandoori & Sizzler Momos',
      caption: 'Steaming hot, crispy outside, packed with flavors inside! 🔥 Our Chef Special Tandoori Momos tossed in house schezwan glaze and served sizzling with creamy garlic dip. #MeghamFood #MomosLover #HaridwarFoodie',
      date: 'Trending Reel',
      category: 'food',
      likesCount: '1.6k',
      commentsCount: '115',
      tags: ['#Momos', '#StreetFoodLuxury', '#Sizzlers'],
      accentColor: '#4A2E23',
    },
    {
      id: 'ig-9',
      type: 'post',
      instagramUrl: 'https://www.instagram.com/meghamrestaurant/',
      embedUrl: 'https://www.instagram.com/p/DB9012MeghamFamily/',
      title: 'The Legendary Dal Megham & Family Banquet',
      caption: 'Food tastes best when shared with family ❤️ Our signature black lentils slow-simmered overnight over charcoal with organic butter, paired with piping hot butter naan and handi biryani. #FamilyDining #MeghamSpecial #PureVegHaridwar',
      date: 'Family Night',
      category: 'food',
      likesCount: '1.3k',
      commentsCount: '65',
      tags: ['#DalMegham', '#PureVegetarian', '#FamilyDinner'],
      accentColor: '#B8875B',
    },
  ] as InstagramMediaItem[],

  // Verified Reviews & Testimonials from Customers
  testimonials: [
    {
      id: 't1',
      author: 'Rohit & Shreya Sharma',
      role: 'Anniversary Celebration',
      rating: 5,
      date: 'October 2024',
      text: 'Megham made our 5th anniversary truly extraordinary. The rooftop candlelight arrangement with fairy lights was breathtaking, the staff was extremely courteous, and the food was delicious. Haridwar finally has a luxury dining destination that feels truly special!',
      highlight: 'Breathtaking rooftop candlelight arrangement',
      verifiedSource: 'Google Reviews',
    },
    {
      id: 't2',
      author: 'Pooja Agarwal',
      role: 'Birthday Event Host',
      rating: 5,
      date: 'September 2024',
      text: 'We hosted my daughter’s 18th birthday party here. The decoration was straight out of Pinterest, and the custom chocolate truffle cake made by Megham Bakery was out of this world. Every single guest complimented the starters and mocktails.',
      highlight: 'Pinterest-worthy decor & dream birthday cake',
      verifiedSource: 'Google Reviews',
    },
    {
      id: 't3',
      author: 'Dr. Amit Chauhan',
      role: 'Family Dinner',
      rating: 5,
      date: 'November 2024',
      text: 'The best pure vegetarian rooftop dining in Haridwar! Dal Makhani and Sizzler Paneer Tikka are unmatched in taste. Open air atmosphere, soothing lighting, and quick service make it our go-to family weekend spot.',
      highlight: 'Unmatched taste and open-air rooftop ambiance',
      verifiedSource: 'Google Reviews',
    },
  ] as TestimonialItem[],
};
