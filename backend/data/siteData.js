/**
 * ZS TECH — single source of truth for site content.
 * Served by the Express API at GET /api/data and imported directly by the
 * frontend as an offline fallback (Vite bundles it at build time).
 */

export const services = [
  {
    id: 'custom-websites',
    num: '01',
    title: 'Custom Websites',
    description:
      'Bespoke websites, landing pages and online stores tailored to your brand — designed to stand out, built to convert visitors into customers.',
    tags: ['Websites', 'E-commerce'],
    icon: 'code',
  },
  {
    id: 'business-apps',
    num: '02',
    title: 'Business Apps',
    description:
      'Mobile and web apps for your customers or your team — booking apps, loyalty apps, field apps and internal tools that work on every device.',
    tags: ['iOS', 'Android', 'Web apps'],
    icon: 'app',
  },
  {
    id: 'business-extensions',
    num: '03',
    title: 'Business Extensions',
    description:
      'Browser extensions, Shopify and WordPress plugins, and add-ons that plug into the tools you already use and remove the busywork.',
    tags: ['Chrome', 'Shopify', 'WordPress'],
    icon: 'extension',
  },
  {
    id: 'custom-systems',
    num: '04',
    title: 'Custom Software & Systems',
    description:
      'CRM, inventory, billing, booking and operations systems built around how your business actually runs — not how a template thinks it should.',
    tags: ['CRM', 'Automation', 'Dashboards'],
    icon: 'systems',
  },
  {
    id: 'social-media',
    num: '05',
    title: 'Social Media Management',
    description:
      'We plan, create and post your content — reels, carousels, stories and replies — so your brand stays visible every week.',
    tags: ['Strategy', 'Reels'],
    icon: 'social',
  },
  {
    id: 'seo-growth',
    num: '06',
    title: 'SEO & Growth',
    description:
      'Fast, search-friendly builds with analytics, local SEO and ongoing improvements — so your site, app or system keeps compounding.',
    tags: ['SEO', 'Speed', 'Analytics'],
    icon: 'growth',
  },
];

export const projects = [
  {
    id: 'bm',
    slug: 'blue-miror',
    tag: 'Salon Website',
    name: 'Blue Miror',
    year: '2026',
    url: 'https://www.bluemiror.site/',
    image: '/images/project-blue-miror.jpg',
    video: '/images/project-blue-miror.mp4',
    domain: 'bluemiror.site',
    description:
      'A refined salon and aesthetic clinic website for Mira Road East — full treatment menu with prices, product library, gallery and WhatsApp consultation booking.',
    summary:
      'A calm, editorial salon website for Blue Miror — treatment pages with clear prices, professional product stories and one-tap WhatsApp booking.',
    tagline: 'SALON · HAIR · SKIN · NAILS',
    art: 'art-bm',
    features: [
      { icon: '💇', title: 'Treatment Menu', detail: 'Every service with clear published prices, from balayage to hydra facials.' },
      { icon: '💬', title: 'WhatsApp Booking', detail: 'A consultation request flow that lands in the clinic’s WhatsApp with details ready.' },
      { icon: '🧴', title: 'Product Library', detail: 'Professional product pages for L’Oréal, Moroccan, Plex, Perfect Touch and more.' },
      { icon: '📍', title: 'Local Search Ready', detail: 'Treatment and location pages built for Mira Road East searches.' },
    ],
    outcomes: [
      ['Live', 'Website Status'],
      ['100%', 'Custom Design'],
      ['1-tap', 'WhatsApp Booking'],
    ],
  },
  {
    id: 'gbp',
    slug: 'glow-by-parveen',
    tag: 'Beauty Store',
    name: 'Glow by Parveen',
    year: '2026',
    url: 'https://www.glowbyparveen.store/',
    image: '/images/project-glow.jpg',
    video: '/images/project-glow.mp4',
    domain: 'glowbyparveen.store',
    description:
      'A soft, editorial storefront for handcrafted natural and herbal beauty — full catalogue, product pages and WhatsApp ordering.',
    summary:
      'A calm, editorial store for a handcrafted beauty brand — product catalogue, ingredient-led storytelling and one-tap WhatsApp ordering.',
    tagline: 'NATURAL · HERBAL · HANDCRAFTED',
    art: 'art-gbp',
    features: [
      { icon: '🛍️', title: 'Product Catalogue', detail: 'Every soap, oil and balm with photos, ingredients and benefits.' },
      { icon: '💬', title: 'WhatsApp Ordering', detail: 'Orders land in WhatsApp with the product details already filled in.' },
      { icon: '⭐', title: 'Reviews & Story', detail: 'Customer reviews and the maker’s story sit right in the buying flow.' },
      { icon: '📱', title: 'Phone-First Design', detail: 'Built for the phone, where beauty customers actually shop.' },
    ],
    outcomes: [
      ['Live', 'Store Status'],
      ['100%', 'Custom Design'],
      ['1-tap', 'WhatsApp Orders'],
    ],
  },
  {
    id: 'hh',
    slug: 'health-harvest',
    tag: 'Dietitian Website',
    name: 'Health Harvest',
    year: '2025',
    owner: 'Afreen Mohsin Khan',
    image: '/images/project-health-harvest.jpg',
    description:
      'A warm, conversion-driven platform for dietitian Afreen Mohsin Khan — meal plans, consultation booking and client success stories.',
    summary:
      'A warm, conversion-driven platform for dietitian Afreen Mohsin Khan — turning healthy habits into booked consultations.',
    tagline: 'EAT WELL · LIVE WELL',
    art: 'art-hh',
    features: [
      { icon: '📅', title: 'Online Booking', detail: 'Consultations booked in 3 taps — no phone tag.' },
      { icon: '🥗', title: 'Meal Plan Gallery', detail: 'Seasonal plans presented with mouth-watering visuals.' },
      { icon: '💬', title: 'Client Stories', detail: 'Before/after journeys that build instant trust.' },
      { icon: '⚡', title: 'WhatsApp Integration', detail: 'One-click WhatsApp chat for quick questions.' },
    ],
    outcomes: [
      ['2.4x', 'More Leads'],
      ['-38%', 'Bounce Rate'],
      ['3s', 'Avg. Load Time'],
    ],
  },
  {
    id: 'ep',
    slug: 'employee-portfolio',
    tag: 'Employee Portfolios',
    name: 'Portfolio For Employees',
    year: '2025',
    image: '/images/project-portfolio.jpg',
    description:
      'Polished, profile-first portfolios that turn employee bios into personal brands recruiters actually remember.',
    summary:
      'Profile-first portfolios that turn an employee bio into a personal brand recruiters remember.',
    tagline: 'STAND OUT · GET NOTICED',
    art: 'art-ep',
    features: [
      { icon: '🪪', title: 'Profile Cards', detail: 'Clean, animated profiles with skill bars and roles.' },
      { icon: '🎯', title: 'Personal Branding', detail: 'Every page tells one clear, memorable story.' },
      { icon: '📱', title: 'Mobile Perfect', detail: 'Looks stunning on the recruiter’s phone.' },
      { icon: '🔍', title: 'SEO Ready', detail: 'Findable on Google when it matters most.' },
    ],
    outcomes: [
      ['3x', 'More Profile Views'],
      ['+70%', 'DMs Received'],
      ['100%', 'Custom Design'],
    ],
  },
  {
    id: 'ba',
    slug: 'blossom-ac-services',
    tag: 'AC Service Website',
    name: 'Blossom AC Services',
    year: '2025',
    description:
      'A service-first site for AC repair & maintenance — instant booking, service packages and 24/7 support.',
    summary:
      'A service-first site for AC repair & maintenance — instant booking, transparent packages, 24/7 support.',
    tagline: 'COOL AIR · HAPPY CUSTOMERS',
    art: 'art-ba',
    features: [
      { icon: '🧊', title: 'Instant Booking', detail: 'Schedule a service visit in under a minute.' },
      { icon: '📦', title: 'Service Packages', detail: 'Clear pricing tiers — no hidden charges, ever.' },
      { icon: '🕐', title: '24/7 Support', detail: 'Emergency repairs handled around the clock.' },
      { icon: '📍', title: 'Service Areas', detail: 'Coverage maps for quick, local dispatch.' },
    ],
    outcomes: [
      ['+120%', 'Service Bookings'],
      ['5★', 'Avg. Rating'],
      ['24/7', 'Support Hours'],
    ],
  },
];

export const processSteps = [
  { num: '01', kick: 'Discovery', title: 'We Listen', detail: 'Your goals, customers, workflow and current tools — so we know what success looks like.' },
  { num: '02', kick: 'Design', title: 'We Design', detail: 'Wireframes and visuals mapped to real tasks and real people — never a template.' },
  { num: '03', kick: 'Build', title: 'We Build', detail: 'Clean, fast, SEO-ready code for web, mobile, extensions and back office.' },
  { num: '04', kick: 'Launch', title: 'We Grow', detail: 'Launch, train your team, measure and refine — then keep improving.' },
];

export const stats = [
  { value: 20, suffix: '+', label: 'Projects delivered' },
  { value: 15, suffix: '+', label: 'Businesses helped' },
  { value: 50, suffix: 'k', label: 'Monthly views for Glow' },
  { value: 24, suffix: 'h', label: 'Reply time' },
];

export const testimonials = [
  { initials: 'AM', gradient: 'linear-gradient(135deg,#16a34a,#4ade80)', name: 'Afreen Mohsin Khan', role: 'Owner · Health Harvest', text: 'ZS Tech understood exactly what my patients needed. Bookings went up within the first month — the site just feels like me.' },
  { initials: 'AK', gradient: 'linear-gradient(135deg,#0b7ce6,#38d8f0)', name: 'Anwar K.', role: 'Owner · Blossom AC Services', text: 'People now book AC service visits from their phones at midnight. The booking system paid for itself in weeks.' },
  { initials: 'ZS', gradient: 'linear-gradient(135deg,#0284c7,#6fe6ff)', name: 'Shaikh Zeeshan', role: 'Developer · ZS TECH', text: 'Every portfolio we ship turns a plain bio into a personal brand. Recruiters notice — and that was the whole point.' },
  { initials: 'SR', gradient: 'linear-gradient(135deg,#ec4899,#f472b6)', name: 'Salwa M.', role: 'Startup Founder · Hyderabad', text: 'We went from an idea to a live, gorgeous website in under three weeks. Communication was insanely clear the whole way.' },
  { initials: 'MA', gradient: 'linear-gradient(135deg,#f59e0b,#fbbf24)', name: 'Mehmood A.', role: 'Small Business · Mumbai', text: 'Finally a website that doesn’t look like every other template online. Customers literally compliment the design.' },
];

export const faq = [
  { q: 'What can you build for my business?', a: 'Websites and online stores, customer or internal apps, browser extensions and platform plugins, and full custom systems — CRM, inventory, billing, booking, dashboards and automations. We also run social media and SEO. If it is digital and your business needs it, ask us.' },
  { q: 'How much does a website or app cost?', a: 'Pricing depends on scope — a focused landing page, a multi-page website, a business app and a custom system all differ. After a free 20-minute discovery call we send a fixed-price quote with clear milestones, so there are no surprises later.' },
  { q: 'How long does a project take?', a: 'Websites usually ship in 2–4 weeks. Apps, extensions and custom systems are scoped separately — a focused build can take 3–6 weeks, while larger platforms run longer. You get a clear timeline and milestones before we start.' },
  { q: 'Do you use templates?', a: 'Never. Every website, app, extension and system is designed and coded from scratch around your business. Templates are how businesses end up looking identical — we exist to make yours unforgettable.' },
  { q: 'Can you extend the tools we already use?', a: 'Yes. We build browser extensions, Shopify and WordPress plugins, and add-ons that connect to your existing software — plus integrations with WhatsApp, payments, Google Sheets, email and more.' },
  { q: 'Will it work on mobile?', a: 'Absolutely. Every build is mobile-first, so websites and apps look sharp and load fast on phones, tablets and desktops alike.' },
  { q: 'Where are you based and who do you work with?', a: 'ZS Tech is based in Hyderabad, Telangana, India, and works with businesses in Hyderabad, Mumbai, across India and internationally. Most projects are delivered remotely, with calls, screen shares and WhatsApp updates throughout.' },
  { q: 'Can you take over or improve an existing project?', a: 'Yes. We can audit, fix, redesign or extend an existing website, app or system — and we will tell you honestly if a rebuild is the better call.' },
  { q: 'What happens after launch?', a: 'We stay with you after launch with support and maintenance plans. You can request changes, new features or a next phase anytime, and we will handle them fast.' },
  { q: 'How do we get started?', a: 'Send a message on WhatsApp, email zstech103@gmail.com or use the contact form. We reply within 24 hours, set up a free discovery call and share a fixed-price plan with a timeline before any work begins.' },
  { q: 'Is ZS Tech the same as other companies called ZS Tech?', a: 'No. ZS Tech (zstech.space) is an independent web development and custom software studio based in Hyderabad, India. It is not affiliated with ZSTECH LTD (zstech.uk), ZS Tech Industrial Solutions (zstech.com.pk), or other companies using a similar name.' },
];

export const marqueeItems = [
  'LESS CHASING', 'MORE CLOSING', 'LESS ADMIN', 'MORE MOMENTUM',
  'ONE TEAM', 'NO TEMPLATES', 'BUILT AROUND YOU', 'BUILT TO LAST',
];

export const altMarqueeItems = [
  'Web Design', 'App Development', 'Extensions', 'Custom Software', 'Automation', 'SEO', 'Social Media', 'Support',
];

export const typewriterWords = [
  'custom websites', 'business apps', 'custom systems', 'social media that grows',
];

export const contact = {
  email: 'zstech103@gmail.com',
  phone: '+91 98697 06442',
  phoneRaw: '+919869706422',
  whatsapp: 'https://wa.me/919869706422',
  instagram: 'https://instagram.com/zstech10',
  instagramHandle: '@zstech10',
  cities: 'Hyderabad · Mumbai · India & worldwide',
};

export const heroStats = [
  { value: '99%', label: 'Uptime' },
  { value: '20+', label: 'Projects' },
  { value: '15+', label: 'Clients' },
  { value: '2', label: 'Cities' },
];

export const systems = [
  {
    icon: 'calendar',
    title: 'Booking & Scheduling',
    detail: 'Appointments, reminders, deposits and calendars that keep your day full — without the phone tag.',
  },
  {
    icon: 'users',
    title: 'CRM & Sales',
    detail: 'Every lead, quote, follow-up and customer note in one place, so nothing slips through the cracks.',
  },
  {
    icon: 'box',
    title: 'Inventory & Billing',
    detail: 'Stock, orders, invoices, payments and low-stock alerts in a single flow your team can actually use.',
  },
  {
    icon: 'gear',
    title: 'Team & Operations',
    detail: 'Staff roles, attendance, tasks and approvals built for salons, clinics, studios and service teams.',
  },
  {
    icon: 'chart',
    title: 'Dashboards & Reports',
    detail: 'Live numbers on sales, enquiries and performance — no spreadsheets stitched together at midnight.',
  },
  {
    icon: 'bolt',
    title: 'Automations & Integrations',
    detail: 'Connect WhatsApp, payments, Google Sheets, email and your existing tools so repetitive work runs itself.',
  },
];

export const socialMedia = {
  results: [
    {
      client: 'Glow by Parveen',
      value: '4k → 50k',
      label: 'monthly views',
      period: '3 months · 12.5× growth',
      detail:
        'A consistent reels and editing system took monthly views from 4,000 to 50,000 in three months — with polished video editing that still feels like the brand.',
      tags: ['Reels', 'Video editing', 'Content plan'],
    },
    {
      client: 'Blue Miror',
      value: 'Ongoing',
      label: 'social media management',
      period: 'Aesthetic clinic + luxury salon',
      detail:
        'Content, editing and posting for both sides of Blue Miror — the aesthetic clinic and the luxury salon — under one calm, premium brand voice.',
      tags: ['Clinic', 'Salon', 'Content'],
    },
  ],
  items: [
    {
      num: '01',
      title: 'Strategy & calendar',
      detail: 'A monthly plan mapped to your offers, launches and season.',
    },
    {
      num: '02',
      title: 'Content & design',
      detail: 'Reels, carousels and stories that look like your brand. We handle the brief, copy and edits.',
    },
    {
      num: '03',
      title: 'Posting & community',
      detail: 'We publish, reply to comments and DMs, and pass real enquiries to you.',
    },
    {
      num: '04',
      title: 'Monthly reporting',
      detail: 'Reach, saves and enquiries — plus what we change next month.',
    },
  ],
  plan: [
    { label: 'Posts', value: '12' },
    { label: 'Reels', value: '4' },
    { label: 'Stories', value: '8' },
  ],
};

export default {
  services,
  projects,
  processSteps,
  systems,
  stats,
  testimonials,
  faq,
  socialMedia,
  marqueeItems,
  altMarqueeItems,
  typewriterWords,
  contact,
  heroStats,
};
