import type { AddOnOption, GrowthStation } from '../utils/proposalMath';

export const AGENCY_INFO = {
  name: 'Rex Media',
  website: 'https://www.rexmedia.ae',
  email: 'contact@rexmedia.ae',
  phoneDisplay: '+92 310 290 8090',
  phoneRaw: '+923102908090',
  phoneLink: 'tel:+923102908090',
  whatsappLink: 'https://wa.me/923102908090',
  instagramHandle: '@rexmedia.ae',
  instagramUrl: 'https://www.instagram.com/rexmedia.ae/',
};

export const CLIENT_PROFILE = {
  name: 'Feyáa',
  handle: '@feyaa_cafe',
  instagramUrl: 'https://www.instagram.com/feyaa_cafe/',
  address: '61-C Zulfiqar Avenue, DHA Phase 8 (Zulfiqar & Al Murtaza Commercial Area), Karachi',
  city: 'Karachi, Pakistan',
  hours: 'Daily · 12:00 PM – 1:00 AM',
  capacityNote: 'Multi-floor dining space with ground coffee bar & ~40–45 guest upper deck',
  deliveryRating: '4.1 / 5.0 on Foodpanda Karachi (public listing)',
  subdomain: 'feyaa.rexmedia.ae',
  brandHex: '#EA8B89',
  espressoHex: '#1C1514',
  signatureDishes: [
    'Baked Feta with Hot Honey & Baguette',
    'The Feyaa Palette (Trio of Signature Dips)',
    'Gambas Pil Pil & Chicken Mushroom Crepes',
    'Burrata Chicken Croissant & Beef Smash Burgers',
    'Triomisu (Classic & Matcha) & Croissant Pudding',
    'Spanish Latte, Tiramisu Latte & Specialty Matcha',
  ],
};

export const IMAGES = {
  heroCafe: './src/assets/images/feyaa_hero_cafe_1798547204624.jpg',
  signatureTable: './src/assets/images/feyaa_signature_table_1798547207063.jpg',
  espressoTiramisu: './src/assets/images/feyaa_espresso_tiramisu_1798547204659.jpg',
  upperDeck: './src/assets/images/feyaa_upper_deck_1798547207801.jpg',
  feyaaLogoRose: './assets/logos/feyaa-rose.png',
  feyaaLogoIvory: './assets/logos/feyaa-ivory.png',
  feyaaLogoEspresso: './assets/logos/feyaa-espresso.png',
  rexLogoIvory: './assets/logos/rex-ivory.png',
  rexLogoEspresso: './assets/logos/rex-espresso.png',
  rexLogoTeal: './assets/logos/rex-teal.png',
};

export const CHAPTER_ONE_DATA = {
  eyebrow: 'Chapter 01 · The Business Opportunity',
  headline:
    'Celebrated Around the Table in Phase 8. Does Your Digital Presence Capture the Guests Who Haven’t Walked In Yet?',
  intro:
    'Feyáa occupies a rare physical position on Zulfiqar Avenue: an upscale, multi-floor dining cafe backed by recognizable cultural equity, a distinctive rose-coral signature identity, and signature plates like Baked Feta, The Feyaa Palette, and homemade Triomisu. Yet across Karachi’s fastest-growing specialty cafe corridor, digital discovery—not kitchen execution—increasingly decides who captures weekday coffee traffic, private upper-deck bookings, and high-intent searchers.',
  consequencesOfInaction: [
    {
      title: 'Off-Peak Daytime Seats Stay Underutilized',
      detail:
        'Without targeted afternoon espresso and croissant campaigns between 12:00 PM and 5:00 PM, daily revenue remains heavily compressed into late-evening peaks.',
    },
    {
      title: 'Margin Erosion to Aggregators',
      detail:
        'Relying primarily on third-party delivery listings for menu browsing and ordering forfeits direct guest data and recurring table relationships.',
    },
    {
      title: 'Unstructured Event & Upper-Deck Enquiries',
      detail:
        'An upper deck seating 40–45 guests is a high-margin asset for corporate mixers, birthdays, and tastings—but without a dedicated enquiry flow, bookings rely on word of mouth.',
    },
    {
      title: 'Competitors Own Zulfiqar Search Intent',
      detail:
        'Nearby Phase 8 coffee bars and bakeries capture "best cafe DHA Phase 8" and Google Maps discovery when standalone web authority and review velocity are missing.',
    },
  ],
  immediateGains: [
    {
      title: 'Own the Standalone Digital Front Door',
      detail:
        'Launch a mobile-first dining & reservation presence so guests searching Feyáa discover the menu, interior atmosphere, and instant WhatsApp table booking directly.',
    },
    {
      title: 'Fill the 12:00 PM – 5:00 PM Coffee Window',
      detail:
        'Position Feyáa’s specialty espresso bar, Matcha program, and croissant sandwiches as DHA Phase 8’s refined daytime meeting and remote-work address.',
    },
    {
      title: 'Monetize the 45-Seat Upper Deck Year-Round',
      detail:
        'Package private tastings, intimate dinners, and branded creator evenings into a predictable monthly hospitality revenue line.',
    },
    {
      title: 'Turn Culinary Craft into High-Intent Content',
      detail:
        'Translate table-side theater—hot honey pouring over Baked Feta, cocoa dusting on Triomisu, and iced Tiramisu Latte builds—into structured acquisition Reels.',
    },
  ],
};

export const AUDIT_DATA = {
  assetsBuilt: [
    {
      title: 'Distinctive Handwritten Rose Identity',
      evidence: 'Verified brand asset',
      detail:
        'The Feyáa handwritten script in signature rose-coral (#EA8B89) already carries editorial personality—distinct from generic dark industrial coffee branding along Zulfiqar.',
    },
    {
      title: 'Cultural Credibility & Founder Equity',
      evidence: 'Verified public coverage',
      detail:
        'Association with Adnan Siddiqui and participation in events such as Karachi’s French Gastronomy Week establish immediate hospitality prestige and PR memorability.',
    },
    {
      title: 'Multi-Floor Architecture & 45-Guest Upper Deck',
      evidence: 'Verified venue layout',
      detail:
        'Unlike single-room grab-and-go coffee bars in Phase 8, Feyáa has physical separation for casual coffee downstairs and curated dining or private bookings upstairs.',
    },
    {
      title: 'Memorable Signature Menu Anchors',
      evidence: 'Verified menu & vlogs',
      detail:
        'Hero items like Baked Feta, The Feyaa Palette, Gambas Pil Pil, Burrata Chicken Croissant, and classic/matcha Triomisu give Feyáa clear culinary differentiation.',
    },
  ],
  strategicOpportunities: [
    {
      title: 'No Standalone Official Website & Reservation Portal',
      status: 'Verified gap',
      detail:
        'Public discovery currently routes guests to third-party food delivery menus and review aggregators rather than a dedicated brand-owned feyaa.pk table and menu experience.',
    },
    {
      title: 'High-Intent Local Search & Google Maps Capture',
      status: 'Requires GBP audit access',
      detail:
        'Structured Google Business Profile categories, menu item highlights, fresh photography, and systematic dine-in review prompts can convert nearby Phase 8 searchers.',
    },
    {
      title: 'Balanced Daypart Demand (Afternoon vs. Late Night)',
      status: 'Operational observation',
      detail:
        'Operating 12:00 PM to 1:00 AM gives Feyáa a 13-hour window; targeted creative for lunch meetings, specialty matcha, and dessert afternoons reduces evening dependency.',
    },
    {
      title: 'Owned Guest CRM & Repeat Retention Loop',
      status: 'Requires POS / WhatsApp check',
      detail:
        'Converting one-time vlog-driven visitors into regular Phase 8 patrons requires structured WhatsApp VIP broadcasts, seasonal menu drops, and loyalty touchpoints.',
    },
  ],
};

export interface CompetitorProfile {
  id: string;
  name: string;
  location: string;
  category: string;
  positioning: string;
  advantage: string;
  marketOpportunity: string;
  rexCounterStrategy: string;
}

export const COMPETITORS: CompetitorProfile[] = [
  {
    id: 'mondo',
    name: 'Mondo Coffee Bar',
    location: 'Zulfiqar Avenue, DHA Phase 8',
    category: 'Direct Specialty Coffee Bar',
    positioning:
      'Espresso-first neighborhood coffee bar directly on Zulfiqar Avenue, focused on specialty pours and light cafe bites.',
    advantage:
      'Clear single-minded coffee purist identity that attracts daily caffeine commuters and solo cafe regulars.',
    marketOpportunity:
      'Purist coffee bars have a limited full-course dining and group dessert appeal compared to Feyáa’s multi-floor kitchen.',
    rexCounterStrategy:
      'Position Feyáa’s daytime program around "Specialty Coffee Meets Elevated Culinary Plates"—pairing Cortado & Matcha flights with Burrata Croissants and Baked Feta.',
  },
  {
    id: 'soul',
    name: "Sou'l Coffee",
    location: 'Zulfiqar Commercial, DHA Phase 8',
    category: 'Minimalist Grab-and-Go & Sit-Down',
    positioning:
      'Minimalist specialty coffee stop in the Zulfiqar commercial grid tailored to quick pick-ups and understated aesthetic sessions.',
    advantage:
      'Fast routine habit formation among nearby residents and young professionals seeking quick, low-friction specialty coffee.',
    marketOpportunity:
      'Minimalist footprints lack atmospheric evening hospitality, expansive plated starters, and private upper-deck hosting.',
    rexCounterStrategy:
      'Introduce a streamlined WhatsApp express takeaway & afternoon pairing menu for Phase 8 regulars, bridging weekday convenience with evening ambiance.',
  },
  {
    id: 'bon-panier',
    name: 'Bon Panier',
    location: 'DHA Phase 8, Karachi',
    category: 'French Bakery, Gourmet Market & Cafe',
    positioning:
      'Upscale French bakery and gourmet pantry hybrid with strong morning pastry momentum and a high public Google rating (~4.6★).',
    advantage:
      'Strong search reputation, artisanal bakery credibility, and repeat daytime grocery/pastry footfall.',
    marketOpportunity:
      'Closes earlier as a bakery-market model and focuses less on late-evening dinner culture until 1:00 AM.',
    rexCounterStrategy:
      'Accelerate Feyáa’s dine-in Google review velocity and highlight French-inspired craft dishes (Chicken Mushroom Crepes, Croissant Pudding, Triomisu) through midnight.',
  },
  {
    id: 'bougainvillea',
    name: 'House of Bougainvillea',
    location: 'Zulfiqar & Al Murtaza Commercial Lane 1',
    category: 'Established Cafe Group (Espresso Lineage)',
    positioning:
      'Backed by the established Espresso Coffee Houses group, offering structured all-day dining and familiar cafe consistency.',
    advantage:
      'Instant group trust, operational predictability, and broad multi-generational appeal in DHA.',
    marketOpportunity:
      'Legacy chain familiarity can feel less intimate or culturally curated than an independent signature dining room.',
    rexCounterStrategy:
      'Lean into Feyáa’s boutique identity, signature rose-coral editorial aesthetic, and curated cultural moments (tasting menus, upper-deck acoustic/chef nights).',
  },
  {
    id: 'cafenook-rooftops',
    name: 'The Café Nook & Zulfiqar Rooftops',
    location: 'Al Murtaza Lane 2 & Zulfiqar Avenue',
    category: '24/7 Hangout & Late-Night Rooftop Dining',
    positioning:
      'Competes for late-night social groups—either via 24/7 board-game casual energy (The Café Nook) or open-air rooftop dining (Altitude / Casa Bistro).',
    advantage:
      'Captures post-10 PM youth hangouts and group celebration traffic across Phase 8.',
    marketOpportunity:
      'Casual 24/7 spots trade off culinary refinement; rooftops face Karachi humidity and noise during peak summer/monsoon months.',
    rexCounterStrategy:
      'Market Feyáa’s climate-controlled upper deck as Phase 8’s premier intimate dinner and dessert sanctuary—open until 1:00 AM with zero outdoor compromise.',
  },
];

export const COMPETITIVE_MOATS = [
  {
    title: 'All-Day Culinary Depth + Specialty Espresso',
    detail:
      'Bridge the gap between purist coffee bars and full-service bistros—owning the 12:00 PM lunch meeting through the 12:30 AM Triomisu and Spanish Latte crowd.',
  },
  {
    title: 'Private Upper-Deck Experience Economy',
    detail:
      'Turn the 40–45 person upper floor into a bookable hospitality product with pre-fixed Feyaa Palette & Baked Feta tasting packages.',
  },
  {
    title: 'Direct Search & Editorial Brand Recall',
    detail:
      'Pair Feyáa’s unmistakable rose script with structured SEO, Maps authority, and high-craft Reels so diners seek Feyáa by name rather than scrolling delivery apps.',
  },
];

export const GROWTH_STATIONS: GrowthStation[] = [
  {
    id: 'brand-direction',
    number: '01',
    title: 'Brand Positioning & Visual Direction',
    shortLabel: 'Brand Direction',
    classification: 'content',
    classificationLabel: 'Content & Creative',
    zoneLabel: 'Brand Core & Identity',
    coordinates: { x: 18, y: 24 },
    layerDepth: 1,
    problemSolved:
      'Feyáa has a memorable rose script mark (#EA8B89), yet its external digital footprint does not consistently convey its upscale culinary and interior atmosphere.',
    executionStrategy:
      'Codify a cohesive hospitality visual language—combining warm espresso surfaces, travertine tones, and rose-coral accents across digital menus, social grids, table tents, and Reels.',
    monthlyActivities: [
      'Monthly visual art direction & seasonal campaign lookbooks',
      'Digital & print-ready typography templates for specials and table cards',
      'Consistent color grading rules for all food and beverage photography',
    ],
    commercialContribution:
      'Justifies premium DHA Phase 8 menu pricing (PKR 1,300–2,000+) at first glance before a guest checks prices.',
    indicators: ['Instagram profile-to-action rate', 'Brand search volume', 'Creative save rate'],
  },
  {
    id: 'culinary-production',
    number: '02',
    title: 'Culinary & Espresso Content Production',
    shortLabel: 'Culinary Reels',
    classification: 'content',
    classificationLabel: 'Content & Creative',
    zoneLabel: 'Ground Espresso Bar & Pass',
    coordinates: { x: 36, y: 58 },
    layerDepth: 2,
    problemSolved:
      'Relying on ad-hoc customer clips or sporadic phone shots undersells signature craftsmanship like Baked Feta honey pours and layered Triomisu.',
    executionStrategy:
      'Run structured on-site production days in Phase 8 capturing macro sensory Reels, barista workflows, dish assembly, and evening hospitality atmosphere.',
    monthlyActivities: [
      '2 dedicated on-site shoot days per month at 61-C Zulfiqar Avenue',
      '12–16 high-craft short-form Reels + 20 editorial stills per month',
      'Seasonal hero product spotlights (Matcha, Croissant Sandwiches, Mocktails)',
    ],
    commercialContribution:
      'Elevates signature items into recognizable craving triggers that drive intentional dine-in visits.',
    indicators: ['Reel completion rate', 'Shares per post', 'Hero dish order mix'],
  },
  {
    id: 'social-management',
    number: '03',
    title: 'Social Media & Community Orchestration',
    shortLabel: 'Social Desk',
    classification: 'content',
    classificationLabel: 'Content & Creative',
    zoneLabel: 'Instagram @feyaa_cafe',
    coordinates: { x: 54, y: 24 },
    layerDepth: 1,
    problemSolved:
      'Inconsistent posting cadences and unmanaged story replies cause high-intent diners asking for table availability or menu items to drop off.',
    executionStrategy:
      'Manage a structured 4-to-5x weekly editorial calendar paired with curated Story highlights (Menu, Upper Deck, Hours, Location) and rapid DM enquiry routing.',
    monthlyActivities: [
      'Weekly publishing calendar across Reels, carousels, and daily Stories',
      'DM response playbook routing reservations directly to host WhatsApp',
      'Curated UGC reposting & guest tag amplification',
    ],
    commercialContribution:
      'Turns @feyaa_cafe from a passive gallery into a live concierge and table-booking channel.',
    indicators: ['DM-to-reservation volume', 'Weekly reach in Karachi', 'Story link taps'],
  },
  {
    id: 'paid-acquisition',
    number: '04',
    title: 'Geo-Fenced Performance Marketing',
    shortLabel: 'Paid Demand',
    classification: 'demand',
    classificationLabel: 'Demand & Awareness',
    zoneLabel: 'DHA Phase 5–8 & Clifton Radius',
    coordinates: { x: 76, y: 28 },
    layerDepth: 3,
    problemSolved:
      'Organic reach alone limits discovery to existing followers, leaving afternoon weekday tables and new Phase 8 residents untapped.',
    executionStrategy:
      'Deploy hyper-local Meta and Instagram ad sets geo-fenced around DHA Phases 5–8, Clifton, and Shahrah-e-Faisal corporate corridors segmented by daypart.',
    monthlyActivities: [
      'Daytime "Coffee, Matcha & Croissant" ads targeting 11 AM–4 PM local radius',
      'Evening dining & dessert campaigns targeting Thursday–Sunday groups',
      'Upper-deck private gathering lead generation campaigns',
    ],
    commercialContribution:
      'Smooths weekday table occupancy and generates measurable bookings at a controlled cost per enquiry.',
    indicators: ['Cost per WhatsApp booking', 'Click-to-Directions volume', 'ROAS on event leads'],
  },
  {
    id: 'local-seo-gbp',
    number: '05',
    title: 'Local SEO, Google Maps & AI Discovery',
    shortLabel: 'Local SEO & Maps',
    classification: 'discovery',
    classificationLabel: 'Trust & Discovery',
    zoneLabel: 'Zulfiqar Avenue Maps Pin',
    coordinates: { x: 24, y: 76 },
    layerDepth: 2,
    problemSolved:
      'Diners searching "best cafe DHA Phase 8" or asking AI tools for Karachi dining spots rely heavily on Google Business Profile depth, structured web data, and recent reviews.',
    executionStrategy:
      'Optimize Feyáa’s Google Business Profile, structured schema markup, menu item indexing, and ethical table-side QR review prompts to build authentic rating momentum.',
    monthlyActivities: [
      'Full Google Business Profile optimization & weekly visual updates',
      'Structured table-side QR review flow targeting satisfied dine-in guests',
      'Local search & Generative Engine Optimization (GEO) entity structuring',
    ],
    commercialContribution:
      'Captures high-intent "near me" footfall along Zulfiqar Avenue without paying recurring ad clicks.',
    indicators: ['Maps direction taps', 'Google review velocity & rating', 'Non-branded search impressions'],
  },
  {
    id: 'web-conversion',
    number: '06',
    title: 'Digital Front Door & Reservation Flow',
    shortLabel: 'Web & Booking',
    classification: 'conversion',
    classificationLabel: 'Conversion & Retention',
    zoneLabel: 'Standalone Web & WhatsApp Desk',
    coordinates: { x: 50, y: 72 },
    layerDepth: 3,
    problemSolved:
      'Without a dedicated website, guests rely on fragmented Foodpanda listings that strip away Feyáa’s dine-in atmosphere and offer no upper-deck booking path.',
    executionStrategy:
      'Architect a fast, mobile-first web portal (feyaa.pk) featuring an interactive digital menu, instant table/WhatsApp reservation, and an upper-deck event brief form.',
    monthlyActivities: [
      'Continuous landing page conversion optimization & seasonal menu updates',
      'Direct WhatsApp pre-filled booking links with party size & time',
      'Event & corporate tasting enquiry tracking',
    ],
    commercialContribution:
      'Captures direct high-margin dine-in and group reservations while retaining 100% of guest relationship data.',
    indicators: ['Menu-to-booking conversion rate', 'Upper-deck enquiries/month', 'Mobile page load speed'],
  },
  {
    id: 'creator-community',
    number: '07',
    title: 'Curated Creator Tables & Gastronomy PR',
    shortLabel: 'Creator Table',
    classification: 'demand',
    classificationLabel: 'Demand & Awareness',
    zoneLabel: 'Upper Deck Tasting Table',
    coordinates: { x: 78, y: 68 },
    layerDepth: 2,
    problemSolved:
      'Unstructured influencer barters create erratic spikes with low-intent followers instead of building genuine lifestyle credibility in Karachi.',
    executionStrategy:
      'Host curated 8–10 seat monthly tasting evenings on the upper deck with selective Karachi food, architecture, and lifestyle creators aligned with Feyáa’s aesthetic.',
    monthlyActivities: [
      'Vetted micro-creator & tastemaker invitation curation',
      'Coordinated seasonal dish launches & cultural evening concepts',
      'Usage-rights negotiation so top creator clips fuel paid ads',
    ],
    commercialContribution:
      'Generates compounding social proof and reusable high-trust creative assets for performance campaigns.',
    indicators: ['Creator-attributed reservations', 'Earned media reach', 'Paid ad performance of UGC'],
  },
  {
    id: 'analytics-retention',
    number: '08',
    title: 'Guest Retention & Commercial Reporting',
    shortLabel: 'Retention & KPIs',
    classification: 'conversion',
    classificationLabel: 'Conversion & Retention',
    zoneLabel: 'Executive Revenue Dashboard',
    coordinates: { x: 64, y: 48 },
    layerDepth: 3,
    problemSolved:
      'Without linking marketing metrics to table covers, average ticket size, and repeat visits, agencies report vanity likes instead of commercial impact.',
    executionStrategy:
      'Implement a clean monthly executive scorecard tracking enquiries, Maps directions, WhatsApp VIP broadcast opt-ins, and seasonal repeat-visit offers.',
    monthlyActivities: [
      'Monthly commercial performance & footfall correlation review',
      'WhatsApp VIP list building for new menu previews & festive nights',
      'Quarterly menu engineering insights (top-clicked vs. top-ordered dishes)',
    ],
    commercialContribution:
      'Increases guest lifetime value and gives Feyáa ownership clear visibility into marketing ROI.',
    indicators: ['Repeat guest opt-in list', 'Cost per acquired table', 'Monthly commercial attribution'],
  },
];

export const DISCOVERY_JOURNEY_STAGES = [
  {
    id: 'discover',
    step: '01',
    label: 'Local & Social Discovery',
    channel: 'Google Maps · Instagram Reels · Creator Tables',
    currentFriction:
      'Prospective Phase 8 guests see isolated clips or Foodpanda prices without experiencing Feyáa’s multi-floor setting or full menu story.',
    rexArchitecture:
      'Geo-fenced Reels and optimized Google Business Profile photography showcase the Zulfiqar Avenue dining room, espresso bar, and signature dishes in context.',
  },
  {
    id: 'consider',
    step: '02',
    label: 'Menu & Atmosphere Exploration',
    channel: 'Dedicated Web Experience (feyaa.pk)',
    currentFriction:
      'No standalone website exists today, forcing high-intent guests to piece together menus and vibes from third-party aggregators.',
    rexArchitecture:
      'A fast mobile-first menu & dining showcase highlights Baked Feta, The Feyaa Palette, Triomisu, and upper-deck capacity with clear pricing and dietary tags.',
  },
  {
    id: 'convert',
    step: '03',
    label: 'Frictionless Table & Deck Booking',
    channel: 'WhatsApp Concierge · DM Automation',
    currentFriction:
      'Guests wanting to reserve a birthday table or 30-person upper-deck gathering face manual back-and-forth across phone calls or unmonitored DMs.',
    rexArchitecture:
      'One-tap WhatsApp booking pre-fills party size, floor preference (Ground Cafe vs. Upper Deck), and preferred time between 12:00 PM and 1:00 AM.',
  },
  {
    id: 'retain',
    step: '04',
    label: 'Reputation & Repeat Patronage',
    channel: 'Table-Side Review Loop · VIP Broadcasts',
    currentFriction:
      'Happy dine-in guests leave without posting a Google review or joining an owned list for seasonal launches.',
    rexArchitecture:
      'Subtle table-side QR prompts grow verified Google reviews while building an opt-in VIP guest list for limited tasting nights and new dessert drops.',
  },
];

export const CONTENT_PILLARS = [
  {
    number: '01',
    pillar: 'Table-Side Sensory Craft',
    cadence: '2x Weekly · Reels',
    focus: 'Baked Feta hot-honey pours, Gambas Pil Pil sizzle, cocoa dusting on Triomisu, and layered iced lattes.',
    objective: 'Craving creation & shareable saves across Karachi food circles.',
  },
  {
    number: '02',
    pillar: 'Daytime Coffee & Croissant Club',
    cadence: '2x Weekly · Reels & Stories',
    focus: 'Cortado, Spanish Latte, Matcha, and Burrata Chicken Croissants positioned for 12:00 PM–5:00 PM Phase 8 visits.',
    objective: 'Lift weekday afternoon footfall and specialty beverage ticket share.',
  },
  {
    number: '03',
    pillar: 'Upper-Deck Evenings & Culture',
    cadence: '1x Weekly · Editorial Carousel / Reel',
    focus: 'Intimate 40–45 guest gatherings, French Gastronomy-caliber pairings, and warm evening hospitality till 1:00 AM.',
    objective: 'Drive private dining, birthday, and corporate mixer enquiries.',
  },
  {
    number: '04',
    pillar: 'People, Craft & Guest Proof',
    cadence: 'Ongoing · Stories & Highlights',
    focus: 'Barista precision, kitchen prep, authentic diner reactions, and curated creator tables.',
    objective: 'Build local trust and repeat neighborhood familiarity.',
  },
];

export const ROADMAP_PHASES = [
  {
    phase: 'Days 01 – 30',
    title: 'Foundation, Identity Lock & Digital Front Door',
    deliverables: [
      'Brand visual playbook & photography color system aligned to #EA8B89 rose and warm espresso',
      'Full Google Business Profile overhaul + table-side QR review & WhatsApp booking kit',
      'First 2-day on-site culinary & espresso shoot at 61-C Zulfiqar Avenue',
      'Instagram bio, Highlights architecture, and DM-to-WhatsApp routing live',
    ],
    milestone: 'Clean digital conversion path ready before paid traffic scales.',
  },
  {
    phase: 'Days 31 – 60',
    title: 'Production Rhythm & Daypart Demand',
    deliverables: [
      '12–16 bespoke Reels + weekly editorial Stories published on consistent schedule',
      'Geo-fenced Meta campaigns live for DHA Phase 5–8 & Clifton (Daytime Coffee vs. Evening Dining)',
      'Inaugural curated Upper-Deck Creator Tasting Evening (8–10 vetted Karachi voices)',
      'Launch of signature dish story arcs (The Feyaa Palette, Baked Feta, Triomisu)',
    ],
    milestone: 'Measurable lift in afternoon coffee traffic and WhatsApp table bookings.',
  },
  {
    phase: 'Days 61 – 90',
    title: 'Upper-Deck Pipeline, Optimization & Retention',
    deliverables: [
      'Creative winning-hook scaling on paid ads using top-performing culinary & creator reels',
      'Dedicated Upper-Deck Private Event & Corporate Mixer package rollout',
      'VIP WhatsApp guest broadcast launch for seasonal menu drops',
      '90-day commercial attribution review & Q2 growth roadmap',
    ],
    milestone: 'Predictable multi-channel acquisition and direct guest retention engine.',
  },
];

export const COMMERCIAL_CONFIG = {
  initialEngagementMonths: 3,
  monthlyRetainerPkr: 240000,
  recommendedMonthlyAdSpendPkr: 120000,
  retainerInclusions: [
    '01. Brand Strategy & Monthly Art Direction',
    '02. Two Monthly On-Site Photo & Video Production Days (Karachi)',
    '03. Full Instagram & TikTok Content Management (12–16 Reels + Stories/mo)',
    '04. Geo-Fenced Meta & Instagram Performance Ad Management',
    '05. Google Business Profile, Local SEO & Review Velocity System',
    '06. WhatsApp Booking & DM Concierge Funnel Setup & Optimization',
    '07. Monthly Creator Table Coordination (Creator F&B cost borne by venue)',
    '08. Monthly Executive Commercial & Footfall Attribution Report',
  ],
  addOns: [
    {
      id: 'standalone-web',
      title: 'Standalone Digital Menu & Table Reservation Site (feyaa.pk)',
      billingType: 'one_time',
      pricePkr: 145000,
      summary:
        'Bespoke mobile-first website with interactive visual menu, direct WhatsApp table booking, and upper-deck event brief capture (one-time build).',
    },
    {
      id: 'upper-deck-sprint',
      title: 'Upper-Deck Private Events & Corporate Catering Sales Kit',
      billingType: 'one_time',
      pricePkr: 65000,
      summary:
        'Curated PDF lookbook, tiered tasting menus, and dedicated lead-capture landing flow for 25–45 guest private bookings.',
    },
    {
      id: 'menu-photography',
      title: 'Full Seasonal Menu & Delivery Platform Photo Refresh',
      billingType: 'monthly',
      pricePkr: 45000,
      summary:
        'Additional monthly studio-lit catalog photography for Foodpanda, seasonal drinks, and in-store table printables.',
    },
  ] as AddOnOption[],
  terms: [
    'Initial partnership commitment of 3 months (90-day build, test, and scale cycle), transitioning to rolling monthly renewal thereafter.',
    'Meta / Google paid advertising budget (recommended PKR 100,000–150,000/mo) is paid directly by Feyáa via client ad account for 100% spend transparency.',
    'Retainer invoices are billed 100% in advance at the start of each service month; one-time web/creative builds are billed 50% on kickoff and 50% on launch.',
    'All creative raw assets, ad account data, website code, and guest lists remain 100% owned by Feyáa.',
  ],
};
