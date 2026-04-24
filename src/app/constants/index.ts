// Application Constants
// Centralized hardcoded values — edit here, propagates everywhere.

// Internal Routes
// Note: BLOG/BLOG_DETAILS kept until Phase 11 deletes the routes (avoid mid-plan build breaks).
export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  PROJECTS: '/projects',
  CONTACT: '/contact',
  CREDENTIALS: '/credentials',
  WORK_DETAILS: '/work-details',
  BLOG: '/blog',                // removed in Phase 11
  BLOG_DETAILS: '/blog-details', // removed in Phase 11
} as const;

// External Links
export const EXTERNAL_LINKS = {
  LINKEDIN: 'https://www.linkedin.com/in/anastasiia-horbachova/',
  GITHUB: 'https://github.com/GreenFields-taster',
  TELEGRAM: 'https://t.me/+380681813776',
} as const;

// API Endpoints
export const API_ENDPOINTS = {
  CONTACT: '/api/contact',
} as const;

// Animation Configuration
export const ANIMATION_CONFIG = {
  AOS_DURATION: 1500,
  AOS_ONCE: true,
  AOS_OFFSET: 100,
} as const;

// Personal Information
export const PERSONAL_INFO = {
  NAME: 'Anastasiia Horbachova',
  TITLE: 'Full Stack Developer',
  EMAIL: 'horbachova.site@gmail.com',
  PHONE: '+380 68 181 37 76',
  LOCATION: 'Kyiv, Ukraine',
  YEARS_EXPERIENCE: 3,
  RESUME_URL: '/Anastasiia_Horbachova_Full_Stack_Developer.pdf',
} as const;

// Site Metadata
export const SITE_METADATA = {
  TITLE: 'Anastasiia Horbachova - Full Stack Developer',
  DESCRIPTION: 'Personal portfolio of Anastasiia Horbachova — Full Stack Developer specializing in React, TypeScript, Node.js, and PostgreSQL. Based in Kyiv, Ukraine.',
  URL: 'https://anastasiiahorbachova.com',
  KEYWORDS: [
    'Anastasiia Horbachova',
    'Full Stack Developer',
    'React Developer',
    'TypeScript',
    'Node.js',
    'Next.js',
    'PostgreSQL',
    'MedusaJS',
    'Portfolio',
    'Kyiv',
    'Ukraine',
  ],
} as const;

// Image Paths
export const IMAGES = {
  LOGO: '/images/LOGO/anastasiia.png',
  BACKGROUND: '/images/bg1.png',
  ICON: '/images/icon.svg',
  ICON2: '/images/icon2.png',
  ICON3: '/images/icon3.png',
  STAR: '/images/star1.svg',
} as const;

// Three.js Configuration (unchanged from reference)
export const THREE_CONFIG = {
  MAGIC_EFFECT_PARTICLES: 1000,
  BACKGROUND_COLS: 300,
  BACKGROUND_GAP: 3,
  PARTICLE_SIZE: 2,
} as const;

// Form Configuration (unchanged from reference)
export const FORM_CONFIG = {
  RATE_LIMIT_REQUESTS: 3,
  RATE_LIMIT_WINDOW: 60,
  MAX_MESSAGE_LENGTH: 1000,
  MAX_SUBJECT_LENGTH: 100,
  MAX_NAME_LENGTH: 50,
} as const;

// Social Links (for easy iteration)
export const SOCIAL_LINKS = [
  { name: 'LinkedIn', url: EXTERNAL_LINKS.LINKEDIN, icon: 'iconoir-linkedin' },
  { name: 'GitHub', url: EXTERNAL_LINKS.GITHUB, icon: 'iconoir-github' },
  { name: 'Telegram', url: EXTERNAL_LINKS.TELEGRAM, icon: 'iconoir-telegram' },
] as const;

// Navigation Items
export const NAV_ITEMS = [
  { label: 'Home', href: ROUTES.HOME },
  { label: 'About', href: ROUTES.ABOUT },
  { label: 'Projects', href: ROUTES.PROJECTS },
  { label: 'Contact', href: ROUTES.CONTACT },
] as const;
