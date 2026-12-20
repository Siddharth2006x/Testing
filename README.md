# Siddharth — AI & Machine Learning Portfolio

An immersive 3D portfolio for **Siddharth P**, built with Next.js (App Router), React,
TypeScript, React Three Fiber, GSAP and Tailwind CSS v4.

Page title: **Siddharth | AI & Machine Learning Engineer**

**Live site:** https://siddharth2006x.github.io/Testing/

---

## 1. Quick start

Requires **Node.js 20.9+**.

```bash
npm install
npm run dev          # http://localhost:3000
```

### Scripts

| Command             | Purpose                                                    |
| ------------------- | ---------------------------------------------------------- |
| `npm run dev`       | Development server (Turbopack)                              |
| `npm run build`     | Production build — writes the static site to `out/`         |
| `npm run preview`   | Serve the built `out/` folder locally to check the result   |
| `npm run typecheck` | TypeScript check only (`tsc --noEmit`)                      |

`npm run build` performs a **static export**, so there is no `next start`. Use
`npm run preview` to inspect a built site.

> Previewing a build that was made with `NEXT_PUBLIC_BASE_PATH` set will not work on a
> plain local server, because the asset URLs carry that prefix. Build without the variable
> (the default locally) when previewing.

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

Everything is optional — the site builds and runs with none of them set. For GitHub Pages
the deployment workflow supplies the first two automatically.

| Variable                       | Purpose                                                                                        |
| ------------------------------ | ---------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`         | Full public URL. Drives the canonical tag, sitemap, robots.txt and Open Graph metadata.         |
| `NEXT_PUBLIC_BASE_PATH`        | Repository sub-path, e.g. `/Testing`. Empty locally. Required when hosting from a project path. |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Endpoint that receives the contact form (see §7). Unset = the form reports honestly.            |

Locally, copy `.env.example` to `.env.local`.

---

## 4. Deployment

The site is a **static export**, so it can be hosted anywhere that serves files: GitHub
Pages, Cloudflare Pages, Netlify, S3, nginx, …

### GitHub Pages (the configured target)

`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`,
and can also be triggered manually from the Actions tab.

The workflow:

1. Runs `npm ci` and `npm run build`.
2. Passes `NEXT_PUBLIC_BASE_PATH` and `NEXT_PUBLIC_SITE_URL` from
   `actions/configure-pages`, so the project's own base path is always used — no
   hard-coded repository name in the config.
3. Writes `out/.nojekyll` so GitHub does not strip the `_next` directory.
4. Renames the generated Open Graph card to `opengraph-image.png`. Next emits it without
   an extension, and GitHub Pages would serve that as `application/octet-stream`, which
   social crawlers reject.
5. Uploads `out/` as a Pages artifact and deploys it.

**One-time repository setup:** in *Settings → Pages → Build and deployment*, set
**Source** to **GitHub Actions**. The workflow requests this itself
(`enablement: true`), but the setting must be allowed to change for the first run.

Result: https://siddharth2006x.github.io/Testing/

### Other hosts

```bash
npm ci
npm run build      # emits out/
```

Upload the contents of `out/`. Leave `NEXT_PUBLIC_BASE_PATH` empty when the site is
served from a domain root.

---

## 5. Project structure

```
src/
├─ app/
│  ├─ layout.tsx           fonts, metadata, JSON-LD, skip-link, providers
│  ├─ page.tsx             section composition
│  ├─ globals.css          design tokens (@theme) + base styles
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
├─ data/                  ALL personal content (see §6)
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
- **No fake success messages.** The contact form only reports success when a configured
  endpoint actually accepts the submission; with no endpoint it says so plainly.
- **Empty fields hide, they don't fill.** `profile.email` and `profile.cvUrl` are empty, so the
  email block and Download CV button are hidden and replaced with honest notices.

---

## 7. Contact form

The site is a static export, so it has no server of its own to receive the form. Set
`NEXT_PUBLIC_CONTACT_ENDPOINT` to any endpoint that accepts a JSON `POST` body — a
Formspree / Tally / Getform URL, a serverless function, or an automation webhook:

```json
{ "name": "…", "email": "…", "subject": "…", "message": "…" }
```

The endpoint should reply with JSON containing `{ "ok": true }` on success. Anything else
is surfaced to the visitor as a real failure.

On GitHub Pages, set this as a **repository variable** (*Settings → Secrets and variables →
Actions → Variables*) named `NEXT_PUBLIC_CONTACT_ENDPOINT`; the workflow passes it to the
build. **While it is unset the form tells visitors that no delivery service is connected
and points them at the social links** — it never claims a message was sent.

---

## 8. Personalising

All content lives in `src/data/`. Edit these files — no component changes needed.

| File                   | Contents                                          |
| ---------------------- | ------------------------------------------------- |
| `data/profile.ts`      | Name, titles, location, hero copy, About, socials |
| `data/nav.ts`          | Navigation items                                  |
| `data/skills.ts`       | Skill categories                                  |
| `data/projects.ts`     | Projects, status, links                           |
| `data/aiLab.ts`        | AI Lab areas                                      |
| `data/education.ts`    | Education timeline                                |
| `data/achievements.ts` | Certifications and training                       |

### Three fields left intentionally empty

1. **Email** — set `profile.email` in [profile.ts](src/data/profile.ts) to reveal the address
   in the Contact and Footer sections.
2. **CV** — drop your file at `public/cv.pdf`, then set `cvUrl: "/cv.pdf"` in the same file.
   The Navbar swaps its "Download CV" button for "Get in Touch" until this is done.
3. **Credential links** — add `credentialUrl` to an entry in
   [achievements.ts](src/data/achievements.ts) to turn its footer into a real link.

### Project visuals

Each project renders a generated, category-tinted placeholder. To use your own artwork, put
the files in `public/` and set `preview` on the project — remember that on GitHub Pages the
path must include the base path, e.g. `preview: "/Testing/projects/jarvis.png"`.

### Branding

- Colors and fonts: [globals.css](src/app/globals.css) (`@theme` block)
- Site metadata / keywords: [site.ts](src/lib/site.ts)
- OG image: [opengraph-image.tsx](src/app/opengraph-image.tsx)
- Favicon: [icon.svg](src/app/icon.svg)

---

## 9. Performance & accessibility

- Each 3D scene is loaded with `next/dynamic` + `ssr: false`, so **three.js never enters the
  initial bundle** and the exported HTML contains no `<canvas>`.
- Quality tiers (`low` / `medium` / `high`) scale geometry counts and device-pixel-ratio caps
  based on viewport width; `prefers-reduced-motion` forces the lowest tier.
- Rendering pauses (`frameloop="never"`) when a canvas scrolls off-screen or the tab is hidden.
- If WebGL is unavailable, `SceneFallback` renders a CSS-only substitute — every section stays
  fully readable without 3D.
- Semantic landmarks, a skip-to-content link, keyboard-operable controls, visible focus rings,
  `aria-live` form feedback and reduced-motion support throughout.

---

## 10. Verification

```bash
npm run typecheck   # exit 0
npm run build       # exit 0, writes out/
```

Expected build output:

```
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /icon.svg
├ ○ /opengraph-image
├ ○ /robots.txt
└ ○ /sitemap.xml
```

To confirm the export is complete before pushing, check that every asset referenced by
`out/index.html` exists:

```bash
npm run build && npx --yes serve out
```
