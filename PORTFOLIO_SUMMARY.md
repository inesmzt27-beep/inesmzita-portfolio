# Portfolio Summary — Ines Mzita
## Personal portfolio, "Creative mind, digital world."

## Project overview
- Single-page portfolio for Ines Mzita, Business Computing student.
- Concept: editorial magazine design fused with a digital/IT identity — a personal creative universe, not a generic template.
- Stack: Vite + React + TypeScript + Tailwind CSS; lucide-react for icons only.
- Content lives in one file (src/i18n/translations.ts) — bilingual EN/FR.

## Identity & contact (real, do not invent more)
- Name: Ines Mzita
- Email: inesmzt@gmail.com
- LinkedIn: https://www.linkedin.com/in/ines-mzita-ebusiness
- No CV download, no GitHub links, no invented projects/results/media.

## Color palette (fixed)
#F7EEE9 warm cream · #EADBE8 soft lavender · #D6BED8 medium mauve · #B995B8 dusty mauve · #DFB6B2 dusty blush · #854F6C muted plum · #522B5B deep mauve · #2B124C deep purple.
Fonts: Fraunces (serif display) + Outfit (sans body). Light mode default, dark mode supported.

## Structure (top to bottom)
1. Fixed nav: logo, section links, EN/FR switcher, dark/light toggle, mobile menu.
2. Hero (FROZEN — user loves it): headline "A creative mind in a digital world.", role badge, intro, CTA buttons, abstract circular SVG composition with spinning dashed ring and floating name badge. Do not redesign.
3. Cinematic film strip (signature element): dark filmstrip with perforations, seamless marquee loop, pause on hover, 8 keywords each with original SVG illustration (chip, bulb, shapes, nodes, pencil, grid, magnifier, orbit). Keywords translate EN/FR. Do not redesign.
4. About: arch backdrop, tilted browser-window card (chrome dots, abstract profile, text lines, bar chart), code fragment <creativity mode="curious" />, pixel grid, circuit trace, facts grid.
5. Journey: circuit-style timeline — square chip markers with pin lines, dashed signal spine, side traces, pixel-rain accent, connector lines into each card, alternating layout.
6. Skills: interface panels with browser-style header bars (dots + address field), numbered labels, mini sparklines; corner decorations: dark terminal ($ passion --build) and connected-nodes web. Groups: Programming & Web Dev; Databases & Data; Digital Technologies & Creative Tools; Soft Skills.
7. Projects: media galleries framed as browser windows over a faint blueprint grid; large placeholders reserved for real screenshots (none provided yet); lightbox, video modal (MP4/YouTube, never autoplay); alternating layouts. Data in src/data/projects.ts.
8. Contact: converging dashed traces with square nodes flowing toward email + LinkedIn buttons, signature trace.

## Key technical decisions
- Scrolling: page scrolls naturally. NO fixed background layers. Only the nav is fixed. Decorations are section-scoped or in an absolute (not fixed) backdrop layer (src/components/Blobs.tsx).
- Scroll-in animations via IntersectionObserver hook (src/hooks/useReveal.ts) with .reveal / .is-visible CSS and per-element --reveal-delay.
- prefers-reduced-motion respected: marquee, floats, spins and reveals disabled.
- Tailwind keyframe names with dashes must be quoted in tailwind.config.js (e.g. 'spin-slow') or the build fails.
- Build check: npm run build — currently passing.

## Open items
- Replace project placeholders (titles, descriptions, screenshots, videos) with real content — user will supply media.
- French copy beyond the film strip was drafted; user may want to review/adjust wording.

## Restrictions
- Never rebuild Home or the film strip.
- No excessive circles/blobs after Home; each section keeps its own decorative identity.
- No purple/indigo outside the fixed palette, no emoji, no generic IT look, no icon overload.
