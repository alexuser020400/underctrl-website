# Under Ctrl Digital Services — Claude Code Instructions

## 1. Project Overview

Under Ctrl Digital Services is a production-oriented bilingual digital technology studio website.

The website promotes services including:

- websites and landing pages
- custom web applications
- booking systems
- business automations
- analytics and reporting
- Google Business support
- social media content support
- AI-assisted workflows

The website must feel like a premium technology studio, not a generic digital agency template.

Primary brand message:

> Your business, connected.

Brand motto:

> Designed to connect. Built to grow.

---

## 2. Source of Truth

Before implementing a feature, read the relevant project documentation.

Primary documents:

- `docs/product-requirements.md`
- `docs/brand-direction.md`
- `docs/sitemap.md`
- `AGENTS.md`
- `CLAUDE.md`

Do not contradict documented decisions without explicitly explaining why a change is necessary.

Do not silently rewrite project requirements.

---

## 3. Working Method

For every implementation task:

1. Inspect the existing code.
2. Read the relevant documentation.
3. Explain the planned changes briefly.
4. Identify the files that will be created or modified.
5. Implement the smallest complete solution.
6. Run lint and production build.
7. Report:
   - what changed
   - which files changed
   - validation results
   - any remaining limitations

Do not make unrelated changes.

Do not refactor unrelated files unless required for correctness.

Do not create large abstractions before they are needed.

---

## 4. Technology

Current foundation:

- Next.js App Router
- TypeScript
- React
- Tailwind CSS
- Motion
- Lucide React
- ESLint

Planned later:

- PostgreSQL
- Prisma ORM
- server-side form processing
- schema validation
- transactional email
- analytics
- managed deployment

Do not install new dependencies without explaining:

- why the dependency is needed
- why the existing stack cannot solve the problem
- its effect on bundle size and maintenance

Do not add GSAP unless the animation genuinely requires complex scroll orchestration that Motion cannot reasonably handle.

---

## 5. Next.js Rules

Follow the conventions documented in `AGENTS.md`.

Use the App Router.

Prefer Server Components by default.

Use Client Components only when required for:

- browser APIs
- React state
- user interaction
- animation libraries
- client-side effects

Place `"use client"` only in the smallest necessary component.

Do not turn complete pages or layouts into Client Components unless absolutely required.

Use Next.js APIs for:

- metadata
- fonts
- images
- navigation
- routing
- server-side processing

Do not use outdated Pages Router patterns.

---

## 6. TypeScript Rules

Use strict, explicit TypeScript.

Requirements:

- avoid `any`
- avoid unsafe type assertions
- define meaningful prop types
- use unions when values are constrained
- keep reusable types close to their domain
- handle nullable and optional values explicitly
- do not suppress TypeScript errors without a documented reason

Prefer readable code over clever code.

---

## 7. Component Rules

Components must:

- have one clear responsibility
- use descriptive names
- remain easy to read
- support responsive behavior
- include accessibility considerations
- avoid unnecessary prop complexity

Recommended component locations:

```text
src/components/layout
src/components/home
src/components/ui
src/components/forms
src/components/shared
Do not create a universal component for unrelated designs.
Do not make every visual element configurable if it is only used once.
Reuse components where there is a real repeated pattern.
8. Styling Rules
Use Tailwind CSS for component styling.
Use src/app/globals.css only for:
design tokens
global reset rules
shared utilities
global accessibility behavior
typography foundations
Use existing CSS variables whenever possible.
Current visual direction:
deep charcoal backgrounds
dark elevated surfaces
soft off-white text
grey secondary text
electric lime primary accent
cyan secondary accent
generous spacing
editorial typography
layered depth
restrained glow effects
Avoid:
pure black backgrounds everywhere
generic gradient-heavy agency design
excessive glassmorphism
excessive neon
identical card grids
visual clutter
random colors
inconsistent border radii
arbitrary one-off styling
9. Mobile-First Requirement
Mobile quality is a primary project requirement.
Every new section must be designed and tested for mobile first.
Required viewport checks:
375 × 667
390 × 844
430 × 932
768 × 1024
common desktop widths
Mobile requirements:
no horizontal overflow
no clipped content
no hover-only functionality
touch targets should be at least approximately 44px
typography must remain readable
animations must be simpler where appropriate
decorative elements may be reduced or hidden
pinned or scroll-heavy sequences must degrade gracefully
navigation must remain usable with one hand
forms must work with mobile keyboards
Do not treat mobile as a compressed desktop layout.
10. Animation Rules
Animation must support communication.
Use Motion for:
entry transitions
hover feedback
small continuous movements
card interaction
simple scroll reveals
layout transitions
Animations should feel:
smooth
deliberate
refined
subtle
responsive
Avoid:
excessive simultaneous movement
long blocking animations
scroll hijacking
motion that delays content
large continuous animations on mobile
animation for purely decorative reasons when it harms performance
Always support:
prefers-reduced-motion
Essential information must remain accessible without animation.
11. Accessibility Rules
Aim for WCAG-friendly implementation.
Every feature must consider:
semantic HTML
keyboard navigation
visible focus states
meaningful labels
appropriate button and link elements
sufficient contrast
accessible forms
useful error messages
reduced-motion support
screen-reader-friendly structure
meaningful alternative text
Do not use clickable div elements when a button or link is appropriate.
Do not rely only on color to communicate state.
Do not hide focus outlines without replacing them.
12. Performance Rules
Performance is a product requirement.
Prefer:
Server Components
minimal client JavaScript
CSS-driven visual styling
optimized images
lazy loading below the fold
lightweight SVG or component illustrations
limited third-party scripts
selective animation
Avoid:
unnecessary dependencies
oversized client components
large animation bundles
unoptimized assets
autoplay video without justification
excessive blur effects on mobile
unnecessary rerenders
Do not optimize prematurely, but do not introduce obviously expensive patterns.
13. Content Rules
The website must communicate through business outcomes.
Avoid vague phrases such as:
digital transformation
cutting-edge solutions
innovative excellence
revolutionary technology
best-in-class
industry-leading
Prefer practical language such as:
let customers book online
reduce repetitive messages
store enquiries automatically
understand where customers come from
receive automatic appointment reminders
manage digital tools from a connected workflow
Do not invent:
clients
testimonials
awards
project results
statistics
case studies
partnerships
Interactive demos must be clearly presented as demos.
14. Bilingual Architecture
The production website must support:
Greek
English
Do not build large amounts of hardcoded page content that will later be difficult to localize.
Until localization architecture is implemented:
keep reusable labels grouped logically
avoid duplicating text across many components
flag content that will require translation
do not implement fake language switching
The language switcher must eventually change the actual route and content.
15. Security Rules
Never commit:
passwords
API keys
database URLs
secrets
production credentials
personal data
Use environment variables for secrets.
Validate all data received from users on the server.
Client-side validation alone is never sufficient.
Do not expose database implementation details to the client.
Do not log sensitive contact-form data unnecessarily.
Database schema changes must eventually use controlled migrations.
16. Database Boundaries
The Under Ctrl website database will eventually store only Under Ctrl website data, such as:
enquiries
selected services
consent records
newsletter subscriptions
project metadata
service metadata
Future interactive demos must have separate:
repositories
applications
environments
databases
Do not mix demo business data with Under Ctrl website data.
Do not introduce Prisma or database code until a real feature requires persistence.
17. Git Rules
Do not push automatically.
Do not create or switch branches unless explicitly requested.
Do not commit automatically unless explicitly requested.
Before suggesting a commit:
run lint
run production build
summarize the changes
suggest a clear conventional commit message
Use commit message prefixes such as:
feat:
fix:
refactor:
docs:
style:
chore:
Keep commits focused.
18. Commands
Development:
npm run dev
Lint:
npm run lint
Production build:
npm run build
Before declaring a task complete, run:
npm run lint
npm run build
A feature is not complete if either command fails.
19. Current Implementation Status
Completed:
Next.js project setup
TypeScript and ESLint setup
Tailwind CSS setup
initial design tokens
desktop header
mobile navigation
responsive hero section
animated Under Ctrl ecosystem
reduced-motion global support
homepage business problems section
homepage scroll-driven laptop showcase section (custom CSS/SVG/Motion
laptop illustration, no 3D libraries, reduced-motion shows a static open
laptop instead of the scroll animation — see
src/components/home/laptop-showcase/)
homepage services overview section
homepage contact section
standalone Services page (/services), with a shared custom-built visual
system (glass-panel chrome + one distinct HTML/CSS/SVG/Motion scene per
service, no stock/AI/raster imagery) — see
src/components/services/service-visual.tsx and
src/components/services/visuals/
Portfolio overview (/portfolio) and case study pages (/portfolio/[slug]),
driven by one data file per real client project — see
src/content/projects/; never add fake projects or invented results
standalone About us page (/about)
standalone Contact page (/contact, shares the same ContactForm component as
the homepage section)
contact form backend (Resend email integration, server-side validation,
honeypot spam protection — see src/app/actions/contact.ts; needs a real
RESEND_API_KEY set as an env var to actually send, see .env.example)
privacy policy page (/privacy) — text in src/content/privacy-policy.ts; every
statement must match how data is really handled, so update it together with
any change to the form, hosting or providers
Cloudflare Workers build via OpenNext (wrangler.jsonc, open-next.config.ts;
npm run cf:build) — live since 2026-12-28 on the underctrl-website Worker;
deploy with npx opennextjs-cloudflare deploy, not plain wrangler deploy.
Vercel is kept as a temporary fallback, see docs/cloudflare-migration.md. The routing middleware is src/middleware.ts, not proxy.ts: OpenNext
supports Node.js proxy only experimentally
custom 404 pages (locale-aware inside each locale, plus a bilingual
root-level fallback for unmatched deep paths)
full bilingual routing — Greek (default) and English, via next-intl,
always-prefixed /el and /en routes (see memory/site_routing_architecture.md
for other details)
real language switcher with flags in header/mobile nav
site footer (logo, nav links, real contact details, copyright, Privacy
Policy link, "made with" credit line) wired sitewide via the root locale
layout
sitewide floating "Start a project" button (fixed bottom-center, hidden on
/contact and once the footer scrolls into view) — see
src/components/layout/floating-contact-button.tsx
product requirements document
brand direction document
sitemap document
Not yet implemented:
database-backed persistence of enquiries — contact form currently only
emails via Resend, does not store submissions anywhere
PostgreSQL
Prisma
analytics
cookie consent (no tracking cookies exist yet to need consent for)
terms page (not drafted yet)
SEO completion
native-speaker review of the Greek translations (AI-drafted, natural
adaptation attempted, but not yet reviewed by a native speaker)
20. Definition of Done
A task is complete only when:
requirements are understood
implementation is focused
TypeScript passes
ESLint passes
production build passes
mobile behavior is checked
desktop behavior is checked
keyboard usability is considered
reduced motion is considered
no secrets are committed
documentation is updated only when a real decision changes
remaining limitations are stated honestly