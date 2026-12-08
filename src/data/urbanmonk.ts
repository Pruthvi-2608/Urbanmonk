export const SITE = {
  name: 'Urban Monk',
  fullTitle: 'Urban Monk — Highest Cafe & Glass Cabins, Manali',
  tagline: 'Infinite Stillness Above the Clouds',
  subTagline: 'A glass-walled mountain cafe & private stargazing cabins tucked into the deodar ridge of Nasogi, Manali.',
  description:
    'Perched atop Nasogi near Hadimba Devi Temple, Urban Monk pairs Manali’s highest glass cafe & lounge with private stargazing glass cabins and heated jacuzzi suites.',
  phoneDisplay: '+91 82199 85121',
  phoneHref: 'tel:+918219985121',
  whatsappNumber: '918219985121',
  secondaryPhone: '+91 76963 92500',
  address: 'Near DPS School, Nasogi, Dhungri Village, Manali, Himachal Pradesh 175131',
  shortAddress: 'Nasogi Ridge · 1.3 km from Hadimba Temple · Manali',
  hours: '8:00 AM — 10:00 PM (Daily)',
  checkInOut: 'Check-in 2:00 PM · Check-out 11:00 AM',
  coordinates: { lat: 32.2424558, lng: 77.1755358 },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Urban%20Monk%20-%20Highest%20Cafe%20%26%20Glass%20Cabins%2C%20Manali&query_place_id=ChIJbfuOzA2HBDkRftvCEiK3-bE',
  instagramCafe: 'https://www.instagram.com/urbanmonkcafemanali/',
  instagramCabins: 'https://www.instagram.com/glasscabinsmanali/',
  ratingGoogle: '4.7',
  reviewsCountGoogle: 498,
  ratingMMT: '4.8',
  award: 'Finalist — Unique Stay of the Year 2026',
  altitudeLabel: 'Nasogi Ridge · Above Old Manali',
};

export interface RitualMoment {
  id: string;
  time: string;
  verb: string;
  headline: string;
  mood: string;
  pairing: string;
  description: string;
  image: string;
  sketch: 'tea' | 'window' | 'bonfire' | 'stars';
}

export const RITUAL_MOMENTS: RitualMoment[] = [
  {
    id: 'dawn',
    time: '08:30 AM',
    verb: 'Breathe',
    headline: 'Morning Mist & Warm Parathas',
    mood: 'Crisp cedar air drifting through orchard pines',
    pairing: "Monk's Med Herbal Brew & Stuffed Aloo Paratha",
    description:
      'Wake under a clear sky-roof as sunbeams climb the snow peaks. Step onto the timber balcony or settle by the tall cafe glass with freshly brewed Himalayan tea.',
    image: '/images/cafe/gmap-06.jpg',
    sketch: 'tea',
  },
  {
    id: 'noon',
    time: '01:30 PM',
    verb: 'Pause',
    headline: 'Sunlight Through Timber & Glass',
    mood: 'Unrushed conversations above the valley floor',
    pairing: 'Veg Thai Spring Rolls & Iced Cappuccino',
    description:
      'Far above Manali’s crowded Mall Road, our glass lounge frames unobstructed Dhauladhar snowlines and Tibetan prayer flags swaying over the orchard.',
    image: '/images/cafe/gmap-08.jpg',
    sketch: 'window',
  },
  {
    id: 'dusk',
    time: '06:45 PM',
    verb: 'Unwind',
    headline: 'Amber Lanterns & Wood-Fired Warmth',
    mood: 'Blue-hour glow over the pine ridge',
    pairing: 'Artisanal Pizza, Alfredo Penne & Red Wine',
    description:
      'As twilight paints the ridge cobalt blue, string lights flicker alive across the lawn, the indoor bukhari warms the room, and acoustic melodies take over.',
    image: '/images/cafe/gmap-11.jpg',
    sketch: 'bonfire',
  },
  {
    id: 'night',
    time: '10:15 PM',
    verb: 'Stargaze',
    headline: 'Private Jacuzzi Under the Milky Way',
    mood: 'Steaming water, cedar walls, silent peaks',
    pairing: 'Sizzling Brownie & In-Cabin Dining',
    description:
      'Slide into your private heated jacuzzi inside a cedar-framed glass cabin. Look straight up through the glass ceiling at Manali’s crystal-clear mountain night sky.',
    image: '/images/cafe/gmap-03.jpg',
    sketch: 'stars',
  },
];

export interface SpaceItem {
  id: string;
  name: string;
  subtitle: string;
  tag: string;
  capacity: string;
  priceHint: string;
  image: string;
  gallery: string[];
  description: string;
  highlights: string[];
}

export const SPACES: SpaceItem[] = [
  {
    id: 'jacuzzi-cabin',
    name: 'The Jacuzzi Glass Cabin',
    subtitle: 'Stargazing glass roof, cedar beams & private heated jacuzzi.',
    tag: 'Signature Stay',
    capacity: '2 Adults · 1 King Bed',
    priceHint: 'Romantic Mountain Retreat',
    image: '/images/cafe/gmap-03.jpg',
    gallery: ['/images/cafe/gmap-03.jpg', '/images/cafe/gmap-05.jpg', '/images/cabins/rev-04.jpg'],
    description:
      'Our newest cedar-and-glass sanctuary crafted for couples and slow travelers. Soak in a private round jacuzzi framed by panoramic Himalayan views and a clear stargazing roof.',
    highlights: [
      'Private round heated jacuzzi',
      'Floor-to-ceiling glass walls & sky-roof',
      'Private valley-facing balcony',
      'In-cabin dining from Cafe Urban Monk',
      'Room heater, kettle & plush bathrobes',
    ],
  },
  {
    id: 'mountain-cabin',
    name: 'Orchard View Glass Cabin',
    subtitle: 'Wake amidst apple trees with snow-peak horizons from bed.',
    tag: 'Biophilic Escape',
    capacity: '2 Adults · 1 King Bed',
    priceHint: 'Minimalist & Peaceful',
    image: '/images/brand/glasscabins-ig-logo.jpg',
    gallery: ['/images/brand/glasscabins-ig-logo.jpg', '/images/cafe/gmap-15.jpg', '/images/cafe/gmap-18.jpg'],
    description:
      'Elevated among wild apple trees and deodar pines, these glass-walled A-frame cabins let you fall asleep counting stars and wake to golden alpine sunrise without leaving bed.',
    highlights: [
      'Panoramic mountain & orchard deck',
      'Glass skylight ceiling above King bed',
      'Warm timber interiors & blackout drapes',
      'High-altitude stillness, 3 km from Mall Road',
    ],
  },
  {
    id: 'glass-cafe',
    name: 'The Highest Glass Cafe',
    subtitle: 'Woven bamboo ceiling, hand-painted mural & 270° valley glass.',
    tag: '8 AM — 10 PM',
    capacity: 'Indoor & Sun Deck · 40+ Seats',
    priceHint: '₹1,500 avg. for two',
    image: '/images/cafe/gmap-13.jpg',
    gallery: ['/images/cafe/gmap-13.jpg', '/images/cafe/gmap-01.jpg', '/images/cafe/gmap-10.jpg', '/images/cafe/gmap-16.jpg'],
    description:
      'Our signature glass-fronted dining hall blends Himalayan warmth with artistic soul—featuring a hand-painted mountain goddess mural, woven bamboo roof, bukhari wood stove, and foosball table.',
    highlights: [
      'Uninterrupted views of snow-capped peaks',
      'Foosball table & cozy corner reading shelves',
      'Curated Himalayan playlists & live evenings',
      'Freshly cooked Asian, Continental & North Indian fare',
    ],
  },
  {
    id: 'pine-lawn',
    name: 'The Pine & Orchard Lawn',
    subtitle: 'String-lit meadow, wooden swing & twilight bonfire circle.',
    tag: 'Open Sky',
    capacity: 'Bonfire & Outdoor Dining',
    priceHint: 'Sunset & Starlight',
    image: '/images/cafe/gmap-12.jpg',
    gallery: ['/images/cafe/gmap-12.jpg', '/images/cabins/rev-03.jpg', '/images/cafe/gmap-09.jpg'],
    description:
      'Stepping stones wind between apple blossoms, Adirondack deck chairs, and a classic garden swing. As evening chill sets in, warm Edison bulbs and bonfires turn the ridge into magic.',
    highlights: [
      'Garden swing & Adirondack sun loungers',
      'Evening bonfire setups under cedar canopy',
      'Stone paths leading to hidden waterfall trail',
      'Pet-friendly open meadow atmosphere',
    ],
  },
];

export interface MenuDish {
  name: string;
  price: string;
  description: string;
  image: string;
  badge?: string;
  veg: boolean;
}

export interface MenuChapter {
  id: string;
  code: string;
  pageLabel: string;
  title: string;
  subtitle: string;
  doodle: 'tea' | 'stars' | 'window' | 'bonfire';
  items: MenuDish[];
}

export const MENU_CHAPTERS: MenuChapter[] = [
  {
    id: 'brews',
    code: '01 · BREWS',
    pageLabel: '01 / 05',
    title: "Monk's Brews & Elixirs",
    subtitle: 'Himalayan herbs, velvet espresso & frosted pours crafted at 7,000 ft.',
    doodle: 'tea',
    items: [
      {
        name: "Monk's Med",
        price: '₹149',
        description: 'Steaming elixir conjured with wild Himalayan herbs & warming spices.',
        image: '/images/dishes/icedglass.jpg',
        badge: 'HOUSE SIGNATURE',
        veg: true,
      },
      {
        name: 'Iced Cappuccino & Frappe',
        price: '₹199',
        description: 'Frosted double-shot mountain cold coffee with whipped cocoa dust.',
        image: '/images/dishes/frappe.jpg',
        veg: true,
      },
      {
        name: 'Honey Ginger Lemon Tea',
        price: '₹119',
        description: 'Soothing hill-brewed infusion served alongside house-baked cookies.',
        image: '/images/dishes/cooler.jpg',
        veg: true,
      },
    ],
  },
  {
    id: 'plates',
    code: '02 · SMALL PLATES',
    pageLabel: '02 / 05',
    title: 'Ridge Starters & Trout',
    subtitle: 'Crisp sharing plates & fresh Himalayan trout from our Nasogi kitchen.',
    doodle: 'window',
    items: [
      {
        name: 'Grilled Paneer Marinara',
        price: '₹299',
        description: 'Char-grilled cottage cheese glazed in slow-simmered herb marinara.',
        image: '/images/dishes/tikka.jpg',
        badge: 'MOST LOVED',
        veg: true,
      },
      {
        name: 'Veg Thai Spring Roll',
        price: '₹279',
        description: 'Golden crisp rolls packed with julienned veggies & sweet chilli dip.',
        image: '/images/dishes/crispy.jpg',
        veg: true,
      },
      {
        name: 'UM Special Trout Fry',
        price: '₹699',
        description: 'Local Himalayan trout in Thai batter with chips & mint chutney.',
        image: '/images/dishes/tikka.jpg',
        veg: false,
      },
    ],
  },
  {
    id: 'mains',
    code: '03 · WOOD-FIRED',
    pageLabel: '03 / 05',
    title: 'Pizza & Creamy Bowls',
    subtitle: 'Warm comfort classics made to linger over snow-capped horizons.',
    doodle: 'bonfire',
    items: [
      {
        name: 'Garden Wood-Fired Pizza',
        price: '₹449',
        description: 'Hand-stretched crust blistered golden with peppers & mozzarella.',
        image: '/images/dishes/pizza.jpg',
        badge: 'EVENING CLASSIC',
        veg: true,
      },
      {
        name: 'Creamy Alfredo Penne',
        price: '₹399',
        description: 'Velvety parmesan-herb penne baked warm—pairs effortlessly with wine.',
        image: '/images/dishes/pasta.jpg',
        veg: true,
      },
      {
        name: 'Himalayan Soba Noodles',
        price: '₹349',
        description: 'Wok-tossed buckwheat noodles with mountain greens & roasted garlic.',
        image: '/images/dishes/poha.jpg',
        veg: true,
      },
    ],
  },
  {
    id: 'morning',
    code: '04 · MORNING RIDGE',
    pageLabel: '04 / 05',
    title: 'Mountain Breakfasts',
    subtitle: 'Served fresh from 8 AM as sunbeams climb over the pine forest.',
    doodle: 'tea',
    items: [
      {
        name: 'Stuffed Aloo Paratha',
        price: '₹229',
        description: 'Hand-rolled parathas served hot with farm curd & house pickle.',
        image: '/images/dishes/paratha.jpg',
        badge: 'MORNING FAVORITE',
        veg: true,
      },
      {
        name: 'Grilled Club Sandwich',
        price: '₹219',
        description: 'Toasted triple-layered garden sandwich packed crisp to order.',
        image: '/images/dishes/sandwich.jpg',
        veg: true,
      },
      {
        name: 'Spiced Himalayan Poha',
        price: '₹179',
        description: 'Light tempered flattened rice finished with fresh lemon & peanuts.',
        image: '/images/dishes/poha.jpg',
        veg: true,
      },
    ],
  },
  {
    id: 'sweet',
    code: '05 · SWEET & LOUNGE',
    pageLabel: '05 / 05',
    title: 'Sizzlers, Shakes & Wine',
    subtitle: 'Cast-iron brownie melts, creamy shakes & starlight cabin pours.',
    doodle: 'stars',
    items: [
      {
        name: 'Sizzling Brownie Melt',
        price: '₹279',
        description: 'Warm fudgy brownie arriving on a hot cast-iron sizzler with sauce.',
        image: '/images/dishes/sizzler.jpg',
        badge: 'MOST REVIEWED',
        veg: true,
      },
      {
        name: 'Red Wine & Lounge Pours',
        price: '₹399',
        description: 'Chilled vineyard reds & signature cocktails for table or cabin.',
        image: '/images/dishes/wine.jpg',
        veg: true,
      },
      {
        name: 'Blue Mountain Cooler',
        price: '₹199',
        description: 'Crisp citrus cooler topped with fresh lime over clear valley ice.',
        image: '/images/dishes/cooler.jpg',
        veg: true,
      },
    ],
  },
];

export interface MenuItem {
  name: string;
  price: string;
  category: 'brews' | 'plates' | 'mains' | 'sweet';
  tag?: string;
  description: string;
  veg: boolean;
}

export const MENU_CATEGORIES = [
  { id: 'all', label: 'All Highlights' },
  { id: 'brews', label: "Monk's Brews & Elixirs" },
  { id: 'plates', label: 'Small Plates & Trout' },
  { id: 'mains', label: 'Wood-Fired & Comfort' },
  { id: 'sweet', label: 'Desserts & Shakes' },
] as const;

export const MENU_ITEMS: MenuItem[] = [
  {
    name: "Monk's Med",
    price: '₹149',
    category: 'brews',
    tag: 'House Signature',
    description: 'Steaming elixir conjured with wild Himalayan herbs, warming roots, and mountain spices.',
    veg: true,
  },
  {
    name: 'Honey Ginger Lemon Tea',
    price: '₹119',
    category: 'brews',
    tag: 'Guest Favorite',
    description: 'Soothing hill-brewed infusion served alongside warm house-baked cookies.',
    veg: true,
  },
  {
    name: 'Cappuccino / Cafe Latte',
    price: '₹159',
    category: 'brews',
    description: 'Velvety espresso poured fresh for chilly mountain mornings, paired with baked cookies.',
    veg: true,
  },
  {
    name: 'Iced Cappuccino / Cafe Frappe',
    price: '₹199',
    category: 'brews',
    description: 'Tall frosted mountain cold coffee—best enjoyed out on the sunlit glass cabin deck.',
    veg: true,
  },
  {
    name: 'Veg Thai Spring Roll',
    price: '₹279',
    category: 'plates',
    tag: 'Most Reviewed',
    description: 'Crisp golden pastry rolls packed with julienned vegetables, herbs, and sweet chilli dip.',
    veg: true,
  },
  {
    name: 'UM Special Himalayan Trout Fry',
    price: '₹699',
    category: 'plates',
    tag: 'Chef Special',
    description: 'Local mountain trout fried in signature Thai batter, served with hand-cut chips, salad & mint chutney.',
    veg: false,
  },
  {
    name: 'Chilli Mushroom Tacos',
    price: '₹279',
    category: 'plates',
    description: 'Wok-tossed forest mushrooms with crisp peppers and house salsa folded into warm tacos.',
    veg: true,
  },
  {
    name: 'Grilled Paneer Marinara',
    price: '₹299',
    category: 'plates',
    description: 'Char-grilled cottage cheese slabs glazed in slow-simmered garlic herb marinara.',
    veg: true,
  },
  {
    name: 'Crispy Corn & Pepper',
    price: '₹249',
    category: 'plates',
    tag: 'Guest Favorite',
    description: 'Crunchy golden kernels tossed with scallions, crushed black pepper & mountain chillies.',
    veg: true,
  },
  {
    name: 'Garden Wood-Fired Pizza',
    price: '₹449',
    category: 'mains',
    tag: 'Evening Classic',
    description: 'Hand-stretched crust blistered golden with roasted peppers, broccoli, olives & bubbling mozzarella.',
    veg: true,
  },
  {
    name: 'Creamy Alfredo Penne & Wine Pairing',
    price: '₹399',
    category: 'mains',
    description: 'Rich parmesan-cream pasta tossed with bell peppers and herbs; pairs effortlessly with red wine.',
    veg: true,
  },
  {
    name: 'Himalayan Soba Noodles',
    price: '₹349',
    category: 'mains',
    tag: 'Most Reviewed',
    description: 'Wok-tossed buckwheat soba noodles with mountain greens, sesame oil & roasted garlic.',
    veg: true,
  },
  {
    name: 'Fresh Stuffed Parathas & Morning Poha',
    price: '₹229',
    category: 'mains',
    tag: 'Breakfast',
    description: 'Hearty hand-rolled parathas served hot with farm curd, pickle & spiced morning poha.',
    veg: true,
  },
  {
    name: 'Sizzling Brownie with Vanilla Melt',
    price: '₹279',
    category: 'sweet',
    tag: 'Most Reviewed',
    description: 'Warm fudgy chocolate brownie arriving on a cast-iron sizzler with rich dark chocolate sauce.',
    veg: true,
  },
  {
    name: 'Banana Peanut / Kiwi Shake',
    price: '₹199',
    category: 'sweet',
    description: 'Thick creamy mountain shakes blended to order—sweet fuel after a trek up to Nasogi.',
    veg: true,
  },
  {
    name: 'Artisanal Hot Chocolate',
    price: '₹179',
    category: 'sweet',
    description: 'Rich melted cocoa steamed with milk and served with house-baked cookies.',
    veg: true,
  },
];

export interface ExperienceCard {
  id: string;
  num: string;
  tag: string;
  title: string;
  caption: string;
  detail: string;
  image: string;
}

export const EXPERIENCES: ExperienceCard[] = [
  {
    id: 'infinity-lounge',
    num: '01',
    tag: 'Evening Vibes',
    title: 'Infinity Bar & Acoustic Lounge',
    caption: 'Warm timber, our signature wooden infinity-loop bar, and curated mountain playlists after sundown.',
    detail: 'Cocktails, chilled wine & warm acoustic sets under a woven bamboo ceiling.',
    image: '/images/cafe/gmap-21.jpg',
  },
  {
    id: 'games-telescope',
    num: '02',
    tag: 'Slow Afternoons',
    title: 'Board Games, Foosball & Telescope',
    caption: 'Unplug over wooden board games, foosball rounds, and our valley-facing telescope.',
    detail: 'Rainy Himalayan afternoons & golden-hour lounge sessions indoors.',
    image: '/images/cafe/gmap-25.jpg',
  },
  {
    id: 'sky-roof-sleep',
    num: '03',
    tag: 'Cabin Sanctuary',
    title: 'Stargazing Sky-Roof Cedar Suites',
    caption: 'Fall asleep beneath clear Himalayan stars inside warm cedar-plank A-frame glass cabins.',
    detail: 'Heaters, plush linen, blackout drapes & peaceful apple-orchard silence.',
    image: '/images/cabins/rev-05.jpg',
  },
  {
    id: 'orchard-swing',
    num: '04',
    tag: 'Outdoor Meadow',
    title: 'Orchard Swing & Bonfire Meadow',
    caption: 'Sway on our white garden swing beneath apple trees as Edison lights flicker on for bonfires.',
    detail: 'Just a 14-minute walk through pine trails to Hadimba Devi Temple.',
    image: '/images/cabins/rev-07.jpg',
  },
  {
    id: 'prayer-flag-sips',
    num: '05',
    tag: 'Sunlit Window',
    title: 'Mocktails by the Prayer Flags',
    caption: 'Layered citrus coolers and loaded wraps at sunlit glass tables overlooking snowy peaks.',
    detail: 'Open daily 8 AM – 10 PM · Freshly prepared comfort plates & drinks.',
    image: '/images/cafe/gmap-23.jpg',
  },
  {
    id: 'cafe-platters',
    num: '06',
    tag: 'All-Day Table',
    title: 'Fresh Wraps, Fries & Club Toasts',
    caption: 'Crisp masala fries, garden wraps & toasted clubs served hot beside our infinity bar.',
    detail: 'Cooked fresh to order for hikers, remote workers & slow diners.',
    image: '/images/cafe/gmap-19.jpg',
  },
  {
    id: 'marigold-bonfire',
    num: '07',
    tag: 'Orchard Nights',
    title: 'Marigold Lawn & Firepit Gatherings',
    caption: 'Elevated glass cabins overlooking marigold blooms and a cozy orchard bonfire circle.',
    detail: 'Intimate mountain evenings beneath crisp Nasogi starlight.',
    image: '/images/cabins/rev-02.jpg',
  },
  {
    id: 'snow-tables',
    num: '08',
    tag: 'Window Seat',
    title: 'Front-Row Himalayan Snowlines',
    caption: 'Floor-to-ceiling glass framing towering snow-capped ridges right from your breakfast table.',
    detail: 'Highest viewpoint cafe in Nasogi · 3 km from Mall Road.',
    image: '/images/cafe/gmap-17.jpg',
  },
];

export interface GuestReview {
  name: string;
  meta: string;
  quote: string;
  highlight: string;
  source: 'Google' | 'MakeMyTrip';
}

export const GUEST_REVIEWS: GuestReview[] = [
  {
    name: 'Sakshi Joshi',
    meta: 'Solo Retreat · 3 Nights · Glass Cabin',
    quote:
      'Located high up in Nasogi Village, these minimalist biophilic cabins offer a calm connection with nature. I loved the wooden finish floors, expansive glass walls and ceilings, and uphill walks following the sound of flowing water.',
    highlight: 'Biophilic Glass Architecture',
    source: 'MakeMyTrip',
  },
  {
    name: 'Angela Lazarus',
    meta: 'Verified Google Guest',
    quote:
      'My stay at Urban Monk, Manali was nothing short of magical! Waking up to breathtaking mountain views inside the glass cabin feels surreal, and every meal at the cafe was an absolute delight.',
    highlight: 'Magical Mountain Views',
    source: 'Google',
  },
  {
    name: 'Siddharth Soni',
    meta: 'Google Local Guide · Stay & Cafe',
    quote:
      'The best stay of our entire Himachal trip—5 minutes from Hadimba Temple, yet far from crowds and traffic. Crispy corn, pizza, and freshly prepared breakfast were among the best we have ever had.',
    highlight: 'Best Stay in Himachal',
    source: 'Google',
  },
  {
    name: 'Sakshi Kochhar',
    meta: 'Couple Getaway · Jacuzzi Cabin',
    quote:
      'Beautiful glass architecture, stunning mountain views, cozy interiors, and a relaxing private jacuzzi made the experience truly special. A perfect combination of comfort and scenic beauty.',
    highlight: 'Private Jacuzzi Escape',
    source: 'Google',
  },
  {
    name: 'Ananya Tarafdar',
    meta: 'Google Local Guide · Stargazing',
    quote:
      'Awesome experience in the glasshouse. You can experience the beautiful night sky of Manali right from your room at the highest point of town. Clean, hygienic, and unforgettable.',
    highlight: 'Night Sky from Bed',
    source: 'Google',
  },
  {
    name: 'Khushboo Shah',
    meta: 'Family & Cousins · High Tea to Dinner',
    quote:
      'We came for late lunch and stayed through high tea and early dinner—just sitting, listening to great music, and soaking in a peaceful vibe that is genuinely hard to leave behind.',
    highlight: 'All-Day Cafe Vibe',
    source: 'Google',
  },
];

export interface GalleryPhoto {
  src: string;
  caption: string;
  note: string;
  category: 'cabins' | 'cafe' | 'food';
  aspect: 'tall' | 'wide' | 'square';
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    src: '/images/cabins/rev-03.jpg',
    caption: 'The Sanctuary from Above',
    note: 'Morning sunbeams over our cafe & glass cabins',
    category: 'cabins',
    aspect: 'tall',
  },
  {
    src: '/images/cafe/gmap-01.jpg',
    caption: 'Highest Cafe Facade',
    note: 'Look for the Monk-on-Infinity crest above the door',
    category: 'cafe',
    aspect: 'wide',
  },
  {
    src: '/images/cafe/gmap-03.jpg',
    caption: 'Cedar & Glass Jacuzzi Suite',
    note: 'Golden hour inside the round hot tub',
    category: 'cabins',
    aspect: 'wide',
  },
  {
    src: '/images/cafe/gmap-11.jpg',
    caption: 'Twilight Prayer Flags',
    note: 'Blue hour when the cafe glows like a lantern',
    category: 'cafe',
    aspect: 'wide',
  },
  {
    src: '/images/cafe/gmap-05.jpg',
    caption: 'Pizza, Pasta & Red Wine',
    note: 'In-cabin dinner beside the jacuzzi',
    category: 'food',
    aspect: 'square',
  },
  {
    src: '/images/cafe/gmap-15.jpg',
    caption: 'Orchard Cabin at Dusk',
    note: 'Warm light nestled inside wild apple trees',
    category: 'cabins',
    aspect: 'tall',
  },
  {
    src: '/images/cafe/gmap-08.jpg',
    caption: 'Snow Peaks at Table 4',
    note: 'Framed straight through our cafe glass',
    category: 'cafe',
    aspect: 'tall',
  },
  {
    src: '/images/cafe/gmap-04.jpg',
    caption: 'Tandoori Platters & Coolers',
    note: 'Served on our signature infinity-crest plates',
    category: 'food',
    aspect: 'wide',
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: 'What are the cafe hours, and do walk-in diners need a reservation?',
    a: 'Cafe Urban Monk is open daily from 8:00 AM to 10:00 PM (breakfast through late dinner). Walk-ins are warmly welcomed, though calling +91 82199 85121 ahead for sunset window tables or weekend evenings is recommended.',
  },
  {
    q: 'How do I reach Urban Monk, and what is the last stretch of road like?',
    a: 'We are perched high in Nasogi Village near DPS School—just 1.3 km (5 mins) from Hadimba Devi Temple and ~3 km from Manali Mall Road. Because we sit at the ridge’s highest viewpoint, the final few metres are a steep mountain approach; call +91 82199 85121 as you approach Nasogi and our team will guide your vehicle smoothly.',
  },
  {
    q: 'What is the difference between the Jacuzzi Cabin and the Standard Glass Cabin?',
    a: 'Both feature cedar-framed glass walls, stargazing sky ceilings, king beds, heaters, kettles, and valley balconies. The Jacuzzi Glass Cabin adds a private indoor heated round jacuzzi tub, bathrobes, and panoramic hillside glass enclosure.',
  },
  {
    q: 'What are check-in and check-out timings for the Glass Cabins?',
    a: 'Standard check-in is at 2:00 PM and check-out is at 11:00 AM. Early check-ins or late check-outs are happily accommodated whenever cabin readiness permits—just message our hosts beforehand.',
  },
  {
    q: 'Is food cooked fresh, and do you offer in-cabin dining?',
    a: 'Yes! Every dish—from morning parathas and poha to wood-fired pizzas, Himalayan trout, soba noodles, and sizzling brownies—is prepared fresh to order. Because everything is cooked from scratch, please allow a relaxed 25–35 minutes while soaking in the view. In-cabin dining is available for all cabin guests.',
  },
  {
    q: 'Is Wi-Fi available for remote work or slow stays?',
    a: 'The main cafe offers Wi-Fi for catching up or posting sunsets, while the upper orchard cabins sit in a tranquil mountain pocket where mobile data works best—making them ideal for a mindful digital pause.',
  },
];
