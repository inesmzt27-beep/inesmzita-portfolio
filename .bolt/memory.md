# Project memory

## Product intent & audience

- Personal portfolio for a Business Computing student (Ines Mzita), framed as a "personal creative universe" blending editorial magazine design with an explicit digital/IT identity — visitors should immediately read "creative tech student."
- Audience: recruiters, peers, creative/tech communities; bilingual EN/FR.
- Deployment goal: GitHub Pages so she can share a live link with her professor; professor-facing visibility makes Languages/profile prominence relevant.
- Direction: iterative refinement of the existing site only — never rebuild from scratch; preserve content, placeholders, and the Home section.

## Brand personality & voice

- Sophisticated, artistic, warm; editorial-magazine tone fused with modern digital identity.
- Signature element: cinematic film strip of illustrated keywords (Technology, Innovation, Creativity, Digital World, Design, Ideas, Discovery, Future), original SVG art, dark filmstrip with perforations, seamless loop, hover pause/lift/tilt; keywords translate with language switcher.

## Visual design & UX direction

- Palette (fixed): #F7EEE9, #EADBE8, #D6BED8, #B995B8, #DFB6B2, #854F6C, #522B5B, #2B124C — balanced light/dark, never too pale or too dark.
- Typography: Fraunces (serif display headings) + Outfit (sans body); oversized type, asymmetrical editorial layouts; original SVG/CSS decoration only — no stock imagery, no emoji, no generic IT-company look, no icon overload, no purple outside the palette.
- Page scrolls naturally; only the nav is sticky. Decorative backdrops live inside sections and scroll with them.
- **Home is frozen by user request**: hero layout, typography, circular decorations, spinning dashed ring, floating badge, and film strip must not be redesigned.
- Post-Home sections each have a distinct decorative identity (About arch + tilted browser card, Journey circuit timeline, Skills interface panels, Projects browser-window galleries, Contact converging traces).
- Interactions: EN/FR switcher, light/dark mode (light default), smooth scroll, IntersectionObserver `.reveal` animations, `prefers-reduced-motion` respected, responsive mobile menu.
- Centralized bilingual content file (`src/i18n/translations.ts`).

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind; `@/` path alias; lucide-react only for icons (per `.bolt/prompt` global instructions).
- Scrolling bug precedent: screen-pinned background layers break scroll — decorations must be in-flow, section-scoped.
- Home preservation is a hard constraint; strict "only the requested changes" scoping is the user's standing style — never touch unrelated sections, text, colors, animations, or functionality.
- Real email (inesmzt@gmail.com) and LinkedIn (linkedin.com/in/ines-mzita-ebusiness) in Contact. Exclusions: no downloadable CV, no GitHub links, no invented personal info/projects/results, no fake screenshots.
- Profile photo: user's local original in Home frame — face/hair/clothing must never be altered, regenerated, or distorted; only background/lighting/tone harmonized to palette. Recent request: photo noticeably larger with background adapted to blend; don't ask user to re-upload.
- Nav name now full "Ines Mzita", slightly larger, top-left preserved, responsive on desktop/mobile.
- About heading changed to "Between Creativity & Technology" (same typography/placement) — do not revert to "Curious by nature, creative by choice."
- Languages section kept exactly (content/levels/layout) but with subtle prominence boost (contrast/spacing/emphasis) — visibility without redesign is the accepted pattern.
- Project galleries: BiblioNova = bib1–bib5 in order (no video); InfoLab = infolab1–infolab4. Each file only in its own project; no placeholders/broken-image slots; preserve aspect and quality. Data in `src/data/projects.ts`.
- Section vertical spacing deliberately reduced; deep plum #522B5B and #2B124C contrast-boosted across backgrounds/cards/text.
- Build precedents: quote `spin-slow` keyframe name in tailwind.config (PostCSS parse error on dashed names); two pre-existing unused-import lint errors intentionally left untouched (out of scope).
- GitHub Pages prep (no deployment done — user publishes): relative asset paths (`base` for repo subpath so assets/routes work), deployment config + GitHub Actions workflow added, no `.env`/secrets in repo, verified build output includes all local images.
- A project summary exists at `PORTFOLIO_SUMMARY.md` for duplication.

## Open questions & assumptions

- French copy beyond the film strip may need user-provided translations (proofreading pass pending).
- Exact GitHub repo name/user for the Pages `base` path assumed configured at build time — may need confirming if assets 404 after first deploy.
- Assumed single-page scroll layout with section anchors for nav.