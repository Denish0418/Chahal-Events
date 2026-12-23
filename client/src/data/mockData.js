export const HERO_BANNERS = [
  {
    id: 'luxury-weddings',
    eyebrow: 'Royal Celebrations',
    title: 'Timeless Indian Weddings, Crafted to Perfection',
    subtitle:
      'From heritage palace mandaps in Udaipur to luminous sangeet evenings in Chandigarh, we orchestrate multi-day celebrations that feel effortless and unforgettable.',
    imageUrl: '/images/hero-wedding.jpg',
    primaryCta: { label: 'Explore Services', to: '/services' },
    secondaryCta: { label: 'Enquire Now', to: '/enquiry' },
  },
  {
    id: 'corporate-summits',
    eyebrow: 'Brand & Leadership',
    title: 'Signature Corporate Summits & Gala Evenings',
    subtitle:
      'Architectural stage design, executive hospitality, and precision show-calling for annual conferences, product launches, and black-tie awards nights.',
    imageUrl: '/images/hero-corporate.jpg',
    primaryCta: { label: 'Explore Services', to: '/services' },
    secondaryCta: { label: 'Enquire Now', to: '/enquiry' },
  },
  {
    id: 'bespoke-decor',
    eyebrow: 'Spatial Artistry',
    title: 'Bespoke Floral & Architectural Stage Decor',
    subtitle:
      'Custom-built sets, cascading orchid installations, sculpted brass lighting, and rich textile draping designed uniquely around your venue and narrative.',
    imageUrl: '/images/hero-decor.jpg',
    primaryCta: { label: 'Explore Services', to: '/services' },
    secondaryCta: { label: 'Enquire Now', to: '/enquiry' },
  },
];

export const IMPACT_STATS = [
  { value: '250+', label: 'Events Executed' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '12+', label: 'Cities Covered' },
  { value: '8+', label: 'Years Experience' },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discovery Consultation',
    shortDesc: 'We listen to your vision, guest count, preferred dates, venue style, and budget.',
    fullDesc:
      'Every celebration begins with an in-depth discovery session—in person at our Chandigarh studio or over video. We map out cultural traditions, event flow, guest demographics, hospitality expectations, and realistic investment ranges.',
    deliverables: [
      'Event scope & multi-day itinerary outline',
      'Venue shortlist & date feasibility',
      'Indicative budget architecture',
    ],
  },
  {
    number: '02',
    title: 'Concept & Visual Design',
    shortDesc: 'Moodboards, spatial 3D layouts, floral palettes, and curated lighting plans.',
    fullDesc:
      'Our creative directors translate your story into tangible aesthetics—pairing custom color stories, bespoke mandap or stage renders, table styling mockups, and lighting choreography so you can visualize every corner before fabrication begins.',
    deliverables: [
      'Custom moodboards & color palette',
      '3D stage, mandap & seating renders',
      'Entertainment & culinary curation',
    ],
  },
  {
    number: '03',
    title: 'Planning & Vendor Sync',
    shortDesc: 'Contract negotiation, production schedules, artist management, and logistics.',
    fullDesc:
      'We become your single point of command—coordinating florists, fabricators, caterers, AV engineers, photographers, hospitality desks, and artist riders. Detailed minute-by-minute run sheets keep every stakeholder aligned.',
    deliverables: [
      'Master production timeline & run sheet',
      'Verified vendor & artist contracting',
      'RSVP, travel & room-block coordination',
    ],
  },
  {
    number: '04',
    title: 'Flawless Execution',
    shortDesc: 'Dedicated on-ground directors ensuring seamless cues from setup to farewell.',
    fullDesc:
      'On show days, our senior producers, technical leads, and hospitality stewards arrive well ahead of load-in. We oversee structural safety, sound checks, floral freshness, lighting cues, and guest comfort so you remain completely present in the moment.',
    deliverables: [
      'Full on-site production & show-calling',
      'Dedicated VIP & family shadow team',
      'Post-event wrap & vendor settlement',
    ],
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    icon: 'Crown',
    title: 'Bespoke Creative Direction',
    description:
      'No recycled templates. Every mandap, keynote stage, and dinner setting is designed exclusively for your story and venue architecture.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Single-Point Accountability',
    description:
      'One senior producer owns timelines, vendor quality, fabrication safety, and show-day execution across all event functions.',
  },
  {
    icon: 'Users',
    title: 'Curated Artisan Network',
    description:
      'Direct partnerships with India’s top floral stylists, acoustic engineers, celebrity artists, culinary teams, and heritage venues.',
  },
  {
    icon: 'Clock',
    title: 'Precision Run-of-Show',
    description:
      'Minute-by-minute production decks ensure lighting transitions, artist cues, catering service, and rituals flow effortlessly.',
  },
  {
    icon: 'Sparkles',
    title: 'Transparent Budgeting',
    description:
      'Itemized cost sheets with clear line-item allocations so you retain complete visibility before confirming any vendor.',
  },
  {
    icon: 'MapPin',
    title: 'Pan-India Execution',
    description:
      'Trusted logistics and on-ground teams across Chandigarh, Delhi NCR, Udaipur, Jaipur, Goa, Amritsar, Shimla, and Mumbai.',
  },
];

export const SERVICE_CATEGORIES = [
  'All',
  'Wedding',
  'Corporate',
  'Decor',
  'Sound & Lighting',
  'Private',
];

export const SERVICES = [
  {
    id: 'srv-wedding-planning',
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
  },
  {
    id: 'srv-corporate-events',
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
  },
  {
    id: 'srv-stage-floral-decor',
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
  },
  {
    id: 'srv-sound-lighting',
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
  },
  {
    id: 'srv-destination-events',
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
  },
  {
    id: 'srv-private-parties',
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
  },
];

export const PORTFOLIO_EVENT_TYPES = [
  'All',
  'Wedding',
  'Corporate',
  'Destination',
  'Decor',
  'Sangeet',
  'Private Gala',
];

export const PORTFOLIO_ITEMS = [
  {
    id: 'pf-mehta-singh-udaipur',
    title: 'The Royal Lakeside Union of Aanya & Kabir',
    slug: 'royal-lakeside-union-aanya-kabir',
    eventType: 'Destination',
    clientName: 'Mehta & Singh Families',
    displayDate: 'November 2025',
    location: 'Udaipur, Rajasthan',
    coverImage: '/images/service-destination.jpg',
    guestCount: '320 Guests',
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
    id: 'pf-chandigarh-grand-wedding',
    title: 'An Eternal Heritage Celebration at The Oberoi Lawn',
    slug: 'eternal-heritage-celebration-oberoi',
    eventType: 'Wedding',
    clientName: 'Gill & Kapoor Families',
    displayDate: 'December 2025',
    location: 'Chandigarh, Punjab',
    coverImage: '/images/hero-wedding.jpg',
    guestCount: '550 Guests',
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
    id: 'pf-north-india-tech-summit',
    title: 'Verve Annual Leadership Summit & Awards Gala',
    slug: 'verve-annual-leadership-summit',
    eventType: 'Corporate',
    clientName: 'Verve FinTech India',
    displayDate: 'September 2025',
    location: 'Gurugram, Delhi NCR',
    coverImage: '/images/hero-corporate.jpg',
    guestCount: '700 Delegates',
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
    id: 'pf-gilded-floral-reception',
    title: 'Gilded Ivory Reception Stage & Couture Styling',
    slug: 'gilded-ivory-reception-stage',
    eventType: 'Decor',
    clientName: 'Bedi Family',
    displayDate: 'October 2025',
    location: 'Ludhiana, Punjab',
    coverImage: '/images/hero-decor.jpg',
    guestCount: '480 Guests',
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
    id: 'pf-electric-sangeet-night',
    title: 'Starlight Sangeet & Concert Production',
    slug: 'starlight-sangeet-concert-production',
    eventType: 'Sangeet',
    clientName: 'Sandhu & Brar Families',
    displayDate: 'January 2026',
    location: 'Amritsar, Punjab',
    coverImage: '/images/service-lighting.jpg',
    guestCount: '620 Guests',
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
        url: '/images/service-private.jpg',
        caption: 'Outdoor rooftop cocktail bar adjacent to the main hall',
      },
    ],
    isFeatured: true,
  },
  {
    id: 'pf-silver-jubilee-rooftop',
    title: '25th Anniversary Rooftop Cocktail Soirée',
    slug: 'silver-jubilee-rooftop-cocktail-soiree',
    eventType: 'Private Gala',
    clientName: 'Mr. & Mrs. Malhotra',
    displayDate: 'February 2026',
    location: 'New Delhi',
    coverImage: '/images/service-private.jpg',
    guestCount: '140 Guests',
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

export const ABOUT_DATA = {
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
};

export const FAQ_CATEGORIES = ['All', 'Booking', 'Pricing', 'Execution'];

export const FAQS = [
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
];

export const SITE_CONTACT = {
  brand: 'Chahal Events',
  tagline: 'Luxury Event Management & Production Studio',
  phone: '+91 98765 43210',
  secondaryPhone: '+91 172 400 8820',
  email: 'hello@chahalevents.in',
  addressLine1: 'SCO 42, 2nd Floor, Sector 17-E',
  addressLine2: 'Chandigarh, 160017, India',
  hours: 'Mon – Sat · 10:00 AM – 7:00 PM IST',
  consultationNote: 'Studio visits & private consultations available by appointment.',
  socialLinks: [
    { label: 'Instagram', handle: '@chahalevents', href: 'https://instagram.com' },
    { label: 'Facebook', handle: 'Chahal Events India', href: 'https://facebook.com' },
    { label: 'YouTube', handle: 'Chahal Events Films', href: 'https://youtube.com' },
    { label: 'LinkedIn', handle: 'Chahal Events Studio', href: 'https://linkedin.com' },
  ],
};
