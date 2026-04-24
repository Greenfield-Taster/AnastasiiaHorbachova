# AnastasiiaHorbachova Portfolio — Design Spec

**Date:** 2026-04-24
**Author:** Anastasiia Horbachova (with Claude)
**Project location:** `D:\projects\AnastasiiaHorbachova\`
**Status:** Draft for review

---

## 1. Overview

Build a personal portfolio site as a **fork of [OfficialCodeVoyage/PavloBondarenko.net](https://github.com/OfficialCodeVoyage/PavloBondarenko.net)** — keep the full tech stack, route structure, visual design, and interactive effects as-is; replace all content (copy, photos, projects, skills, credentials, contact info) with Anastasiia's data; drop the `/blog` route; add two new blocks on `/about` (Open Source + Currently Learning) that substitute for Pavlo's YouTube/Hobby section.

This is a **second portfolio site** separate from the existing `horbachova.com` (React 19 + Vite). The existing site is not affected by this project.

## 2. Goals & Non-Goals

### Goals
- Visual parity with PavloBondarenko.net: same colors, fonts, layout, animations, 3D MagicEffect hero, preloader, scroll animations.
- Structural parity: Next.js 15 App Router, same 6 routes (minus `/blog`), same component hierarchy.
- Clean content swap — no leftover references to Pavlo/Xe.com/OfficialCodeVoyage/PrescribeRX/UHBotAI etc. in code, data, or assets.
- Deployed on Vercel free tier with auto-deploy from GitHub.
- Attribution in `README.md`.

### Non-Goals
- Reimplementing styling system from scratch in plain CSS — Pavlo's Tailwind + Bootstrap + custom CSS + CSS Modules combo is kept. New/edited styles go into `globals.css` or component-scoped `*.module.css` following his existing pattern.
- Multilingual (EN/UK) — English-only, matching Pavlo.
- Light mode — dark theme only (Pavlo's site is dark-only).
- Cloning `/blog` / `/blog-details` routes.
- Custom domain purchase — out of scope; Anastasiia buys separately.
- Moving / redesigning the existing `horbachova.com` Vite project.

## 3. Stack (inherited from Pavlo)

| Layer | Choice | Source |
|---|---|---|
| Framework | Next.js 15 App Router | Pavlo's `package.json` |
| Runtime | React 19 | Same |
| Language | TypeScript 5 | Same |
| Styling | Tailwind CSS + Bootstrap 5 + CSS Modules + global CSS | Same |
| Icons | Font Awesome (brands) + Iconoir | Same |
| Animations | AOS (Animate On Scroll) + CSS keyframes | Same |
| 3D effect | Three.js (MagicEffect component) | Same |
| Contact form backend | Resend + Nodemailer + DOMPurify (Next.js API route) | Same |
| SEO | next-seo + JSON-LD structured data | Same |
| Analytics | @vercel/analytics + @vercel/speed-insights | Same |
| Testing | Jest + React Testing Library + Playwright | Same (kept even if not extended initially) |
| Lint/Format | ESLint + Prettier + Husky + lint-staged | Same |

## 4. Attribution (required)

`README.md` must include, near the top:

```markdown
## Credits

This portfolio is based on the open-source design and structure of
[PavloBondarenko.net](https://pavlobondarenko.net) by
[Pavlo Bondarenko (@OfficialCodeVoyage)](https://github.com/OfficialCodeVoyage).
Content, data, photos, and copy are original to Anastasiia Horbachova.
```

If Pavlo's repo later gains a license file, update `README.md` accordingly.

## 5. Site Map

| Route | Keep | Content |
|---|---|---|
| `/` | ✅ | Hero: photo card (left) + `MagicEffect` Three.js (right) |
| `/about` | ✅ | Bio + Skills + **Open Source** block + **Currently Learning** block |
| `/projects` | ✅ | Gallery of commercial/client projects (from resume) |
| `/contact` | ✅ | Contact form → Resend → `horbachova.site@gmail.com` |
| `/credentials` | ✅ | Education + English certificate |
| `/work-details/[id]` | ✅ | Per-project case study page |
| `/blog` | ❌ | Skipped — no content |
| `/blog-details` | ❌ | Skipped |

All Pavlo's layout groups (`(with-bg)`, `(without-bg)`) and route-level `layout.js`, `metadata.js`, `opengraph-image.js` files are preserved structurally; their content (title, description, keywords, OG image URLs) is rewritten for Anastasiia.

## 6. Design Tokens (keep as-is)

From `src/app/globals.css` and `tailwind.config.js`:

| Token | Value |
|---|---|
| Primary | `#5b78f6` (bright blue/violet) |
| Background | `#0f0f0f` (near-black) |
| Text (body) | `#9f9f9f` |
| Dark | `#323232` |
| Font family | `Inter` |
| Body font-size | `14px` / line-height `19.2px` |
| Container max-width | `1170px` |
| Tailwind primary scale | `#eff6ff → #172554` (blue) |
| Tailwind secondary scale | `#f0f9fc → #132c3c` (cyan/teal) |

These values stay unchanged in code. No visual redesign.

## 7. Content Mapping

### 7.1 Hero (`/`)

| Pavlo | Anastasiia |
|---|---|
| Name: "Pavlo Bondarenko" | **"Anastasiia Horbachova"** |
| Tagline: "Product @ Xe.com" | **"Full Stack Developer"** |
| Photo: `/images/LOGO/pavlopic.png` | **[TBD — Anastasiia supplies]** |
| BG image: `/images/bg1.png` | Keep Pavlo's `bg1.png` (generic decorative gradient, no identifying content); replace only if Anastasiia supplies alternative |
| Overlay link: `/about` | `/about` (unchanged) |
| Right column: `MagicEffect` Three.js | **Same — keep Three.js MagicEffect as signature** |

### 7.2 About (`/about`)

**Bio** (replacing Pavlo's Xe.com/PM story):
> 3+ years building full-stack React / TypeScript / Node.js / PostgreSQL web apps. Delivered 5+ projects end-to-end, collaborating directly with product owners from requirements to deployment.

**Skills** — from resume:
- **Languages:** JavaScript, TypeScript, HTML5, CSS3, SQL
- **Frontend:** React 19, Redux Toolkit, Vue.js, Tailwind CSS, SCSS/BEM, Material UI, shadcn/ui, Radix UI, Framer Motion, i18next
- **Backend:** Node.js, Express.js, MedusaJS, REST API, WebSockets, JWT, OAuth 2.0, Zod, Multer, Firebase
- **Databases & DevOps:** PostgreSQL, MongoDB, Docker, Git, GitHub Actions, Azure, Vite, Webpack, ESLint, Postman, Figma
- **AI Tools:** Claude AI, ChatGPT, Gemini, MCP Servers, AI-assisted development workflows
- **Knowledge:** REST API Design, Agile/Scrum, Payment Integration, SEO & JSON-LD, Responsive Design, Accessibility (WCAG), CI/CD

**Open Source block** (new, replaces part of Pavlo's YouTube/Hobby section):
- **LaunchKit-Shop** — CLI scaffolder generating a full e-commerce React 19 app (auth, cart, checkout) with 170+ SCSS design tokens auto-computed from a single hex color. npm package.
- **LaunchKit-Landing** — CLI generator for one-page landings with dark/light themes, i18n (UK/EN), Framer Motion animations, and glassmorphism UI. npm package.

**Currently Learning block** (new, replaces rest of Pavlo's YouTube/Hobby section):
- **Recipe AI Assistant** — AI web app in progress; exploring LLM integration patterns.
- **AI-assisted development** — MCP Servers, Claude AI workflows, agent-driven coding.
- (Additional items editable in a flat TS data file.)

### 7.3 Projects (`/projects`)

Replace Pavlo's `src/app/data/projects.ts` (`ProjectData[]` array) with Anastasiia's client projects. `Recipe AI Assistant` is explicitly excluded (it lives in Currently Learning on `/about`).

| # | id | title | category | year | link |
|---|---|---|---|---|---|
| 1 | `bc-fischer` | BC Fischer | Corporate Website | 2026 | [live URL TBD] |
| 2 | `just-sleep` | Just Sleep | E-commerce Platform | 2025-2026 | [live URL TBD] |
| 3 | `biosafe` | BioSafe | Medical Consulting Site | 2025 | [live URL TBD] |
| 4 | `td-capital-market` | TD Capital Market | Construction Company Site | 2025 | [live URL TBD] |
| 5 | `cryptobit` | Cryptobit | Crypto Exchange Platform | 2024-2025 | [live URL TBD] |
| 6 | `bustour` | BusTour | Travel Booking Platform | 2023-2024 | [live URL TBD] |

Each project gets: `id`, `title`, `category`, `description` (1-line tagline from resume bullets), `image` (screenshot in `/public/images/projects/<id>/hero.png`), `link` (live site or private/NDA note), `technologies[]` (stack), `featured` (top 3 shown prominently), `year`.

### 7.4 Work-details (`/work-details/[id]`)

One deep-dive page per project from the table above (6 pages). Each page reuses Pavlo's `page.js` structure but gets:
- Hero with project title + category + year
- Description (full paragraph, not just bullet)
- Key achievements (bulleted, from resume)
- Tech stack chips
- Screenshots gallery (`/public/images/projects/<id>/*.png`)
- Link to live site (or "Private client project" note)

Resume bullets for each project are already structured — they become the "Key achievements" lists verbatim (lightly edited for portfolio tone).

### 7.5 Credentials (`/credentials`)

| Type | Title | Issuer | Period | Detail |
|---|---|---|---|---|
| Education | B.Sc. Software Engineering | National University «Zaporizhzhia Polytechnic» | 2024–2027 | In progress |
| Education | Junior Bachelor, Software Engineering | Zaporizhzhia Electrotechnical Professional College | 2020–2024 | Graduated, GPA 95/100 |
| Language | English **B2** | **Duolingo** | [TBD date] | Certificate link/PDF |

Pavlo's `/credentials` page layout is reused; the data source (currently hardcoded JSX or a data file — to be identified during implementation) is swapped.

### 7.6 Contact (`/contact`)

| Field | Value |
|---|---|
| Email (displayed + form target) | `horbachova.site@gmail.com` |
| Phone | `+380 68 181 37 76` |
| Messenger | **Telegram only** (remove Viber) |
| Location | Kyiv, Ukraine |
| LinkedIn | `/in/anastasiia-horbachova` |
| GitHub | **[TBD — supplied by Anastasiia]** |
| Instagram | **[TBD — supplied if applicable, else remove]** |

Form backend: Pavlo's `src/app/api/contact/route.js` (Resend + Nodemailer + DOMPurify) is kept; the `to` email is changed to `horbachova.site@gmail.com` and the "from" / sender branding is updated.

### 7.7 Global metadata

All `layout.tsx` / `metadata.js` files across routes: replace `title`, `description`, `keywords`, `authors`, `openGraph.*`, `twitter.*`, `canonical` with Anastasiia's equivalents. Site URL changes from `https://pavlobondarenko.net` to `https://anastasiiahorbachova.com` (placeholder — update once domain is purchased).

## 8. Component Inventory

Every component in `src/app/components/` is kept. Content-bearing ones are edited; generic ones are untouched.

| Component | Action |
|---|---|
| `AppWrapper`, `Preloader` | Keep as-is |
| `Background` + `bg_style.css` | Keep as-is (3D/CSS background) |
| `Header` | Edit: logo/name + nav items (remove `/blog`) |
| `Footer` | Edit: social links, copyright, name |
| `Form` + `mailer.php` | Edit: `to` email; drop PHP mailer if unused (Resend is used instead) |
| `MagicEffect` | **Keep as-is** — signature feature |
| `ErrorBoundary`, `DefaultSeo`, `JsonLd`, `ArticleSeo`, `BlogPostSeo`, `PageSeo`, `ProjectSeo`, `ProjectJsonLd` | Update default props / example data; delete blog-specific SEO components if `/blog` is removed |

## 9. Data Structures

New or edited files:
- `src/app/data/projects.ts` — replace contents per §7.3
- `src/app/data/skills.ts` (if not already present, create) — skills from §7.2
- `src/app/data/credentials.ts` (if not already present, create) — from §7.5
- `src/app/data/currentlyLearning.ts` (new) — Currently Learning items
- `src/app/data/openSource.ts` (new) — LaunchKit entries
- `src/app/constants/index.ts` — site URL, contact info, social links

## 10. Animations & Effects

Preserved 1:1:
- Preloader (CSS `@keyframes preloader_slide`, `loader_running`)
- AOS scroll-in animations on section mount (data attributes already in JSX)
- Marquee text (white-on-dark scrolling text)
- MagicEffect Three.js particle effect on `/`
- Tailwind-animate utilities

No new animations introduced.

## 11. SEO

- `next-seo` config updated in `src/app/next-seo.config.js`
- JSON-LD schema objects updated: Person (Anastasiia), WebSite (anastasiiahorbachova.com), Organization (if relevant), Project (per work-detail page)
- `sitemap.js` and `robots.js` regenerated with Anastasiia's routes
- `manifest.js` (PWA manifest) — app name, icons swapped
- `opengraph-image.js` for each route — replace Pavlo's OG image logic with Anastasiia's photo

## 12. Deploy

- **Vercel free tier**, auto-deploy from GitHub `main` branch
- Environment variables required:
  - `RESEND_API_KEY` — for contact form
  - `CONTACT_EMAIL_TO` = `horbachova.site@gmail.com`
- After domain purchase: add custom domain in Vercel dashboard; update `metadataBase` and `canonical` URLs in `layout.tsx`.

## 13. Inputs needed from Anastasiia (non-blocking for spec)

These are collected during implementation, not required now:

1. **Hero photo** — portrait image for `/public/images/hero.png`
2. **Favicon / logo** — icon for `/public/favicon.ico` and `/public/images/LOGO/*`
3. **Project screenshots** — at least hero + 2-3 inner images per project → `/public/images/projects/<id>/*.png`
4. **GitHub URL** for footer/contact
5. **Instagram URL** (or confirm "no Instagram")
6. **B2 Duolingo certificate** — PDF or link, and issue date
7. **Live URLs / NDA status** for each client project (BC Fischer, Just Sleep, BioSafe, TD Capital Market, Cryptobit, BusTour)
8. **Vercel email** — which Google/GitHub account owns the Vercel deploy
9. **Resend API key** — signed up by Anastasiia (free tier: 100 emails/day)
10. **Domain name** — to configure post-deploy

## 14. Out of scope / Future

- Light theme toggle
- UK/EN language switcher
- CMS for blog/articles
- Analytics deeper than Vercel defaults
- Migrating or sunsetting `horbachova.com` (separate decision)
