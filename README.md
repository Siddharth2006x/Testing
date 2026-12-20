# Siddharth — AI & Machine Learning Portfolio

An immersive, production-ready 3D portfolio for **Siddharth P**, built with Next.js (App Router),
React, TypeScript, React Three Fiber, GSAP and Tailwind CSS v4.

Page title: **Siddharth | AI & Machine Learning Engineer**

---

## 1. Quick start

Requires **Node.js 20+**.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

### Scripts

| Command             | Purpose                                        |
| ------------------- | ---------------------------------------------- |
| `npm run dev`       | Development server (Turbopack)                 |
| `npm run build`     | Production build                               |
| `npm run start`     | Serve the production build                     |
| `npm run typecheck` | TypeScript check only (`tsc --noEmit`)         |

---

## 2. Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Three.js / @react-three/fiber / @react-three/drei** — the 3D layer
- **GSAP + ScrollTrigger** — scroll-driven reveals and the hero intro
- **Lenis** — smooth scrolling (dynamically imported, wired into the GSAP ticker)
- **Tailwind CSS v4** — CSS-first `@theme` tokens in `src/app/globals.css` (no `tailwind.config.js`)
- **lucide-react** — icons

No external 3D models, HDRI files or image assets are used. Every mesh is procedural
(icosahedron / torus / cylinder / box / ring) and every texture is drawn on a `<canvas>`,
so the site has zero asset fetches for its 3D layer and works offline.

---

## 3. Environment variables

Copy `.env.example` to `.env.local` and fill in what you need. **Everything is optional** —
the site builds and runs with none of them set.

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Used for canonical URLs, Open Graph, `sitemap.xml` and `robots.txt`. Defaults to
`http://localhost:3000` when unset.

### Contact form (optional)

The form posts to `/api/contact`. Configure **one** of these two options:

**Option A — webhook** (Zapier, Make, n8n, Formspree…):

```bash
CONTACT_WEBHOOK_URL=https://...
```

**Option B — Resend** (https://resend.com):

```bash
RESEND_API_KEY=re_...
CONTACT_TO_EMAIL=you@yourdomain.com
CONTACT_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
```

**When neither is configured the endpoint returns HTTP 503 with a clear "not configured"
message.** It never reports a fake success. This is intentional — see §6.

---

## 4. Deployment

Any Node host that can run `next build` + `next start` works (Vercel, Netlify, Render,
a VPS, Docker).

### Vercel (simplest)

1. Push the repository to GitHub.
2. Import it at vercel.com — the framework is detected automatically.
3. Add the environment variables from §3 in the project settings.
4. Deploy.

### Any Node server

```bash
npm ci
npm run build
npm run start     # serves on port 3000, override with PORT
```

### Static export?

Not supported as-is. The contact API route (`/api/contact`) and the edge/Node runtime
features require a Node server. If you remove the contact form you can add
`output: "export"` to `next.config.mjs`.

---

## 5. Project structure

```
src/
├─ app/
│  ├─ layout.tsx           fonts, metadata, JSON-LD, skip-link, providers
│  ├─ page.tsx            section composition
│  ├─ globals.css         design tokens (@theme) + base styles
│  ├─ api/contact/route.ts  contact endpoint (webhook / Resend / honest 503)
│  ├─ opengraph-image.tsx  generated 1200×630 OG image
│  ├─ icon.svg             favicon / app icon
│  ├─ robots.ts            robots.txt
│  └─ sitemap.ts           sitemap.xml
├─ components/
│  ├─ layout/             Navbar, SocialRail, Footer, LoadingScreen
│  ├─ sections/           Hero, About, Skills, Projects, AiLab, Education,
│  │                      Achievements, Contact
│  ├─ three/
│  │  ├─ scenes/          HeroScene, HologramScene, NeuralLabScene
│  │  ├─ objects/         SceneLights, CameraRig, ParticleField,
│  │  │                   NeuralNetworkField, NeuralProcessor
│  │  ├─ lib/textures.ts  canvas-generated textures
│  │  ├─ CanvasFrame.tsx  shared canvas wrapper (dpr, frameloop, fallback)
│  │  └─ SceneFallback.tsx  CSS-only stand-in when WebGL is unavailable
│  └─ ui/                 Icon, Reveal, Section, SectionHeading, GlassCard,
│                         MagneticButton, TiltCard, Backdrop, BrandIcons
├─ data/                  ALL personal content (see §7)
└─ lib/                   utils, site config, gsap registry, pointer tracker
```

---

## 6. Content integrity

Everything shown about Siddharth comes from `src/data/*` and is either a verified fact or
explicitly labelled as a concept. The build deliberately avoids fabrications:

- **No skill percentages or proficiency ratings.** `src/data/skills.ts` holds category lists
  only, and the Skills section includes a card explaining why ratings are omitted.
- **No invented repositories or live URLs.** A project card renders Repository / Visit-site
  links only when `repo` / `live` exist in `src/data/projects.ts`; otherwise it states that
  no public repository exists yet.
- **No concept presented as a finished product.** Project `status` and `statusNote` are always
  visible, and every project visual carries a permanent "Concept visual — illustrative only" chip.
- **No fake credentials.** Achievement cards link a certificate only when `credentialUrl` is
  set; otherwise they print "No public credential link supplied."
- **No fake success messages.** The contact endpoint returns a real error when it cannot deliver.
- **Empty fields hide, they don't fill.** `profile.email` and `profile.cvUrl` are empty, so the
  email block and Download CV button are hidden and replaced with honest notices.

---

## 7. Personalising

All content lives in `src/data/`. Edit these files — no component changes needed.

| File                    | Contents                                              |
| ----------------------- | ----------------------------------------------------- |
| `data/profile.ts`       | Name, titles, location, hero copy, About, socials     |
| `data/nav.ts`           | Navigation items                                      |
| `data/skills.ts`        | Skill categories                                      |
| `data/projects.ts`      | Projects, status, links                               |
| `data/aiLab.ts`         | AI Lab areas                                          |
| `data/education.ts`     | Education timeline                                    |
| `data/achievements.ts`  | Certifications and training                           |

### Three fields left intentionally empty

1. **Email** — set `profile.email` in [profile.ts](src/data/profile.ts) to reveal the address
   in the Contact and Footer sections.
2. **CV** — drop your file at `public/cv.pdf`, then set `cvUrl: "/cv.pdf"` in the same file.
   The Navbar swaps its "Download CV" button for "Get in Touch" until this is done.
3. **Credential links** — add `credentialUrl` to an entry in
   [achievements.ts](src/data/achievements.ts) to turn its footer into a real link.

### Project visuals

`src/data/projects.ts` currently builds each `preview` URL from a development-only image
generator. In production that path 404s, and `ConceptVisual` in
[Projects.tsx](src/components/sections/Projects.tsx) falls back to a procedural placeholder,
so the layout never breaks. For a polished result, either place your own images under
`public/` and point `preview` at them, or remove the field and rely on the fallback.

### Branding

- Colors and fonts: [globals.css](src/app/globals.css) (`@theme` block)
- Site metadata / keywords: [site.ts](src/lib/site.ts)
- OG image: [opengraph-image.tsx](src/app/opengraph-image.tsx)
- Favicon: [icon.svg](src/app/icon.svg)

---

## 8. Performance & accessibility

- Each 3D scene is loaded with `next/dynamic` + `ssr: false`, so **three.js never enters the
  initial bundle** and the server-rendered HTML contains no `<canvas>`.
- Quality tiers (`low` / `medium` / `high`) scale geometry counts and device-pixel-ratio caps
  based on viewport width; `prefers-reduced-motion` forces the lowest tier.
- Rendering pauses (`frameloop="never"`) when a canvas scrolls off-screen or the tab is hidden.
- If WebGL is unavailable, `SceneFallback` renders a CSS-only substitute — every section stays
  fully readable without 3D.
- Semantic landmarks, a skip-to-content link, keyboard-operable controls, visible focus rings,
  `aria-live` form feedback and reduced-motion support throughout.

---

## 9. Verification

```bash
npm run typecheck   # exit 0
npm run build       # exit 0
```

Expected route table:

```
Route (app)
┌ ○ /
├ ○ /_not-found
├ ƒ /api/contact
├ ○ /icon.svg
├ ○ /opengraph-image
├ ○ /robots.txt
└ ○ /sitemap.xml
```
