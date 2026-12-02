# Forge10

Where talent is forged. *Resume nahi, kaam bolta hai.*

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Motion. Builds to a fully static site in `out/`.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000, hot reload while you edit
npm run build      # static export into ./out
npm start          # serve ./out locally to check the production build
```

## Edit the content

Every editable value is in **`src/content.ts`**. Change it, save, and the page updates.

| Field | What it controls |
|---|---|
| `siteUrl` | Your live URL, no trailing slash. Used for social share previews. Currently `'https://forge10.forge10hq.workers.dev'`; change it to the real domain once that's connected. |
| `founder.name`, `founder.oneLiner` | The founder badge in section 07. |
| `founder.photo` | Put a photo in `public/` (e.g. `public/founder.jpg`) and set `'/founder.jpg'`. `null` shows the placeholder. |
| `contactEmail` | Every "Book a call", "Become a sponsor" and footer EMAIL link (`mailto:`). |
| `pricing.pilotHackathon`, `pricing.perHire` | The ledger in section 04. |
| `links.*` | Discord, WhatsApp, Instagram, LinkedIn, X. Paste full URLs (`https://…`). |
| `city` | Footer: "Made with chai in …". |
| `season.hackathon.*` | The Season 01 ticket: name, startup, role, qualifier date, final city, prize sponsor. |
| `sponsors` | Empty shows three dashed "Your logo here" boxes. Add `{ name, logo: '/sponsors/acme.svg', url }` entries (logos go in `public/sponsors/`). |
| `faqs` | The FAQ questions and answers, in order. The first one starts open. |

Other copy (headlines, section text) lives in the matching component in `src/components/`.

**Social preview image:** `public/og-image.png` (1200×630). Its source is `design/og-image.html`: edit it, open it in Chrome at 1200×630 and take a screenshot to regenerate.

## Deploy on Cloudflare Workers

The site deploys as a static-assets-only Worker (no server code). `wrangler.jsonc` sets the Worker name (`forge10`) and serves the `./out` folder that `npm run build` produces. Unknown URLs get `out/404.html`.

### Automatic deploys from GitHub (Workers Builds)

1. Sign in to the [Cloudflare dashboard](https://dash.cloudflare.com) and go to **Workers & Pages → Create → Workers → Import a repository**.
2. Connect GitHub if asked, then pick `forge10hq/forge10-website`.
3. Use these build settings:
   - **Project / Worker name:** `forge10` (must match `name` in `wrangler.jsonc`)
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Production branch:** `master`
4. Click **Deploy**. The site goes live at `https://forge10.forge10hq.workers.dev`.
5. From then on, every push to `master` rebuilds and redeploys. Build logs are under the Worker → **Deployments**.

### Manual deploy (fallback)

Use this if Workers Builds is down or you want to ship from your machine:

```bash
npm run build
npx wrangler login     # first time only, opens the browser
npx wrangler deploy
```

`npx wrangler deploy --dry-run` checks the config and lists the files without uploading anything.

### Add a custom domain later

1. Add the domain to Cloudflare (**Add a domain** in the dashboard) and switch its nameservers at your registrar to the two Cloudflare gives you. Wait until it shows **Active**.
2. Open the `forge10` Worker → **Settings → Domains & Routes → Add → Custom domain**, enter `yourdomain.com` (and `www.yourdomain.com` if you want it). Cloudflare creates the DNS records and the HTTPS certificate.
3. Set `siteUrl` in `src/content.ts` to `https://yourdomain.com` and push, so share previews use your domain.

### Before launch

The site currently tells search engines not to index it (`robots: { index: false, follow: false }` in `src/app/layout.tsx`), because placeholders are still in. Remove that line once the real content is in, then push.
