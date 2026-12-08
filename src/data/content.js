export const services = [
  {
    id: 'websites',
    num: '01',
    title: 'Business Websites',
    hero: 'A website that sells while you sleep.',
    short: 'Marketing sites that rank & convert',
    desc: 'Fast, SEO-ready websites for local and growing businesses — clear offer, proof, and enquiry flow built in. Designed, built and launched in weeks, not months.',
    price: 'from ₹14,999',
    timeline: '2–3 weeks',
    deliverables: ['SEO-ready Next.js website', 'Copy polish & enquiry setup', 'Google Business + analytics launch'],
    gallery: ['creamy', 'techzuno', 'fight-club'],
  },
  {
    id: 'portfolio',
    num: '02',
    title: 'Portfolio Websites',
    hero: 'Your work, presented like it matters.',
    short: 'Galleries & resumes for creators',
    desc: 'Sharp one-pagers for designers, developers, photographers and freelancers — your best work up front, your story tight, and a contact path that gets replies.',
    price: 'from ₹9,999',
    timeline: '1–2 weeks',
    deliverables: ['One-page gallery site', 'About + resume download', 'Contact flow & social links'],
    gallery: ['wearit', 'visit-india', 'creamy'],
  },
  {
    id: 'saas',
    num: '03',
    title: 'SaaS Product Development',
    hero: 'From idea to product customers pay for.',
    short: 'Dashboards, auth, billing & APIs',
    desc: 'End-to-end SaaS builds — product UI, secure auth, dashboards, REST APIs and database. Scalable Next.js + Node architecture you can grow on.',
    price: 'from ₹59,999',
    timeline: '4–8 weeks',
    deliverables: ['Product UI & dashboard', 'Auth, roles & database', 'APIs, billing hookup & launch support'],
    gallery: ['hostzuno', 'wati', 'techzuno'],
  },
  {
    id: 'ecommerce',
    num: '04',
    title: 'E-commerce & Bookings',
    hero: 'A store that never closes.',
    short: 'Stores, payments & reservations',
    desc: 'High-converting stores and booking flows — product catalog, payments, WhatsApp enquiries and order management that owners actually enjoy using.',
    price: 'from ₹29,999',
    timeline: '3–5 weeks',
    deliverables: ['Store / booking experience', 'Payments & WhatsApp orders', 'Offers, coupons & owner dashboard'],
    gallery: ['dune', 'wearit', 'creamy'],
  },
  {
    id: 'uiux',
    num: '05',
    title: 'UI/UX Design & Branding',
    hero: 'Interfaces people understand in four seconds.',
    short: 'Product UI, design systems & brand identity',
    desc: 'Research-backed user flows, Figma design systems, and cohesive brand identity for web apps, SaaS dashboards, and consumer storefronts before a single line of code is written.',
    price: 'from ₹14,999',
    timeline: '1–3 weeks',
    deliverables: ['User flows & wireframes', 'High-fidelity Figma UI & component tokens', 'Brand guidelines & interactive prototype'],
    gallery: ['kinode', 'uncentered', 'hyperware'],
  },
  {
    id: 'seo',
    num: '06',
    title: 'Advanced SEO (Technical, AEO & GEO)',
    hero: 'Be the answer buyers find first.',
    short: 'Technical audits, schema, AEO & GEO',
    desc: 'Customized monthly SEO engagement covering technical audits, on-page architecture, structured data, Core Web Vitals, local SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO).',
    price: 'Starting at ₹15,000/month',
    timeline: 'ongoing monthly',
    deliverables: ['Technical & on-page SEO audit + fixes', 'Schema markup, internal linking & AEO/GEO', 'Monthly SEO performance & visibility report'],
    gallery: ['techzuno', 'hostzuno', 'visit-india'],
  },
  {
    id: 'social',
    num: '07',
    title: 'Social Media Management',
    hero: 'Consistent content. Real engagement.',
    short: 'Strategy, calendar, reels & community',
    desc: 'Your social media planned, created, published, and reported every month — strategy, content calendar, static posts, carousels, reels, profile optimisation, and community management.',
    price: 'from ₹12,000/month',
    timeline: 'monthly retainer',
    deliverables: ['Monthly strategy & content calendar', 'Static posts, carousels, reels & stories', 'Community management & monthly report'],
    gallery: ['gobs', 'dial', 'wellgreen'],
  },
  {
    id: 'care',
    num: '08',
    title: 'Care, Speed & Growth',
    hero: 'Stay fast. Stay found. Stay updated.',
    short: 'Updates, speed & local ranking',
    desc: 'Monthly care for businesses that want to keep their website fast, fresh and converting — content updates, speed fixes, local SEO tuning and small feature drops.',
    price: 'from ₹4,999/mo',
    timeline: 'ongoing',
    deliverables: ['Updates & backups', 'Speed + local SEO tuning', 'Monthly report & priority support'],
    gallery: ['fight-club', 'visit-india', 'hostzuno'],
  },
];

// Real builds and studio case studies stored locally in public/covers/.
// filterGroup values: 'websites' | 'stores' | 'saas' | 'design' | 'social'
export const projects = [
  {
    id: 'hostzuno',
    name: 'Hostzuno Platform',
    tagline: 'Web-hosting SaaS with plans, auth & client dashboards',
    category: 'SaaS Product · Hosting Platform',
    filterGroup: 'saas',
    stack: ['Next.js', 'Node.js', 'MongoDB', 'GSAP'],
    image: '/covers/real-hostzuno.png',
    liveUrl: null,
    year: '2025',
    result: 'Full hosting flow — plans, checkout UI & client area',
  },
  {
    id: 'dune',
    name: 'Dune Store',
    tagline: 'E-commerce store with catalog, cart & secure orders',
    category: 'E-commerce · Clothing & Lifestyle',
    filterGroup: 'stores',
    stack: ['Next.js', 'Express', 'MongoDB', 'JWT Auth'],
    image: '/covers/real-dune.png',
    liveUrl: null,
    year: '2026',
    result: 'Complete shop — catalog, cart, secure checkout',
  },
  {
    id: 'creamy',
    name: 'Creamy',
    tagline: 'Premium ice-cream brand site & ordering experience',
    category: 'Business Website · Food Brand',
    filterGroup: 'websites',
    stack: ['Next.js', 'Framer Motion', 'Tailwind'],
    image: '/covers/real-creamy.png',
    liveUrl: 'https://creamy-five.vercel.app/',
    year: '2025',
    result: 'Brand-first menu & enquiry flow that lifts footfall',
  },
  {
    id: 'wearit',
    name: 'Wearit',
    tagline: 'Fashion storefront with lookbook & enquiries',
    category: 'E-commerce · Fashion',
    filterGroup: 'stores',
    stack: ['Next.js', 'Framer Motion', 'Tailwind'],
    image: '/covers/real-wearit.png',
    liveUrl: null,
    year: '2025',
    result: 'Lookbook + WhatsApp ordering tuned for mobile buyers',
  },
  {
    id: 'techzuno',
    name: 'Techzuno Agency',
    tagline: 'Agency marketing site with services & lead flow',
    category: 'Business Website · Agency',
    filterGroup: 'websites',
    stack: ['Next.js', 'MERN', 'GSAP', 'Tailwind'],
    image: '/covers/real-techzuno.png',
    liveUrl: null,
    year: '2025',
    result: 'Services, work & contact system that books calls',
  },
  {
    id: 'fight-club',
    name: 'Fight Club Fitness',
    tagline: 'Gym site with programs, trainers & trial bookings',
    category: 'Business Website · Fitness',
    filterGroup: 'websites',
    stack: ['Next.js', 'TypeScript', 'Framer Motion'],
    image: '/covers/real-fightclub.png',
    liveUrl: null,
    year: '2025',
    result: 'Trial-class funnel built for admissions',
  },
  {
    id: 'visit-india',
    name: 'Visit India',
    tagline: 'Tourism showcase with packages & enquiries',
    category: 'Business Website · Travel',
    filterGroup: 'websites',
    stack: ['Next.js', 'MERN', 'GSAP'],
    image: '/covers/real-india.png',
    liveUrl: null,
    year: '2024',
    result: 'Package explorer + enquiry flow for tour operators',
  },
  {
    id: 'wati',
    name: 'Wati-style SaaS Homepage',
    tagline: 'SaaS marketing page with interactive product story',
    category: 'SaaS Website · Product Marketing',
    filterGroup: 'saas',
    stack: ['Next.js', 'Framer Motion', 'GSAP'],
    image: '/covers/real-wati.png',
    liveUrl: null,
    year: '2024',
    result: 'Product storytelling that explains value in 30 seconds',
  },
  {
    id: 'kinode',
    name: 'Kinode Cloud Console',
    tagline: 'Product UI/UX & design system for a distributed compute dashboard',
    category: 'UI/UX Design · Design System',
    filterGroup: 'design',
    stack: ['Figma', 'Design Tokens', 'Component Library', 'Prototyping'],
    image: '/covers/kinode.jpg',
    liveUrl: null,
    year: '2025',
    result: 'Unified 40+ dashboard views into a clean, accessible component kit',
  },
  {
    id: 'uncentered',
    name: 'Uncentered Editorial',
    tagline: 'Brand identity, art direction & interactive layout system',
    category: 'Branding & UI/UX · Creative Direction',
    filterGroup: 'design',
    stack: ['Brand Identity', 'Typography', 'Figma', 'Motion Spec'],
    image: '/covers/uncentered.jpg',
    liveUrl: null,
    year: '2025',
    result: 'Distinctive editorial visual system ready for web & print',
  },
  {
    id: 'hyperware',
    name: 'Hyperware Systems',
    tagline: 'Developer brand identity & modular UI architecture',
    category: 'Branding & UI/UX · Tech Brand',
    filterGroup: 'design',
    stack: ['Visual Identity', 'UI Architecture', 'Figma'],
    image: '/covers/hyperware.jpg',
    liveUrl: null,
    year: '2025',
    result: 'Clear technical positioning with high-contrast product UI',
  },
  {
    id: 'gobs',
    name: 'Gobs Consumer Campaign',
    tagline: 'Monthly social media creative direction, reels & carousel system',
    category: 'Social Media & Branding · Content Engine',
    filterGroup: 'social',
    stack: ['Content Pillars', 'Reels & Carousels', 'Brand Voice'],
    image: '/covers/gobs.jpg',
    liveUrl: null,
    year: '2026',
    result: 'Consistent monthly content calendar with cohesive visual grid',
  },
  {
    id: 'dial',
    name: 'Dial Brand & Social Launch',
    tagline: 'Profile optimisation, launch campaign & story-first engagement',
    category: 'Social Media Marketing · Brand Launch',
    filterGroup: 'social',
    stack: ['Social Strategy', 'Story Sets', 'Community Management'],
    image: '/covers/dial.jpg',
    liveUrl: null,
    year: '2026',
    result: 'Structured launch cadence from bio optimisation to monthly reporting',
  },
  {
    id: 'wellgreen',
    name: 'Wellgreen Lifestyle',
    tagline: 'Organic brand visual refresh & festive campaign calendar',
    category: 'Social Media & Branding · D2C',
    filterGroup: 'social',
    stack: ['Creative Direction', 'Static Posts', 'Campaign Calendar'],
    image: '/covers/wellgreen.jpg',
    liveUrl: null,
    year: '2025',
    result: 'Offer-led festive content pillars built for D2C engagement',
  },
];

// Existing Website Development pricing — preserved intact.
export const pricing = [
  {
    name: 'Portfolio Site',
    price: '₹9,999',
    unit: 'starting',
    blurb: 'For freelancers & creators who need their work to speak.',
    features: ['One-page gallery site', 'About + resume download', 'Contact flow & social links', 'Launch in 1–2 weeks'],
    cta: 'Showcase my work',
    featured: false,
  },
  {
    name: 'Launch Website',
    price: '₹14,999',
    unit: 'starting',
    blurb: 'For local & service businesses that need enquiries fast.',
    features: ['5–8 page SEO website', 'WhatsApp + call enquiry setup', 'Google Business & maps SEO', 'Launch in 2–3 weeks'],
    cta: 'Start my website',
    featured: false,
  },
  {
    name: 'Store / Bookings',
    price: '₹29,999',
    unit: 'starting',
    blurb: 'For shops, cafés, salons & clinics that sell or book online.',
    features: ['Catalog or booking flow', 'UPI / payments + WhatsApp orders', 'Coupons, reviews & owner panel', 'Launch in 3–5 weeks'],
    cta: 'Start my store',
    featured: true,
  },
  {
    name: 'SaaS Build',
    price: '₹59,999+',
    unit: 'scoped',
    blurb: 'For founders who need dashboards, auth & billing done right.',
    features: ['Product UI + dashboard', 'Auth, roles, database & APIs', 'Billing hookup & security pass', 'Scoped in a free call'],
    cta: 'Scope my SaaS',
    featured: false,
  },
];

// Social Media Management pricing — exact plans & deliverables from supplied brochure.
export const socialMediaPricing = [
  {
    name: 'Starter',
    price: '₹12,000–₹15,000',
    unit: '/ month',
    blurb: 'For growing brands establishing a consistent monthly presence.',
    features: [
      '1 social media platform',
      '6 static posts',
      '2 carousels',
      '2 reels',
      '4 story sets',
      'Content calendar',
      'Simple monthly report',
    ],
    cta: 'Discuss Social Media Management',
    featured: false,
  },
  {
    name: 'Standard',
    price: '₹18,000–₹25,000',
    unit: '/ month',
    blurb: 'For businesses scaling reach and engagement across two channels.',
    features: [
      '2 social media platforms',
      '8 static posts',
      '4 carousels',
      '4 reels',
      '8 story sets',
      'Content calendar',
      'Full report with insights',
    ],
    cta: 'Discuss Social Media Management',
    featured: true,
  },
  {
    name: 'Growth',
    price: '₹28,000–₹40,000',
    unit: '/ month',
    blurb: 'For active brands needing higher reel output, engagement, and strategy calls.',
    features: [
      '2–3 social media platforms',
      '8 static posts',
      '4 carousels',
      '6–8 reels',
      '12 story sets',
      'Active engagement',
      'Report and strategy call',
    ],
    cta: 'Discuss Social Media Management',
    featured: false,
  },
];

export const socialInclusions = [
  '2 rounds of revisions per creative',
  'Paid ads are available as add-ons',
  'Photoshoots are available as add-ons',
  'Influencer collaborations are available as add-ons',
];

export const socialMonthlyIncluded = [
  {
    title: 'Strategy and Research',
    desc: 'Audience, competitor and trend research that shapes content pillars.',
  },
  {
    title: 'Content Calendar',
    desc: 'Monthly topics, captions, hashtags and CTAs planned around offers and festivals.',
  },
  {
    title: 'Post Creation',
    desc: 'Static posts, carousels and reels designed to match the brand.',
  },
  {
    title: 'Profile Optimisation',
    desc: 'Bio, highlights and links optimized to convert visitors into followers.',
  },
  {
    title: 'Community Management',
    desc: 'Replies to comments and messages that keep your audience engaged.',
  },
  {
    title: 'Monthly Report',
    desc: 'Reach, engagement, growth and clear next steps.',
  },
];

export const socialWorkflow = [
  {
    num: '01',
    title: 'PLAN',
    desc: 'Calendar shared for approval by the 25th of the previous month.',
  },
  {
    num: '02',
    title: 'CREATE',
    desc: 'Creatives shared in batches at least 2 days before posting.',
  },
  {
    num: '03',
    title: 'PUBLISH',
    desc: 'Approved posts go live on schedule, with engagement handled.',
  },
  {
    num: '04',
    title: 'REPORT',
    desc: 'Performance report shared by the 5th of the next month.',
  },
];

// Advanced SEO customized monthly engagement
export const advancedSeoOffer = {
  title: 'Advanced SEO',
  priceLabel: 'Starting at ₹15,000/month',
  subtitle: 'Customized monthly SEO engagement — scoped to your site size, competition, and growth goals.',
  cta: 'Get a Custom SEO Strategy',
  included: [
    'Comprehensive technical SEO audits',
    'Advanced on-page SEO & metadata architecture',
    'Keyword research and search intent analysis',
    'Competitor SEO analysis',
    'Technical website optimization',
    'Internal linking strategy',
    'Content optimization for commercial & informational intent',
    'Structured data and schema implementation (JSON-LD)',
    'Website crawlability and indexability improvements',
    'Core Web Vitals optimization',
    'Local SEO & Google Business Profile alignment (where applicable)',
    'Advanced AEO — Answer Engine Optimization',
    'Advanced GEO — Generative Engine Optimization',
    'Monthly SEO performance reporting',
  ],
  optionalAndQuoted: [
    'Large-scale editorial content production or copywriting (scoped separately)',
    'Digital PR, backlink outreach, or multi-region migrations (quoted by scope)',
    'Paid search / PPC campaigns (optional add-on)',
  ],
  disclaimer:
    'We focus on measurable technical, structural, and content improvements. No ethical agency can guarantee specific rankings, traffic numbers, leads, or AI citations.',
};

export const patternsWeFix = [
  {
    icon: 'speed',
    title: 'Slow on the phones people actually use',
    desc: 'Heavy page builders ship 5 MB of scripts. We build custom Next.js pages tuned toward a 90+ PageSpeed score, then test on a mid-range Android.',
  },
  {
    icon: 'flow',
    title: 'No clear next step',
    desc: 'Someone is interested and finds a contact page with an unread inbox. Every build ends in a working path: WhatsApp, call, form or payment, wired to where your team already looks.',
  },
  {
    icon: 'search',
    title: 'Invisible on Google',
    desc: 'No page titles, no sitemap, no location signals. We ship semantic pages, meta titles, schema, a sitemap and Google Business and Maps setup so nearby buyers find you.',
  },
];

export const whatYouGetCards = [
  {
    icon: 'terminal',
    title: 'Watch it take shape',
    desc: 'A staging link from week one. You see real pages on your phone, not screenshots in a deck.',
    wide: false,
  },
  {
    icon: 'check',
    title: 'Launch checklist done for you',
    desc: 'Domain, SSL, sitemap, analytics, Maps and Business Profile wired up before go-live. Nothing left as homework.',
    wide: false,
  },
  {
    icon: 'key',
    title: 'Yours from day one',
    desc: 'Code, domain and accounts in your name, with plain-language notes so small updates never need us.',
    wide: false,
  },
  {
    icon: 'shield',
    title: 'A 30-day fix window',
    desc: 'Anything we shipped that misbehaves in the first month gets fixed free. After that, optional care keeps you fast and ranking, and leaving never breaks the site.',
    wide: true,
  },
  {
    icon: 'search',
    title: 'Search groundwork',
    desc: 'Semantic markup, meta titles, schema, sitemap and location signals, set up so a new site is indexable on day one.',
    wide: false,
  },
];

export const comparisonRows = [
  {
    feature: 'Fixed price before work starts',
    devCreates: { ok: true, text: 'In writing' },
    template: { ok: false, text: 'Often hourly' },
    inHouse: { ok: false, text: 'Monthly salary' },
  },
  {
    feature: 'Hand-written code, no page builder',
    devCreates: { ok: true, text: 'Every page' },
    template: { ok: false, text: 'Plugins and themes' },
    inHouse: { ok: true, text: 'If briefed well' },
  },
  {
    feature: 'Live in two to three weeks',
    devCreates: { ok: true, text: 'Date in writing' },
    template: { ok: true, text: 'Fast to start' },
    inHouse: { ok: false, text: 'Hiring takes weeks' },
  },
  {
    feature: 'Copy written for your offer',
    devCreates: { ok: true, text: 'Included' },
    template: { ok: false, text: 'You supply it' },
    inHouse: { ok: false, text: 'Another hire' },
  },
  {
    feature: 'You own the code and the domain',
    devCreates: { ok: true, text: 'Day one' },
    template: { ok: false, text: 'Usually licensed' },
    inHouse: { ok: true, text: 'Yours' },
  },
  {
    feature: 'Cost of the first year',
    devCreates: { ok: true, text: 'From ₹14,999 once' },
    template: { ok: false, text: 'Low, plus renewals' },
    inHouse: { ok: false, text: 'Several lakh a year' },
  },
];

export const moneyFaqs = [
  {
    q: 'What exactly does the quote include?',
    a: 'Design, custom Next.js build, copy polish, enquiry/payment setup, on-page SEO groundwork (meta titles, schema, sitemap), Google Business alignment, and launch on your domain. Everything is listed line by line before we start.',
  },
  {
    q: 'How does payment work?',
    a: 'Typically 50% to kick off after the written scope is approved, and 50% at launch once you have tested the staging link and signed off. Larger SaaS builds can be split across milestones.',
  },
  {
    q: 'What if the scope changes mid build?',
    a: 'If a new idea comes up mid-build, we give you a separate written option with its own price and timeline impact. Nothing is added to your bill without your explicit yes.',
  },
  {
    q: 'Is a cheaper quote from someone else a bad idea?',
    a: 'Not always — if you just need a quick template placeholder, a cheaper shop can be fine. We are built for businesses that care about mobile speed, clean SEO structure, and owning custom code without plugin bloat.',
  },
  {
    q: 'Do you take a cut of sales?',
    a: 'Never. Payments go straight to your own Razorpay, Stripe, or UPI merchant account. Zero commission or revenue share.',
  },
  {
    q: 'Can I pay in instalments?',
    a: 'Yes. Standard website builds split 50/50 (start and launch), and Store/SaaS builds can be structured across 3–4 milestone payments.',
  },
];

export const honestNumbers = [
  { value: '30+', label: 'Projects shipped' },
  { value: '2 to 8 wks', label: 'Typical launch window' },
  { value: '90+', label: 'PageSpeed target on phones' },
  { value: '1 day', label: 'Reply time on WhatsApp' },
];

export const marqueePhrases = [
  'Websites that bring enquiries',
  'SaaS products built to scale',
  'E-commerce that sells daily',
  'SEO that ranks locally',
];

export const faqs = [
  {
    q: 'What does dev.creates actually build?',
    a: 'Business websites, e-commerce stores, booking systems, SaaS products, UI/UX design systems, plus ongoing Advanced SEO and Social Media Management — all built with a focus on speed, clarity, and enquiries.',
  },
  {
    q: 'How much does a website or SaaS build cost?',
    a: 'Portfolio sites start at ₹9,999, business websites at ₹14,999, stores and booking systems at ₹29,999, and custom SaaS builds at ₹59,999+. Social Media Management plans run ₹12,000–₹40,000/mo, and Advanced SEO starts at ₹15,000/mo. Every quote is fixed after a free discovery call.',
  },
  {
    q: 'How long does it take?',
    a: 'A business website ships in 2–3 weeks, a store or booking flow in 3–5 weeks, and a SaaS MVP in 4–8 weeks. You get a launch date in writing before we start.',
  },
  {
    q: 'Will my site rank on Google?',
    a: 'No ethical agency can promise rankings, and be careful with anyone who does. Every build ships with strong technical groundwork: semantic HTML, meta titles, JSON-LD schema, sitemap, fast mobile Core Web Vitals, and local SEO wiring. Ongoing Advanced SEO (starting at ₹15,000/mo) builds on that foundation.',
  },
  {
    q: 'Do you use templates or custom code?',
    a: 'Custom Next.js builds, no bloated page builders. That means faster loads, cleaner SEO, and a site you fully own. We reuse proven enquiry, checkout and auth patterns so you launch faster without looking templated.',
  },
  {
    q: 'What happens after launch?',
    a: 'You get a handover walkthrough and full ownership of your code and domain from day one. Optional Care (₹4,999/mo), Advanced SEO (from ₹15,000/mo), or Social Media Management plans are available if you want ongoing growth — never a lock-in.',
  },
];

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'Work', href: '/work/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

export const buildPromises = whatYouGetCards;

// The road to dev.creates — chronological milestones.
export const milestones = [
  {
    year: '2026',
    title: 'dev.creates expands into full-stack, SEO & social growth',
    desc: 'One fixed-scope agency for business websites, stores, SaaS, UI/UX design systems, Advanced SEO (AEO & GEO), and monthly Social Media Management — with transparent quotes up front.',
  },
  {
    year: '2024',
    title: 'Production frontend & full-stack client systems',
    desc: 'Marketplaces, JWT auth flows, booking engines, and dashboards shipped end to end across shops, platforms, and brand sites with 90+ mobile PageSpeed targets.',
  },
  {
    year: '2023',
    title: 'Design-to-code discipline & motion craft',
    desc: 'Built interactive marketing sites, reusable component libraries, and conversion-focused landing pages for growing service businesses and founders.',
  },
  {
    year: '2022',
    title: 'Core web engineering & technical SEO foundations',
    desc: 'Started shipping semantic HTML, fast JavaScript web apps, and search-ready site architectures — learning what actually converts visitors into enquiries.',
  },
];
