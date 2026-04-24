// Project Data
// Centralized project information. Add/edit/remove projects here.

export interface ProjectData {
  id: string;
  title: string;
  company: string;
  category: string;
  description: string;
  image: string;
  link: string;          // live URL or '#' if private/NDA
  liveAvailable: boolean;
  technologies: string[];
  featured: boolean;
  year: string;          // e.g., "2026" or "2024-2025"
  role: string;
  achievements: string[]; // bulleted key wins — used on work-details page
}

export const projects: ProjectData[] = [
  {
    id: 'bc-fischer',
    title: 'BC Fischer',
    company: 'Investment & Construction Company',
    category: 'Corporate Website',
    description: 'Bilingual corporate website (UK/EN) architected from scratch, with custom i18n, scroll animations, and portfolio grid.',
    image: '/images/projects/bc-fischer/hero.png',
    link: '#',
    liveAvailable: false,
    technologies: ['React', 'TypeScript', 'Framer Motion', 'GitHub Actions', 'localStorage i18n'],
    featured: true,
    year: '2026',
    role: 'Frontend Developer',
    achievements: [
      'Solely architected and developed the full lifecycle — requirements gathering with client, design, implementation, deployment',
      'Built a custom i18n solution with localStorage persistence (no i18next dependency)',
      'Implemented Framer Motion scroll animations across 7 sections',
      'Portfolio grid with 16 projects, 12 service categories, animated counters',
      'GitHub Actions CI/CD pipeline for automated deploys',
    ],
  },
  {
    id: 'just-sleep',
    title: 'Just Sleep',
    company: 'E-commerce Platform',
    category: 'Full-Stack E-commerce',
    description: 'Full-stack e-commerce on React 19 + MedusaJS v2 + PostgreSQL with payment, delivery, and auth integrations.',
    image: '/images/projects/just-sleep/hero.png',
    link: '#',
    liveAvailable: false,
    technologies: ['React 19', 'MedusaJS v2', 'PostgreSQL', 'WayForPay', 'TurboSMS', 'Google OAuth 2.0', 'Resend', 'Zod'],
    featured: true,
    year: '2025-2026',
    role: 'Full-Stack Developer',
    achievements: [
      'Built React 19 storefront: catalog with multi-filter sidebar, product gallery, cart, multi-step checkout, wishlist, order tracking',
      'MedusaJS v2 backend with 6 custom modules and 20+ REST API endpoints',
      'Phone + OTP auth via TurboSMS (rate limiting, retry logic) and Google OAuth 2.0 with custom JWT strategy — access/refresh rotation, httpOnly cookies, 401 auto-retry axios interceptor',
      'WayForPay payment integration (card, Google Pay, Apple Pay) with HMAC-MD5 signature verification, webhook handlers for order status sync, refund flow',
      '3 delivery carriers integrated (Nova Poshta, Delivery Auto, SAT): city/branch lookup, cost calculation, warehouse search via unified abstraction layer with server-side caching',
      'SEO: dynamic meta, Open Graph, Twitter Cards, JSON-LD (Product, Organization, FAQ, BreadcrumbList); transactional emails via Resend + React Email; Zod validation; Multer uploads',
    ],
  },
  {
    id: 'biosafe',
    title: 'BioSafe',
    company: 'Medical & Veterinary Lab Consulting',
    category: 'Full-Stack Website',
    description: 'Full-stack website for medical lab consulting with reCAPTCHA-protected contact form and platform-aware Google Maps integration.',
    image: '/images/projects/biosafe/hero.png',
    link: '#',
    liveAvailable: false,
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Google reCAPTCHA v3', 'EmailJS', 'Google Maps'],
    featured: true,
    year: '2025',
    role: 'Full-Stack Developer',
    achievements: [
      'React + TypeScript frontend with consultant profiles (modal detail views) and filterable diagnostic service listings',
      'Node.js / Express backend handling contact form submissions with schema validation and email dispatch',
      'Google reCAPTCHA v3 integration with server-side token verification — score-based risk analysis, automatic challenge on suspicious requests, graceful fallback',
      'Custom Ukrainian phone validation via libphonenumber-js',
      'EmailJS with templated variables and retry-on-failure logic',
      'Interactive Google Maps with platform-aware deep linking (iOS Maps, Android Google Maps, desktop fallback)',
    ],
  },
  {
    id: 'td-capital-market',
    title: 'TD Capital Market',
    company: 'Construction Company',
    category: 'Frontend / Bilingual Website',
    description: 'Bilingual (EN/UK) construction company website with heavy image optimization and scroll-reveal animations.',
    image: '/images/projects/td-capital-market/hero.png',
    link: '#',
    liveAvailable: false,
    technologies: ['React', 'TypeScript', 'i18next', 'IntersectionObserver', 'WebP', 'GitHub Actions'],
    featured: false,
    year: '2025',
    role: 'Frontend Developer',
    achievements: [
      'Bilingual (EN/UK) website on React + TypeScript with i18next',
      'Project listings with multi-criteria status filtering',
      'Photo gallery with interactive lightbox (zoom, swipe gestures)',
      'Figma-to-React implementation',
      'Performance: optimized 350+ photos using lazy loading via IntersectionObserver API, WebP image compression, responsive srcset, scroll-reveal animations',
      'Deployed via GitHub Actions CI/CD',
    ],
  },
  {
    id: 'cryptobit',
    title: 'Cryptobit',
    company: 'Cryptocurrency Exchange Platform',
    category: 'Full-Stack Fintech',
    description: 'Crypto exchange platform with real-time chat, price tracking, admin analytics, and bilingual UI.',
    image: '/images/projects/cryptobit/hero.png',
    link: '#',
    liveAvailable: false,
    technologies: ['React', 'TypeScript', 'Redux Toolkit', 'Microsoft SignalR', 'Recharts', 'Docker', 'Azure Static Web Apps', 'i18next'],
    featured: true,
    year: '2024-2025',
    role: 'Full-Stack Developer',
    achievements: [
      'React + TypeScript crypto exchange with JWT auth (refresh token rotation)',
      'CoinGecko API integration: real-time price tracking of 15 cryptocurrencies, live currency converter',
      'Real-time support chat via Microsoft SignalR WebSocket: persistent message history with infinite scroll, synced read receipts, typing indicators, auto-reconnect with exponential backoff, optimistic UI updates via Redux Toolkit',
      'Admin dashboard with Recharts analytics, user/order management tables with server-side pagination and filtering',
      'Bilingual UI (EN/RU) via i18next',
      'Containerized with Docker, deployed via Azure Static Web Apps CI/CD',
    ],
  },
  {
    id: 'bustour',
    title: 'BusTour',
    company: 'Travel Booking Platform',
    category: 'Frontend Redesign',
    description: 'Contributed to a legacy-platform frontend redesign as part of an agile team — auth flow, legacy refactor, unit tests.',
    image: '/images/projects/bustour/hero.png',
    link: '#',
    liveAvailable: false,
    technologies: ['Vue.js', 'Vee-Validate', 'async/await refactor', 'JWT', 'Unit tests'],
    featured: false,
    year: '2023-2024',
    role: 'Junior Full-Stack Developer',
    achievements: [
      'Contributed to a full frontend redesign of a legacy travel platform as part of an agile team under tech lead supervision',
      'Participated in code reviews, sprint plannings, and task estimations',
      'Built authentication flow (login, registration, multi-step verification) with Vee-Validate — reduced form errors by 25%',
      'Occasionally worked on backend to add roles and custom claims to JWT',
      'Refactored legacy JavaScript callback-hell to modern async/await across 10+ modules',
      'Covered critical flows with unit tests',
    ],
  },
];
