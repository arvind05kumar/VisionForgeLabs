export const CONTACT_INFO = {
  email: 'hello@visionforgelabs.in',
  phoneDisplay: '+91 95013 03799',
  phoneHref: 'tel:+919501303799',
  whatsappUrl: 'https://wa.me/919501303799',
} as const;

/** Builds a pre-filled mailto: URL targeting hello@visionforgelabs.in and triggers it. */
export function openMailtoDraft(subject: string, lines: string[]): string {
  const body = lines.join('\n');
  const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoUrl;
  return mailtoUrl;
}

export interface ReelItem {
  id: string;
  number: string;
  title: string;
  views: string;
  duration: string;
  tag: string;
  bgGradient: string;
  accent: string;
  caption: string;
}

export interface PortfolioItem {
  id: string;
  name: string;
  category: string;
  tag: 'Website' | 'App' | 'AI SaaS';
  barLabel: string;
  caption: string;
  ctaLabel: string;
  palette: [string, string, string];
  metrics: string;
  image?: string;
  liveUrl?: string;
  showcaseFrame?: boolean;
}

export interface CaseStudyItem {
  id: string;
  stopNumber: number;
  caseCode: string;
  metric: string;
  metricLabel: string;
  title: string;
  subtitle: string;
  sector: string;
  badgeBg: string;
  quote: string;
  summary: string;
  deliverables: string[];
  timeline: string;
  palette: [string, string];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconBg: string;
  iconType: 'web' | 'app' | 'marketing' | 'seo' | 'ai';
  highlights: string[];
}

export interface TeamMember {
  id: string;
  badgeNo: string;
  name: string;
  role: string;
  lovesBuilding: string;
  quote: string;
  tenure: string;
  shirtColor: string;
  bgTint: string;
  skinTone: string;
  hairColor: string;
  glasses?: boolean;
}

export interface CulturePhoto {
  id: string;
  caption: string;
  shape: 'wide' | 'tall';
  bg: string;
  accent: string;
  useRealPhoto?: boolean;
}

export interface TestimonialItem {
  id: string;
  tiltClass: 't1' | 't2' | 't3' | 't4';
  duration: string;
  name: string;
  company: string;
  quote: string;
  bgGradient: string;
  accent: string;
  initials: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const CLIENT_BRANDS = [
  { name: 'Kaya Naturals', mark: 'leaf' },
  { name: 'SwiftCart', mark: 'bolt' },
  { name: 'FinPulse AI', mark: 'pulse' },
  { name: 'Verdant Labs', mark: 'spark' },
  { name: 'LoomPay', mark: 'grid' },
  { name: 'MedBridge', mark: 'cross' },
  { name: 'Veloce Mobility', mark: 'orbit' },
  { name: 'UrbanNest', mark: 'arch' },
] as const;

export const REELS_DATA: ReelItem[] = [
  {
    id: 'r1',
    number: '01',
    title: 'How we shipped a D2C checkout in 11 days',
    views: '412K views',
    duration: '0:44',
    tag: 'BUILD IN PUBLIC',
    bgGradient: 'linear-gradient(160deg, #092047 0%, #0160FB 60%, #07142E 100%)',
    accent: '#7CD0FF',
    caption: 'Breaking down every micro-interaction that lifted conversion by 38%.',
  },
  {
    id: 'r2',
    number: '02',
    title: 'Why 90% of startup landing pages lose trust',
    views: '680K views',
    duration: '0:52',
    tag: 'DESIGN TEARDOWN',
    bgGradient: 'linear-gradient(160deg, #0D2D66 0%, #2B8DFB 60%, #081838 100%)',
    accent: '#BAE3FF',
    caption: 'Before/after redesign of a SaaS hero fold in under 45 seconds.',
  },
  {
    id: 'r3',
    number: '03',
    title: 'Zero to ₹23L GMV in Week 1 — App Stack',
    views: '295K views',
    duration: '0:39',
    tag: 'FOUNDER STORY',
    bgGradient: 'linear-gradient(160deg, #0A2552 0%, #1978E5 60%, #071630 100%)',
    accent: '#9BD9FF',
    caption: 'React Native + edge caching + instant UPI deep links.',
  },
  {
    id: 'r4',
    number: '04',
    title: 'Inside Vision Forge Labs studio sprint',
    views: '520K views',
    duration: '0:48',
    tag: 'STUDIO LIFE',
    bgGradient: 'linear-gradient(160deg, #0E3168 0%, #4AB6F7 65%, #0B1930 100%)',
    accent: '#FFFFFF',
    caption: 'Monday Figma wireframes to Friday production deploy.',
  },
  {
    id: 'r5',
    number: '05',
    title: 'Building an AI Voice Agent for clinics',
    views: '810K views',
    duration: '0:58',
    tag: 'AI & LLM',
    bgGradient: 'linear-gradient(160deg, #0031A5 0%, #0160FB 58%, #07142E 100%)',
    accent: '#7CD0FF',
    caption: 'Sub-400ms latency Hindi + English appointment booking.',
  },
  {
    id: 'r6',
    number: '06',
    title: 'How AEO gets your brand cited by ChatGPT',
    views: '340K views',
    duration: '0:41',
    tag: 'SEO + AEO',
    bgGradient: 'linear-gradient(160deg, #0C2A5A 0%, #2484F5 58%, #081734 100%)',
    accent: '#CBE6FF',
    caption: 'Structured entity graphs and answer-first product pages.',
  },
  {
    id: 'r7',
    number: '07',
    title: 'Our 3-step MVP scope rule for founders',
    views: '920K views',
    duration: '0:46',
    tag: 'FOUNDER ADVICE',
    bgGradient: 'linear-gradient(160deg, #0A2454 0%, #1772E8 58%, #091B3A 100%)',
    accent: '#7CD0FF',
    caption: 'Cut 60% of feature bloat and launch before your runway blinks.',
  },
  {
    id: 'r8',
    number: '08',
    title: 'Friday launch ritual at Vision Forge Labs',
    views: '265K views',
    duration: '0:34',
    tag: 'TEAM CULTURE',
    bgGradient: 'linear-gradient(160deg, #0F3570 0%, #3CAEFF 60%, #0B1930 100%)',
    accent: '#E2F2FF',
    caption: 'Every shipped release gets the team demo & coffee.',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p7',
    name: 'Prasad Studio',
    category: 'Wedding Photography & Films',
    tag: 'Website',
    barLabel: 'prasadstudio.visionforgelabs.in',
    caption: 'Prasad Studio — Cinematic wedding storytelling built for “Aapki Shaadi, Hamari Kahani”.',
    ctaLabel: 'Visit live preview ↗',
    palette: ['#18130B', '#D9B65C', '#F8F4EC'],
    metrics: 'Wedding showcase · Date & WhatsApp booking',
    image: '/images/project7.jpg',
    liveUrl: 'https://prasadstudio.visionforgelabs.in/',
    showcaseFrame: true,
  },
  {
    id: 'p5',
    name: 'E-Cell CGC Landran',
    category: 'Startup Ecosystem Platform',
    tag: 'Website',
    barLabel: 'ecellcgc.in',
    caption: 'E-Cell CGC Landran — A bold, kinetic platform for student founders — Think. Build. Become.',
    ctaLabel: 'Visit live preview ↗',
    palette: ['#E4F1FF', '#0044CC', '#0B1930'],
    metrics: '1,000+ members · 15+ startups · 20+ speakers',
    image: '/images/project5.jpeg',
    liveUrl: 'https://ecellcgc.in',
  },
  {
    id: 'p1',
    name: 'Bloom Infotech',
    category: 'Custom PC Builds & Tech Store',
    tag: 'Website',
    barLabel: 'bloom-infotech.vercel.app',
    caption: 'Bloom Infotech — A premium tech-shopping and PC-building experience built for Bhagalpur’s gaming community.',
    ctaLabel: 'Visit live preview ↗',
    palette: ['#E0EEFF', '#0160FB', '#0B1930'],
    metrics: '5,000+ happy customers · 500+ products',
    image: '/images/project1.jpeg',
    liveUrl: 'https://bloom-infotech.vercel.app',
  },
  {
    id: 'p2',
    name: 'The Lady Fashion',
    category: 'Sarees & Ethnic Wear Storefront',
    tag: 'Website',
    barLabel: 'lady-fashion.vercel.app',
    caption: 'The Lady Fashion — A premium checkout and shopping experience designed for handpicked, timeless sarees.',
    ctaLabel: 'Visit live preview ↗',
    palette: ['#D8ECFF', '#4AB6F7', '#0031A5'],
    metrics: '100% authentic sarees · Weekly drops',
    image: '/images/project2.jpeg',
    liveUrl: 'https://lady-fashion.vercel.app',
  },
  {
    id: 'p3',
    name: 'Little Idli',
    category: 'South Indian Kitchen & Ordering',
    tag: 'Website',
    barLabel: 'little-idli.vercel.app',
    caption: 'Little Idli — A warm, appetite-first ordering experience for authentic South Indian taste.',
    ctaLabel: 'Visit live preview ↗',
    palette: ['#EBF5FF', '#0160FB', '#0B1930'],
    metrics: 'Appetite-first menu & instant ordering',
    image: '/images/project3.jpeg',
    liveUrl: 'https://little-idli.vercel.app',
  },
  {
    id: 'p4',
    name: 'Geetanjali',
    category: 'Jewellery & Cosmetics Showcase',
    tag: 'Website',
    barLabel: 'geetanjali-bgp.vercel.app',
    caption: 'Geetanjali — A refined gold & cosmetics showcase built for elegance defined, beauty refined.',
    ctaLabel: 'Visit live preview ↗',
    palette: ['#DCEEFF', '#2484F5', '#091E42'],
    metrics: '4.8★ Google Rating · Direct Call & Maps',
    image: '/images/project4.jpeg',
    liveUrl: 'https://geetanjali-bgp.vercel.app',
  },
  {
    id: 'p6',
    name: "Calcutta d'Rasoi",
    category: 'Bengali Restaurant & Café',
    tag: 'Website',
    barLabel: 'calcutta-d-rasoi-website-bwur.vercel.app',
    caption: "Calcutta d'Rasoi — An elegant Bengali dining experience with menu, bookings, and warm storytelling.",
    ctaLabel: 'Visit live preview ↗',
    palette: ['#EDF6FF', '#4AB6F7', '#0031A5'],
    metrics: 'Restaurant & Café modes · Table booking',
    image: '/images/project6.jpeg',
    liveUrl: 'https://calcutta-d-rasoi-website-bwur.vercel.app',
  },
];

export interface ProcessStage {
  stopNumber: number;
  stepLabel: string;
  title: string;
  deliverable: string;
  description: string;
  quote: string;
  badgeBg: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    stopNumber: 1,
    stepLabel: 'STEP 01 · WEEK 1',
    title: 'Discover',
    deliverable: 'Audit & Opportunity Map',
    description:
      'We audit your market, competitors, unit economics, and customer friction points to isolate where engineering and brand craft create unfair leverage.',
    quote: '“Every great launch begins by spotting the hidden leverage.”',
    badgeBg: '#DCEEFF',
  },
  {
    stopNumber: 2,
    stepLabel: 'STEP 02 · WEEK 1–2',
    title: 'Strategize',
    deliverable: 'System & Growth Blueprint',
    description:
      'Information architecture, technical stack selection, funnel messaging, and KPI milestones locked into a transparent build blueprint.',
    quote: '“Clarity before code cuts months off your roadmap.”',
    badgeBg: '#EBF5FF',
  },
  {
    stopNumber: 3,
    stepLabel: 'STEP 03 · WEEK 2–4',
    title: 'Design',
    deliverable: 'Interactive Design System',
    description:
      'High-contrast editorial typography, custom design tokens, interactive prototypes, and motion choreography reviewed in live Figma sessions.',
    quote: '“Motion and craft that make visitors stop and trust.”',
    badgeBg: '#CFE7FF',
  },
  {
    stopNumber: 4,
    stepLabel: 'STEP 04 · WEEK 4–7',
    title: 'Build',
    deliverable: 'Production Web, App & AI',
    description:
      'Clean Next.js, mobile, and LLM engineering shipped in weekly staging sprints with automated checks, edge speed, and full IP ownership.',
    quote: '“Weekly live demos you can click, test, and feel.”',
    badgeBg: '#E2F0FF',
  },
  {
    stopNumber: 5,
    stepLabel: 'STEP 05 · WEEK 7–8',
    title: 'Launch',
    deliverable: 'QA, Analytics & Go-Live',
    description:
      '95+ Lighthouse audits, SEO + AEO schema wiring, telemetry dashboards, and zero-downtime deployment straight into production.',
    quote: '“Launch night feels calm when every gate is checked.”',
    badgeBg: '#D4E9FF',
  },
  {
    stopNumber: 6,
    stepLabel: 'STEP 06 · ONGOING',
    title: 'Grow',
    deliverable: 'CRO, ASO & AI Scaling',
    description:
      'Post-launch conversion experiments, App Store optimization, AEO citation loops, and rapid iterations that compound real revenue.',
    quote: '“Shipping is day one—compounding traction is the goal.”',
    badgeBg: '#E6F2FF',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'c1',
    stopNumber: 1,
    caseCode: 'CASE 01',
    metric: '₹32L',
    metricLabel: 'Seed Grant & Pre-Seed Raised',
    title: 'EcoLoop Recycling',
    subtitle: 'Consumer pickup app + municipal fleet dashboard built in 7 weeks.',
    sector: 'CleanTech App',
    badgeBg: '#E0EEFF',
    quote: '“From a scrap-pickup idea to a state-backed startup.”',
    summary:
      'EcoLoop came to Vision Forge Labs with a rough deck and zero code. We designed their brand identity, built the doorstep pickup app (iOS & Android), automated route batching for riders, and shipped an investor-ready impact dashboard that helped them secure ₹32L in state grants and angel backing.',
    deliverables: ['Product Strategy', 'Android & iOS App', 'Rider Dispatch Engine', 'Investor Deck UI'],
    timeline: '7 Weeks',
    palette: ['#DCEEFF', '#0160FB'],
  },
  {
    id: 'c2',
    stopNumber: 2,
    caseCode: 'CASE 02',
    metric: '₹23L',
    metricLabel: 'Month-1 Revenue Unlocked',
    title: 'ZestCrate Pantry',
    subtitle: 'Custom headless D2C storefront with 1-click bundle builder & UPI.',
    sector: 'D2C Commerce',
    badgeBg: '#D6EBFF',
    quote: '“A checkout rebuild that doubled repeat orders in 30 days.”',
    summary:
      'ZestCrate struggled with a sluggish template store and 68% cart drop-off. We engineered a lightning-fast custom storefront with an interactive snack-box builder, instant WhatsApp order updates, and AEO-structured product pages—crossing ₹23L in its very first 30 days.',
    deliverables: ['Custom Storefront', 'Bundle Builder UX', 'Checkout Optimization', 'SEO + AEO Schema'],
    timeline: '5 Weeks',
    palette: ['#E8F3FF', '#0044CC'],
  },
  {
    id: 'c3',
    stopNumber: 3,
    caseCode: 'CASE 03',
    metric: '₹2Cr',
    metricLabel: 'Enterprise ARR Pipeline',
    title: 'ForgePilot AI',
    subtitle: 'Multi-agent B2B workflow copilot with RAG memory & live analytics.',
    sector: 'AI & LLM SaaS',
    badgeBg: '#EAF4FF',
    quote: '“Shipped an AI copilot MVP in 6 weeks that closed enterprise deals.”',
    summary:
      'ForgePilot needed a production-grade LLM product—not a brittle wrapper. Vision Forge Labs architected their document ingestion pipeline, citation-backed chat workspace, SOC2-ready role permissions, and interactive sales demo site, fueling ₹2Cr+ in qualified enterprise pipeline.',
    deliverables: ['LLM Architecture', 'RAG Citations UI', 'Enterprise Web App', 'Brand & Motion Site'],
    timeline: '6 Weeks',
    palette: ['#CFE7FF', '#0160FB'],
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 's1',
    title: 'Website development',
    description: 'High-converting marketing sites, custom storefronts & web apps built for speed.',
    iconBg: '#DCEEFF',
    iconType: 'web',
    highlights: ['Next.js & React architecture', '95+ Lighthouse performance', 'Bespoke motion & CMS'],
  },
  {
    id: 's2',
    title: 'App development',
    description: 'Cross-platform iOS & Android apps engineered from zero to App Store launch.',
    iconBg: '#EBF5FF',
    iconType: 'app',
    highlights: ['React Native & Flutter', 'Offline-first & push flows', 'Play Store & App Store release'],
  },
  {
    id: 's3',
    title: 'App marketing',
    description: 'Launch creatives, ASO, paid acquisition & retention funnels that compound installs.',
    iconBg: '#CFE7FF',
    iconType: 'marketing',
    highlights: ['App Store Optimization (ASO)', 'High-hook UGC & motion ads', 'Lifecycle retention loops'],
  },
  {
    id: 's4',
    title: 'SEO + AEO',
    description: 'Rank on Google AND get recommended by ChatGPT, Perplexity & AI search.',
    iconBg: '#E2F0FF',
    iconType: 'seo',
    highlights: ['Technical SEO & Core Web Vitals', 'Answer Engine Optimization (AEO)', 'Entity & schema graphs'],
  },
  {
    id: 's5',
    title: 'AI & LLM development',
    description: 'Custom AI agents, RAG copilots, voice bots & workflow automation in production.',
    iconBg: '#D4E9FF',
    iconType: 'ai',
    highlights: ['Multi-agent orchestration', 'Private RAG & eval harnesses', 'Low-latency voice & chat'],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  { id: 't1', badgeNo: '#001', name: 'Arvind Kumar', role: 'Founder', lovesBuilding: '0-to-1 founder MVPs', quote: 'Ship fast, polish harder.', tenure: '4 years at Vision Forge', shirtColor: '#4AB6F7', bgTint: '#E2F1FF', skinTone: '#D99B72', hairColor: '#0B1930' },
  { id: 't2', badgeNo: '#002', name: 'Pranay Kumar', role: 'Co-founder', lovesBuilding: 'Zero-latency web & AI systems', quote: 'Clean architecture scales.', tenure: '4 years at Vision Forge', shirtColor: '#0160FB', bgTint: '#DCEEFF', skinTone: '#D4916A', hairColor: '#0B1930' },
  { id: 't3', badgeNo: '#003', name: 'Kabir Mehta', role: 'Head of Design', lovesBuilding: 'Tactile brand systems', quote: 'Every pixel earns its rent.', tenure: '3 years at Vision Forge', shirtColor: '#0B1930', bgTint: '#EAF4FF', skinTone: '#E5AE87', hairColor: '#1B1B1B', glasses: true },
  { id: 't4', badgeNo: '#004', name: 'Rohan Nair', role: 'Lead AI Architect', lovesBuilding: 'Multi-agent RAG pipelines', quote: 'Evals before prompts.', tenure: '2.5 years at Vision Forge', shirtColor: '#2484F5', bgTint: '#D8ECFF', skinTone: '#C8855D', hairColor: '#0B1930', glasses: true },
  { id: 't5', badgeNo: '#005', name: 'Meera Kapoor', role: 'Mobile Lead', lovesBuilding: '60fps native gestures', quote: 'Make taps feel magical.', tenure: '3 years at Vision Forge', shirtColor: '#58BFFF', bgTint: '#E6F3FF', skinTone: '#EAB996', hairColor: '#1E293B' },
  { id: 't6', badgeNo: '#006', name: 'Siddharth Joshi', role: 'Full-Stack Engineer', lovesBuilding: 'High-volume checkout APIs', quote: 'Shipped beats perfect.', tenure: '2 years at Vision Forge', shirtColor: '#0031A5', bgTint: '#E0EEFF', skinTone: '#D3946C', hairColor: '#0B1930' },
  { id: 't7', badgeNo: '#007', name: 'Priya Menon', role: 'Growth & AEO Lead', lovesBuilding: 'AI search citations', quote: 'Be the answer everywhere.', tenure: '2 years at Vision Forge', shirtColor: '#0160FB', bgTint: '#EDF6FF', skinTone: '#C7835B', hairColor: '#0B1930', glasses: true },
  { id: 't8', badgeNo: '#008', name: 'Devansh Kulkarni', role: 'Motion Designer', lovesBuilding: 'CSS & WebGL micro-delight', quote: 'Motion tells the story.', tenure: '2 years at Vision Forge', shirtColor: '#4AB6F7', bgTint: '#D6EBFF', skinTone: '#DF9F77', hairColor: '#0B1930' },
  { id: 't9', badgeNo: '#009', name: 'Tanya Bhatia', role: 'Product Manager', lovesBuilding: 'Founder sprint roadmaps', quote: 'Clarity creates velocity.', tenure: '1.5 years at Vision Forge', shirtColor: '#0B1930', bgTint: '#EBF5FF', skinTone: '#EAC09E', hairColor: '#1E293B' },
  { id: 't10', badgeNo: '#010', name: 'Vikramaditya Sen', role: 'Backend & DevOps', lovesBuilding: '99.99% edge infra', quote: 'Sleep well on launch night.', tenure: '2.5 years at Vision Forge', shirtColor: '#2484F5', bgTint: '#DCEEFF', skinTone: '#CF8F68', hairColor: '#0B1930', glasses: true },
  { id: 't11', badgeNo: '#011', name: 'Ishita Das', role: 'Brand & UI Designer', lovesBuilding: 'Playful editorial layouts', quote: 'Contrast with character.', tenure: '1.5 years at Vision Forge', shirtColor: '#58BFFF', bgTint: '#E4F1FF', skinTone: '#E0A47E', hairColor: '#0B1930' },
  { id: 't12', badgeNo: '#012', name: 'Aarav Khanna', role: 'Frontend Engineer', lovesBuilding: 'Accessible design systems', quote: 'Smooth at every breakpoint.', tenure: '1.5 years at Vision Forge', shirtColor: '#0160FB', bgTint: '#E8F3FF', skinTone: '#E5AE87', hairColor: '#1E293B' },
  { id: 't13', badgeNo: '#013', name: 'Nisha Agarwal', role: 'Content & Reels Lead', lovesBuilding: 'Build-in-public stories', quote: 'Show the craft, not fluff.', tenure: '2 years at Vision Forge', shirtColor: '#0031A5', bgTint: '#D9ECFF', skinTone: '#D69771', hairColor: '#0B1930' },
  { id: 't14', badgeNo: '#014', name: 'Karan Malhotra', role: 'QA & Performance', lovesBuilding: 'Zero-bug release gates', quote: 'Fast on 3G too.', tenure: '1 year at Vision Forge', shirtColor: '#4AB6F7', bgTint: '#E2F0FF', skinTone: '#C98962', hairColor: '#0B1930' },
];

export const CULTURE_ROW_1: CulturePhoto[] = [
  { id: 'cp1', caption: 'Friday launch celebration', shape: 'wide', bg: '#DCEEFF', accent: '#0160FB', useRealPhoto: true },
  { id: 'cp2', caption: 'Whiteboard sprint zero', shape: 'tall', bg: '#E6F2FF', accent: '#4AB6F7' },
  { id: 'cp3', caption: 'Diwali studio lights', shape: 'wide', bg: '#D4E9FF', accent: '#0031A5' },
  { id: 'cp4', caption: 'Turf cricket champions', shape: 'tall', bg: '#EBF5FF', accent: '#0160FB' },
  { id: 'cp5', caption: '100th ship cake cutting', shape: 'wide', bg: '#D8ECFF', accent: '#58BFFF' },
  { id: 'cp6', caption: 'Design critique mornings', shape: 'tall', bg: '#E0EEFF', accent: '#0160FB' },
];

export const CULTURE_ROW_2: CulturePhoto[] = [
  { id: 'cp7', caption: 'Late-night AI hackathon', shape: 'tall', bg: '#D9ECFF', accent: '#0160FB' },
  { id: 'cp8', caption: 'Founder podcast shoot', shape: 'wide', bg: '#E6F3FF', accent: '#4AB6F7', useRealPhoto: true },
  { id: 'cp9', caption: 'Chai & Figma jams', shape: 'tall', bg: '#EDF6FF', accent: '#0031A5' },
  { id: 'cp10', caption: 'Goa annual offsite', shape: 'wide', bg: '#DCEEFF', accent: '#0160FB' },
  { id: 'cp11', caption: 'Demo day applause', shape: 'tall', bg: '#CFE7FF', accent: '#0031A5' },
  { id: 'cp12', caption: 'New joiner welcome kit', shape: 'wide', bg: '#E4F1FF', accent: '#4AB6F7' },
];

export const VIDEO_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'vt1',
    tiltClass: 't1',
    duration: '0:40',
    name: 'Raghavendra Rao',
    company: 'Founder, Kaya Naturals',
    quote: '“Vision Forge Labs rebuilt our store in 4 weeks and our conversion rate jumped 3.4x.”',
    bgGradient: 'linear-gradient(170deg, #0E2F66 0%, #071836 100%)',
    accent: '#7CD0FF',
    initials: 'RR',
  },
  {
    id: 'vt2',
    tiltClass: 't2',
    duration: '0:52',
    name: 'Sneha Chhabra',
    company: 'CEO, FinPulse AI',
    quote: '“They think like co-founders. Our RAG copilot shipped on time and closed 3 enterprise pilots.”',
    bgGradient: 'linear-gradient(170deg, #0031A5 0%, #091B3A 100%)',
    accent: '#BAE3FF',
    initials: 'SC',
  },
  {
    id: 'vt3',
    tiltClass: 't3',
    duration: '0:36',
    name: 'Arjun Deshmukh',
    company: 'Co-founder, EcoLoop',
    quote: '“That product & pitch UX directly helped us raise our ₹32L seed grant.”',
    bgGradient: 'linear-gradient(170deg, #103A7E 0%, #081A38 100%)',
    accent: '#58BFFF',
    initials: 'AD',
  },
  {
    id: 'vt4',
    tiltClass: 't4',
    duration: '0:48',
    name: 'Neha Sharma',
    company: 'Director, MedBridge Care',
    quote: '“18,000 monthly consults with zero downtime. Easily the sharpest team we’ve worked with.”',
    bgGradient: 'linear-gradient(170deg, #0A2552 0%, #06142C 100%)',
    accent: '#9BD9FF',
    initials: 'NS',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'How fast can Vision Forge Labs take us from idea to launch?',
    a: 'Most MVP websites, custom storefronts, and AI workflows ship in 4 to 6 weeks. Full iOS + Android mobile apps typically launch in 6 to 9 weeks with weekly live staging demos every Friday.',
  },
  {
    q: 'Do we own 100% of the code, designs, and IP?',
    a: 'Yes, always. Every Figma file, GitHub repository, cloud account, and trained prompt/eval pipeline sits inside your organization from day one with zero vendor lock-in.',
  },
  {
    q: 'What makes Vision Forge Labs different from traditional dev shops?',
    a: 'We operate like a founding product squad—combining senior UX/motion designers, full-stack & mobile engineers, LLM specialists, and growth/AEO strategists under one roof rather than handing you off to juniors.',
  },
  {
    q: 'What does a typical engagement cost?',
    a: 'Focused landing/brand systems start around ₹1.5L ($1.8k), full web platforms & D2C builds range from ₹3L–₹7L, and end-to-end mobile apps or AI SaaS MVPs are scoped transparently on our 30-minute discovery call.',
  },
  {
    q: 'Can you integrate AI agents and LLMs into our existing product?',
    a: 'Yes. We build production RAG search, customer support copilots, voice booking agents, and internal workflow automations with strict latency budgets, guardrails, and evaluation suites.',
  },
  {
    q: 'What is AEO and why do you bundle it with SEO?',
    a: 'Answer Engine Optimization (AEO) structures your site, schema, and authority content so ChatGPT, Perplexity, and Google AI Overviews cite and recommend your startup—not just traditional blue links.',
  },
  {
    q: 'How do weekly sprints and communication work?',
    a: 'You get a dedicated Slack/WhatsApp channel with the builders, a live staging URL updated daily, and a 30-minute Friday demo where you test every shipped flow yourself.',
  },
  {
    q: 'Do you support post-launch scaling, marketing, and retainers?',
    a: 'Yes. After launch, founders can transition to a flexible growth & engineering retainer covering new features, ASO/app marketing creatives, conversion experiments, and infrastructure monitoring.',
  },
  {
    q: 'Can you redesign an existing slow website or buggy app?',
    a: 'Absolutely. Roughly half of our clients come to us with an outdated template store or stalled codebase. We audit bottlenecks, keep what works, and rebuild the critical path for speed and conversion.',
  },
  {
    q: 'What happens on the free 30-minute discovery call?',
    a: 'You meet directly with Arvind & Pranay (our founder & co-founder)—no pushy sales reps. We map your product goals, identify the fastest path to traction, and share a clear scope + timeline within 24 hours.',
  },
];
