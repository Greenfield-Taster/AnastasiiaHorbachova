# AnastasiiaHorbachova Portfolio Clone — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fork `OfficialCodeVoyage/PavloBondarenko.net` to `D:\projects\AnastasiiaHorbachova\`, swap all content (text, data, photos, social links, metadata) to Anastasiia's, remove `/blog` routes, add Open Source + Currently Learning blocks to `/about`, deploy to Vercel.

**Architecture:** Pavlo's Next.js 15 codebase is kept structurally intact (Next.js App Router with route groups, Three.js MagicEffect, Bootstrap + Tailwind + custom CSS + CSS Modules, AOS animations, Resend contact form). All content-bearing files are edited; generic infra components untouched. `/work-details` is converted from a static single page to a dynamic `[id]` route driven by a central `data/projects.ts`.

**Tech Stack:** Next.js 15 · React 19 · TypeScript 5 · Bootstrap 5 · Tailwind CSS · AOS · Three.js · Resend · Jest · Playwright · Vercel

**Reference repo (read-only):** `D:\projects\.refs\PavloBondarenko.net\`
**Target project:** `D:\projects\AnastasiiaHorbachova\`
**Spec:** `D:\projects\AnastasiiaHorbachova\docs\superpowers\specs\2026-04-24-portfolio-clone-design.md`

**Total phases:** 15 · **Total tasks:** ~34

---

## Phase 0: Repository Setup

### Task 0.1: Initialize git repo + README with attribution

**Files:**
- Create: `D:\projects\AnastasiiaHorbachova\README.md`
- Create: `D:\projects\AnastasiiaHorbachova\.gitignore`

- [ ] **Step 1: Initialize git repo**

```bash
cd /d/projects/AnastasiiaHorbachova
git init -b main
```

Expected: `Initialized empty Git repository in D:/projects/AnastasiiaHorbachova/.git/`

- [ ] **Step 2: Create README.md with attribution block**

Write to `D:\projects\AnastasiiaHorbachova\README.md`:

```markdown
# AnastasiiaHorbachova.com

Personal portfolio of Anastasiia Horbachova — Full Stack Developer based in Kyiv, Ukraine.

## Tech Stack

Next.js 15 · React 19 · TypeScript · Bootstrap 5 · Tailwind CSS · AOS · Three.js · Resend

## Development

```bash
npm install
npm run dev
```

Opens on `http://localhost:8080`.

## Credits

This portfolio is based on the open-source design and structure of
[PavloBondarenko.net](https://pavlobondarenko.net) by
[Pavlo Bondarenko (@OfficialCodeVoyage)](https://github.com/OfficialCodeVoyage).
Content, data, photos, and copy are original to Anastasiia Horbachova.

## Deployment

Deployed via [Vercel](https://vercel.com). See `docs/superpowers/specs/` for design decisions.
```

- [ ] **Step 3: Create .gitignore**

Write to `D:\projects\AnastasiiaHorbachova\.gitignore`:

```
node_modules/
.next/
out/
*.log
.env
.env.local
.env*.local
.DS_Store
.vercel
coverage/
test-results/
playwright-report/
playwright/.cache/
*.tsbuildinfo
next-env.d.ts
```

- [ ] **Step 4: Initial commit**

```bash
cd /d/projects/AnastasiiaHorbachova
git add README.md .gitignore
git commit -m "chore: initialize repo with attribution README"
```

Expected: `[main (root-commit) <sha>] chore: initialize repo with attribution README` with 2 files.

---

### Task 0.2: Copy Pavlo's code from reference repo

**Files:**
- Source: `D:\projects\.refs\PavloBondarenko.net\*` (all files except `.git`)
- Target: `D:\projects\AnastasiiaHorbachova\`

- [ ] **Step 1: Copy all source files from reference (excluding git metadata)**

```bash
cd /d/projects/.refs/PavloBondarenko.net
cp -r --parents \
  .eslintrc.json .husky .prettierrc .watchmanconfig \
  __mocks__ e2e public src \
  jest-setup.d.ts jest.config.js jest.setup.js \
  jsconfig.json next.config.mjs package.json package-lock.json \
  playwright.config.ts tailwind.config.js tsconfig.json \
  /d/projects/AnastasiiaHorbachova/
```

Expected: Files appear under `D:\projects\AnastasiiaHorbachova\` with preserved structure. Verify with:

```bash
ls /d/projects/AnastasiiaHorbachova/
```

Expected listing includes: `src/`, `public/`, `package.json`, `next.config.mjs`, `tailwind.config.js`, etc. (matches reference repo file list minus `.git`, `node_modules`, `CLAUDE.md`, `README.md`, `package-lock 2.json`, `package-lock 3.json`, HTML previews, backups).

- [ ] **Step 2: Explicitly skip Pavlo's own CLAUDE.md and duplicate/backup files**

These are NOT copied (intentionally excluded per Step 1's explicit list):
- `CLAUDE.md` (Pavlo's project guidance, irrelevant to us)
- `README.md` (we wrote our own)
- `package-lock 2.json`, `package-lock 3.json` (stray duplicates)
- `button-style-preview.html`, `glassmorphism-variations.html` (dev scratch files)

Verify absence:

```bash
cd /d/projects/AnastasiiaHorbachova
ls CLAUDE.md 2>&1 | grep -i "No such file" && echo "OK: no CLAUDE.md"
ls "package-lock 2.json" 2>&1 | grep -i "No such file" && echo "OK: no package-lock 2.json"
ls button-style-preview.html 2>&1 | grep -i "No such file" && echo "OK: no button-style-preview.html"
```

Expected: three `OK:` lines.

- [ ] **Step 3: Commit baseline fork**

```bash
cd /d/projects/AnastasiiaHorbachova
git add .
git commit -m "chore: fork PavloBondarenko.net baseline (pre-content-swap)"
```

Expected: large commit with 100+ files. This is the pristine fork before any content edits — useful as a diff anchor.

---

### Task 0.3: Install dependencies and verify dev server

**Files:** (none modified; only `node_modules` generated and gitignored)

- [ ] **Step 1: Install dependencies**

```bash
cd /d/projects/AnastasiiaHorbachova
npm install
```

Expected: `added N packages in Xs`. No errors. Warnings about peer deps or deprecations are acceptable.

- [ ] **Step 2: Verify dev server boots**

```bash
cd /d/projects/AnastasiiaHorbachova
npm run dev
```

Expected output includes: `- Local: http://localhost:8080`. Open that URL in a browser — should render Pavlo's homepage unchanged. MagicEffect (Three.js) animates on the right side of hero.

Stop the server with `Ctrl+C` after verification.

- [ ] **Step 3: Verify baseline test suite passes**

```bash
cd /d/projects/AnastasiiaHorbachova
npm test -- --passWithNoTests
```

Expected: Jest runs existing tests. All pass (Pavlo's suite is already green in source repo). If any test fails due to missing env vars or paths, note and skip — we'll fix during Phase 9 (contact form) or Phase 13 (scrub).

- [ ] **Step 4: Verify E2E infrastructure (optional smoke)**

```bash
cd /d/projects/AnastasiiaHorbachova
npx playwright install --with-deps chromium
```

Expected: Playwright browsers installed. No error.

---

## Phase 1: Remove Duplicate/Backup Cruft

### Task 1.1: Delete backup files Pavlo left in repo

**Files:**
- Delete: `src/app/globals 2.css`, `src/app/globals copy.css`, `src/app/globals.css.logo-backup`
- Delete: `src/app/components/Preloader/AppWrapper.js.backup`

- [ ] **Step 1: Delete backup files**

```bash
cd /d/projects/AnastasiiaHorbachova
rm "src/app/globals 2.css" "src/app/globals copy.css" "src/app/globals.css.logo-backup" \
   "src/app/components/Preloader/AppWrapper.js.backup"
```

Expected: no output. Verify:

```bash
ls src/app/ | grep -E "globals (2|copy)" && echo "FAIL" || echo "OK"
```

Expected: `OK`.

- [ ] **Step 2: Re-verify dev server still runs**

```bash
npm run dev
```

Expected: boots on `http://localhost:8080`, renders homepage. `Ctrl+C` to stop.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "chore: remove leftover backup/duplicate files from Pavlo's fork"
```

---

## Phase 2: Centralized Identity Swap

### Task 2.1: Rewrite `src/app/constants/index.ts` with Anastasiia's data

**Files:**
- Modify: `src/app/constants/index.ts` (complete rewrite)

- [ ] **Step 1: Replace file contents**

Write to `D:\projects\AnastasiiaHorbachova\src\app\constants\index.ts`:

```typescript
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
```

- [ ] **Step 2: Verify type-check passes**

```bash
cd /d/projects/AnastasiiaHorbachova
npx tsc --noEmit
```

Expected: zero TS errors. If errors reference removed keys (`BLOG`, `YOUTUBE`, `INSTAGRAM`, `XE_COM`, `SIGNATURE`, `MY_WORKS`, `YOUTUBE_THUMBNAIL`), they'll appear in later tasks that consume them — we'll fix in their respective phases. If errors are unrelated, investigate.

- [ ] **Step 3: Commit**

```bash
git add src/app/constants/index.ts
git commit -m "feat(constants): swap identity to Anastasiia Horbachova"
```

---

### Task 2.2: Update `package.json` metadata

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Edit package.json name + description**

Open `D:\projects\AnastasiiaHorbachova\package.json` and change the top three fields:

From:
```json
{
  "name": "pavel",
  "version": "0.1.0",
  "private": true,
```

To:
```json
{
  "name": "anastasiia-horbachova-portfolio",
  "version": "0.1.0",
  "private": true,
  "description": "Personal portfolio of Anastasiia Horbachova — Full Stack Developer",
  "author": "Anastasiia Horbachova <horbachova.site@gmail.com>",
```

- [ ] **Step 2: Verify JSON validity**

```bash
cd /d/projects/AnastasiiaHorbachova
node -e "JSON.parse(require('fs').readFileSync('package.json','utf8'))" && echo "OK"
```

Expected: `OK`.

- [ ] **Step 3: Commit**

```bash
git add package.json
git commit -m "chore(package): update name, description, author"
```

---

### Task 2.3: Update `(with-bg)/layout.tsx` metadata

**Files:**
- Modify: `src/app/(with-bg)/layout.tsx`

- [ ] **Step 1: Replace the `metadata` export**

Open `D:\projects\AnastasiiaHorbachova\src\app\(with-bg)\layout.tsx`. Replace the entire `export const metadata: Metadata = { ... };` block (currently lines 11-77) with:

```typescript
export const metadata: Metadata = {
  title: {
    default: "Anastasiia Horbachova | Full Stack Developer - Portfolio",
    template: "%s | Anastasiia Horbachova",
  },
  description: "Full Stack Developer with 3+ years building React / TypeScript / Node.js / PostgreSQL web apps. Portfolio featuring e-commerce, fintech, and construction sector projects. Based in Kyiv, Ukraine.",
  keywords: [
    "Anastasiia Horbachova",
    "Full Stack Developer",
    "React Developer",
    "TypeScript",
    "Node.js",
    "Next.js",
    "MedusaJS",
    "PostgreSQL",
    "Portfolio",
    "Kyiv",
    "Ukraine",
    "Frontend Developer",
    "Vue.js",
    "E-commerce",
  ],
  authors: [{ name: "Anastasiia Horbachova", url: "https://anastasiiahorbachova.com" }],
  creator: "Anastasiia Horbachova",
  publisher: "Anastasiia Horbachova",
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://anastasiiahorbachova.com",
    siteName: "Anastasiia Horbachova Portfolio",
    title: "Anastasiia Horbachova | Full Stack Developer",
    description: "Full Stack Developer specializing in React, TypeScript, Node.js, and PostgreSQL. 3+ years of experience, 5+ projects delivered end-to-end.",
    images: [
      {
        url: "https://anastasiiahorbachova.com/images/LOGO/anastasiia.png",
        width: 1200,
        height: 630,
        alt: "Anastasiia Horbachova - Full Stack Developer",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anastasiia Horbachova | Full Stack Developer",
    description: "Full Stack Developer. Building web apps with React, TypeScript, Node.js, and PostgreSQL.",
    images: ["https://anastasiiahorbachova.com/images/LOGO/anastasiia.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://anastasiiahorbachova.com",
  },
  category: "portfolio",
};
```

Leave the `WithBgLayout` function body unchanged.

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: no errors introduced in this file.

- [ ] **Step 3: Commit**

```bash
git add src/app/\(with-bg\)/layout.tsx
git commit -m "feat(layout): swap with-bg metadata to Anastasiia's profile"
```

---

### Task 2.4: Update `src/app/layout.tsx` root metadata (if applicable)

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Read current file**

```bash
cat /d/projects/AnastasiiaHorbachova/src/app/layout.tsx
```

If the file contains `export const metadata` with Pavlo references (title/description/URL), update it to match Task 2.3's pattern. If it only wraps children with HTML boilerplate and imports globals, no changes needed.

- [ ] **Step 2: Apply edits if necessary**

For any `title`, `description`, `url`, `author`, `siteName` values referencing Pavlo, replace with Anastasiia equivalents from Task 2.3.

- [ ] **Step 3: Type-check and commit**

```bash
npx tsc --noEmit
git add src/app/layout.tsx
git commit -m "feat(root-layout): swap root metadata to Anastasiia" --allow-empty
```

(`--allow-empty` in case no changes were needed — gives a clean commit marker.)

---

### Task 2.5: Update `next-seo.config.js`

**Files:**
- Modify: `src/app/next-seo.config.js`

- [ ] **Step 1: Read current file**

```bash
cat /d/projects/AnastasiiaHorbachova/src/app/next-seo.config.js
```

- [ ] **Step 2: Replace all Pavlo references**

Swap these tokens wherever they appear:
- `Pavlo Bondarenko` → `Anastasiia Horbachova`
- `pavlobondarenko.net` → `anastasiiahorbachova.com`
- `Product @ Xe.com` or `Associate Product Manager` → `Full Stack Developer`
- `@pavlobondarenko` (Twitter handle) → remove entirely (no Twitter)
- `bondarenkopavloua@yahoo.com` → `horbachova.site@gmail.com`
- `mrbondarenko` (LinkedIn handle) → `anastasiia-horbachova`
- `OfficialCodeVoyage` (GitHub) → `GreenFields-taster` (per constants)
- Denver Colorado / Odesa Ukraine → `Kyiv, Ukraine`
- Image URLs under `/images/LOGO/pavlopic*.png` → `/images/LOGO/anastasiia.png`
- Any `76+ projects` count → `5+ projects`
- Any `4 years experience` → `3+ years experience`

- [ ] **Step 3: Commit**

```bash
git add src/app/next-seo.config.js
git commit -m "feat(seo): rewrite next-seo config for Anastasiia"
```

---

### Task 2.6: Update `src/app/manifest.js` (PWA manifest)

**Files:**
- Modify: `src/app/manifest.js`

- [ ] **Step 1: Read current manifest**

```bash
cat /d/projects/AnastasiiaHorbachova/src/app/manifest.js
```

- [ ] **Step 2: Replace Pavlo values**

Edit the manifest object fields:

| Field | New value |
|---|---|
| `name` | `"Anastasiia Horbachova - Full Stack Developer"` |
| `short_name` | `"A. Horbachova"` |
| `description` | `"Portfolio of Anastasiia Horbachova — Full Stack Developer"` |
| `start_url` | `"/"` (unchanged) |
| `display` | (unchanged) |
| `background_color` | `"#0f0f0f"` (unchanged — matches Pavlo's dark theme) |
| `theme_color` | `"#5b78f6"` (unchanged) |
| `icons[].src` | `/images/LOGO/anastasiia.png` (or per-size icons if she supplies) |

- [ ] **Step 3: Commit**

```bash
git add src/app/manifest.js
git commit -m "feat(manifest): swap PWA manifest to Anastasiia"
```

---

### Task 2.7: Update `sitemap.js` and `robots.js`

**Files:**
- Modify: `src/app/sitemap.js`
- Modify: `src/app/robots.js`

- [ ] **Step 1: Update sitemap.js**

Read the current file:

```bash
cat /d/projects/AnastasiiaHorbachova/src/app/sitemap.js
```

Replace:
- Base URL `https://pavlobondarenko.net` → `https://anastasiiahorbachova.com`
- Remove any `/blog`, `/blog-details` entries
- Ensure entries exist for: `/`, `/about`, `/projects`, `/contact`, `/credentials`, and `/work-details/{id}` for each of the 6 project IDs (`bc-fischer`, `just-sleep`, `biosafe`, `td-capital-market`, `cryptobit`, `bustour`)

Example structure after edit:

```javascript
export default function sitemap() {
  const baseUrl = 'https://anastasiiahorbachova.com';
  const projectIds = ['bc-fischer', 'just-sleep', 'biosafe', 'td-capital-market', 'cryptobit', 'bustour'];

  const staticRoutes = ['', '/about', '/projects', '/contact', '/credentials'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  const projectRoutes = projectIds.map((id) => ({
    url: `${baseUrl}/work-details/${id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes];
}
```

- [ ] **Step 2: Update robots.js**

Read:

```bash
cat /d/projects/AnastasiiaHorbachova/src/app/robots.js
```

Replace any `pavlobondarenko.net` with `anastasiiahorbachova.com` in the `sitemap` URL.

- [ ] **Step 3: Commit**

```bash
git add src/app/sitemap.js src/app/robots.js
git commit -m "feat(seo): update sitemap and robots for Anastasiia domain"
```

---

## Phase 3: Home Page (Hero)

### Task 3.1: Update `HomeClient.js` with Anastasiia's name + tagline

**Files:**
- Modify: `src/app/(with-bg)/HomeClient.js`

- [ ] **Step 1: Replace file contents**

Write to `D:\projects\AnastasiiaHorbachova\src\app\(with-bg)\HomeClient.js`:

```javascript
'use client';

import '../components/Background/bg_style.css';
import '../globals.css';
import Link from 'next/link';
import { useEffect } from 'react';
import MagicEffect from '@/app/components/MagicEffect/MagicEffect';

export default function HomeClient() {
  useEffect(() => {
    const marqueeText = document.querySelectorAll('.marquee span, .marquee b');
    marqueeText.forEach((el) => {
      el.style.color = 'white';
    });
  }, []);

  return (
    <>
      <section className="about-area">
        <div className="container">
          <div className="row">
            <div className="col-md-6" data-aos="zoom-in">
              <div className="about-me-box shadow-box">
                <Link className="overlay-link" href="/about"></Link>
                <img src="/images/bg1.png" alt="BG" className="bg-img" />
                <div className="img-box">
                  <img src="/images/LOGO/anastasiia.png" alt="Anastasiia Horbachova" />
                </div>
                <div className="infos">
                  <h1>Anastasiia Horbachova</h1>
                  <p className="text-lg">
                    <i style={{ fontSize: '0.95rem' }}>Full Stack Developer</i>
                  </p>
                  <Link href="/about" className="about-btn">
                    <img src="/images/icon.svg" alt="Button" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="about-credentials-wrap">
                <MagicEffect />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
```

Changes from Pavlo's version:
- `alt="About Me"` → `alt="Anastasiia Horbachova"`
- `/images/LOGO/pavlopic.png` → `/images/LOGO/anastasiia.png`
- `<h1>Pavlo Bondarenko</h1>` → `<h1>Anastasiia Horbachova</h1>`
- `Product @ Xe.com` → `Full Stack Developer`
- `<Link href="#" ...>` on about-btn → `<Link href="/about" ...>` (was a dead link in Pavlo's version)

- [ ] **Step 2: Add placeholder photo**

Until Anastasiia supplies a real photo, generate a neutral placeholder:

```bash
cd /d/projects/AnastasiiaHorbachova
# If she hasn't supplied, use a copy of Pavlo's BG image as placeholder (noticeable that it needs replacing)
cp public/images/LOGO/pavlopic.png public/images/LOGO/anastasiia.png
```

Add a TODO file so this doesn't get forgotten:

Write to `D:\projects\AnastasiiaHorbachova\public\images\LOGO\README_ANASTASIIA.md`:

```markdown
# TODO: Replace with Anastasiia's photo

`anastasiia.png` is currently a placeholder (copy of Pavlo's source image).
Replace with Anastasiia's portrait (square, ~500x500px, transparent-friendly background).

After replacing, delete this README and commit:

    git add public/images/LOGO/anastasiia.png
    git rm public/images/LOGO/README_ANASTASIIA.md
    git commit -m "feat(hero): add Anastasiia's photo"
```

- [ ] **Step 3: Run dev server and verify**

```bash
npm run dev
```

Open `http://localhost:8080`. Expect:
- Left card shows "Anastasiia Horbachova" / "Full Stack Developer"
- Right side: Three.js MagicEffect still animates
- Photo placeholder visible (Pavlo's image — that's expected until real asset supplied)

`Ctrl+C` to stop.

- [ ] **Step 4: Commit**

```bash
git add src/app/\(with-bg\)/HomeClient.js public/images/LOGO/anastasiia.png public/images/LOGO/README_ANASTASIIA.md
git commit -m "feat(home): swap hero to Anastasiia Horbachova"
```

---

### Task 3.2: Delete Pavlo's hero photo files to prevent accidental reuse

**Files:**
- Delete: `public/images/LOGO/pavlopic.png`, `public/images/LOGO/pavlopic3.png`, `public/images/pbsignature.png`, `public/Pavlo_Bondarenko_Resume.pdf`, `public/images/yt1.png` (YouTube thumbnail, unused now)

- [ ] **Step 1: List Pavlo-branded assets**

```bash
cd /d/projects/AnastasiiaHorbachova
ls public/images/LOGO/
ls public/images/ | grep -iE "(pb|pavlo|yt1)"
ls public/ | grep -iE "pavlo"
```

- [ ] **Step 2: Delete identified files**

```bash
cd /d/projects/AnastasiiaHorbachova
rm -f public/images/LOGO/pavlopic.png public/images/LOGO/pavlopic3.png \
      public/images/pbsignature.png public/images/yt1.png \
      public/Pavlo_Bondarenko_Resume.pdf
```

- [ ] **Step 3: Place Anastasiia's resume**

Copy her resume PDF into `public/`:

```bash
cp /d/search-forwork/resume/Anastasiia_Horbachova_Full_Stack_Developer.pdf \
   /d/projects/AnastasiiaHorbachova/public/
```

Verify:

```bash
ls public/Anastasiia_Horbachova_Full_Stack_Developer.pdf && echo "OK"
```

Expected: filename echoed + `OK`.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "chore(assets): remove Pavlo-branded images, add Anastasiia resume"
```

---

## Phase 4: About Page Content

### Task 4.1: Rewrite `about/page.tsx` with Anastasiia's bio, experience, education

**Files:**
- Modify: `src/app/(with-bg)/about/page.tsx`

- [ ] **Step 1: Replace file contents**

Write to `D:\projects\AnastasiiaHorbachova\src\app\(with-bg)\about\page.tsx`:

```tsx
'use client';
import '../../components/Background/bg_style.css';
import '../../globals.css'
import { useEffect } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';
import Link from "next/link";


const AboutPage: React.FC = () => {
    useEffect(() => {
        AOS.init({
            duration: 1500,
            once: true,
        });
    }, []);

    return (
        <>
            <section className="about-area">
                <div className="container">
                    <div className="d-flex about-me-wrap align-items-start gap-24">
                        <div data-aos="zoom-in">
                            <div className="about-image-box shadow-box">
                                <img src="/images/bg1.png" alt="" className="bg-img"/>
                                <div className="image-inner">
                                    <img src="/images/LOGO/anastasiia.png" alt="Anastasiia Horbachova"/>
                                </div>
                            </div>
                        </div>

                        <div className="about-details" data-aos="zoom-in">
                            <h2 className="section-heading" data-aos="fade-up">
                                <img src="/images/star-2.png" alt="Star"/> Self-summary <img src="/images/star-2.png" alt=""/>
                            </h2>
                            <div className="about-details-inner shadow-box">
                                <img src="/images/icon2.png" alt=""/>
                                <h1 style={{marginTop: '-35px'}}><span>Anastasiia Horbachova</span></h1>
                                <p>
                                    3+ years building full-stack React / TypeScript / Node.js / PostgreSQL web apps.
                                    Delivered 5+ projects end-to-end, from requirements gathering with product owners to
                                    design, implementation, and deployment. Currently focused on e-commerce platforms,
                                    payment integrations, and AI-assisted development workflows.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="row mt-24">
                        <div className="col-md-6" data-aos="zoom-in">
                            <div className="about-edc-exp about-experience shadow-box">
                                <img src="/images/bg1.png" alt="" className="bg-img"/>
                                <h3>EXPERIENCE</h3>

                                <ul>
                                    <li>
                                        <p className="date">03/2026 - Present</p>
                                        <h2>Frontend Developer</h2>
                                        <p className="type">BC Fischer — Investment & Construction Company</p>
                                    </li>
                                    <li>
                                        <p className="date">10/2025 - 02/2026</p>
                                        <h2>Full-Stack Developer</h2>
                                        <p className="type">Just Sleep — E-commerce Platform</p>
                                    </li>
                                    <li>
                                        <p className="date">08/2025 - 10/2025</p>
                                        <h2>Full-Stack Developer</h2>
                                        <p className="type">BioSafe — Medical & Veterinary Lab Consulting</p>
                                    </li>
                                    <li>
                                        <p className="date">05/2025 - 08/2025</p>
                                        <h2>Frontend Developer</h2>
                                        <p className="type">TD Capital Market — Construction Company</p>
                                    </li>
                                    <li>
                                        <p className="date">11/2024 - 05/2025</p>
                                        <h2>Full-Stack Developer</h2>
                                        <p className="type">Cryptobit — Cryptocurrency Exchange Platform</p>
                                    </li>
                                    <li>
                                        <p className="date">10/2023 - 06/2024</p>
                                        <h2>Junior Full-Stack Developer</h2>
                                        <p className="type">BusTour — Travel Booking Platform</p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-md-6" data-aos="zoom-in">
                            <div className="about-edc-exp about-education shadow-box">
                                <img src="/images/bg1.png" alt="" className="bg-img"/>
                                <h3>EDUCATION</h3>

                                <ul>
                                    <li>
                                        <p className="date">2024 - 2027</p>
                                        <h2>B.Sc. Software Engineering</h2>
                                        <p className="type">National University «Zaporizhzhia Polytechnic»</p>
                                    </li>
                                    <li>
                                        <p className="date">2020 - 2024</p>
                                        <h2>Junior Bachelor, Software Engineering</h2>
                                        <p className="type">Zaporizhzhia Electrotechnical Professional College (GPA 95/100)</p>
                                    </li>
                                    <li>
                                        <p className="date">2025</p>
                                        <h2>English B2</h2>
                                        <p className="type">Duolingo English Test</p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Open Source + Currently Learning blocks — added in Task 5.1 and 5.2 */}

                    <div className="row mt-24">
                        <div className="col-md-12">
                            <div className="d-flex profile-contact-credentials-wrap gap-24">

                                <div data-aos="zoom-in">
                                    <div className="about-profile-box info-box shadow-box h-full">
                                        <img src="/images/bg1.png" alt="" className="bg-img"/>
                                        <div className="inner-profile-icons shadow-box">
                                            <Link target="_blank" rel="noopener noreferrer" className="linkedln"
                                                  href="https://www.linkedin.com/in/anastasiia-horbachova/">
                                                <i className="iconoir-linkedin"></i>
                                            </Link>
                                            <Link target="_blank" rel="noopener noreferrer"
                                                  href="https://github.com/GreenFields-taster">
                                                <i className="iconoir-github"></i>
                                            </Link>
                                            <Link target="_blank" rel="noopener noreferrer"
                                                  href="https://t.me/+380681813776">
                                                <i className="iconoir-send-mail"></i>
                                            </Link>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="infos">
                                                <h4>LET&apos;S CONNECT</h4>
                                                <h2>My Social Profiles</h2>
                                            </div>

                                            <Link href='../contact' className="about-btn">
                                                <img src="/images/icon.svg" alt=""/>
                                            </Link>

                                        </div>
                                    </div>
                                </div>

                                <div data-aos="zoom-in" className="flex-1">
                                    <div className="about-contact-box info-box shadow-box">
                                        <Link className="overlay-link" href='../contact'></Link>
                                        <img src="/images/bg1.png" alt="" className="bg-img"/>
                                        <img src="/images/icon2.png" alt="" className="star-icon"/>
                                        <h2>Let&apos;s <br/>work <span>together.</span></h2>
                                        <Link href='../contact' className="about-btn">
                                            <img src="/images/icon.svg" alt="Button"/>
                                        </Link>
                                    </div>
                                </div>

                                <div data-aos="zoom-in" className="h-full">
                                    <div className="about-crenditials-box info-box shadow-box">
                                        <Link className="overlay-link" href="/Anastasiia_Horbachova_Full_Stack_Developer.pdf" target="_blank" rel="noopener noreferrer"></Link>
                                        <img src="/images/bg1.png" alt="" className="bg-img"/>
                                        <img src="/images/resume.png" style={{height: '124px'}} alt="Resume preview icon"/>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="infos">
                                                <h4>Download My</h4>
                                                <h2>Updated Resume</h2>
                                            </div>

                                            <a href="/Anastasiia_Horbachova_Full_Stack_Developer.pdf" target="_blank" rel="noopener noreferrer" className="about-btn">
                                                <img src="/images/icon.svg" alt=""/>
                                            </a>

                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>

    );
};

export default AboutPage;
```

Key changes from Pavlo's version:
- Photo `alt="About Me"` → `alt="Anastasiia Horbachova"`
- `<h1><span>Pavlo Bondarenko</span></h1>` → `<h1><span>Anastasiia Horbachova</span></h1>`
- Bio paragraph rewritten to match resume summary
- Experience: 6 entries replacing Pavlo's 2 (ordered newest-first)
- Education: 3 entries (2 degrees + Duolingo B2)
- Social box: removed Instagram, added Telegram (icon `iconoir-send-mail` as fallback until proper Telegram icon sourced — see Task 13)
- Resume link: `Pavlo_Bondarenko_Resume.pdf` → `Anastasiia_Horbachova_Full_Stack_Developer.pdf`

- [ ] **Step 2: Dev server smoke check**

```bash
npm run dev
```

Open `http://localhost:8080/about`. Verify:
- Name reads "Anastasiia Horbachova"
- 6 experience entries, 3 education entries
- LinkedIn, GitHub, Telegram icons on social box
- Resume download button links to her PDF

`Ctrl+C` to stop.

- [ ] **Step 3: Commit**

```bash
git add src/app/\(with-bg\)/about/page.tsx
git commit -m "feat(about): rewrite bio, experience, education with Anastasiia's data"
```

---

## Phase 5: Open Source + Currently Learning Blocks

### Task 5.1: Add Open Source block to `/about`

**Files:**
- Modify: `src/app/(with-bg)/about/page.tsx` (inject new section before the social profile row)

- [ ] **Step 1: Insert the Open Source block**

In `src/app/(with-bg)/about/page.tsx`, find the line:

```tsx
                    {/* Open Source + Currently Learning blocks — added in Task 5.1 and 5.2 */}
```

Replace that comment line with:

```tsx
                    <div className="row mt-24">
                        <div className="col-md-12" data-aos="zoom-in">
                            <div className="about-open-source shadow-box" style={{padding: '32px'}}>
                                <img src="/images/bg1.png" alt="" className="bg-img"/>
                                <h3 style={{marginBottom: '16px'}}>OPEN SOURCE</h3>
                                <ul style={{listStyle: 'none', padding: 0}}>
                                    <li style={{marginBottom: '24px'}}>
                                        <h2 style={{fontSize: '20px'}}>
                                            <a href="https://www.npmjs.com/package/launchkit-shop" target="_blank" rel="noopener noreferrer" style={{color: '#98D2E6'}}>
                                                LaunchKit-Shop
                                            </a>
                                        </h2>
                                        <p style={{fontSize: '14px', lineHeight: 1.5}}>
                                            CLI scaffolder generating a full e-commerce React 19 app (auth, cart, checkout) with 170+ SCSS design tokens auto-computed from a single hex color. Published as npm package.
                                        </p>
                                    </li>
                                    <li>
                                        <h2 style={{fontSize: '20px'}}>
                                            <a href="https://www.npmjs.com/package/launchkit-landing" target="_blank" rel="noopener noreferrer" style={{color: '#98D2E6'}}>
                                                LaunchKit-Landing
                                            </a>
                                        </h2>
                                        <p style={{fontSize: '14px', lineHeight: 1.5}}>
                                            CLI generator for one-page landings with dark/light themes, i18n (UK/EN), Framer Motion animations, and glassmorphism UI. Published as npm package.
                                        </p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Currently Learning block — added in Task 5.2 */}
```

- [ ] **Step 2: Verify dev server**

```bash
npm run dev
```

Visit `/about`. Expect an "OPEN SOURCE" card below Education with LaunchKit-Shop and LaunchKit-Landing entries.

`Ctrl+C`.

- [ ] **Step 3: Commit**

```bash
git add src/app/\(with-bg\)/about/page.tsx
git commit -m "feat(about): add Open Source block with LaunchKit duo"
```

---

### Task 5.2: Add Currently Learning block

**Files:**
- Modify: `src/app/(with-bg)/about/page.tsx`

- [ ] **Step 1: Insert Currently Learning block**

Replace the placeholder comment:

```tsx
                    {/* Currently Learning block — added in Task 5.2 */}
```

With:

```tsx
                    <div className="row mt-24">
                        <div className="col-md-12" data-aos="zoom-in">
                            <div className="about-learning shadow-box" style={{padding: '32px'}}>
                                <img src="/images/bg1.png" alt="" className="bg-img"/>
                                <h3 style={{marginBottom: '16px'}}>CURRENTLY LEARNING</h3>
                                <ul style={{listStyle: 'none', padding: 0}}>
                                    <li style={{marginBottom: '24px'}}>
                                        <h2 style={{fontSize: '20px'}}>Recipe AI Assistant</h2>
                                        <p style={{fontSize: '14px', lineHeight: 1.5}}>
                                            AI web app in progress — exploring LLM integration, structured output parsing, and context management patterns.
                                        </p>
                                    </li>
                                    <li style={{marginBottom: '24px'}}>
                                        <h2 style={{fontSize: '20px'}}>AI-assisted development</h2>
                                        <p style={{fontSize: '14px', lineHeight: 1.5}}>
                                            MCP Servers, Claude AI workflows, agent-driven coding — building internal tools with Claude Agent SDK and custom MCP integrations.
                                        </p>
                                    </li>
                                    <li>
                                        <h2 style={{fontSize: '20px'}}>System Design & Tech Interviews</h2>
                                        <p style={{fontSize: '14px', lineHeight: 1.5}}>
                                            Preparing for senior full-stack interviews — distributed systems, scalability patterns, deeper React internals.
                                        </p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
```

- [ ] **Step 2: Verify dev server**

```bash
npm run dev
```

Visit `/about`. Expect "CURRENTLY LEARNING" card below "OPEN SOURCE" with 3 items.

`Ctrl+C`.

- [ ] **Step 3: Commit**

```bash
git add src/app/\(with-bg\)/about/page.tsx
git commit -m "feat(about): add Currently Learning block"
```

---

### Task 5.3: Add Skills section to `/about` (categorized)

**Files:**
- Modify: `src/app/(with-bg)/about/page.tsx`

This task fulfills spec §7.2 which lists Skills under `/about` as categorized lists (Languages, Frontend, Backend, etc.). The skill percentages on `/credentials` (Task 8.1) remain separate — they serve a different purpose (proficiency rating vs stack overview).

- [ ] **Step 1: Insert Skills block between the bio row and the Experience/Education row**

In `src/app/(with-bg)/about/page.tsx`, find the line:

```tsx
                    <div className="row mt-24">
                        <div className="col-md-6" data-aos="zoom-in">
                            <div className="about-edc-exp about-experience shadow-box">
```

(This is the opening of the Experience/Education row.)

Immediately BEFORE that `<div className="row mt-24">`, insert:

```tsx
                    <div className="row mt-24">
                        <div className="col-md-12" data-aos="zoom-in">
                            <div className="about-skills shadow-box" style={{padding: '32px'}}>
                                <img src="/images/bg1.png" alt="" className="bg-img"/>
                                <h3 style={{marginBottom: '16px'}}>SKILLS</h3>
                                <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px'}}>
                                    <div>
                                        <h4 style={{color: '#98D2E6', marginBottom: '8px'}}>Languages</h4>
                                        <p style={{fontSize: '14px', lineHeight: 1.6}}>JavaScript · TypeScript · HTML5 · CSS3 · SQL</p>
                                    </div>
                                    <div>
                                        <h4 style={{color: '#98D2E6', marginBottom: '8px'}}>Frontend</h4>
                                        <p style={{fontSize: '14px', lineHeight: 1.6}}>React 19 · Redux Toolkit · Vue.js · Tailwind CSS · SCSS/BEM · Material UI · shadcn/ui · Radix UI · Framer Motion · i18next</p>
                                    </div>
                                    <div>
                                        <h4 style={{color: '#98D2E6', marginBottom: '8px'}}>Backend</h4>
                                        <p style={{fontSize: '14px', lineHeight: 1.6}}>Node.js · Express.js · MedusaJS · REST API · WebSockets · JWT · OAuth 2.0 · Zod · Multer · Firebase</p>
                                    </div>
                                    <div>
                                        <h4 style={{color: '#98D2E6', marginBottom: '8px'}}>Databases & DevOps</h4>
                                        <p style={{fontSize: '14px', lineHeight: 1.6}}>PostgreSQL · MongoDB · Docker · Git · GitHub Actions · Azure · Vite · Webpack · ESLint · Postman · Figma</p>
                                    </div>
                                    <div>
                                        <h4 style={{color: '#98D2E6', marginBottom: '8px'}}>AI Tools</h4>
                                        <p style={{fontSize: '14px', lineHeight: 1.6}}>Claude AI · ChatGPT · Gemini · MCP Servers · AI-assisted development workflows</p>
                                    </div>
                                    <div>
                                        <h4 style={{color: '#98D2E6', marginBottom: '8px'}}>Knowledge</h4>
                                        <p style={{fontSize: '14px', lineHeight: 1.6}}>REST API Design · Agile/Scrum · Payment Integration · SEO & JSON-LD · Responsive Design · Accessibility (WCAG) · CI/CD</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

```

- [ ] **Step 2: Verify dev server**

```bash
npm run dev
```

Visit `/about`. Expect new "SKILLS" card between the bio row and Experience/Education row. Six category columns with skills listed separated by `·`.

`Ctrl+C`.

- [ ] **Step 3: Commit**

```bash
git add src/app/\(with-bg\)/about/page.tsx
git commit -m "feat(about): add Skills block with categorized stack breakdown"
```

---

## Phase 6: Projects Page

### Task 6.1: Rewrite `data/projects.ts` with Anastasiia's 6 projects

**Files:**
- Modify: `src/app/data/projects.ts`

- [ ] **Step 1: Replace file contents**

Write to `D:\projects\AnastasiiaHorbachova\src\app\data\projects.ts`:

```typescript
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
```

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: zero errors.

- [ ] **Step 3: Commit**

```bash
git add src/app/data/projects.ts
git commit -m "feat(data): populate projects with Anastasiia's 6 client projects"
```

---

### Task 6.2: Rewrite `projects/page.tsx` to render from data file

**Files:**
- Modify: `src/app/(with-bg)/projects/page.tsx`

- [ ] **Step 1: Replace file contents**

Write to `D:\projects\AnastasiiaHorbachova\src\app\(with-bg)\projects\page.tsx`:

```tsx
'use client';
import '../../components/Background/bg_style.css';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Link from 'next/link';
import { projects } from '@/app/data/projects';

const ProjectsPage: React.FC = () => {
    useEffect(() => {
        AOS.init({ duration: 1500, once: true });
    }, []);

    const featured = projects.filter((p) => p.featured);
    const rest = projects.filter((p) => !p.featured);

    return (
        <>
            <section className="projects-area">
                <div className="container">
                    <h1 className="section-heading" data-aos="fade-up">
                        <img src="/images/star-2.png" alt=""/> All Projects <img src="/images/star-2.png" alt="Star"/>
                    </h1>
                    <div className="row">
                        {/* Featured column */}
                        <div className="col-md-4">
                            {featured.map((project) => (
                                <div key={project.id} data-aos="zoom-in">
                                    <div className="project-item shadow-box">
                                        <Link className="overlay-link" href={`/work-details/${project.id}`}></Link>
                                        <img src="/images/bg1.png" alt="" className="bg-img"/>
                                        <div className="project-img">
                                            <img
                                                src={project.image}
                                                style={{width: '350px', height: '300px', objectFit: 'cover'}}
                                                alt={project.title}
                                            />
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="project-info">
                                                <p>{project.category}</p>
                                                <h2>{project.title}</h2>
                                                <p style={{fontSize: '14px'}}>{project.description}</p>
                                            </div>
                                            <Link href={`/work-details/${project.id}`} className="project-btn">
                                                <img src="/images/icon.svg" alt=""/>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Rest column (2-per-row grid) */}
                        <div className="col-md-8">
                            <h2 className="section-heading" data-aos="fade-up">
                                <img src="/images/star-2.png" alt=""/> More Work <img src="/images/star-2.png" alt="Star"/>
                            </h2>

                            {/* chunk `rest` into pairs for 2-column rows */}
                            {chunk(rest, 2).map((pair, rowIdx) => (
                                <div key={rowIdx} className="d-flex align-items-start gap-24">
                                    {pair.map((project) => (
                                        <div key={project.id} data-aos="zoom-in" className="flex-1">
                                            <div className="project-item shadow-box">
                                                <Link className="overlay-link" href={`/work-details/${project.id}`}></Link>
                                                <img src="/images/bg1.png" alt="" className="bg-img"/>
                                                <div className="project-img">
                                                    <img
                                                        src={project.image}
                                                        style={{width: '350px', height: '300px', objectFit: 'cover'}}
                                                        alt={project.title}
                                                    />
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div className="project-info">
                                                        <p>{project.category}</p>
                                                        <h2>{project.title}</h2>
                                                        <p style={{fontSize: '14px'}}>{project.description}</p>
                                                    </div>
                                                    <Link href={`/work-details/${project.id}`} className="project-btn">
                                                        <img src="/images/icon.svg" alt=""/>
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

function chunk<T>(arr: T[], size: number): T[][] {
    const out: T[][] = [];
    for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
    return out;
}

export default ProjectsPage;
```

Key changes from Pavlo's version:
- Hardcoded 9 `<div>` project cards → dynamic `projects.map(...)` from data file
- Each link goes to internal `/work-details/{id}` (was external devpost URLs)
- Featured flag splits featured (left column) from rest (right grid)
- Typescript `<T>` helper for chunking rest into 2-per-row layout

- [ ] **Step 2: Add placeholder screenshots**

Create placeholder directories and stub images per project:

```bash
cd /d/projects/AnastasiiaHorbachova
for id in bc-fischer just-sleep biosafe td-capital-market cryptobit bustour; do
  mkdir -p "public/images/projects/$id"
  # Use Pavlo's bg1.png as 350x300 placeholder
  cp public/images/bg1.png "public/images/projects/$id/hero.png"
done
```

Create a TODO note:

Write to `D:\projects\AnastasiiaHorbachova\public\images\projects\README.md`:

```markdown
# TODO: Replace placeholder project screenshots

Each subdirectory contains a placeholder `hero.png` (copy of `bg1.png`).
Replace with real screenshots of each project:

- bc-fischer/hero.png — BC Fischer site landing
- just-sleep/hero.png — Just Sleep storefront
- biosafe/hero.png — BioSafe site
- td-capital-market/hero.png — TD Capital Market site
- cryptobit/hero.png — Cryptobit exchange
- bustour/hero.png — BusTour platform

Recommended: 1400x1200 PNG (3.5:3 ratio matches the 350x300 display crop).
```

- [ ] **Step 3: Dev server smoke**

```bash
npm run dev
```

Visit `/projects`. Expect: 3 featured cards on left (BC Fischer, Just Sleep, BioSafe or similar based on `featured: true` flag), 2-per-row grid on right for remaining. All cards link to `/work-details/{id}` (will 404 until Phase 7).

`Ctrl+C`.

- [ ] **Step 4: Commit**

```bash
git add src/app/\(with-bg\)/projects/page.tsx public/images/projects/
git commit -m "feat(projects): render dynamic gallery from data file with 6 real projects"
```

---

## Phase 7: Work-Details Dynamic Route

### Task 7.1: Convert `work-details/page.js` to dynamic `[id]/page.tsx`

**Files:**
- Delete: `src/app/(without-bg)/work-details/page.js`
- Create: `src/app/(without-bg)/work-details/[id]/page.tsx`
- Reference: `src/app/(without-bg)/work-details/metadata.js` (read, then decide)

- [ ] **Step 1: Remove old static page**

```bash
cd /d/projects/AnastasiiaHorbachova
rm src/app/\(without-bg\)/work-details/page.js
```

- [ ] **Step 2: Create dynamic route**

Create directory and file:

```bash
mkdir -p "src/app/(without-bg)/work-details/[id]"
```

Write to `D:\projects\AnastasiiaHorbachova\src\app\(without-bg)\work-details\[id]\page.tsx`:

```tsx
'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../../../globals.css';
import { projects, type ProjectData } from '@/app/data/projects';

interface WorkDetailsPageProps {
    params: { id: string };
}

const WorkDetailsPage: React.FC<WorkDetailsPageProps> = ({ params }) => {
    useEffect(() => {
        AOS.init({ duration: 1500, once: true });
    }, []);

    const project: ProjectData | undefined = projects.find((p) => p.id === params.id);
    if (!project) {
        notFound();
    }

    // Find previous/next project for navigation
    const currentIdx = projects.findIndex((p) => p.id === project.id);
    const nextProject = projects[currentIdx + 1] || projects[0];

    return (
        <>
            <section className="breadcrumb-area">
                <div className="container">
                    <div className="breadcrumb-content" data-aos="fade-up">
                        <p>{project.category.toUpperCase()} — {project.company.toUpperCase()}</p>
                        <h1 className="section-heading">
                            <img src="/images/star-2.png" alt="Star"/> {project.title} <br/>
                            <span style={{fontSize: '0.7em', color: '#98D2E6'}}>{project.role} · {project.year}</span>
                            <img src="/images/star-2.png" alt="Star"/>
                        </h1>
                    </div>
                </div>
            </section>

            <section className="project-details-wrap">
                <div className="project-details-img" data-aos="zoom-in">
                    <img src={project.image} alt={project.title}/>
                </div>

                <div className="container">
                    <div data-aos="zoom-in">
                        <div className="d-flex project-infos-wrap shadow-box mb-24">
                            <img src="/images/bg1.png" alt="BG" className="bg-img"/>
                            <img src="/images/icon2.png" alt="Icon"/>
                            <div className="project-details-info flex-1">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                            </div>

                            <div className="project-details-info flex-1">
                                <h3>Overview</h3>
                                <p><strong>Role:</strong> {project.role}</p>
                                <p><strong>Year:</strong> {project.year}</p>
                                <p><strong>Client:</strong> {project.company}</p>
                            </div>
                        </div>
                    </div>

                    <div data-aos="zoom-in">
                        <div className="project-about-2 d-flex shadow-box mb-24">
                            <img src="/images/bg1.png" alt="BG" className="bg-img"/>
                            <div className="left-details">
                                <img src="/images/icon3.png" alt="Icon"/>
                                <ul>
                                    <li>
                                        <p>Year</p>
                                        <h4>{project.year}</h4>
                                    </li>
                                    <li>
                                        <p>Client</p>
                                        <h4>{project.company}</h4>
                                    </li>
                                    <li>
                                        <p>Category</p>
                                        <h4>{project.category}</h4>
                                    </li>
                                    <li>
                                        <p>Role</p>
                                        <h4>{project.role}</h4>
                                    </li>
                                </ul>
                            </div>
                            <div className="right-details">
                                <h3>Key Achievements</h3>
                                <ul style={{paddingLeft: '20px'}}>
                                    {project.achievements.map((item, idx) => (
                                        <li key={idx} style={{marginBottom: '8px', lineHeight: 1.6}}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div data-aos="zoom-in">
                        <div className="project-tech-stack shadow-box mb-24" style={{padding: '32px'}}>
                            <img src="/images/bg1.png" alt="BG" className="bg-img"/>
                            <h3 style={{marginBottom: '16px'}}>Tech Stack</h3>
                            <div className="d-flex flex-wrap" style={{gap: '8px'}}>
                                {project.technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        style={{
                                            padding: '6px 14px',
                                            background: 'rgba(91, 120, 246, 0.15)',
                                            border: '1px solid rgba(91, 120, 246, 0.4)',
                                            borderRadius: '6px',
                                            fontSize: '13px',
                                            color: '#98D2E6',
                                        }}
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {project.liveAvailable && project.link !== '#' && (
                        <div data-aos="zoom-in" className="mb-24 text-center">
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="theme-btn"
                                style={{padding: '12px 32px', display: 'inline-block'}}
                            >
                                Visit Live Site →
                            </a>
                        </div>
                    )}
                </div>

                <div className="container d-flex align-items-center justify-content-center" data-aos="zoom-in">
                    <Link href={`/work-details/${nextProject.id}`} className="big-btn shadow-box">
                        Next Project: {nextProject.title}
                    </Link>
                </div>
            </section>
        </>
    );
};

export default WorkDetailsPage;
```

- [ ] **Step 3: Update `metadata.js` for dynamic route**

Read existing:

```bash
cat "src/app/(without-bg)/work-details/metadata.js"
```

Move the file into the `[id]` folder so it applies to the dynamic route:

```bash
mv "src/app/(without-bg)/work-details/metadata.js" "src/app/(without-bg)/work-details/[id]/metadata.js"
```

Edit the moved file to use dynamic `generateMetadata`:

Write to `D:\projects\AnastasiiaHorbachova\src\app\(without-bg)\work-details\[id]\metadata.js`:

```javascript
import { projects } from '@/app/data/projects';

export async function generateMetadata({ params }) {
    const project = projects.find((p) => p.id === params.id);
    if (!project) {
        return { title: 'Project Not Found' };
    }

    return {
        title: `${project.title} — ${project.category}`,
        description: project.description,
        openGraph: {
            title: `${project.title} — Anastasiia Horbachova Portfolio`,
            description: project.description,
            images: [project.image],
        },
    };
}

export async function generateStaticParams() {
    return projects.map((project) => ({ id: project.id }));
}
```

- [ ] **Step 4: Type-check**

```bash
npx tsc --noEmit
```

Expected: zero errors. If `@/app/data/projects` import fails, verify `tsconfig.json` or `jsconfig.json` has `"paths": { "@/*": ["./src/*"] }`.

- [ ] **Step 5: Dev server smoke**

```bash
npm run dev
```

Visit each of:
- `/work-details/bc-fischer`
- `/work-details/just-sleep`
- `/work-details/biosafe`
- `/work-details/td-capital-market`
- `/work-details/cryptobit`
- `/work-details/bustour`
- `/work-details/nonexistent` → should 404

Verify each renders project title, description, achievements list, tech stack chips.

`Ctrl+C`.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat(work-details): convert to dynamic [id] route driven by projects data"
```

---

### Task 7.2: Add Playwright e2e test for dynamic work-details routes

**Files:**
- Create: `e2e/work-details.spec.ts`

- [ ] **Step 1: Write failing test**

Write to `D:\projects\AnastasiiaHorbachova\e2e\work-details.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';

const projectIds = ['bc-fischer', 'just-sleep', 'biosafe', 'td-capital-market', 'cryptobit', 'bustour'];

test.describe('Work details dynamic routes', () => {
    for (const id of projectIds) {
        test(`renders /work-details/${id} with project content`, async ({ page }) => {
            await page.goto(`/work-details/${id}`);
            await expect(page).toHaveURL(new RegExp(`/work-details/${id}$`));

            // Each page must have the project title as a heading
            const heading = page.locator('h1').first();
            await expect(heading).toBeVisible();

            // Tech Stack section must render
            await expect(page.getByText('Tech Stack')).toBeVisible();

            // Key Achievements section must render
            await expect(page.getByText('Key Achievements')).toBeVisible();

            // At least one tech chip visible
            const chips = page.locator('span').filter({ hasText: /^[A-Z].+/ });
            expect(await chips.count()).toBeGreaterThan(0);
        });
    }

    test('unknown project id returns 404', async ({ page }) => {
        const response = await page.goto('/work-details/nonexistent-project-xyz');
        expect(response?.status()).toBe(404);
    });
});
```

- [ ] **Step 2: Run test against dev server**

In one terminal:

```bash
npm run dev
```

In another terminal:

```bash
npx playwright test e2e/work-details.spec.ts --project=chromium
```

Expected: all 7 tests pass (6 project routes + 1 404 test). If any fail, investigate the specific page.

`Ctrl+C` to stop dev server.

- [ ] **Step 3: Commit**

```bash
git add e2e/work-details.spec.ts
git commit -m "test(e2e): cover dynamic work-details routes + 404"
```

---

## Phase 8: Credentials Page

### Task 8.1: Rewrite `/credentials` with real education + English certificate

**Files:**
- Modify: `src/app/(without-bg)/credentials/page.js`

- [ ] **Step 1: Replace file contents**

Write to `D:\projects\AnastasiiaHorbachova\src\app\(without-bg)\credentials\page.js`:

```javascript
'use client';
import Link from 'next/link';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const skills = [
    { name: 'React 19', level: 95, note: 'Primary daily driver' },
    { name: 'TypeScript', level: 90, note: 'Strict mode, generics, type narrowing' },
    { name: 'Node.js / Express', level: 85, note: 'REST APIs, middleware, auth' },
    { name: 'PostgreSQL', level: 80, note: 'Schema design, migrations, joins' },
    { name: 'Next.js', level: 78, note: 'App Router, SSR, server actions' },
    { name: 'Docker', level: 70, note: 'Multi-stage builds, compose' },
    { name: 'MedusaJS', level: 85, note: 'E-commerce modules, custom routes' },
    { name: 'Vue.js', level: 75, note: 'Composition API, Vee-Validate' },
];

const CredentialsPage = () => {
    useEffect(() => {
        AOS.init({ duration: 1500, once: true });
    }, []);

    return (
        <section className="credential-area">
            <div className="container">
                <div className="gx-row d-flex">
                    <div className="credential-sidebar-wrap" data-aos="zoom-in">
                        <div className="credential-sidebar text-center">
                            <div className="shadow-box">
                                <img src="/images/bg1.png" alt="BG" className="bg-img"/>
                                <div className="img-box">
                                    <img src="/images/LOGO/anastasiia.png" alt="Anastasiia Horbachova"/>
                                </div>
                                <h2>Anastasiia Horbachova</h2>
                                <p>@anastasiia-horbachova</p>

                                <ul className="social-links d-flex justify-content-center">
                                    <li><Link href="https://www.linkedin.com/in/anastasiia-horbachova/" target="_blank" rel="noopener noreferrer"><i className="iconoir-linkedin"></i></Link></li>
                                    <li><Link href="https://github.com/GreenFields-taster" target="_blank" rel="noopener noreferrer"><i className="iconoir-github"></i></Link></li>
                                    <li><Link href="https://t.me/+380681813776" target="_blank" rel="noopener noreferrer"><i className="iconoir-send-mail"></i></Link></li>
                                </ul>

                                <Link href="/contact" className="theme-btn">Contact Me</Link>
                            </div>
                        </div>
                    </div>

                    <div className="credential-content flex-1">
                        <div className="credential-about" data-aos="zoom-in">
                            <h2>About Me</h2>
                            <p>
                                Full Stack Developer with 3+ years of commercial experience building React / TypeScript /
                                Node.js / PostgreSQL web applications. I've delivered 5+ projects end-to-end,
                                collaborating directly with product owners from requirements gathering through design,
                                implementation, and deployment.
                            </p>
                            <p>
                                My recent work spans e-commerce platforms (MedusaJS + React 19 with payment/delivery
                                integrations), medical consulting sites (Google reCAPTCHA, EmailJS), construction-sector
                                bilingual websites, and a cryptocurrency exchange with real-time chat via SignalR. I'm
                                currently exploring AI-assisted development workflows using Claude AI and MCP Servers.
                            </p>
                        </div>

                        <div className="credential-edc-exp credential-experience">
                            <h2 data-aos="fade-up">Experience</h2>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>03/2026 - Present</h4>
                                <h3>Frontend Developer</h3>
                                <h5>BC Fischer — Investment & Construction Company</h5>
                                <p>
                                    Solely architected a bilingual (UK/EN) corporate website — owned full lifecycle from
                                    requirements gathering to deployment. Built custom i18n with localStorage persistence,
                                    Framer Motion scroll animations, 7 sections with portfolio grid (16 projects), 12
                                    service categories, animated counters, and GitHub Actions CI/CD.
                                </p>
                            </div>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>10/2025 - 02/2026</h4>
                                <h3>Full-Stack Developer</h3>
                                <h5>Just Sleep — E-commerce Platform</h5>
                                <p>
                                    React 19 storefront + MedusaJS v2 backend on PostgreSQL. Payment (WayForPay with HMAC-MD5
                                    webhooks), auth (phone OTP via TurboSMS + Google OAuth 2.0 with JWT rotation), 3 delivery
                                    carriers (Nova Poshta / Delivery Auto / SAT), full SEO stack with JSON-LD structured data.
                                </p>
                            </div>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>08/2025 - 10/2025</h4>
                                <h3>Full-Stack Developer</h3>
                                <h5>BioSafe — Medical & Veterinary Lab Consulting</h5>
                                <p>
                                    React + TypeScript frontend, Node.js/Express backend. Google reCAPTCHA v3 with server-side
                                    verification, EmailJS with retry logic, Google Maps with platform-aware deep linking
                                    (iOS/Android/desktop).
                                </p>
                            </div>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>05/2025 - 08/2025</h4>
                                <h3>Frontend Developer</h3>
                                <h5>TD Capital Market — Construction Company</h5>
                                <p>
                                    Bilingual (EN/UK) site with i18next. Optimized 350+ photos via IntersectionObserver
                                    lazy loading, WebP compression, responsive srcset. Figma-to-React, GitHub Actions CI/CD.
                                </p>
                            </div>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>11/2024 - 05/2025</h4>
                                <h3>Full-Stack Developer</h3>
                                <h5>Cryptobit — Cryptocurrency Exchange Platform</h5>
                                <p>
                                    React + TS crypto exchange, JWT auth with refresh rotation, CoinGecko API for 15 crypto
                                    prices, Microsoft SignalR WebSocket support chat with optimistic Redux updates, Recharts
                                    admin dashboard, Docker + Azure Static Web Apps CI/CD.
                                </p>
                            </div>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>10/2023 - 06/2024</h4>
                                <h3>Junior Full-Stack Developer</h3>
                                <h5>BusTour — Travel Booking Platform</h5>
                                <p>
                                    Agile team member on legacy frontend redesign. Auth flow with Vee-Validate (25% fewer form
                                    errors), JWT role/claim backend work, async/await refactor of 10+ legacy callback modules,
                                    unit test coverage of critical flows.
                                </p>
                            </div>
                        </div>

                        <div className="credential-edc-exp credential-education">
                            <h2 data-aos="fade-up">Education</h2>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>2024 - 2027</h4>
                                <h3>B.Sc. Software Engineering</h3>
                                <h5>National University «Zaporizhzhia Polytechnic»</h5>
                                <p>In progress — full-time bachelor's program in Software Engineering.</p>
                            </div>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>2020 - 2024</h4>
                                <h3>Junior Bachelor, Software Engineering</h3>
                                <h5>Zaporizhzhia Electrotechnical Professional College</h5>
                                <p>Graduated with GPA 95/100.</p>
                            </div>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>2025</h4>
                                <h3>English — B2 (Upper Intermediate)</h3>
                                <h5>Duolingo English Test</h5>
                                <p>Certified Upper-Intermediate English proficiency.</p>
                            </div>
                        </div>

                        <div className="skills-wrap">
                            <h2 data-aos="fade-up">Skills</h2>
                            <div className="d-grid skill-items gap-24 flex-wrap">
                                {skills.map((skill) => (
                                    <div className="skill-item" data-aos="zoom-in" key={skill.name}>
                                        <span className="percent">{skill.level}%</span>
                                        <h3 className="name">{skill.name}</h3>
                                        <p>{skill.note}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CredentialsPage;
```

Key changes from Pavlo's version:
- Sidebar name/handle → Anastasiia
- Socials: removed Dribbble, Twitter, Instagram, Facebook; added LinkedIn, GitHub, Telegram
- About Me: real bio (2 paragraphs)
- Experience: 6 entries (real, from resume)
- Education: 3 entries (2 degrees + Duolingo B2)
- Skills: derived from resume (React, TS, Node, PostgreSQL, Next.js, Docker, MedusaJS, Vue)
- Removed "Awards" section (no awards to display)

- [ ] **Step 2: Dev server smoke**

```bash
npm run dev
```

Visit `/credentials`. Expect: real bio, 6 experience items, 3 education items including Duolingo B2, 8 skill cards.

`Ctrl+C`.

- [ ] **Step 3: Commit**

```bash
git add src/app/\(without-bg\)/credentials/page.js
git commit -m "feat(credentials): rewrite with Anastasiia's education, experience, skills"
```

---

## Phase 9: Contact Page + Form

### Task 9.1: Update `contact/page.tsx` with Anastasiia's location and socials

**Files:**
- Modify: `src/app/(with-bg)/contact/page.tsx`

- [ ] **Step 1: Replace file contents**

Write to `D:\projects\AnastasiiaHorbachova\src\app\(with-bg)\contact\page.tsx`:

```tsx
'use client';
import Form from '../../components/Form/Form';
import '../../components/Background/bg_style.css';
import { useEffect } from "react";

import AOS from 'aos';
import 'aos/dist/aos.css';


const ContactPage: React.FC = () => {

    useEffect(() => {
        AOS.init({
            duration: 1500,
            once: true,
        });
    }, []);

    return (
        <>
            <div>
                <section className="contact-area">
                    <div className="container">
                        <div className="gx-row d-flex justify-content-between gap-24">
                            <div className="contact-infos">
                                <h3 data-aos="fade-up">Contact Info</h3>
                                <ul className="contact-details">
                                    <li className="d-flex align-items-center" data-aos="zoom-in">
                                        <div className="icon-box shadow-box">
                                            <i className="iconoir-map-pin"></i>
                                        </div>
                                        <div className="right">
                                            <span>Based in</span>
                                            <h4>Kyiv, Ukraine</h4>
                                        </div>
                                    </li>
                                    <li className="d-flex align-items-center" data-aos="zoom-in">
                                        <div className="icon-box shadow-box">
                                            <i className="iconoir-mail"></i>
                                        </div>
                                        <div className="right">
                                            <span>Email</span>
                                            <h4><a href="mailto:horbachova.site@gmail.com" style={{color: 'inherit'}}>horbachova.site@gmail.com</a></h4>
                                        </div>
                                    </li>
                                    <li className="d-flex align-items-center" data-aos="zoom-in">
                                        <div className="icon-box shadow-box">
                                            <i className="iconoir-phone"></i>
                                        </div>
                                        <div className="right">
                                            <span>Telegram</span>
                                            <h4><a href="https://t.me/+380681813776" target="_blank" rel="noopener noreferrer" style={{color: 'inherit'}}>+380 68 181 37 76</a></h4>
                                        </div>
                                    </li>
                                </ul>

                                <h3 data-aos="fade-up">Social Info</h3>
                                <ul className="social-links d-flex align-center" data-aos="zoom-in">
                                    <li><a className="shadow-box" href="https://www.linkedin.com/in/anastasiia-horbachova/" target="_blank" rel="noopener noreferrer"><i className="iconoir-linkedin"></i></a></li>
                                    <li><a className="shadow-box" href="https://github.com/GreenFields-taster" target="_blank" rel="noopener noreferrer"><i className="iconoir-github"></i></a></li>
                                    <li><a className="shadow-box" href="https://t.me/+380681813776" target="_blank" rel="noopener noreferrer"><i className="iconoir-send-mail"></i></a></li>
                                </ul>

                            </div>

                            <Form/>

                        </div>
                    </div>
                </section>
            </div>
        </>

    );
};

export default ContactPage;
```

Key changes from Pavlo's version:
- "From Odesa, Ukraine" / "Live in Denver, Colorado" → single entry "Based in Kyiv, Ukraine"
- Added Email and Telegram rows (new)
- Removed Instagram and YouTube social icons
- Added GitHub, Telegram, LinkedIn social icons

- [ ] **Step 2: Dev server smoke**

```bash
npm run dev
```

Visit `/contact`. Expect: contact info (Kyiv, email clickable, Telegram link), 3 social icons (LinkedIn/GitHub/Telegram), contact form on right.

`Ctrl+C`.

- [ ] **Step 3: Commit**

```bash
git add src/app/\(with-bg\)/contact/page.tsx
git commit -m "feat(contact): Anastasiia's contact info, socials; remove IG/YouTube"
```

---

### Task 9.2: Update `api/contact/route.js` — email subjects, signatures, LinkedIn URLs

**Files:**
- Modify: `src/app/api/contact/route.js`

- [ ] **Step 1: Replace all Pavlo/domain references**

Open `D:\projects\AnastasiiaHorbachova\src\app\api\contact\route.js` and make these exact changes:

| Old | New |
|---|---|
| `'from': process.env.RESEND_FROM_EMAIL || 'noreply@yourdomain.com'` | keep (already parameterized — env vars will be set in Phase 15) |
| `to: process.env.RESEND_TO_EMAIL \|\| 'your@email.com'` | `to: process.env.RESEND_TO_EMAIL \|\| 'horbachova.site@gmail.com'` |
| `` subject: `📧 New Message from pavlobondarenko.net - ${subject}`,`` | `` subject: `📧 New Message from anastasiiahorbachova.com - ${subject}`,`` |
| `Sent from <span style="color: #5B78F6; font-weight: 500;">pavlobondarenko.net</span> contact form` | `Sent from <span style="color: #5B78F6; font-weight: 500;">anastasiiahorbachova.com</span> contact form` |
| `` subject: `✅ Thank you for contacting Pavlo Bondarenko`,`` | `` subject: `✅ Thank you for contacting Anastasiia Horbachova`,`` |
| `<title>Thank You - Pavlo Bondarenko</title>` | `<title>Thank You - Anastasiia Horbachova</title>` |
| `Connect on LinkedIn` href → `https://www.linkedin.com/in/mrbondarenko/` | `https://www.linkedin.com/in/anastasiia-horbachova/` |
| `https://github.com/OfficialCodeVoyage` | `https://github.com/GreenFields-taster` |
| `<strong style="color: #1a1a1a;">Pavlo Bondarenko</strong><br>` | `<strong style="color: #1a1a1a;">Anastasiia Horbachova</strong><br>` |
| `This is an automated response from <span ...>pavlobondarenko.net</span>` | `This is an automated response from <span ...>anastasiiahorbachova.com</span>` |
| In plaintext body: `Thank you for contacting Pavlo Bondarenko!` | `Thank you for contacting Anastasiia Horbachova!` |
| `LinkedIn: https://www.linkedin.com/in/mrbondarenko/` | `LinkedIn: https://www.linkedin.com/in/anastasiia-horbachova/` |
| `GitHub: https://github.com/OfficialCodeVoyage` | `GitHub: https://github.com/GreenFields-taster` |
| `Pavlo Bondarenko\n                Full Stack Developer` | `Anastasiia Horbachova\n                Full Stack Developer` |
| `This is an automated confirmation from pavlobondarenko.net` | `This is an automated confirmation from anastasiiahorbachova.com` |

- [ ] **Step 2: Grep-verify no Pavlo references remain in this file**

```bash
cd /d/projects/AnastasiiaHorbachova
grep -iE "pavlo|bondarenko|pavlobondarenko|mrbondarenko|OfficialCodeVoyage" src/app/api/contact/route.js && echo "FAIL: refs remain" || echo "OK: clean"
```

Expected: `OK: clean`.

- [ ] **Step 3: Run existing API route test**

```bash
npx jest src/app/api/contact/__tests__/route.test.ts --passWithNoTests
```

Expected: existing tests pass (they check behavior, not content strings). If they pass expected pass; if a test specifically asserts "Pavlo" anywhere, update the test in the same commit.

- [ ] **Step 4: Commit**

```bash
git add src/app/api/contact/route.js
git commit -m "feat(api/contact): rewrite email templates with Anastasiia's branding"
```

---

## Phase 10: Header / Footer

### Task 10.1: Update `Header.tsx` — logo text, titles, aria-labels, LinkedIn button

**Files:**
- Modify: `src/app/components/Header.tsx`

- [ ] **Step 1: Edit Header branding strings**

In `D:\projects\AnastasiiaHorbachova\src\app\components\Header.tsx`, make these changes:

| Line region | Change |
|---|---|
| `title="Pavlo Bondarenko - Product Manager & Developer"` | `title="Anastasiia Horbachova - Full Stack Developer"` |
| `aria-label="Pavlo Bondarenko homepage"` | `aria-label="Anastasiia Horbachova homepage"` |
| `<span className={`logo-text ${ralewayDots.className}`}>Hello World!</span>` | keep "Hello World!" — this is a playful logo phrase, not identity-specific, and Anastasiia already signaled visual parity |
| `title="Go to homepage - Pavlo Bondarenko Portfolio"` | `title="Go to homepage - Anastasiia Horbachova Portfolio"` |
| `title="Learn about Pavlo Bondarenko - Experience, Education & Skills"` | `title="Learn about Anastasiia Horbachova - Experience, Education & Skills"` |
| `title="View Pavlo's portfolio - 76+ projects in AI, Healthcare & Fintech"` | `title="View Anastasiia's portfolio - Full-stack projects in E-commerce, Fintech & Construction"` |
| `title="Contact Pavlo Bondarenko - Get in touch for opportunities"` | `title="Contact Anastasiia Horbachova - Get in touch for opportunities"` |
| `href="https://www.linkedin.com/in/mrbondarenko/"` | `href="https://www.linkedin.com/in/anastasiia-horbachova/"` |

- [ ] **Step 2: Grep-verify**

```bash
grep -iE "pavlo|bondarenko|mrbondarenko" src/app/components/Header.tsx && echo "FAIL" || echo "OK"
```

Expected: `OK`.

- [ ] **Step 3: Run Header test**

```bash
npx jest src/app/components/__tests__/Header.test.tsx
```

Expected: pass. If a test asserts a specific Pavlo string, update it alongside this change.

- [ ] **Step 4: Commit**

```bash
git add src/app/components/Header.tsx
git commit -m "feat(header): swap branding, titles, LinkedIn URL to Anastasiia"
```

---

### Task 10.2: Update `Footer.tsx` — navigation and credits

**Files:**
- Modify: `src/app/components/Footer.tsx`

- [ ] **Step 1: Edit Footer branding**

In `D:\projects\AnastasiiaHorbachova\src\app\components\Footer.tsx`:

- All `title=` and `aria-label=` attributes: replace "Pavlo Bondarenko" / "Pavlo" → "Anastasiia Horbachova" / "Anastasiia"
- `title="View Projects Portfolio - 76+ Innovative Projects"` → `title="View Projects Portfolio - 6 Full-Stack Projects"`
- Footer copyright line:
  - Old: `3.6.9 &copy; Created with love by <span><a href="https://www.linkedin.com/in/mrbondarenko/" ...>Pavlo Bondarenko</a></span>`
  - New: `&copy; {new Date().getFullYear()} Anastasiia Horbachova · <span><a href="https://www.linkedin.com/in/anastasiia-horbachova/" target="_blank" rel="noopener noreferrer" title="Connect with Anastasiia Horbachova on LinkedIn" aria-label="Anastasiia Horbachova LinkedIn profile">LinkedIn</a></span>`

Note: convert the `<footer>` JSX file from JSX-with-literal-year to JSX-with-`new Date().getFullYear()` so the copyright year stays current.

- [ ] **Step 2: Grep-verify**

```bash
grep -iE "pavlo|bondarenko|mrbondarenko" src/app/components/Footer.tsx && echo "FAIL" || echo "OK"
```

Expected: `OK`.

- [ ] **Step 3: Dev smoke**

```bash
npm run dev
```

Visit any route, scroll to footer. Expect: nav (Home/About/Projects/Contact), copyright line "© 2026 Anastasiia Horbachova · LinkedIn".

`Ctrl+C`.

- [ ] **Step 4: Commit**

```bash
git add src/app/components/Footer.tsx
git commit -m "feat(footer): swap credits and titles to Anastasiia"
```

---

## Phase 11: Remove Blog Routes

### Task 11.1: Delete `/blog` and `/blog-details` routes

**Files:**
- Delete: `src/app/(without-bg)/blog/` (whole directory)
- Delete: `src/app/(without-bg)/blog-details/` (whole directory)

- [ ] **Step 1: Delete directories**

```bash
cd /d/projects/AnastasiiaHorbachova
rm -rf "src/app/(without-bg)/blog" "src/app/(without-bg)/blog-details"
```

Verify:

```bash
ls "src/app/(without-bg)/" 2>&1
```

Expected listing: `credentials`, `layout.tsx`, `work-details` (no `blog` or `blog-details`).

- [ ] **Step 2: Remove blog-specific SEO components**

```bash
rm -f src/app/components/ArticleSeo.js src/app/components/BlogPostSeo.js
```

Verify no imports remain:

```bash
grep -r "ArticleSeo\|BlogPostSeo" src/ && echo "FAIL: imports remain" || echo "OK: clean"
```

Expected: `OK: clean`. If imports remain, open the offending files and remove those import lines and any usage.

- [ ] **Step 2b: Remove `BLOG` / `BLOG_DETAILS` from constants/index.ts**

Open `src/app/constants/index.ts` and remove these two lines from the `ROUTES` object:

```typescript
  BLOG: '/blog',                // removed in Phase 11
  BLOG_DETAILS: '/blog-details', // removed in Phase 11
```

Verify no references remain:

```bash
grep -rE "ROUTES\.(BLOG|BLOG_DETAILS)|'/blog'" src/ && echo "FAIL" || echo "OK"
```

Expected: `OK`. If references remain in `sitemap.js` or elsewhere, remove them.

- [ ] **Step 3: Dev smoke — verify build still succeeds**

```bash
npm run build
```

Expected: successful build. If errors reference deleted blog routes (e.g., in `sitemap.js`), revisit Phase 2 tasks.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "chore: remove /blog, /blog-details routes and blog SEO components"
```

---

## Phase 12: Per-Route Metadata + OG Images

### Task 12.1: Update per-route `metadata.js` files

**Files:**
- Modify: `src/app/(with-bg)/about/metadata.js`
- Modify: `src/app/(with-bg)/projects/metadata.js`
- Modify: `src/app/(with-bg)/contact/metadata.js`
- Modify: `src/app/(without-bg)/credentials/metadata.js`
- (Already touched in Task 7: `src/app/(without-bg)/work-details/[id]/metadata.js`)

- [ ] **Step 1: Update `/about` metadata**

Write to `D:\projects\AnastasiiaHorbachova\src\app\(with-bg)\about\metadata.js`:

```javascript
export const metadata = {
    title: 'About',
    description: 'Anastasiia Horbachova — Full Stack Developer. 3+ years building React / TypeScript / Node.js web apps. Experience across e-commerce, fintech, and construction sectors.',
    openGraph: {
        title: 'About — Anastasiia Horbachova',
        description: '3+ years of full-stack development experience across 6+ projects. Kyiv, Ukraine.',
    },
};
```

- [ ] **Step 2: Update `/projects` metadata**

Write to `D:\projects\AnastasiiaHorbachova\src\app\(with-bg)\projects\metadata.js`:

```javascript
export const metadata = {
    title: 'Projects',
    description: 'Portfolio of Anastasiia Horbachova — full-stack projects including Just Sleep (MedusaJS e-commerce), Cryptobit (crypto exchange), BioSafe (medical consulting), and more.',
    openGraph: {
        title: 'Projects — Anastasiia Horbachova',
        description: '6 full-stack projects: e-commerce, fintech, corporate sites, and travel booking.',
    },
};
```

- [ ] **Step 3: Update `/contact` metadata**

Write to `D:\projects\AnastasiiaHorbachova\src\app\(with-bg)\contact\metadata.js`:

```javascript
export const metadata = {
    title: 'Contact',
    description: 'Get in touch with Anastasiia Horbachova — Full Stack Developer based in Kyiv, Ukraine. Available for freelance and full-time opportunities.',
    openGraph: {
        title: 'Contact — Anastasiia Horbachova',
        description: 'Reach out for freelance or full-time opportunities.',
    },
};
```

- [ ] **Step 4: Update `/credentials` metadata**

Write to `D:\projects\AnastasiiaHorbachova\src\app\(without-bg)\credentials\metadata.js`:

```javascript
export const metadata = {
    title: 'Credentials',
    description: 'Education and certifications: B.Sc. Software Engineering @ Zaporizhzhia Polytechnic, English B2 Duolingo, skills across React, TypeScript, Node.js, PostgreSQL.',
    openGraph: {
        title: 'Credentials — Anastasiia Horbachova',
        description: 'Education, certifications, and skills breakdown.',
    },
};
```

- [ ] **Step 5: Commit**

```bash
git add src/app/\(with-bg\)/about/metadata.js src/app/\(with-bg\)/projects/metadata.js src/app/\(with-bg\)/contact/metadata.js src/app/\(without-bg\)/credentials/metadata.js
git commit -m "feat(seo): update per-route metadata for Anastasiia"
```

---

### Task 12.2: Update `opengraph-image.js` files

**Files:**
- Modify: `src/app/opengraph-image.js`
- Modify: `src/app/(with-bg)/about/opengraph-image.js` (if exists)
- Modify: `src/app/(with-bg)/projects/opengraph-image.js`
- Modify: `src/app/twitter-image.js`
- Modify: `src/app/apple-icon.js`

- [ ] **Step 1: Read current root `opengraph-image.js`**

```bash
cat /d/projects/AnastasiiaHorbachova/src/app/opengraph-image.js
```

- [ ] **Step 2: Replace Pavlo-identifying strings**

In each OG image file, these are typically `ImageResponse` exports with text rendered as SVG. Replace any rendered text:

| Old text | New text |
|---|---|
| "Pavlo Bondarenko" | "Anastasiia Horbachova" |
| "Product @ Xe.com" / "Product Manager" | "Full Stack Developer" |
| "76+ projects" / "Total Projects: 76+" | "6 full-stack projects" |
| "4 Years Experience" | "3+ Years Experience" |
| Any reference to `/images/LOGO/pavlopic*.png` | `/images/LOGO/anastasiia.png` |

Repeat for:
- `src/app/(with-bg)/about/opengraph-image.js`
- `src/app/(with-bg)/projects/opengraph-image.js`
- `src/app/twitter-image.js`
- `src/app/apple-icon.js`

If a file only references generic icons / colors / styling, no changes needed.

- [ ] **Step 3: Grep-verify**

```bash
grep -rE "pavlo|bondarenko|Xe\.com|76.projects|76\+|OfficialCodeVoyage" src/app/ --include="*.js" --include="*.ts" --include="*.tsx"
```

Expected: no output (or only in comments referencing this migration).

- [ ] **Step 4: Build verifies no runtime errors**

```bash
npm run build
```

Expected: successful build.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat(seo): update OG and Twitter images for Anastasiia branding"
```

---

## Phase 13: Global Scrub

### Task 13.1: Hunt down remaining Pavlo references across entire codebase

**Files:** (any file containing matches — identify via grep)

- [ ] **Step 1: Scan for identity tokens**

```bash
cd /d/projects/AnastasiiaHorbachova
grep -rniE "pavlo|bondarenko|pavlobondarenko|mrbondarenko|pasha_.?_bond|pasha\..*bond|OfficialCodeVoyage|Xe\.com|Denver.?Colorado|bondarenkopavloua|PrescribeRX|UHBotAI|RestoreIO|AMBER.ALERT|SizeMe|AstrosDebugger|SeeTheFuture|MemoryPalace|NurseAI|COUGAR|prescriberx|cougargpt|nurseai|ambertesla|astros|seethefuture|memorypalace|SizeMeProject|restoreio" src/ public/ 2>&1 | grep -v -E "node_modules|\.next|out/|README_ANASTASIIA" | tee /tmp/scrub-report.txt
```

Review `/tmp/scrub-report.txt`. Every hit needs a fix unless it's in an attribution block.

- [ ] **Step 2: Fix each remaining occurrence**

For each line in the report, edit the file to remove / replace the reference. Common loci:
- JSON-LD helper files (`JsonLd.js`, `ProjectJsonLd.js`, `ProjectSeo.js`, `PageSeo.js`, `DefaultSeo.js`)
- `AppWrapper.js`
- Any `*.test.*` files asserting Pavlo strings (update assertions to match new strings)

- [ ] **Step 3: Re-run grep — expect zero matches**

```bash
grep -rniE "pavlo|bondarenko|pavlobondarenko|mrbondarenko|OfficialCodeVoyage|Xe\.com|bondarenkopavloua|Denver.?Colorado" src/ public/ 2>&1 | grep -v -E "node_modules|\.next|out/|README_ANASTASIIA" && echo "FAIL" || echo "OK"
```

Expected: `OK`. If FAIL, repeat Step 2.

- [ ] **Step 4: Scan for project-specific strings from Pavlo's project data**

```bash
grep -rniE "prescriberx|uhbotai|restoreio|amber.alert|sizeme|astros|seethefuture|memorypalace|nurseai|cougargpt|devpost\.com/software" src/ 2>&1 | grep -v -E "node_modules|\.next|out/"
```

Expected: no output. If any remain, remove.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "chore: remove all remaining Pavlo-identifying references"
```

---

## Phase 14: Smoke Test

### Task 14.1: Full manual smoke across every route + test suite

**Files:** (verification only, no modifications)

- [ ] **Step 1: Run full test suite**

```bash
cd /d/projects/AnastasiiaHorbachova
npm test
```

Expected: all Jest tests pass. Fix any failures before proceeding.

- [ ] **Step 2: Production build passes**

```bash
npm run build
```

Expected: successful build, no TS errors, no warnings about missing imports.

- [ ] **Step 3: Start production server**

```bash
npm run start
```

- [ ] **Step 4: Manual visit and spot-check each route**

With prod server running, visit each URL and check:

| Route | Checks |
|---|---|
| `/` | Hero shows "Anastasiia Horbachova" / "Full Stack Developer"; MagicEffect animates |
| `/about` | Bio paragraph; 6 experience entries; 3 education entries (including Duolingo B2); Open Source block (LaunchKit); Currently Learning block (Recipe AI) |
| `/projects` | 3+ featured cards on left, 2-column grid on right; total 6 projects; all link to `/work-details/{id}` |
| `/work-details/bc-fischer` | Project title, category, role/year, description, Key Achievements list (5 items), tech stack chips, Next Project link |
| `/work-details/just-sleep` | Similar shape with Just Sleep content |
| `/work-details/biosafe` | Similar shape with BioSafe content |
| `/work-details/td-capital-market` | Similar shape |
| `/work-details/cryptobit` | Similar shape |
| `/work-details/bustour` | Similar shape |
| `/work-details/nonexistent-xyz` | 404 |
| `/contact` | Kyiv, Ukraine; email + Telegram clickable; 3 social icons; form renders |
| `/credentials` | Sidebar with "Anastasiia Horbachova", 3 socials; real bio; 6 experience items; 3 education items; 8 skill cards |
| `/blog` | 404 (route removed) |
| `/blog-details` | 404 |

If any route shows a regression, fix inline and re-verify.

- [ ] **Step 5: Playwright e2e run**

Stop prod server, restart in another terminal as dev, run:

```bash
npx playwright test --project=chromium
```

Expected: all tests pass.

- [ ] **Step 6: Commit any fixes from smoke**

```bash
git add -A
git diff --cached --stat
git commit -m "fix: smoke-test regressions" --allow-empty
```

---

## Phase 15: Deploy to Vercel

### Task 15.1: Push repo to GitHub

**Files:** (GitHub-side, no local files changed beyond remote)

- [ ] **Step 1: Create GitHub repo**

Use GitHub CLI (logged-in as Anastasiia's account):

```bash
cd /d/projects/AnastasiiaHorbachova
gh auth status
```

Expected: shows Anastasiia's GitHub account logged in. If not, `gh auth login` first.

```bash
gh repo create anastasiiahorbachova-portfolio --public --source=. --remote=origin --push --description="Personal portfolio of Anastasiia Horbachova — Full Stack Developer. Based on PavloBondarenko.net by @OfficialCodeVoyage."
```

Expected: repo created on GitHub and pushed to `main`.

- [ ] **Step 2: Verify remote**

```bash
git remote -v
git log --oneline -5
```

Expected: `origin` points to new GitHub repo; last 5 commits visible.

---

### Task 15.2: Configure Vercel project + env vars

**Files:** (Vercel-side dashboard, no local changes)

- [ ] **Step 1: Log in to Vercel**

Visit https://vercel.com/login. Sign in with Anastasiia's GitHub account (same one that owns the repo).

- [ ] **Step 2: Import project**

- Click "Add New" → "Project"
- Select `anastasiiahorbachova-portfolio` from the repo list
- Framework preset: Next.js (auto-detected)
- Root directory: `./`
- Build command: `npm run build` (default)
- Output directory: `.next` (default)

- [ ] **Step 3: Configure environment variables**

Before first deploy, add these env vars in Vercel dashboard (Settings → Environment Variables):

| Key | Value | Environments |
|---|---|---|
| `RESEND_API_KEY` | Anastasiia obtains from resend.com (free tier) | Production, Preview |
| `RESEND_FROM_EMAIL` | `onboarding@resend.dev` (until custom domain verified) or `noreply@anastasiiahorbachova.com` | Production, Preview |
| `RESEND_TO_EMAIL` | `horbachova.site@gmail.com` | Production, Preview |

- [ ] **Step 4: Deploy**

Click "Deploy" in Vercel dashboard.

Expected: build completes in ~2 minutes; preview URL like `anastasiiahorbachova-portfolio-xxxx.vercel.app` is assigned.

---

### Task 15.3: Verify live deploy + submit contact form end-to-end

**Files:** (live environment verification)

- [ ] **Step 1: Visit deployed URL, walk through all routes**

Repeat the smoke checks from Task 14.1 Step 4 against the live Vercel URL.

- [ ] **Step 2: Submit test contact form**

Visit `/contact` on the live URL. Fill in form with test data:
- Name: `Test User`
- Email: `horbachova.site@gmail.com` (send to self)
- Subject: `Live deploy smoke test`
- Message: `If you read this, the Resend integration works.`

Submit. Expect:
- Success toast/message on site
- Two emails arrive at `horbachova.site@gmail.com`:
  1. Inbound notification with the submitted content
  2. Auto-reply confirmation "Thank you for contacting Anastasiia Horbachova"

If emails don't arrive within 2 minutes, check:
- Resend dashboard → Logs for failed sends
- Vercel → Functions → `api/contact` → logs for exceptions
- `RESEND_API_KEY` env var typed correctly

- [ ] **Step 3: Add custom domain (once purchased)**

Once Anastasiia buys the domain (out of scope for this plan):
- Vercel → Project → Settings → Domains → Add `anastasiiahorbachova.com`
- Follow Vercel's DNS instructions (CNAME / A records)
- After propagation, update `metadataBase` and canonical URLs in code (grep for `https://anastasiiahorbachova.com` — already set in Phase 2)

- [ ] **Step 4: Final commit + tag**

```bash
cd /d/projects/AnastasiiaHorbachova
git tag v0.1.0 -m "Initial deploy of Anastasiia's portfolio"
git push --tags
```

---

## Done Criteria

- ✅ Every route renders correctly on the live Vercel URL
- ✅ No "Pavlo", "Bondarenko", "OfficialCodeVoyage", "Xe.com", "pavlobondarenko.net", or Pavlo-project names appear anywhere in the rendered output
- ✅ Contact form delivers email + auto-reply
- ✅ Playwright e2e suite passes
- ✅ `README.md` attributes Pavlo Bondarenko
- ✅ Anastasiia's resume downloadable from `/about`
- ✅ All 6 `/work-details/{id}` routes render with per-project content
- ✅ `/about` has Open Source + Currently Learning blocks
- ✅ `/credentials` includes English B2 Duolingo entry
- ✅ Contact page shows Telegram only (no Viber, no Instagram, no YouTube)

## Asset TODO (user fills these in post-deploy)

Left as placeholders, non-blocking for v0.1.0:
1. Real hero photo → `public/images/LOGO/anastasiia.png`
2. Real project screenshots → `public/images/projects/<id>/hero.png` (×6)
3. Favicon variants → `public/favicon.ico` + `apple-icon` sizes
4. Open Graph social card (if not auto-generated satisfactorily) → `public/images/og-default.png`
5. Duolingo certificate link/PDF → add to `/credentials` education item
6. Final GitHub/LinkedIn/Instagram URL confirmation and update if `GreenFields-taster` isn't the intended GH handle

## Known Follow-ups (post-v0.1.0)

- Proper Telegram icon SVG (currently using `iconoir-send-mail` as placeholder — iconoir may have `iconoir-telegram` in newer versions; check)
- Real client-project live URLs when NDAs allow (update `link` + `liveAvailable` in `data/projects.ts`)
- CSP headers in `next.config.mjs` review (Pavlo's existing config should be fine but audit after deploy)
- Lighthouse audit once live (Pavlo scored high; confirm Anastasiia's version matches)
