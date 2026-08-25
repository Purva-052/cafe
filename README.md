# Jazean — café site

A single-page site for Jazean, a coffee house with rooms in Riyadh, AlUla and Jeddah.
React 19 + TypeScript + Vite, Tailwind v4 for the reset only, GSAP/ScrollTrigger for
motion and Lenis for scrolling.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint
```

## Design system

Everything lives in `src/index.css`, above the section blocks.

**Two type registers that never mix.** `t-sign` (Archivo, condensed, uppercase) names
things — headlines, dish names, cities. `t-voice` (Fraunces) is the café talking —
epigraphs, the qahwa section, the sign-off. `t-data` (Martian Mono) carries every
number and label, like the printed cards propped against the pastry case.

**Colour has two jobs.** `--cherry` is the one thing that must be noticed on a screen
(house-favourite marks, the extraction units, the scroll progress bar); `--brass`
belongs to the qahwa service and the Arabic names. Everything else is ground, light and
photography. `--cherry-ink` is a lighter cut of the same red used wherever the mark
appears as small text, because the mark colour does not clear AA at 8px.

**Ground.** Sections declare `data-ground="ember|warm|mid|light"` and the semantic
tokens (`--bg`, `--fg`, `--hairline`, …) re-point underneath them. `light` inverts the
whole page for the qahwa section — the only inversion on the site.

**No pills, cards, rounded corners or drop shadows.** Structure is hairlines and a
twelve-column grid (`.shell`, `.grid12`, `.column-rules`), so photography is the only
soft thing on the page.

## Motion

`useSiteMotion` runs one pass for the document and owns three primitives:

| Primitive | What it does | Why |
| --- | --- | --- |
| `[data-wipe]` | clip wipe + counter-scale on the image inside | photographs open like a print being pulled, never a fade |
| `[data-mask]` + `.mask-line` | headline lines rise out of their own mask | one line at a time reads as deliberate |
| `[data-count]` | numbers count up | they are measurements |

Body copy is deliberately excluded — it is there to be read on arrival. Everything is
disabled under `prefers-reduced-motion`, and the two pinned/horizontal behaviours fall
back to plain layouts rather than becoming unreachable.

## The two interactions worth having

**The menu picture answers what you point at** (`sections/Menu.tsx`). One sticky panel
shows the category you picked, or the single line you happen to be hovering. Browsing
the menu shows you the food instead of describing it. On touch the panel is the
category photograph and each row opens in place.

**Worth the trip moves sideways** (`sections/Kitchen.tsx`). Four things people come back
for, pinned and scrubbed horizontally. Each panel arrives the way a plate does: the
photograph crops open, then the name, then what is in it, then the price. The reveal is
driven by `IntersectionObserver` on real on-screen position, so it behaves identically
in the vertical mobile stack. Below 1024px, and under reduced motion, the horizontal
layout is not applied at all.

## Structure

```
src/
  components/
    navigation/TopBar.tsx     wordmark, menu link, full-screen index, scroll progress
    sections/                 Hero Room Menu Kitchen Coffee Qahwa Visit Ending
    ui/                       Plate (srcset photography), Bits, Gate, Reserve
  data/
    menuData.ts               the menu, with a specimen plate per item
    locationData.ts           the three rooms
    site.ts                   house coffees, extraction figures, category art
  hooks/                      useReady useSmoothScroll useSiteMotion useGround useMediaQuery
  lib/motion.ts               gsap + ScrollTrigger registration, reduced-motion helpers
```

## Images

Source art is square. `public/images/` holds `-512.jpg` and `-1024.jpg` derivatives and
`<Plate>` emits both in a `srcset` with per-section `sizes`; everything below the fold is
`loading="lazy"`. To add an image, drop a square source in and generate the two sizes:

```bash
convert src.jpg -strip -interlace Plane -sampling-factor 4:2:0 -quality 80 -resize 1024x1024 name-1024.jpg
convert src.jpg -strip -interlace Plane -sampling-factor 4:2:0 -quality 76 -resize 512x512  name-512.jpg
```

## Accessibility

One `h1`, headings in order, every image carries `alt`, every control has a name.
Focus is visible throughout, the index sheet and booking sheet trap focus and close on
Escape, touch targets are at least 44px, and all text clears WCAG AA against its ground
in both the dark and light registers.

## Content

Everything on the page comes from the café's own material — its menu, its coffees, its
rooms and its opening hours. Nothing about its history, awards or provenance is invented.
Placeholder-free: to change what is on the menu, edit `src/data/menuData.ts`.
