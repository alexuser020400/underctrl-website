# Under Ctrl — Digital Services Website

Bilingual (Greek/English) marketing site for Under Ctrl Digital Services, a
digital technology studio building websites, booking systems, business
automations, analytics and AI-assisted workflows for small businesses.

> Your business, connected.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript + React
- [Tailwind CSS](https://tailwindcss.com) for styling
- [Motion](https://motion.dev) for animation
- [next-intl](https://next-intl.dev) for the Greek/English routing and content
- [Resend](https://resend.com) for transactional email from the contact form

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in RESEND_API_KEY to actually send contact-form emails
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to the
default locale (`/el`). English lives under `/en`.

## Scripts

| Command         | Description                        |
| --------------- | ----------------------------------- |
| `npm run dev`   | Start the local dev server          |
| `npm run lint`  | Run ESLint                          |
| `npm run build` | Production build                    |
| `npm run start` | Serve the production build          |

## Project structure

```text
src/app/[locale]/       route pages (home, services, portfolio, about, contact, privacy)
src/app/actions/        server actions (contact form submission)
src/components/         layout, home, services, contact, about, portfolio, ui
src/i18n/                next-intl routing config
messages/el.json         Greek copy (default locale)
messages/en.json         English copy
```

## Status

Live: bilingual routing, homepage, services/portfolio/about/contact pages,
contact form (Resend), SEO metadata (sitemap, robots, hreflang, Open Graph).

Not yet built: database-backed enquiry storage, analytics, cookie consent,
legal pages beyond a placeholder privacy notice, deployment.

See `CLAUDE.md` for the full project brief and conventions used in this repo.
