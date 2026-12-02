# Build the Forge10 website: same design, fully animated

You are building the production website for **Forge10**, a hiring-hackathon platform for Indian startups and student builders. Tagline: "Where talent is forged." Kicker: "resume nahi, kaam bolta hai."

The design is **final and approved**. It is in `design-reference.dc.html` in this folder. Your job is to rebuild it as a real, fast, animated website **without changing the look**: same layout, same copy, same colours, same fonts, same borders and shadows. You add motion and interactivity on top. Do not redesign, "improve" the palette, round the corners more, or swap fonts.

## 1. Read the reference first

`design-reference.dc.html` is written in a small template format. Read it like this:

- Everything inside `<x-dc> … </x-dc>` is the page markup. All styling is inline `style="…"`. Copy the values exactly.
- `{{accent}}` = `#FF5B1F` everywhere.
- `<sc-if value="{{isB}}">` = shown when the hero toggle is on "I'm a builder"; `{{isS}}` = on "I'm hiring". Default is builder.
- `<sc-for list="{{faqs}}" as="f">` = the FAQ list; the questions and answers are in the `<script>` block at the bottom.
- `{{tabBBg}}`, `{{tabBFg}}` etc. are the toggle's active/inactive colours (active = `#16120F` bg with `#F4EFE6` text; inactive = `#FFFDF8` bg with `#16120F` text).
- The `<helmet>` block holds the Google Fonts link and a mobile rule for the ticket stub.

Before writing code, list every section you found (there are: nav, hero, ticker, 01 How it works, 02 Old way vs Forge, 03 For builders, 04 For startups, 05 Season 01, 06 FAQ, 07 Join + founder badge, footer) and confirm the plan in 5–10 lines. Then build.

## 2. Stack

- **Next.js (latest, App Router) + TypeScript**
- **Tailwind CSS** (put the design tokens below in the theme so classes stay readable)
- **Motion** (`motion` package, the successor to Framer Motion) for animations
- Fonts through `next/font/google`: **Bricolage Grotesque** (variable, `opsz` axis, `font-optical-sizing: auto`; headings and all body/UI text), **JetBrains Mono** (500, 700; labels, chips, ledger), **Space Grotesk** (700; the FORGE10 wordmark only)
- No UI kits, no three.js, no heavy libraries. Static export must work (`output: 'export'`) so it can go on Vercel or Netlify for free.

## 3. Design tokens (copy exactly)

| Token | Value |
|---|---|
| paper (page bg) | `#F4EFE6` |
| paper-2 (alt sections) | `#EBE4D8` |
| card | `#FFFDF8` |
| ink (text, borders) | `#16120F` |
| body text | `#3F3833` |
| muted text | `#5B534C` |
| grid lines | `#E4DCCE`, 1px, every 32px (hero background) |
| hairline | `#D9D0C2` |
| dashed placeholder border | `#A39A8F` |
| accent / ember | `#FF5B1F` |
| border | `2px solid #16120F` |
| radius | 4px chips, 6px buttons, 8px cards, 10px badge cards |
| hard shadows | `3px 3px 0`, `4px 4px 0`, `5px 5px 0`, `8px 8px 0` in ink (some cards use an ember shadow, as in the reference) |
| highlighter | `linear-gradient(transparent 56%, #FF5B1F 56%)` behind key words |

Rule: ember is only ever a **fill** (buttons, chips, highlighter, shadows, the "10"). Never use ember as small text on paper; it fails contrast.

### The logo (anvil mark), use this exact SVG

```html
<svg viewBox="0 0 120 120" aria-hidden="true">
  <path d="M30 50 H106 V64 H90 C84 64 80 68 80 74 V82 H92 V96 H28 V82 H40 V74 C40 68 36 64 30 64 C21 64 13 60 6 57 C13 53 21 50 30 50 Z" fill="#16120F"/>
  <rect x="52" y="43" width="32" height="7" rx="3.5" fill="#FF5B1F"/>
  <g stroke="#FF5B1F" stroke-width="6" stroke-linecap="round">
    <line x1="68" y1="33" x2="68" y2="13"/><line x1="55" y1="35" x2="45" y2="21"/><line x1="81" y1="35" x2="91" y2="21"/>
  </g>
</svg>
```

Wordmark: "FORGE" + "10" in Space Grotesk 700, letter-spacing −0.04em; in the nav the "10" sits on an ember block. Also generate `favicon.svg` and an `og-image` from this mark.

## 4. Animations, section by section

The feel: **a workshop, not a SaaS template.** Motion should feel physical: things get stamped, pressed, struck, sparked. Use springs, short durations (150–600ms), and animate only `transform` and `opacity` (plus `background-size` for the highlighter and `stroke-dashoffset` for SVG lines).

**Global**
- Neo-brutalist buttons: on hover the button moves `translate(-2px,-2px)` and the shadow grows by 2px; on press it moves into its shadow (`translate(5px,5px)`, shadow 0). Same "lift" on all bordered cards on hover.
- Primary CTAs (`Join as a builder`, `Book a call`, `Join the Discord`) throw a small burst of 8–12 ember sparks from the click point (tiny divs or a small canvas, removed after 600ms).
- Sections reveal on scroll once (fade + 16px rise, children staggered 60ms). Use one shared `<Reveal>` component.
- Nav: sticky. After scrolling 40px, the nav shrinks its padding, keeps the paper bg and its 2px bottom border. Under 720px it becomes a menu button that opens a full-width bordered panel.

**Logo**: on page load the three sparks flicker in one by one (stroke-dashoffset draw, then a quick opacity flicker), and the glowing bar pulses once. Repeat subtly on logo hover.

**Hero**
- The "I'm a builder / I'm hiring" toggle has a sliding ink pill behind the active option (layout animation).
- Switching swaps the left copy with a quick crossfade + slide (AnimatePresence), and the card on the right **flips in 3D** (rotateY) between the Builder Pass and the Hiring Brief.
- Headline words rise in with a stagger on load; then the highlighter behind "Ship the work." / "already done the job." **draws left to right** (background-size 0% → 100%).
- The Builder Pass card drops in from above, overshoots and settles at its −2deg tilt (spring). On desktop it tilts toward the cursor (max ±6deg) and returns on mouse leave.
- Builder Pass STATUS field: "Forging" with three dots that cycle like a loader.
- The graph-paper background drifts slowly with scroll (parallax, very subtle).

**Ticker**: a true infinite marquee (duplicate the content, translate −50%, linear, ~30s). Pauses on hover. Stops under reduced motion.

**01 / How it works**
- Section labels like `01 / HOW IT WORKS` **type themselves** like a terminal when they enter view, with a blinking block cursor that disappears after 1.5s. Use this for every numbered label.
- A thin ember progress line runs down the left of the four rows and fills as you scroll through them (scroll-linked). Each time chip (DAY 0, DAY 1, WEEK 1–2, WEEK 3) fills ember when the line reaches it.

**02 / Old way vs Forge**: when in view, the strike-through lines on the left card **draw across** each item one after another (pseudo-element width 0 → 100%). Then the right card "stamps" in: scale 1.04 → 1 with its ember shadow sliding from 0 to 8px.

**03 / For builders**
- The four cards stagger in. The chips (₹0, REAL, SEEN, CREW) do a tiny stamp (scale 1.3 → 1) when their card appears.
- **How we judge**: the checklist types in line by line like terminal output. The four `[x]` lines get their x ticked one by one; the last two stay `[ ]` and get struck through.

**04 / For startups**: the ledger's dotted leaders draw in from left to right. "Resumes you read" **counts down from 500 to 0**, and "Builders pay ₹0" lands last with a stamp. Chips pop in with a stagger.

**05 / Season 01**: the ticket slides in. On hover the stub tears away slightly (stub rotates 2deg and shifts 6px right along the dashed line). The "HACKATHON #1" chip has a slow pulse.

**06 / FAQ**: smooth height animation on open/close; the `[+]` turns into `[–]`. Only one open at a time, first one open by default (as in the reference). Keyboard accessible, `aria-expanded` kept.

**07 / Join**: the founder badge swings in like a lanyard card (rotate from −8deg to 0 with a spring) and sways slightly on hover. The highlighter behind "forged" draws in.

**Footer**: the giant FORGE10 wordmark's letters slide up one by one when in view. The "10" glows like hot metal: a slow ember text-shadow pulse, plus a few sparks rising from it on hover.

**Reduced motion**: with `prefers-reduced-motion: reduce`, turn off the marquee, parallax, tilt, sparks, counters and typing. Show everything in its final state. Keep only instant state changes and simple fades.

## 5. Content in one file

Put every editable value in `src/content.ts` so the owner can change it without touching components:

```ts
export const site = {
  founder: { name: '[YOUR NAME]', oneLiner: '[ONE LINE ABOUT YOU]', photo: null as string | null },
  contactEmail: '[YOUR EMAIL]',
  pricing: { pilotHackathon: '[YOUR PRICE]', perHire: '[YOUR FEE]' },
  links: { discord: '#', whatsapp: '#', instagram: '#', linkedin: '#', x: '#' },
  city: '[CITY]',
  season: { number: '01', hackathon: { name: '[HACKATHON NAME]', startup: '[STARTUP NAME]', role: '[ROLE]', qualifierDate: '[DATE]', finalCity: '[CITY]', sponsor: '[SPONSOR]' } },
  sponsors: [] as { name: string; logo: string; url: string }[], // empty → show the 3 dashed "Your logo here" boxes
  faqs: [ /* the five Q&As from the reference */ ],
};
```

Keep all copy exactly as in the reference, including the placeholders. Do not invent stats, member counts, testimonials or partner logos.

## 6. Quality bar

- Responsive from 360px to 1440px+. Check 360, 390, 768, 1024, 1440. Under 720px the ticket stub moves below with a dashed top border (as in the reference), cards stack, and nothing overflows horizontally.
- Accessible: real `<button>`s and `<a>`s, visible focus rings (2px ink outline with 3px offset), the toggle exposes `aria-pressed`, icon SVGs `aria-hidden`, text contrast ≥ 4.5:1.
- Fast: Lighthouse ≥ 90 on Performance, Accessibility, Best Practices and SEO. No layout shift from fonts (use `next/font`). Animations at 60fps.
- SEO: title "Forge10: resume nahi, kaam bolta hai", a meta description, Open Graph and Twitter cards, `favicon.svg`.
- Smooth in-page scrolling for nav anchors, with an offset for the sticky nav.

## 7. How to work

1. Read the reference, list the sections, and confirm the plan (stack, file structure, animation list) in a short message. Then go.
2. Scaffold the project. Put tokens in the Tailwind theme and fonts in the layout.
3. Build static sections first so the page matches the reference **pixel for pixel** at 1440px. Compare section by section.
4. Then add motion, section by section, in the order above.
5. Run `npm run build` and fix every error and warning. Run the dev server and check the breakpoints listed above.
6. `git init` and make one commit per finished stage.
7. At the end, give me: how to run it locally, how to fill in `content.ts`, and step-by-step instructions to deploy free on Vercel (including adding a custom domain later).

If something in the reference is ambiguous, follow the reference's look and tell me what you decided. Don't ask me design questions; the design is final.
