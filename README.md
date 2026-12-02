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
| `siteUrl` | Your live URL, e.g. `'https://forge10.in'`. Used for social share previews. Leave `''` on Vercel and it uses the Vercel URL. |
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

## Deploy free on Vercel

1. Push this folder to a GitHub repository (GitHub Desktop works, or `git remote add origin … && git push -u origin main`).
2. Go to <https://vercel.com>, sign up with GitHub (the Hobby plan is free).
3. Click **Add New… → Project**, pick the repository and click **Import**.
4. Vercel detects Next.js. Leave every setting as it is and click **Deploy**.
5. After about a minute you get a live URL like `forge10.vercel.app`. Every push to `main` redeploys automatically.

### Add a custom domain later

1. Buy a domain (Namecheap, GoDaddy, Cloudflare, Hostinger…).
2. In Vercel: your project → **Settings → Domains** → enter `yourdomain.com` → **Add**. Accept the suggestion to also add `www.yourdomain.com`.
3. Vercel shows the DNS records to create. At your domain registrar's DNS settings, add them, usually:
   - an **A** record for `@` pointing to `76.76.21.21`
   - a **CNAME** record for `www` pointing to `cname.vercel-dns.com`
   (Use the exact values Vercel shows you; they can change.)
4. Wait a few minutes (sometimes up to a few hours) until Vercel shows **Valid Configuration**. HTTPS is set up automatically.
5. Set `siteUrl` in `src/content.ts` to `https://yourdomain.com` and push, so share previews use your domain.

### Netlify instead

New site → Import from Git → build command `npm run build`, publish directory `out`.
