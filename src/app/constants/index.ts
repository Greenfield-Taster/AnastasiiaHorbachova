export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  PROJECTS: '/projects',
  CONTACT: '/contact',
} as const;

export const EXTERNAL_LINKS = {
  LINKEDIN: 'https://www.linkedin.com/in/anastasiia-horbachova/',
  GITHUB: 'https://github.com/Greenfield-Taster',
  TELEGRAM: 'https://t.me/+380681813776',
} as const;

export const API_ENDPOINTS = {
  CONTACT: '/api/contact',
} as const;

export const ANIMATION_CONFIG = {
  AOS_DURATION: 1500,
  AOS_ONCE: true,
  AOS_OFFSET: 100,
} as const;

export const PERSONAL_INFO = {
  NAME: 'Anastasiia Horbachova',
  TITLE: 'Full Stack Developer',
  EMAIL: 'horbachova.site@gmail.com',
  PHONE: '+380 68 181 37 76',
  LOCATION: 'Ludwigshafen am Rhein, Germany',
  YEARS_EXPERIENCE: 3,
  RESUME_URL: '/Anastasiia_Horbachova_FullStack.pdf',
} as const;

export const SITE_METADATA = {
  TITLE: 'Anastasiia Horbachova — Full Stack Developer',
  DESCRIPTION: 'Portfolio of Anastasiia Horbachova — Full Stack Developer based in Ludwigshafen am Rhein, Germany. React, TypeScript, Node.js, PostgreSQL.',
  KEYWORDS: [
    'Anastasiia Horbachova',
    'Full Stack Developer',
    'React',
    'TypeScript',
    'Node.js',
    'Next.js',
    'Portfolio',
    'Germany',
    'Ludwigshafen',
  ],
} as const;

export const THREE_CONFIG = {
  MAGIC_EFFECT_PARTICLES: 1000,
  BACKGROUND_COLS: 300,
  BACKGROUND_GAP: 3,
  PARTICLE_SIZE: 2,
} as const;

export const FORM_CONFIG = {
  RATE_LIMIT_REQUESTS: 3,
  RATE_LIMIT_WINDOW: 60,
  MAX_MESSAGE_LENGTH: 1000,
  MAX_SUBJECT_LENGTH: 100,
  MAX_NAME_LENGTH: 50,
} as const;

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', url: EXTERNAL_LINKS.LINKEDIN, icon: 'iconoir-linkedin' },
  { name: 'GitHub', url: EXTERNAL_LINKS.GITHUB, icon: 'iconoir-github' },
  { name: 'Telegram', url: EXTERNAL_LINKS.TELEGRAM, icon: 'iconoir-telegram' },
] as const;

export const NAV_ITEMS = [
  { label: 'Home', href: ROUTES.HOME },
  { label: 'About', href: ROUTES.ABOUT },
  { label: 'Projects', href: ROUTES.PROJECTS },
  { label: 'Contact', href: ROUTES.CONTACT },
] as const;
