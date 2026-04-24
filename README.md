# AnastasiiaHorbachova.com

Personal portfolio of Anastasiia Horbachova — Full Stack Developer from Kyiv, Ukraine.

## Tech Stack

Next.js 15 · React 19 · TypeScript · Bootstrap 5 · AOS · Three.js · Resend

## Development

```bash
npm install
npm run dev
```

Opens on http://localhost:8081.

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — run ESLint
- `npm test` — run Jest unit tests
- `npm run test:e2e` — run Playwright end-to-end tests

## Environment

Contact form uses [Resend](https://resend.com) for transactional email. Set the following environment variables before running:

```
RESEND_API_KEY=re_xxxxxxxxxxxx
RESEND_FROM_EMAIL=noreply@yourdomain.com
RESEND_TO_EMAIL=horbachova.site@gmail.com
```
