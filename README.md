# Forge10 website

Hire on real work, not resumes. **AI work-trials for Indian startups.**

The marketing site for Forge10. Next.js (App Router, static export) + TypeScript + Tailwind CSS v4 + Motion, with
Lenis for smooth scrolling. Builds to a fully static site in `out/`, served by the Cloudflare Worker
`forge10-website`.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000, hot reload while you edit
npm run build      # static export into ./out
npm start          # serve ./out locally to check the production build
```

## Edit the content

All copy and every editable value live in **`src/content.ts`**. Change it, save, and the page updates.

| Field | What it controls |
|---|---|
| `siteUrl` | The live URL, no trailing slash. Used for the canonical link, share previews, `robots.txt` and `sitemap.xml`. |
| `contactEmail` | Every email link (`forge10hq@gmail.com`). The site stays anonymous: no personal names, emails or profiles. |
| `links.demo` | Where every "See the demo" button goes (now `#demo`, the animated demo shortlist on the page). |
| `links.linkedin` | The company LinkedIn page. |
| `meta` | Page title and description (search results and share previews). |
| `hero`, `problem`, `how`, `scoring`, `audience`, `pilot`, `footer` | The copy for each scene, in page order. |
| `marquee` | The keywords in the scrolling strip. |
| `demoShortlist` | The animated shortlist mock. Fictional data copied from the demo role in the app; always shown with a "demo · fictional candidates" label. |

**Honesty rule:** no invented customers, logos, testimonials, traction numbers or "trusted by" lines.

**Social preview image:** `public/og-image.png` (1200×630). Its source is `design/og-image.html`: edit it, render it
at 1200×630 and screenshot it to regenerate. `public/favicon-32.png` and `public/apple-touch-icon.png` are renders of
`public/favicon.svg`.

## How the page is built

| Scene | Component | Motion |
|---|---|---|
| Header | `Header.tsx` | Fixed, shrinks after 40px, ember scroll-progress bar |
| Hero (dark) | `Hero.tsx` | CSS word rise on first paint, anvil with canvas sparks (`fx/SparkField.tsx`), parallax, magnetic CTAs |
| Keyword strip | `Marquee.tsx` | CSS marquee |
| 01 The problem (light) | `Problem.tsx` | Statement lights up word by word on scroll (`fx/ScrollWords.tsx`), big counters scale in |
| 02 How it works (dark) | `HowItWorks.tsx`, `Mocks.tsx`, `ShortlistShowcase.tsx` | Desktop: pinned scroll story, steps light up, line draws, product mocks swap. Phones: vertical timeline. Ends with the animated top-10 shortlist |
| 03 The scoring (light) | `Scoring.tsx` | Weights count up, bars grow |
| 04 Who it is for (dark) | `Audience.tsx` | Clip-path scene reveal, staggered cards |
| 05 Free pilot (light) | `Pilot.tsx` | Counters, magnetic CTAs |
| Footer (dark) | `Footer.tsx` | Wordmark letters rise, hot "10" with sparks |

Site-wide: Lenis smooth scrolling (`fx/SmoothScroll.tsx`) and a custom cursor on desktop (`fx/Cursor.tsx`).
With `prefers-reduced-motion: reduce`, smooth scrolling, the cursor, sparks, marquee, counters, parallax and
word reveals are all off and everything shows in its final state.

## Deploy on Cloudflare Workers

The site deploys as a static-assets-only Worker (no server code). `wrangler.jsonc` names the Worker
**`forge10-website`** (it must match the live Worker) and serves `./out`. Unknown URLs get `out/404.html`.
`public/_headers` adds security headers and long caching for hashed assets.

```bash
npm run build
npx wrangler login     # first time only, opens the browser
npx wrangler deploy --dry-run   # optional: checks the config and lists files without uploading
npx wrangler deploy
```

The site goes live at `https://forge10-website.forge10hq.workers.dev`.

If the Worker is connected to GitHub (Workers Builds), pushing to `master` deploys instead. Check the Worker's
**Settings → Builds** in the Cloudflare dashboard before pushing.

### Add a custom domain later

1. Add the domain to Cloudflare and switch its nameservers at your registrar. Wait until it shows **Active**.
2. Open the `forge10-website` Worker → **Settings → Domains & Routes → Add → Custom domain**.
3. Set `siteUrl` in `src/content.ts` to the new domain and redeploy, so canonical links, share previews and the
   sitemap use it.

## Search engines

The site is indexable: `robots: index, follow`, a canonical URL, Open Graph and Twitter tags, `robots.txt` and
`sitemap.xml` (generated from `src/app/robots.ts` and `src/app/sitemap.ts`), and Organization structured data.
