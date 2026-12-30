import type { GrowthStation } from '../utils/proposalMath';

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
  address: '61C Zulfiqar Avenue, DHA Phase 8, Karachi',
  fullAddress: '61C Zulfiqar Avenue, DHA Phase 8 (Zulfiqar & Al Murtaza Commercial Area), Karachi',
  city: 'Karachi, Pakistan',
  hours: 'Daily · 12:00 PM to 1:00 AM',
  capacityNote: 'Multi floor dining with ground lounge & 40 to 45 seat upper deck',
  deliveryRating: '4.1 / 5.0 public Foodpanda listing',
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
  feyaaLogoRose: './assets/logos/feyaa-rose.png',
  feyaaLogoIvory: './assets/logos/feyaa-ivory.png',
  feyaaLogoEspresso: './assets/logos/feyaa-espresso.png',
  rexLogoIvory: './assets/logos/rex-ivory.png',
  rexLogoEspresso: './assets/logos/rex-espresso.png',
  rexLogoTeal: './assets/logos/rex-teal.png',
};

export const CHAPTER_ONE_DATA = {
  eyebrow: 'Chapter 01 · The Opportunity',
  headline: 'Strong Venue Presence. Time to Build a Repeatable Digital Demand System.',
  intro:
    'Feyáa holds a standout address on Zulfiqar Avenue with multi floor dining, recognizable rose coral branding, and cultural credibility. This focused growth partnership turns that equity into consistent daytime footfall, evening tables, and private upper deck bookings.',
  consequencesOfInaction: [
    {
      title: 'Underutilized Daytime Hours',
      detail: 'Revenue concentrates late at night without targeted 12:00 PM to 5:00 PM outreach.',
    },
    {
      title: 'Unstructured Upper Deck Enquiries',
      detail: 'Private 40 to 45 guest bookings rely on word of mouth instead of an active DM and WhatsApp flow.',
    },
    {
      title: 'Missed Local Search Traffic',
      detail: 'Nearby Phase 8 diners searching Google Maps discover competitors with higher review activity.',
    },
  ],
  immediateGains: [
    {
      title: 'Consistent Monthly Presence',
      detail: '12 Reels and 8 static or carousel posts published every month to keep Feyáa top of mind.',
    },
    {
      title: 'Daypart Balanced Demand',
      detail: 'Geo fenced paid campaigns driving weekday afternoon visits and weekend dinner tables.',
    },
    {
      title: 'Direct Booking Routing',
      detail: 'Streamlined Instagram DM and WhatsApp concierge handling table and private event enquiries.',
    },
  ],
};

export const AUDIT_DATA = {
  assetsBuilt: [
    {
      title: 'Distinctive Rose Coral Identity',
      evidence: 'Verified brand asset',
      detail: 'The handwritten Feyáa script (#EA8B89) stands apart from generic dark cafe branding in Phase 8.',
    },
    {
      title: 'Cultural & Founder Credibility',
      evidence: 'Verified coverage',
      detail: 'Association with Adnan Siddiqui and French Gastronomy Week creates immediate hospitality prestige.',
    },
    {
      title: 'Multi Floor Venue & Upper Deck',
      evidence: 'Verified layout',
      detail: 'Separate ground lounge and 45 guest upper deck allow both casual visits and private events.',
    },
    {
      title: 'Recognizable Signature Menu',
      evidence: 'Verified public menu',
      detail: 'Hero plates such as Baked Feta, The Feyaa Palette, and Triomisu anchor repeat dining interest.',
    },
  ],
  strategicOpportunities: [
    {
      title: 'Structured Content Cadence',
      status: 'Core deliverable',
      detail: 'Replace sporadic posting with a disciplined monthly calendar of 12 Reels and 8 static or carousel posts.',
    },
    {
      title: 'Google Business Profile & Maps',
      status: 'Audit at kickoff',
      detail: 'Updated venue details, fresh stills, and table side review prompts to capture local Phase 8 searches.',
    },
    {
      title: 'Direct DM & WhatsApp Enquiry Flow',
      status: 'Operational focus',
      detail: 'Route table reservations and upper deck group enquiries cleanly through instant WhatsApp links.',
    },
    {
      title: 'Repeat Guest Retention',
      status: 'Audit at kickoff',
      detail: 'Build an opt in VIP broadcast list to bring first time guests back for seasonal launches.',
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
    category: 'Specialty Coffee Bar',
    positioning: 'Espresso first neighborhood bar focused on daily pours and light bites.',
    advantage: 'Strong commuter habit and clear single focus identity.',
    marketOpportunity: 'Limited full course dining and private group hosting.',
    rexCounterStrategy: 'Highlight Feyáa as DHA Phase 8’s all day culinary and group dining destination.',
  },
  {
    id: 'soul',
    name: "Sou'l Coffee",
    location: 'Zulfiqar Commercial, DHA Phase 8',
    category: 'Minimalist Coffee Stop',
    positioning: 'Quick pickup and understated aesthetic sit down coffee stop.',
    advantage: 'Fast routine visits from nearby residents.',
    marketOpportunity: 'Small footprint lacks evening dining atmosphere or private upper deck space.',
    rexCounterStrategy: 'Promote afternoon comfort and relaxed evening hospitality across both floors.',
  },
  {
    id: 'bon-panier',
    name: 'Bon Panier',
    location: 'DHA Phase 8, Karachi',
    category: 'French Bakery & Market',
    positioning: 'Upscale bakery and pantry hybrid with strong public Google rating.',
    advantage: 'Strong morning pastry footfall and local search reputation.',
    marketOpportunity: 'Earlier daytime close leaves late evening dining open.',
    rexCounterStrategy: 'Grow Google review velocity and own evening traffic through 1:00 AM.',
  },
  {
    id: 'bougainvillea',
    name: 'House of Bougainvillea',
    location: 'Al Murtaza Commercial Lane 1',
    category: 'Established Cafe Group',
    positioning: 'Backed by the Espresso group with predictable all day dining.',
    advantage: 'Multi generational group trust and familiar operations.',
    marketOpportunity: 'Less intimate and independent than a curated boutique venue.',
    rexCounterStrategy: 'Reinforce Feyáa’s distinctive identity and curated upper deck gatherings.',
  },
  {
    id: 'cafenook-rooftops',
    name: 'The Café Nook & Rooftops',
    location: 'Zulfiqar & Al Murtaza Lanes',
    category: 'Late Night Social Venues',
    positioning: 'Casual 24/7 hangouts and open air rooftop dining.',
    advantage: 'High post 10 PM group traffic.',
    marketOpportunity: 'Rooftops face weather and noise; casual spots trade off refinement.',
    rexCounterStrategy: 'Position Feyáa’s climate controlled upper deck as the refined late night option.',
  },
];

export const GROWTH_STATIONS: GrowthStation[] = [
  {
    id: 'brand-direction',
    number: '01',
    title: 'Brand Direction & Visual System',
    shortLabel: 'Brand Direction',
    classification: 'content',
    classificationLabel: 'Content & Creative',
    zoneLabel: 'Visual Identity',
    coordinates: { x: 18, y: 24 },
    layerDepth: 1,
    problemSolved: 'External digital channels need consistent visual cohesion reflecting Feyáa’s venue standard.',
    executionStrategy: 'Standardize color grading, typography, and grid layout around Feyáa’s rose coral and obsidian identity.',
    monthlyActivities: [
      'Monthly visual direction & campaign planning',
      'Cohesive grid layouts & Story template system',
      'Unified color grading across all assets',
    ],
    commercialContribution: 'Strengthens brand recall and supports premium Phase 8 pricing.',
    indicators: ['Profile to action rate', 'Brand search interest', 'Post save rate'],
  },
  {
    id: 'content-production',
    number: '02',
    title: 'Monthly Production (12 Reels + 8 Posts)',
    shortLabel: 'Content Studio',
    classification: 'content',
    classificationLabel: 'Content & Creative',
    zoneLabel: 'On Site Production',
    coordinates: { x: 36, y: 58 },
    layerDepth: 2,
    problemSolved: 'Irregular content leaves Feyáa’s dining room and menu underrepresented online.',
    executionStrategy: 'Scheduled on site shoots delivering 12 Reels and 8 static or carousel posts every month.',
    monthlyActivities: [
      '12 edited Reels delivered monthly',
      '8 designed static or carousel posts monthly',
      'Planned on site capture sessions at 61C Zulfiqar Avenue',
    ],
    commercialContribution: 'Drives consistent awareness and keeps every daypart visible.',
    indicators: ['Monthly reach', 'Content consistency', 'Engagement rate'],
  },
  {
    id: 'social-management',
    number: '03',
    title: 'Social Media & Community Management',
    shortLabel: 'Social Desk',
    classification: 'content',
    classificationLabel: 'Content & Creative',
    zoneLabel: 'Instagram @feyaa_cafe',
    coordinates: { x: 54, y: 24 },
    layerDepth: 1,
    problemSolved: 'Unstructured calendars and slow replies lose high intent dining enquiries.',
    executionStrategy: 'Full calendar publishing, copywriting, Stories upkeep, Highlights curation, and prompt inbox triage.',
    monthlyActivities: [
      'Publishing schedule across 20 monthly feed assets',
      'Active Stories updates & Highlight organization',
      'Comment moderation & guest DM routing',
    ],
    commercialContribution: 'Turns @feyaa_cafe into a reliable daily communication channel.',
    indicators: ['DM enquiry volume', 'Story taps', 'Response speed'],
  },
  {
    id: 'paid-acquisition',
    number: '04',
    title: 'Geo Fenced Performance Advertising',
    shortLabel: 'Paid Demand',
    classification: 'demand',
    classificationLabel: 'Demand & Awareness',
    zoneLabel: 'DHA Phases 5 to 8',
    coordinates: { x: 76, y: 28 },
    layerDepth: 3,
    problemSolved: 'Organic reach alone misses nearby diners and weekday traffic windows.',
    executionStrategy: 'Targeted Meta and Instagram campaigns segmented by DHA and Clifton radius and daypart.',
    monthlyActivities: [
      'Daytime and evening audience segmentation',
      'Upper deck private booking ad sets',
      'Weekly creative testing & budget pacing',
    ],
    commercialContribution: 'Steadies weekday occupancy and generates trackable booking leads.',
    indicators: ['Cost per enquiry', 'Direction clicks', 'Reach in target radius'],
  },
  {
    id: 'local-seo-gbp',
    number: '05',
    title: 'Google Business Profile & Local Maps',
    shortLabel: 'Local Maps',
    classification: 'discovery',
    classificationLabel: 'Trust & Discovery',
    zoneLabel: 'Zulfiqar Ave Pin',
    coordinates: { x: 24, y: 76 },
    layerDepth: 2,
    problemSolved: 'High intent nearby searchers pick venues with stronger Maps profiles and recent reviews.',
    executionStrategy: 'Optimize Google Business Profile categories, imagery, hours, and table side review prompts.',
    monthlyActivities: [
      'Monthly GBP visual & update management',
      'Table side QR review prompt rollout',
      'Local keyword alignment for Phase 8 discovery',
    ],
    commercialContribution: 'Captures nearby walk in demand organically.',
    indicators: ['Maps direction taps', 'Review velocity', 'Search impressions'],
  },
  {
    id: 'whatsapp-concierge',
    number: '06',
    title: 'Direct Booking & WhatsApp Concierge',
    shortLabel: 'Booking Flow',
    classification: 'conversion',
    classificationLabel: 'Conversion & Retention',
    zoneLabel: 'DM & WhatsApp Desk',
    coordinates: { x: 50, y: 72 },
    layerDepth: 3,
    problemSolved: 'Manual back and forth across DMs delays table and upper deck confirmations.',
    executionStrategy: 'Configure pre filled WhatsApp booking prompts, automated DM greeting flows, and private event enquiry capture.',
    monthlyActivities: [
      'Instagram DM to WhatsApp routing setup',
      'Pre filled reservation & group inquiry templates',
      'Coordination with host desk response standards',
    ],
    commercialContribution: 'Converts social attention directly into confirmed covers.',
    indicators: ['Confirmed table enquiries', 'Upper deck leads', 'Reply time'],
  },
  {
    id: 'creator-community',
    number: '07',
    title: 'Creator Tables & Local PR',
    shortLabel: 'Creator Table',
    classification: 'demand',
    classificationLabel: 'Demand & Awareness',
    zoneLabel: 'Upper Deck Hosting',
    coordinates: { x: 78, y: 68 },
    layerDepth: 2,
    problemSolved: 'Ad hoc influencer barters fail to build durable credibility with Phase 8 diners.',
    executionStrategy: 'Curate selective local tastings with vetted Karachi food and lifestyle voices aligned to Feyáa.',
    monthlyActivities: [
      'Creator vetting & invitation coordination',
      'Campaign brief alignment & scheduling',
      'Post amplification across social & paid ads',
    ],
    commercialContribution: 'Builds authentic word of mouth and high trust social proof.',
    indicators: ['Earned reach', 'Creator referrals', 'Attributed enquiries'],
  },
  {
    id: 'analytics-retention',
    number: '08',
    title: 'Retention & Executive Reporting',
    shortLabel: 'Reporting',
    classification: 'conversion',
    classificationLabel: 'Conversion & Retention',
    zoneLabel: 'Monthly Scorecard',
    coordinates: { x: 64, y: 48 },
    layerDepth: 3,
    problemSolved: 'Vanity metrics hide whether marketing actually fills seats.',
    executionStrategy: 'Deliver concise monthly reporting tying reach, Maps activity, ads, and bookings together alongside VIP guest follow up.',
    monthlyActivities: [
      'Executive monthly performance scorecard',
      'Paid spend & enquiry attribution summary',
      'Next month optimization priorities',
    ],
    commercialContribution: 'Keeps partnership decisions grounded in commercial results.',
    indicators: ['Booking trend', 'Repeat guest opt ins', 'Campaign efficiency'],
  },
];

export const DISCOVERY_JOURNEY_STAGES = [
  {
    id: 'discover',
    step: '01',
    label: 'Local Discovery',
    channel: 'Google Maps · Instagram',
    currentFriction: 'Nearby Phase 8 guests miss Feyáa when fresh imagery and reviews lag behind neighboring spots.',
    rexArchitecture: 'Active Reels, static/carousel posts, and an optimized Google Maps pin keep Feyáa visible across local searches.',
  },
  {
    id: 'inquire',
    step: '02',
    label: 'Instant Enquiry',
    channel: 'Instagram DMs · Bio Link',
    currentFriction: 'Interested diners drop off when hours, floor options, or event details require slow manual replies.',
    rexArchitecture: 'Structured Story highlights and automated DM prompts answer FAQs and route guests straight to booking.',
  },
  {
    id: 'confirm',
    step: '03',
    label: 'Table Confirmation',
    channel: 'WhatsApp Concierge',
    currentFriction: 'Group and 40 to 45 guest upper deck requests get buried in crowded chat threads.',
    rexArchitecture: 'One tap WhatsApp messages collect party size, preferred floor, and date cleanly for rapid confirmation.',
  },
  {
    id: 'retain',
    step: '04',
    label: 'Repeat Visits',
    channel: 'QR Reviews · VIP Broadcast',
    currentFriction: 'First time visitors leave without posting a review or staying connected for future launches.',
    rexArchitecture: 'Subtle table side QR prompts build Maps reputation while opt in WhatsApp lists encourage return visits.',
  },
];

export const MONTHLY_DELIVERABLES = [
  {
    count: '12',
    label: 'Reels / Month',
    detail: 'Fully planned, shot, edited, and formatted short form vertical videos published to schedule.',
  },
  {
    count: '08',
    label: 'Static / Carousel Posts',
    detail: 'Branded editorial graphics, menu spotlights, announcements, and multi slide carousels.',
  },
  {
    count: '20',
    label: 'Total Feed Assets',
    detail: 'Balanced weekly publishing cadence supported by captions, Stories, and community management.',
  },
];

export const ROADMAP_PHASES = [
  {
    phase: 'Days 01 to 30',
    title: 'Setup & Production Launch',
    deliverables: [
      'Brand visual guidelines & publishing calendar locked',
      'Google Business Profile optimization & QR review setup',
      'Instagram DM to WhatsApp booking flow live',
      'Month 1 production: 12 Reels & 8 static or carousel posts',
    ],
  },
  {
    phase: 'Days 31 to 60',
    title: 'Demand & Local Reach',
    deliverables: [
      'Geo fenced Meta ad sets live for daytime & evening windows',
      'Curated local creator tasting coordinated on the upper deck',
      'Month 2 delivery: 12 Reels & 8 static or carousel posts',
      'Bi weekly performance check ins with host desk feedback',
    ],
  },
  {
    phase: 'Days 61 to 90',
    title: 'Scale & Retention',
    deliverables: [
      'Top performing ad sets scaled for bookings & events',
      'VIP WhatsApp guest broadcast cadence activated',
      'Month 3 delivery: 12 Reels & 8 static or carousel posts',
      '90 day commercial review & Q2 growth roadmap',
    ],
  },
];

export const COMMERCIAL_CONFIG = {
  initialEngagementMonths: 3,
  monthlyRetainerPkr: 350000,
  packageName: 'All Inclusive Digital Growth Retainer',
  packageInclusions: [
    'Brand Strategy & Monthly Art Direction',
    '12 Produced & Edited Reels Every Month',
    '8 Designed Static / Carousel Posts Every Month',
    'Full Social Media Calendar, Publishing & Stories',
    'On Site Production Days at 61C Zulfiqar Avenue',
    'Geo Fenced Meta & Instagram Paid Ad Management',
    'Google Business Profile & Local Maps Optimization',
    'DM & WhatsApp Table Booking Concierge Flow',
    'Curated Local Creator & PR Coordination',
    'Monthly Executive Commercial Performance Report',
  ],
  terms: [
    'All inclusive monthly fee of PKR 350,000 covers every service listed above with no hidden item charges.',
    'Initial term of 3 months (90 day execution cycle), moving to rolling monthly renewal thereafter.',
    'Paid media ad budget is billed directly by Meta and Google to Feyáa’s own account for full transparency.',
    'Invoices are billed monthly in advance; all raw footage, designs, and ad data stay 100% owned by Feyáa.',
  ],
};
