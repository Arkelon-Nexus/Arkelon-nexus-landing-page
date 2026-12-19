# Arkelon Nexus Limited — Website

Marketing website for Arkelon Nexus Limited, implemented from the customer's Figma design (1440px desktop frames; mobile layouts are our responsive adaptation).

> **Status:** all pages built with final copy, design tokens, images and motion. Images were extracted from the Figma page exports (team photos and social icons are still pending — see [Assets](#assets)). Product detail pages, social links, partner/insight link targets and the production domain are still to come.

## Technology stack

| Concern                                                           | Choice                                        | Notes                                                                                                     |
| ----------------------------------------------------------------- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Framework                                                         | Next.js 16 (App Router, Turbopack)            | Server Components by default; static prerendering                                                         |
| UI                                                                | React 19                                      |                                                                                                           |
| Language                                                          | TypeScript 5.9 (`strict`)                     | Plus `noUncheckedIndexedAccess`, `verbatimModuleSyntax`. TS 7 is not yet supported by `typescript-eslint` |
| Styling                                                           | Tailwind CSS **3.4** + `tailwind.config.ts`   | Centralised design tokens. Do **not** migrate to v4 without agreement                                     |
| Icons                                                             | lucide-react                                  | Tree-shaken per icon                                                                                      |
| Animation                                                         | Framer Motion                                 | `LazyMotion` + `m` to keep the bundle small; respects reduced motion                                      |
| Class util                                                        | clsx                                          |                                                                                                           |
| Linting                                                           | ESLint 9 (flat config) + `eslint-config-next` | ESLint 10 is not yet supported by the bundled React/a11y/import plugins                                   |
| Form                                                              | Delivered to                                  |
| --------------------------------------------                      | ---------------------------                   |
| Contact: General enquiry (default)                                | `info@arkelonnexus.com`                       |
| Contact: Partnership opportunities                                | `info@arkelonnexus.com`                       |
| Contact: Equipment and sales / Technical support / Request a demo | `sales@arkelonnexus.com`                      |
| Project Enquiry (`/project-enquiry`)                              | `projects@arkelonnexus.com`                   |
| Talk To Sales (product enquiry)                                   | `sales@arkelonnexus.com`                      |

Dependency versions are pinned exactly in `package.json`.

## Getting started

Requirements: Node.js **≥ 20.19** (see `.nvmrc`, developed on Node 22) and npm.

```bash
npm install
cp .env.example .env.local   # then set NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```

### Environment variables

| Variable               | Required in production | Purpose                                                                      |
| ---------------------- | ---------------------- | ---------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Yes                    | Absolute origin used for canonical, Open Graph, robots, sitemap              |
| `DATABASE_URL`         | Yes (for the blog)     | Neon Postgres connection string (see [Blog & admin](#blog--admin-dashboard)) |
| `SMTP_HOST`            | Yes (for the forms)    | Truehost mail server, e.g. `workplace.truehost.cloud` (see [Email](#email))  |
| `SMTP_PORT`            | No                     | `587` (STARTTLS, Truehost) or `465` (SSL, default)                           |
| `SMTP_USER`            | Yes (for the forms)    | Mailbox that sends the mail, e.g. `info@arkelonnexus.com`                    |
| `SMTP_PASS`            | Yes (for the forms)    | That mailbox's password                                                      |

If it is missing, the app falls back to `VERCEL_PROJECT_PRODUCTION_URL` (on Vercel), then `http://localhost:3000`, and the build prints a warning. A malformed value fails the build on purpose. See [src/lib/env.ts](src/lib/env.ts).

## Email

The contact form, the Talk To Sales form and the blog admin links are sent through the arkelonnexus.com mailboxes on **Truehost** (cPanel mail, over SMTP). See [src/lib/email.ts](src/lib/email.ts).

| Form                                 | Delivered to                |
| ------------------------------------ | --------------------------- |
| Contact: "General enquiry"           | `info@arkelonnexus.com`     |
| Contact: "Project or survey request" | `projects@arkelonnexus.com` |
| Contact: "Equipment and sales"       | `sales@arkelonnexus.com`    |
| Talk To Sales (product enquiry)      | `sales@arkelonnexus.com`    |

Replying to a submission answers the visitor directly (their address is set as Reply-To). Inboxes and topics live in [src/config/contact.ts](src/config/contact.ts) and [src/lib/forms/enquiry-topics.ts](src/lib/forms/enquiry-topics.ts). Forms have a hidden spam trap and a per-visitor rate limit.

**Setup:** in Truehost cPanel → Email Accounts → the sending mailbox → **Connect Devices**, copy the outgoing (SMTP) server and port, then set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER` and `SMTP_PASS` in `.env.local` and in the hosting provider. Keep `EMAIL_FROM` (optional) on the same address as `SMTP_USER`. For good delivery, make sure SPF and DKIM are enabled for arkelonnexus.com (cPanel → Email Deliverability). If SMTP is not configured, email falls back to Resend when `RESEND_API_KEY` is set.

## Scripts

| Command                | Description                                          |
| ---------------------- | ---------------------------------------------------- |
| `npm run dev`          | Start the development server                         |
| `npm run build`        | Create a production build                            |
| `npm run start`        | Serve the production build                           |
| `npm run lint`         | Run ESLint                                           |
| `npm run lint:fix`     | Run ESLint with auto-fix                             |
| `npm run typecheck`    | Type-check with `tsc --noEmit`                       |
| `npm run format`       | Format all files with Prettier                       |
| `npm run format:check` | Verify formatting (CI)                               |
| `npm run check`        | Typecheck + lint + format check — run before pushing |
| `npm run assets:check` | List every image slot and whether its file exists    |
| `npm run db:migrate`   | Apply database migrations (`drizzle/`)               |
| `npm run db:generate`  | Create a migration after editing `src/db/schema.ts`  |
| `npm run admin:create` | Create an admin or reset a password from the CLI     |

## Folder structure

```
src/
├── app/                        Routes (one folder per page), root layout, robots/sitemap, global CSS
│   ├── page.tsx                Home
│   ├── about/  services/  projects/  contact/
│   └── products/               Products hub + [category]/ (6 statically generated category pages)
├── components/
│   ├── ui/                     Design-system primitives: Button, AppLink, Container, Section,
│   │                           SectionHeading, MediaFrame (image slot with placeholder)
│   ├── layout/                 Site chrome: Navbar, DesktopNavigation, MobileNavigation, Footer,
│   │                           SiteLogo, SocialLinks
│   └── sections/               Page sections, grouped by page (home/, about/, services/,
│                               products/, projects/, contact/, shared/)
├── config/                     Site identity, routes & navigation, contact details, social links
├── content/                    Customer copy as typed data: services, projects, products, company,
│                               and media.ts (every image slot and its alt text)
├── lib/                        Server/framework helpers: fonts, env, metadata, asset resolution
├── types/                      Shared TypeScript contracts
└── utils/                      Pure helpers: link classification, mailto, maps URL, active nav

scripts/check-assets.mts        Image-slot report (`npm run assets:check`)

public/
├── images/{hero,sections,services,insights,team}/
├── images/products/            Product shots; categories/ and featured/ subfolders
├── logos/                      Brand logos; partners/
└── icons/social/               Social platform icons
```

Pages are thin compositions of section components; all copy lives in `src/content`, so text changes never touch markup.

Dependency direction is one-way: `app → components/sections → components/layout|ui → config|lib|utils|types`. `import/no-cycle` is enforced by ESLint.

Folders are created only when they have content. `constants/`, `hooks/` and `services/` will be added when there is something real to put in them, such as a form-submission service.

## Design tokens (Tailwind)

**All design tokens live in [tailwind.config.ts](tailwind.config.ts).** To change the brand, edit that file. Components should not need to change.

- **`palette`**: raw colour values. Components never reference these.
- **`colors`**: the semantic map components use: `primary`, `secondary`, `accent` (each with `hover` / `active` / `foreground`), `background`, `surface`, `heading`, `body`, `muted`, `border`, `focus`, `danger`, `success`.
- **`fontFamily`**: `sans` is Roboto, set as a CSS variable by `next/font` in [src/lib/fonts.ts](src/lib/fonts.ts).
- **`fontSize`**: the Material Design 3 type scale, named after the Figma styles (`M3/display/medium` → `text-display-medium`): `display-*`, `headline-*`, `title-*`, `body-*`, `label-*` in `large` / `medium` / `small`. Each step bundles line height, tracking and weight.
- **`spacing`**: `gutter`, `gutter-md`, `section-sm`, `section`, `section-lg`, `nav-height`, `nav-height-compact`, `hero-home`, `hero-page`, `hero-compact`, `logo`, `map`.
- **`maxWidth`**: `container` (1128px content column + gutters), `container-narrow`, `prose`.
- **`aspectRatio`**: one per image slot shape (`tile`, `logo-card`, `poster`, `showcase`, `category`, `product`, `featured`).
- **`borderRadius`**: `control`, `card`, `pill`, `leaf` (mission/vision cards). **`boxShadow`**: `card`, `raised`.
- **`backgroundImage`**: `hero-scrim`, `tile-scrim`: legibility gradients for white text over photos.
- **`gridTemplateColumns`**: `footer`, `footer-links`.
- **Motion**: `transitionDuration` (`fast`, `base`, `slow`), `transitionTimingFunction` (`standard`, `emphasized`), keyframes and `animation` (`hero-zoom`, `marquee`), and a `paused` utility (`hover:paused`).
- **`zIndex`**: `header`, `overlay`.

Rules:

1. Use semantic tokens (`bg-primary`, `text-muted`, `py-section`). Don't hard-code hex values or use arbitrary values like `text-[#123456]` or `p-[37px]`.
2. If the design needs a value that doesn't exist yet, add a named token to the config first.
3. Responsive sizing is composed in components by stepping down the M3 scale on smaller screens, e.g. `text-headline-medium md:text-display-small lg:text-display-medium`. There are no mobile frames, so desktop sizes match the design and smaller breakpoints are our responsive adaptation.

### Fonts

Fonts are loaded through `next/font` in [src/lib/fonts.ts](src/lib/fonts.ts), so they are self-hosted with no layout shift. The design uses M3 styles, so the whole site uses Roboto (400 / 500 / 700, plus italic for the hero tagline).

## Adding pages and sections

1. Put the copy in `src/content/` as typed, readonly data.
2. Create `src/components/sections/<page>/<name>-section.tsx` as a **Server Component**, composed from `Section`, `Container` and `SectionHeading` (give the heading an `id` and the section `aria-labelledby`).
3. Compose sections in the route's `page.tsx` and export `metadata` via `createPageMetadata({ title, description, path })` so the page gets its own canonical URL and Open Graph data.
4. New routes go in `routes` and `mainNavigation` in [src/config/navigation.ts](src/config/navigation.ts); add them to [src/app/sitemap.ts](src/app/sitemap.ts) if not covered.
5. If a small piece needs interactivity, extract only that piece into its own `'use client'` component.

## Assets

Images are **convention-based slots**. Every slot is declared once in [src/content/media.ts](src/content/media.ts) with an extension-less path and its alt text. Collections use the item's slug as the file name (e.g. `public/images/products/x1-gnss-receiver.webp`, `public/images/services/hydrographic-surveying.jpg`).

To add an image, save it at the slot's path with any of `.avif`, `.webp`, `.png`, `.jpg`, `.jpeg` or `.svg`, then rebuild. There's no code change: `MediaFrame` resolves the file at build time (`src/lib/assets.ts`) and swaps the placeholder for an optimised `next/image`. Until then the placeholder shows the expected path.

```bash
npm run assets:check   # ✓/✗ for all 92 slots; exits 1 while any are missing
```

- Export photos at 2× their displayed size; prefer WebP/AVIF for photos and SVG for logos and icons.
- Heroes and service tiles are cropped to fill (`object-cover`); products, flyers and logos are contained without cropping.
- Meaningful images carry the alt text from `media.ts`; hero backgrounds and service tiles are decorative (their headings carry the meaning).
- The header logo falls back to a text wordmark until `public/logos/arkelon-nexus-logo.*` exists. The footer shows the same logo on a white badge (the design's blue-on-blue logo is not legible).

## Blog & admin dashboard

The blog is managed at **`/admin`**: admins sign in, write articles in a word-processor-style editor, upload images and publish. They don't need a developer for any of this. Published posts appear on `/blog`, on their own `/blog/<slug>` page, in the home page's "Our Blog" section (hidden until the first post exists) and in the sitemap.

**Database: [Neon](https://neon.com) Postgres (free plan).** Neon's free compute suspends after a few idle minutes and wakes automatically on the next request (about half a second). There is no project pausing or expiry for inactivity, unlike Supabase's free tier, which pauses idle projects after a week.

### First-time setup

1. Create a free Neon project and copy the **pooled** connection string (Project → Connect).
2. Put it in `.env.local` as `DATABASE_URL=…` and add the same variable to the hosting provider.
3. Create the tables: `npm run db:migrate`
4. Set up email (see [Email](#email)); it is used for setup, invitation and password-reset links.
5. Set `ADMIN_OWNER_EMAIL=you@example.com`: the person who becomes the first admin.
6. Open `/admin/setup` (the login page links to it while no admin exists) and press **Send setup link**. The link goes only to `ADMIN_OWNER_EMAIL`, works once and expires in 1 hour. Open it, choose your name and password, and you are signed in. Setup closes for good once an admin exists.
7. Invite everyone else from the dashboard: **Admins → Invite an admin**. They get an emailed link (single-use, 7 days) to create their account with their own password. The page also shows the link to copy, in case the email does not arrive. Pending invitations can be cancelled, and other admins removed, from the same page.

Forgotten passwords: **Forgot your password?** on the login page emails a reset link (1 hour, single-use). Resetting signs the admin out on every other device.

Passwords are never generated. From a developer machine, `npm run admin:create -- editor@example.com "Full Name"` can still create an admin or reset a password directly (it prompts for the password, or reads `ADMIN_PASSWORD`).

For local development without Neon, use the embedded database: `DATABASE_URL=pglite:./.data/pglite`, then run the same two commands. Data is stored in `.data/` (git-ignored). It is meant for single-process `next dev` only.

### How it works

| Concern        | Implementation                                                                                                                                                                                                                                                                                                                                                 |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Data access    | Drizzle ORM ([src/db/schema.ts](src/db/schema.ts)); Neon over HTTP in production ([src/db/connect.ts](src/db/connect.ts))                                                                                                                                                                                                                                      |
| Admin sign-in  | Email + password, hashed with scrypt; database-backed sessions in an HTTP-only cookie (7 days). No public sign-up: the first admin comes from the emailed owner setup link, the rest by invitation. Setup, invite and reset links are random single-use tokens (only their SHA-256 hash is stored) that expire. Login, setup and reset requests are throttled. |
| Protection     | `src/proxy.ts` redirects signed-out visitors away from `/admin`; every admin page, server action and the upload endpoint verify the session themselves. `/admin` is `noindex` and disallowed in `robots.txt`.                                                                                                                                                  |
| Editor         | Tiptap ([src/components/admin](src/components/admin)): headings, lists, quotes, links, images, undo. It warns before leaving with unsaved changes.                                                                                                                                                                                                             |
| Content safety | Article HTML is sanitised on save against a strict allow-list ([src/lib/blog/sanitize.ts](src/lib/blog/sanitize.ts)): no scripts or event handlers, images only from the media library, external links get `rel="noopener noreferrer"`.                                                                                                                        |
| Images         | Uploads (JPG/PNG/WebP/AVIF, ≤ 8 MB) are rotated, resized to ≤ 1920 px and converted to WebP by sharp, then stored in the database and served from `/media/<id>` with immutable caching. Expect roughly 150–400 KB per photo, so Neon's free 0.5 GB comfortably holds over a thousand images.                                                                   |
| Caching        | Public reads are cached (`unstable_cache`, tag `posts`). Publishing, unpublishing or deleting calls `updateTag('posts')` + `revalidatePath`, so changes are live on the next request.                                                                                                                                                                          |
| SEO            | Per-article title, description, canonical URL, Open Graph image, `BlogPosting` JSON-LD, and sitemap entries.                                                                                                                                                                                                                                                   |

To change the schema: edit `src/db/schema.ts`, run `npm run db:generate`, review the SQL in `drizzle/`, then `npm run db:migrate`.

## Motion

All animation lives in [src/components/motion](src/components/motion). Framer Motion's DOM features load once via `MotionProvider` in the root layout (`LazyMotion` + `m` components), and `MotionConfig reducedMotion="user"` removes movement for visitors who prefer reduced motion.

| Component                                   | Effect                                                                                                                                             | Used on                                                |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `Reveal`                                    | Spring entrance from `bottom` / `top` / `left` / `right` / `zoom` / `fade` with a short blur-in. **Replays every time it re-enters the viewport.** | Sections, cards, panels                                |
| `AnimatedText`                              | Words rise in one by one from behind a mask                                                                                                        | Every section heading and hero title                   |
| `HeadingRule`                               | Accent underline draws in from its anchor edge                                                                                                     | Section headings, product category cards               |
| `ImageReveal`                               | Curtain wipe (clip-path) while the image settles from a zoom                                                                                       | Services images, About poster, work collage            |
| `HeroParallaxLayer` / `HeroParallaxContent` | Hero photo scrolls slower than the page; hero copy drifts up and fades out                                                                         | All page heroes                                        |
| `TiltCard`                                  | 3D tilt following the mouse (mouse only, so touch scrolling is unaffected)                                                                         | Service tiles, product, category, value and team cards |
| `ScrollProgress`                            | Reading-progress bar at the top of the viewport                                                                                                    | Root layout                                            |
| `ScrollCue`                                 | Bobbing "scroll down" button                                                                                                                       | Home hero                                              |

The partners slideshow is a CSS marquee (`animate-marquee`), which runs without JavaScript, pauses on hover and keyboard focus, and becomes a static row for reduced motion. Hover states (lifts, image zooms, arrow nudges) are plain Tailwind transitions.

Conventions: stagger grid items with `staggerDelay(index, columns)` and alternate sides with `alternatingSide(index)` from [src/utils/motion.ts](src/utils/motion.ts). Keep motion components as thin client wrappers around server-rendered children.

## Component conventions

- **Server Components by default.** Add `'use client'` only to the smallest component that needs state, effects or browser APIs.
- **Small, focused props.** Variants are explicit unions (`variant: 'primary' | 'secondary' | 'ghost'`) mapped through `Record<Variant, string>`, not free-form class strings.
- **Composition over configuration.** Primitives accept `children` and native element props (`ComponentProps<'button'>`), so they extend without modification.
- **`className` is for additions** (layout, margins), not for overriding variant styles. If you need an override, add a variant.
- **Accessibility:** use semantic elements first and ARIA only where native semantics are not enough. Keep one `h1` per page, and keep focus styles visible. The global `:focus-visible` outline is defined in `globals.css`.
- **Motion:** use Framer Motion's `m` components inside `LazyMotion`, and honour `useReducedMotion()`. CSS animations are neutralised globally under `prefers-reduced-motion`.
- Files are kebab-case. Components are named exports in PascalCase.
