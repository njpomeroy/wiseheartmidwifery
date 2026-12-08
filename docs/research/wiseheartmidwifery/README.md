# Wise Heart Midwifery clone brief

Source: https://www.wiseheartmidwifery.com/ (Squarespace 7.1, Fluid Engine layout).
Captured: 2026-12-08, with the ego-browser on the owner's computer.

## Scope

The home page and every page on the same site that the home page links to.
External links (Instagram, Facebook, squarespace.com) stay external.

| Source URL | Local route | Page file |
| --- | --- | --- |
| `/` | `/` | `src/app/page.tsx` |
| `/about` | `/about` | `src/app/about/page.tsx` |
| `/services` | `/services` | `src/app/services/page.tsx` |
| `/contact` | `/contact` | `src/app/contact/page.tsx` |
| `/cart` | not cloned | Squarespace store cart. Not linked in the visible page. |

Shared parts: `src/components/sites/wiseheartmidwifery/` (header, footer, grid, accordion, form, CTA banner, icons, `site.css`).

## Design facts (measured)

- Background `#7B949C`. Text `#182241`. Headings `#213C4E`. Buttons and links `#536C7C`.
- Fonts: Marcellus 400 (headings, site title) and PT Serif 400 / 400 italic (body). Files are the Squarespace CDN `latin.woff2` files, in `public/sites/wiseheartmidwifery/fonts/`.
- Heading sizes: `1rem + N*vw` from 768px, capped at 1400px wide (h1 N=3.6, h2 2.16, h3 1.44, h4 0.72). Below 768px the same N uses `vmax`.
- Small text (`sqsrte-small`): `min(14.4px, 1rem - 0.12vw)` on desktop, `1rem - 0.12vmax` on mobile.
- Site max width 1400px. Gutter 4vw (desktop), 6vw (mobile).
- Fluid Engine grid: 24 columns from 768px, 8 columns below. Desktop row minimum = 2.15% of `min(1400px, 92vw)`. Mobile row minimum = 24px. Grid areas per block are in `fe-layout.json` and copied into the page files.
- Header: absolute (not sticky). Height `59.5px + 4.2vw` (desktop), `37px + 12vw` (mobile). Background `rgba(83,108,124,.41)` with a `0 12px 12px #182241` shadow at 15% opacity. Burger menu below 800px.
- Section paddings mix `vw` and `vmax` (see `sections.json`). For example, the footer uses 3.3vmax top and bottom with `min-height: 33vh`.

## Assets

| Source (images.squarespace-cdn.com/content/v1/678c1f0b18bb2553337496b3/…) | Local (`public/sites/wiseheartmidwifery/images/`) |
| --- | --- |
| `5dd3fe2a…/Drawing+1+gray-2+logo-crop.jpg` | `hero-logo-drawing.webp` |
| `f6c23da4…/Labor+support-homebirth` | `home-pregnancy-birth.webp` |
| `314d31da…/Prenatal+care` | `home-prenatal.webp` |
| `25267f65…/Labor` | `home-labor.webp` |
| `771f9a70…/Newborn+exam+at+home` | `newborn-exam.webp` (also used on Services) |
| `dde3242b…/Labor+support` | `about-labor-support.webp` |
| `c0e8ed6d…/mountains.jpg` | `mountains.webp` |
| `64e77a0e…/auscultation` | `services-auscultation.webp` |
| `d74bb968…/herbal+tincture` | `services-herbal-tincture.webp` |
| `90ea451f…/cutting+umbilical+cord` | `services-cutting-cord.webp` |
| `2e5b4275…/homeopathics` | `services-homeopathics.webp` |
| `be38804e…/prenatal+education` | `services-prenatal-education.webp` |
| `b9b0ac3e…/red+raspberry+leaf` | `services-red-raspberry-leaf.webp` |
| `6764eb74…/dried+herbs` | `services-dried-herbs.webp` |
| `e085a05b…/weighing+baby` | `services-weighing-baby.webp` |
| `aef77294…/WHM+logo+white+transp.png` | `logo-white.webp` |
| `a74694ff…/favicon.ico` | `public/favicon.webp` |

The CDN returned WebP for every URL, so the files use the `.webp` extension.
Social icons are the paths from `/universal/svg/social-accounts.svg`, in `icons.tsx`.

## Interactions

- Header nav: underline on hover and on the current page.
- Mobile menu (below 800px): burger turns into an X, full-screen menu with three links and a "Book a Consultation" button.
- Home cards: one-item accordion each. The plus turns into a minus.
- Source pages fade content in on scroll (Squarespace animation). The clone shows content at once.

## Evidence files

- `screens/*-desktop-NN.jpg` (1440x900) and `screens/*-mobile-NN.jpg` (390x844): source, one viewport per scroll step.
- `screens/local-state-*.jpg`: clone with the accordion open and the mobile menu open.
- `../../design-references/wiseheartmidwifery/compare-*.jpg`: source (left) and clone (right) side by side.
- `extract.json`, `geometry.json`, `sections.json`: computed styles and positions.
- `fe-*.css`, `fe-layout.json`: the source Fluid Engine CSS and the parsed grid areas.
