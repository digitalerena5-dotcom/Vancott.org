# CLAUDE.md — VANCOTT website (always-on rules)

You are building a premium ($30k-tier) marketing site for **VANCOTT**, a Pakistani outdoor-advertising company (since 2001) that expanded into digital signage / LED (SMD) screens. Full brief is in `VANCOTT_MASTER_BUILD_SPEC.md` — read it before each phase. This file is the rulebook; never break it.

## How we work
- Build **one phase at a time** (spec §15). Never run ahead. Finish, show me, wait for "go".
- Prefer the smallest change that meets the spec. Don't refactor unasked.
- When a fact isn't in the spec, write a `[CONFIRM WITH CLIENT]` code comment. NEVER invent it.

## Stack
Next.js (App Router) + TypeScript + Tailwind + Framer Motion + GSAP ScrollTrigger + Lenis + Three.js (react-three-fiber). SSR/SSG for SEO — no pure client SPA. Self-host fonts. next/image, AVIF/WebP. Lucide icons only.

## Brand colors (CSS variables / Tailwind theme — use these exact hexes)
--void #03030A · --navy-deep #0B2A49 · --blue-700 #064C7C · --brand #2769B3 (primary) · --blue-400 #60A5C2 · --slate #34415D · --steel #5C687D · --royal #3553A4 · --white #FFFFFF
Site is **dark-first**. Brand gradient: `linear-gradient(135deg,#03030A,#0B2A49 35%,#064C7C 60%,#2769B3 80%,#3553A4 100%)` (animate slow where decorative, static under text).

## Typography
- **Font selection is governed by the `frontend-ui-ux` skill** (skill wins over any default font list — user decision). The skill BANS Inter, Roboto, Arial, system fonts, and Space Grotesk. Pick distinctive, self-hostable fonts that fit the chosen aesthetic direction.
- Display/headings: `"Celias","Sora","Poppins",system-ui,sans-serif` — Celias is PAID; self-host if files exist, else Sora (Google) is the live fallback (Space Grotesk removed). Display weight 500 (medium), UPPERCASE, tracking -0.01em.
- Body: a distinctive, readable body face per the skill (NOT Inter) — choose at build time, self-host, weights ~300/400/500, sentence case. `[CONFIRM WITH CLIENT]` the exact body font.
- **HARD RULE (heading sizing):** every display heading uses `clamp(min,vw,REAL-MAX)` + `max-width` in `ch` + `line-height:0.95–1.05` + `text-wrap:balance`. Headings must NEVER scale unbounded on wide/landscape screens. e.g. `clamp(2.5rem,6vw,5.5rem); max-width:16ch; line-height:1; text-wrap:balance;`

## Motion law (non-negotiable for 60fps)
- Animate ONLY `transform` and `opacity`. Never animate width/height/top/left/box-shadow on scroll.
- IntersectionObserver + rAF; defer Three.js/GSAP so they don't block first paint.
- Entrances ease `cubic-bezier(.23,1,.32,1)`, hovers spring, stagger children 60–90ms, reveals <800ms.
- Always honor `prefers-reduced-motion` (collapse to fade/instant).
- Buttons "emit light" on hover: blue glow `0 0 32px rgba(39,105,179,.5)` + gradient fill slides in.

## Visuals (procedural-first for now)
Photos come LATER. Build everything procedural/animated: hero Three.js field, product LED-macro canvas renders, COB surface, line-art LED-grid motifs, SVG coverage map. **Projects section must be data-driven**: each project is an object `{title,city,product,pitch,size,image}` where `image` is a procedural render component now, swappable to a real photo path later — without touching layout. Every product/project card gets a DISTINCT visual. AI art only for abstract backgrounds, never fake photos of real client sites.

## Content guardrails (do not break)
- Use ONLY real facts from spec §5: real clients, real projects, the 5 evidenced cities (Lahore, Karachi, Islamabad, Hyderabad, Sialkot), real contact.
- No invented stats, awards, testimonials, or counts. Product specs are "typical" until confirmed.
- Never show a client logo without noting permission is required.
- Real contact: CEO **CH Waseem Manzoor**, phone **0321-9458888** (WhatsApp `https://wa.me/923219458888`), email **Vancott2@gmail.com**, Head Office **32-A Model Town, Lahore**, Gulberg Office **House #5, Lane 13, Rehman Park, Gurumangat Road, Gulberg 2, Lahore**.
- Founding: 2001 (outdoor advertising) → digital-signage firm registered 2014. Don't state a single year that contradicts either.

## SEO (every page)
Unique title (≤60c, keyword-led) + meta desc (≤155c) + one H1. Semantic headings, keyword in first 100 words, alt text on all visuals, internal links (products↔cities↔projects↔blog), clean slugs. JSON-LD: Organization, LocalBusiness, Product, FAQPage, BreadcrumbList, Article. sitemap.xml + robots.txt + OG/Twitter cards. Target Pakistan SMD/LED terms per spec §11.

## Performance
LCP <2.5s on 4G, CLS <0.1, 60fps on mid-range Android. Preload woff2, font-display:swap. Lazy-load below fold. Code-split 3D.
