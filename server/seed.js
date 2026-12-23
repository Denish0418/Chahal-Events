const path = require('path');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config({ path: path.resolve(__dirname, '.env') });

const connectDB = require('./config/db');
const {
  User,
  Banner,
  Service,
  Portfolio,
  ContentPage,
  SiteSetting,
} = require('./models');

const seedBanners = [
  {
    eyebrow: 'Royal Celebrations',
    title: 'Timeless Indian Weddings, Crafted to Perfection',
    subtitle:
      'From heritage palace mandaps in Udaipur to luminous sangeet evenings in Chandigarh, we orchestrate multi-day celebrations that feel effortless and unforgettable.',
    imageUrl: '/images/hero-wedding.jpg',
    ctaText: 'Explore Services',
    ctaLink: '/services',
    secondaryCtaText: 'Enquire Now',
    secondaryCtaLink: '/enquiry',
    order: 1,
    isActive: true,
  },
  {
    eyebrow: 'Brand & Leadership',
    title: 'Signature Corporate Summits & Gala Evenings',
    subtitle:
      'Architectural stage design, executive hospitality, and precision show-calling for annual conferences, product launches, and black-tie awards nights.',
    imageUrl: '/images/hero-corporate.jpg',
    ctaText: 'Explore Services',
    ctaLink: '/services',
    secondaryCtaText: 'Enquire Now',
    secondaryCtaLink: '/enquiry',
    order: 2,
    isActive: true,
  },
  {
    eyebrow: 'Spatial Artistry',
    title: 'Bespoke Floral & Architectural Stage Decor',
    subtitle:
      'Custom-built sets, cascading orchid installations, sculpted brass lighting, and rich textile draping designed uniquely around your venue and narrative.',
    imageUrl: '/images/hero-decor.jpg',
    ctaText: 'Explore Services',
    ctaLink: '/services',
    secondaryCtaText: 'Enquire Now',
    secondaryCtaLink: '/enquiry',
    order: 3,
    isActive: true,
  },
];

const seedServices = [
  {
    title: 'Luxury Wedding Planning',
    slug: 'luxury-wedding-planning',
    category: 'Wedding',
    priceRange: '₹12L – ₹60L+',
    shortDescription:
      'End-to-end choreography for multi-day Indian weddings—from Roka and Haldi to Sangeet, Anand Karaj, Pheras, and Reception.',
    fullDescription:
      'We craft cohesive, deeply personal wedding celebrations that honor tradition while delivering modern luxury. Our team manages venue sourcing, hospitality desks, family logistics, design direction, artist bookings, catering curation, and seamless show-day execution so you and your loved ones savor every ritual without stress.',
    features: [
      'Complete multi-day wedding itinerary & ritual scheduling',
      'Venue scouting, contract negotiation & room-block management',
      'Guest RSVP concierge, airport transfers & hotel check-in desks',
      'Artist, DJ, live band & folk performer curation',
      'Dedicated bridal & family shadow coordinators on all days',
      'Complete vendor budgeting, payment tracking & final reconciliation',
    ],
    image: '/images/hero-wedding.jpg',
    isFeatured: true,
    isActive: true,
  },
  {
    title: 'Corporate Summits & Galas',
    slug: 'corporate-summits-and-galas',
    category: 'Corporate',
    priceRange: '₹5L – ₹40L+',
    shortDescription:
      'Executive conferences, annual leadership summits, product launches, and black-tie awards nights built for brand impact.',
    fullDescription:
      'Whether hosting 150 founders or 2,000 delegates, we design corporate experiences that project clarity, prestige, and authority. From modular LED stage engineering and broadcast-ready audio to VIP green-room hospitality and delegate badge check-ins, every operational touchpoint reflects your brand standard.',
    features: [
      'Keynote stage architecture, wide-screen LED & branding wraps',
      'End-to-end technical AV production, live streaming & recording',
      'Delegate registration portals, check-in desks & welcome kits',
      'Executive hospitality, gala dining & awards show-calling',
      'Speaker coordination, rehearsal decks & cue-to-cue scripts',
      'On-ground safety compliance, power backup & crew management',
    ],
    image: '/images/hero-corporate.jpg',
    isFeatured: true,
    isActive: true,
  },
  {
    title: 'Stage & Floral Decor',
    slug: 'stage-and-floral-decor',
    category: 'Decor',
    priceRange: '₹3.5L – ₹35L+',
    shortDescription:
      'Architectural mandaps, cascading floral installations, custom reception backdrops, and elevated dining tablescapes.',
    fullDescription:
      'Spatial design sets the emotional tone the instant guests arrive. Our in-house stylists and master florists blend imported and seasonal blooms, matte-brass metalwork, hand-carved arches, mirror aisles, and velvet drapery to transform raw lawns and ballrooms into unforgettable visual environments.',
    features: [
      'Bespoke 3D stage, mandap & entrance tunnel concept renders',
      'Fresh floral architecture using orchids, roses, hydrangeas & marigolds',
      'Custom woodwork, textured backdrops, brass fixtures & draping',
      'Curated lounge furniture, linen styling & candlelit centerpieces',
      'Dedicated welcome signage, bar facades & photo-op installations',
      'Overnight fabrication, styling quality checks & graceful strike',
    ],
    image: '/images/hero-decor.jpg',
    isFeatured: true,
    isActive: true,
  },
  {
    title: 'Sound & Intelligent Lighting',
    slug: 'sound-and-intelligent-lighting',
    category: 'Sound & Lighting',
    priceRange: '₹2L – ₹18L+',
    shortDescription:
      'Concert-grade acoustics, architectural uplighting, DMX-programmed beam shows, and immersive sangeet dancefloors.',
    fullDescription:
      'Lighting sculpts luxury and sound drives energy. We engineer balanced acoustic environments for clear wedding vows, crisp corporate keynotes, and exhilarating concert-scale sangeet nights. Our lighting designers choreograph warm candle-glow transitions into dynamic moving-head beam displays synced to live music.',
    features: [
      'Line-array PA systems & acoustically tuned speech microphones',
      'Intelligent DMX moving heads, washes, pin-spots & lasers',
      'Architectural facade uplighting & warm festoon canopies',
      'Custom LED dancefloors, pixel walls & cold-pyro cue integration',
      'On-site FOH sound engineers & live lighting console operators',
      'Silent acoustic generators & redundant power distribution',
    ],
    image: '/images/service-lighting.jpg',
    isFeatured: true,
    isActive: true,
  },
  {
    title: 'Destination Weddings & Retreats',
    slug: 'destination-weddings-and-retreats',
    category: 'Wedding',
    priceRange: '₹20L – ₹1.2Cr+',
    shortDescription:
      'Curated heritage palace celebrations across Udaipur, Jaipur, Goa, and Shimla with white-glove travel hospitality.',
    fullDescription:
      'Orchestrating a destination wedding demands intimate knowledge of venues, local logistics, and elevated guest hospitality. We handle everything from private palace buyouts and charter transfers to multi-venue decor transport, curated local experiences, and round-the-clock hospitality desks so every guest feels treasured.',
    features: [
      'Heritage palace, beach resort & mountain buyout negotiations',
      'Travel manifests, flight tracking & luxury chauffeur transfers',
      'Curated welcome hampers, itinerary booklets & room drops',
      'Local cultural experiences, sightseeing tours & wellness lounges',
      'Centralized 24/7 guest hospitality & medical concierge desk',
      'Multi-city production transport & on-ground crew deployment',
    ],
    image: '/images/service-destination.jpg',
    isFeatured: true,
    isActive: true,
  },
  {
    title: 'Private Galas & Milestone Parties',
    slug: 'private-galas-and-milestone-parties',
    category: 'Private',
    priceRange: '₹2.5L – ₹15L+',
    shortDescription:
      'Intimate cocktail soirées, milestone anniversaries, engagement evenings, and upscale birthday celebrations.',
    fullDescription:
      'Life’s defining milestones deserve the same editorial polish as a grand gala. Whether transforming a private residence lawn, penthouse terrace, or boutique hotel lounge, we curate mood lighting, mixology bars, bespoke menus, acoustic trios, and refined decor tailored to your circle of guests.',
    features: [
      'Theme styling for anniversaries, birthdays, proposals & cocktails',
      'Custom craft cocktail bar design & curated mixology menus',
      'Ambient lounge seating, warm festoon lighting & floral styling',
      'DJ, saxophone, percussionist or acoustic duo entertainment',
      'Boutique catering coordination & custom dessert displays',
      'Discreet hospitality staff & effortless home-venue transformation',
    ],
    image: '/images/service-private.jpg',
    isFeatured: true,
    isActive: true,
  },
];

const seedPortfolio = [
  {
    title: 'The Royal Lakeside Union of Aanya & Kabir',
    slug: 'royal-lakeside-union-aanya-kabir',
    eventType: 'Destination',
    clientName: 'Mehta & Singh Families',
    date: new Date('2025-11-18'),
    displayDate: 'November 2025',
    guestCount: '320 Guests',
    location: 'Udaipur, Rajasthan',
    coverImage: '/images/service-destination.jpg',
    description:
      'A three-day lakeside celebration framed by sandstone arches and hundreds of hand-lit brass lanterns. Our team managed complete palace buyout logistics, guest hospitality, a sunlit marigold courtyard brunch, a high-energy sangeet night, and a twilight waterfront pheras ceremony followed by a candlelit royal banquet.',
    highlights: [
      'Full 3-day palace buyout & 140-room hospitality management',
      'Floating lotus & marigold reflection aisle along the lake edge',
      'Custom acoustic quartet & celebrity DJ headline reception',
      'Zero-delay transition across 5 distinct indoor & outdoor venues',
    ],
    images: [
      {
        url: '/images/service-destination.jpg',
        caption: 'Twilight waterfront reception dining overlooking the palace lake',
      },
      {
        url: '/images/hero-wedding.jpg',
        caption: 'Main heritage courtyard mandap glowing with warm fairy lights',
      },
      {
        url: '/images/hero-decor.jpg',
        caption: 'Cascading ivory orchid backdrop and matte-brass candelabras',
      },
      {
        url: '/images/service-lighting.jpg',
        caption: 'Sangeet night intelligent lighting and main concert stage',
      },
    ],
    isFeatured: true,
  },
  {
    title: 'An Eternal Heritage Celebration at The Oberoi Lawn',
    slug: 'eternal-heritage-celebration-oberoi',
    eventType: 'Wedding',
    clientName: 'Gill & Kapoor Families',
    date: new Date('2025-12-06'),
    displayDate: 'December 2025',
    guestCount: '550 Guests',
    location: 'Chandigarh, Punjab',
    coverImage: '/images/hero-wedding.jpg',
    description:
      'Blending timeless Punjabi warmth with minimalist architectural luxury, this winter wedding featured a mirrored central aisle, champagne floral canopy, and warm amber lighting reflecting off dark courtyard stone. Guests experienced seamless valet hospitality, artisanal dining stations, and an unforgettable orchestral entrance.',
    highlights: [
      '40-foot symmetrical mirrored aisle with sunken floral borders',
      'Custom warm-white micro-LED canopy spanning the courtyard',
      'Curated multi-regional fine dining & artisanal chaat lounge',
      'Synchronized live dhol, harp & vocal procession cueing',
    ],
    images: [
      {
        url: '/images/hero-wedding.jpg',
        caption: 'Grand royal mandap illuminated at dusk in the palace courtyard',
      },
      {
        url: '/images/hero-decor.jpg',
        caption: 'Reception stage floral sculpture and velvet drape detailing',
      },
      {
        url: '/images/service-private.jpg',
        caption: 'Late-evening terrace cocktail lounge for family & friends',
      },
    ],
    isFeatured: true,
  },
  {
    title: 'Verve Annual Leadership Summit & Awards Gala',
    slug: 'verve-annual-leadership-summit',
    eventType: 'Corporate',
    clientName: 'Verve FinTech India',
    date: new Date('2025-09-22'),
    displayDate: 'September 2025',
    guestCount: '700 Delegates',
    location: 'Gurugram, Delhi NCR',
    coverImage: '/images/hero-corporate.jpg',
    description:
      'An executive two-day summit culminating in a black-tie awards dinner. We delivered an obsidian-and-gold architectural keynote stage, crystal-clear line-array sound, seamless multi-track breakout room direction, digital delegate registration, and choreographed lighting cues for 18 award presentations.',
    highlights: [
      '64-foot seamless LED stage wall with amber architectural washes',
      'Sub-10-second QR delegate check-in across 6 reception desks',
      'Dual-camera broadcast recording & live stream for global offices',
      'Formal 4-course gala dinner service synchronized with show cues',
    ],
    images: [
      {
        url: '/images/hero-corporate.jpg',
        caption: 'Obsidian ballroom configured for the black-tie awards gala dinner',
      },
      {
        url: '/images/service-lighting.jpg',
        caption: 'Keynote lighting rehearsal and live entertainment transition',
      },
      {
        url: '/images/hero-decor.jpg',
        caption: 'VIP lounge entrance floral styling and brass accents',
      },
    ],
    isFeatured: true,
  },
  {
    title: 'Gilded Ivory Reception Stage & Couture Styling',
    slug: 'gilded-ivory-reception-stage',
    eventType: 'Decor',
    clientName: 'Bedi Family',
    date: new Date('2025-10-14'),
    displayDate: 'October 2025',
    guestCount: '480 Guests',
    location: 'Ludhiana, Punjab',
    coverImage: '/images/hero-decor.jpg',
    description:
      'A high-fashion floral architecture commission celebrating restraint, texture, and candlelight. Charcoal velvet drapes framed cascading columns of white phalaenopsis orchids and champagne garden roses, anchored by custom matte-brass candelabras casting soft golden pools across dark marble floors.',
    highlights: [
      'Over 6,500 fresh imported orchids & champagne roses',
      'Custom-fabricated matte brass arches & tapered candelabra clusters',
      'Layered velvet drapery engineered for depth and acoustics',
      'Precision pin-spot lighting calibrated for editorial photography',
    ],
    images: [
      {
        url: '/images/hero-decor.jpg',
        caption: 'Custom stage framing with cascading orchids and brass candelabras',
      },
      {
        url: '/images/hero-wedding.jpg',
        caption: 'Extended courtyard floral styling connecting entrance to stage',
      },
      {
        url: '/images/service-destination.jpg',
        caption: 'Candlelit dining tables echoing the champagne floral palette',
      },
    ],
    isFeatured: true,
  },
  {
    title: 'Starlight Sangeet & Concert Production',
    slug: 'starlight-sangeet-concert-production',
    eventType: 'Sangeet',
    clientName: 'Sandhu & Brar Families',
    date: new Date('2026-01-19'),
    displayDate: 'January 2026',
    guestCount: '620 Guests',
    location: 'Amritsar, Punjab',
    coverImage: '/images/service-lighting.jpg',
    description:
      'Designed to feel like a private arena concert wrapped in black-tie glamour. Our technical production team installed a geometric overhead truss rig with over 120 intelligent moving fixtures, a custom reflective DJ facade, high-output line-array audio, and real-time DMX lighting cues timed to every family dance and headline act.',
    highlights: [
      '120+ DMX-programmed beams, washes & strobe accent fixtures',
      'Custom mirror-finish dancefloor amplifying aerial light geometry',
      'Full artist hospitality, soundcheck management & stage plot design',
      'Zero acoustic distortion across both seating lounges and floor',
    ],
    images: [
      {
        url: '/images/service-lighting.jpg',
        caption: 'Full overhead truss lighting show during the headline performance',
      },
      {
        url: '/images/hero-corporate.jpg',
        caption: 'Elevated banquet lounge framing the rear perimeter',
      },
      {
        url: '/images/service-private.png',
        caption: 'Outdoor rooftop cocktail bar adjacent to the main hall',
      },
    ],
    isFeatured: true,
  },
  {
    title: '25th Anniversary Rooftop Cocktail Soirée',
    slug: 'silver-jubilee-rooftop-cocktail-soiree',
    eventType: 'Private Gala',
    clientName: 'Mr. & Mrs. Malhotra',
    date: new Date('2026-02-08'),
    displayDate: 'February 2026',
    guestCount: '140 Guests',
    location: 'New Delhi',
    coverImage: '/images/service-private.jpg',
    description:
      'An intimate twilight celebration honoring 25 years together atop a private skyline terrace. Plush velvet lounge vignettes, warm amber festoon canopies, a gleaming champagne tower, curated single-malt bar, and a live jazz-to-DJ acoustic arc transformed the evening into a timeless memory.',
    highlights: [
      'Custom skyline terrace layout with plush velvet lounge clusters',
      'Five-tier illuminated crystal champagne tower centerpiece',
      'Bespoke craft cocktail bar & progressive small-plates menu',
      'Warm ambient lighting calibrated for city-view photography',
    ],
    images: [
      {
        url: '/images/service-private.jpg',
        caption: 'Evening terrace lounge with warm festoon lights and champagne tower',
      },
      {
        url: '/images/hero-decor.jpg',
        caption: 'Signature floral centerpiece echoing deep gold and ivory tones',
      },
      {
        url: '/images/service-destination.jpg',
        caption: 'Intimate candlelit dinner zone styled along the terrace edge',
      },
    ],
    isFeatured: true,
  },
];

// Normalize accidental extension in the Sangeet item above
seedPortfolio[4].images[2].url = '/images/service-private.jpg';

const seedContentPages = [
  {
    pageKey: 'about',
    title: 'About Chahal Events',
    content: {
      eyebrow: 'Our Story',
      headline: 'Crafting Atmosphere, Honoring Tradition, Delivering Calm Precision',
      story: [
        'Founded in 2018, Chahal Events began with a clear conviction: luxury celebrations should feel effortlessly serene for the hosts and visually unforgettable for every guest. What started as a boutique wedding planning studio in Chandigarh has evolved into a full-service event design and production house serving discerning families and corporate brands across India.',
        'Today, our multidisciplinary team brings together spatial architects, floral stylists, acoustic and lighting engineers, hospitality managers, and seasoned show-callers. Whether staging a three-day royal destination wedding in Udaipur or a flagship executive summit in Gurugram, we treat every detail—down to the warmth of a pin-spot and the cadence of an entrance cue—as craft.',
      ],
      mission: {
        title: 'Our Mission',
        description:
          'To transform meaningful milestones and brand moments into deeply personal, impeccably produced experiences—driven by bespoke design, honest budgeting, and calm on-ground leadership.',
      },
      vision: {
        title: 'Our Vision',
        description:
          'To be India’s most trusted luxury event house, celebrated for timeless aesthetics, warm hospitality, and technical production precision across every city we touch.',
      },
      metrics: [
        { value: '250+', label: 'Celebrations & Summits' },
        { value: '45+', label: 'Trusted Partner Vendors' },
        { value: '12+', label: 'Cities Across India' },
        { value: '98%', label: 'Repeat & Referral Rate' },
      ],
    },
  },
  {
    pageKey: 'faqs',
    title: 'Frequently Asked Questions',
    content: {
      categories: ['All', 'Booking', 'Pricing', 'Execution'],
      items: [
        {
          id: 'faq-1',
          category: 'Booking',
          question: 'How far in advance should we book Chahal Events?',
          answer:
            'For peak winter wedding dates (October–February) and destination celebrations, we recommend booking 6 to 12 months in advance to secure your preferred venues, florists, and artists. Corporate summits and intimate private parties can typically be planned within 6 to 12 weeks depending on scale.',
        },
        {
          id: 'faq-2',
          category: 'Booking',
          question: 'Do you handle destination events outside Chandigarh and Punjab?',
          answer:
            'Yes. We regularly design and execute weddings, retreats, and corporate galas across Udaipur, Jaipur, Delhi NCR, Goa, Amritsar, Ludhiana, Shimla, and Mumbai. Our logistics team manages full travel, venue scouting, and on-ground crew deployment.',
        },
        {
          id: 'faq-3',
          category: 'Booking',
          question: 'Can we book a single service like Decor or Sound & Lighting instead of full planning?',
          answer:
            'Absolutely. While many clients choose end-to-end planning, you can engage us independently for Stage & Floral Decor, Sound & Intelligent Lighting, or Event Production Direction to elevate an existing celebration.',
        },
        {
          id: 'faq-4',
          category: 'Pricing',
          question: 'How is your planning fee structured?',
          answer:
            'After our initial discovery consultation, we prepare a transparent, itemized proposal tailored to your guest count, number of functions, venue type, and design ambition. You can choose between a flat turnkey management fee or itemized production pricing with zero hidden markups.',
        },
        {
          id: 'faq-5',
          category: 'Pricing',
          question: 'What is the payment schedule to confirm our dates?',
          answer:
            'Dates are locked upon signing the event agreement with an initial booking retainer (typically 25–30%). Remaining milestones are structured progressively across concept sign-off, vendor lock-ins, and pre-event readiness, with final reconciliation post-event.',
        },
        {
          id: 'faq-6',
          category: 'Pricing',
          question: 'Do you help us optimize and allocate our overall event budget?',
          answer:
            'Yes. Before locking any vendor, we build a clear allocation model showing where investment creates the greatest guest impact—balancing decor, hospitality, culinary quality, lighting, and entertainment within your comfort range.',
        },
        {
          id: 'faq-7',
          category: 'Execution',
          question: 'Will we see design mockups before fabrication begins?',
          answer:
            'Always. Every decor and stage project includes curated moodboards, floral color studies, material swatches, and 3D layout renders for your review and approval before anything enters fabrication.',
        },
        {
          id: 'faq-8',
          category: 'Execution',
          question: 'How large is your on-ground team on the actual event day?',
          answer:
            'Team size scales with your event—ranging from 6–8 specialists for an intimate private soirée to 25–40+ producers, lighting technicians, florists, hospitality stewards, and family shadow coordinators for multi-day destination weddings.',
        },
        {
          id: 'faq-9',
          category: 'Execution',
          question: 'How do you handle weather contingencies or last-minute changes?',
          answer:
            'Every outdoor wedding or summit includes a documented Plan B—pre-cleared indoor backup halls, transparent hangar options, waterproof electrical distribution, and standby crew—so transitions remain calm and effortless regardless of weather shifts.',
        },
      ],
    },
  },
  {
    pageKey: 'privacy',
    title: 'Privacy Policy',
    content: {
      lastUpdated: 'December 2026',
      intro:
        'Chahal Events values the trust you place in us when sharing your celebration plans and personal contact details. This Privacy Policy explains how we collect, use, store, and safeguard your information across our platform.',
      sections: [
        {
          heading: '1. Information We Collect',
          body: 'When you submit an event enquiry or create a client portal account, we collect details such as your full name, email address, phone number, event type, preferred date, guest count, estimated budget, and any planning notes you share.',
        },
        {
          heading: '2. How We Use Your Information',
          body: 'Your information is used strictly to respond to enquiries, prepare customized event proposals, coordinate consultations, maintain your client account history, and notify our internal production team about new bookings.',
        },
        {
          heading: '3. Data Security & Storage',
          body: 'All account passwords are salted and hashed prior to storage. Enquiry records and profile details are stored securely in MongoDB Atlas with restricted administrative access and encrypted transport.',
        },
        {
          heading: '4. Sharing & Third Parties',
          body: 'We never sell, rent, or trade your personal information. We only share relevant event details with vetted partner venues, florists, or production vendors with your consent as required to deliver your event.',
        },
        {
          heading: '5. Your Rights & Contact',
          body: 'You may update your profile details at any time inside your account portal or email hello@chahalevents.in to request correction or deletion of your personal data.',
        },
      ],
    },
  },
  {
    pageKey: 'terms',
    title: 'Terms & Conditions',
    content: {
      lastUpdated: 'December 2026',
      intro:
        'Welcome to Chahal Events. By accessing this website, submitting an event enquiry, or engaging our planning and production services, you agree to the following terms and conditions.',
      sections: [
        {
          heading: '1. Enquiries & Proposals',
          body: 'Submitting an online enquiry expresses interest and does not constitute a confirmed booking. Event dates are only reserved after a written service agreement is signed and the agreed booking retainer is received.',
        },
        {
          heading: '2. Pricing & Payment Milestones',
          body: 'Price ranges displayed on our website are indicative starting estimates. Final pricing depends on venue, guest count, decor scope, artist selection, and production complexity, all detailed in your custom itemized proposal.',
        },
        {
          heading: '3. Client Accounts & Acceptable Use',
          body: 'You are responsible for maintaining the confidentiality of your account credentials and ensuring enquiry details submitted under your profile are accurate and lawful.',
        },
        {
          heading: '4. Cancellations & Rescheduling',
          body: 'Rescheduling requests are subject to venue, vendor, and team availability. Specific cancellation timelines and third-party vendor refund terms are governed by your signed event agreement.',
        },
        {
          heading: '5. Intellectual Property',
          body: 'All design concepts, 3D renders, event photographs, brand assets, and written content presented by Chahal Events remain our intellectual property and may not be reproduced without prior written permission.',
        },
      ],
    },
  },
];

const seedSiteSetting = {
  siteName: 'Chahal Events',
  tagline: 'Luxury Event Management & Production Studio',
  contactEmail: 'hello@chahalevents.in',
  contactPhone: '+91 98765 43210',
  secondaryPhone: '+91 172 400 8820',
  address: 'SCO 42, 2nd Floor, Sector 17-E, Chandigarh, 160017, India',
  addressLine1: 'SCO 42, 2nd Floor, Sector 17-E',
  addressLine2: 'Chandigarh, 160017, India',
  hours: 'Mon – Sat · 10:00 AM – 7:00 PM IST',
  consultationNote: 'Studio visits & private consultations available by appointment.',
  socialLinks: {
    instagram: 'https://instagram.com/chahalevents',
    facebook: 'https://facebook.com/chahaleventsindia',
    youtube: 'https://youtube.com/@chahaleventsfilms',
    linkedin: 'https://linkedin.com/company/chahal-events',
    pinterest: '',
    twitter: '',
  },
  seoDefaults: {
    metaTitle: 'Chahal Events — Luxury Event Management',
    metaDescription:
      'Curated Indian weddings, corporate summits, bespoke floral decor, and intelligent lighting by Chahal Events.',
    metaKeywords: [
      'Chahal Events',
      'luxury wedding planner',
      'corporate events India',
      'destination wedding Udaipur',
      'event management Chandigarh',
    ],
    ogImage: '/images/hero-wedding.jpg',
    canonicalBaseUrl: 'https://chahalevents.in',
  },
  cookieConfig: {
    enabled: true,
    bannerText:
      'We use cookies to enhance your browsing experience and understand how visitors explore Chahal Events.',
    essentialOnlyDefault: false,
    analyticsEnabled: true,
    marketingEnabled: false,
  },
  appVersion: {
    current: '1.0.0',
    releaseDate: new Date(),
    notes: 'Initial MongoDB Atlas public catalog release.',
  },
};

const runSeed = async () => {
  try {
    await connectDB();

    console.log('[Seed] Clearing existing public collections...');
    await Promise.all([
      Banner.deleteMany({}),
      Service.deleteMany({}),
      Portfolio.deleteMany({}),
      ContentPage.deleteMany({}),
      SiteSetting.deleteMany({}),
    ]);

    console.log('[Seed] Inserting sample Chahal Events data...');
    const [banners, services, portfolio, contentPages, setting] = await Promise.all([
      Banner.insertMany(seedBanners),
      Service.insertMany(seedServices),
      Portfolio.insertMany(seedPortfolio),
      ContentPage.insertMany(seedContentPages),
      SiteSetting.create(seedSiteSetting),
    ]);

    console.log(
      `[Seed] Success: ${banners.length} banners, ${services.length} services, ${portfolio.length} portfolio items, ${contentPages.length} content pages, 1 site setting (${setting.siteName}).`
    );

    // Ensure default admin account exists without wiping existing user accounts
    const adminEmail = 'admin@chahalevents.com';
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('Admin@123', salt);
      await User.create({
        name: 'Chahal Events Admin',
        email: adminEmail,
        password: hashedPassword,
        phone: '+91 98765 43210',
        role: 'admin',
      });
      console.log(`[Seed] Created default admin account: ${adminEmail}`);
    } else {
      console.log(`[Seed] Default admin account already exists: ${adminEmail}`);
    }
  } catch (error) {
    console.error(`[Seed] Failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
    console.log('[Seed] MongoDB connection closed.');
  }
};

runSeed();
