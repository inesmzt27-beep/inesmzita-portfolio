# Project memory

## Product intent & audience

- Personal portfolio for a Business Computing student (Ines Mzita), framed as a "personal creative universe" blending editorial magazine design with an explicit digital/IT identity — visitors should immediately read "creative tech student."
- Audience: recruiters, peers, creative/tech communities; bilingual EN/FR.
- Direction: iterative refinement of the existing site only — never rebuild from scratch; preserve content, placeholders, and the Home section.

## Brand personality & voice

- Sophisticated, artistic, warm; editorial-magazine tone fused with modern digital identity.
- Signature element: cinematic film strip of illustrated keywords (Technology, Innovation, Creativity, Digital World, Design, Ideas, Discovery, Future), original SVG art, dark filmstrip with perforations, seamless loop, hover pause/lift/tilt; keywords translate with language switcher.

## Visual design & UX direction

- Palette (fixed): #F7EEE9, #EADBE8, #D6BED8, #B995B8, #DFB6B2, #854F6C, #522B5B, #2B124C — balanced light/dark, never too pale or too dark.
- Typography: Fraunces (serif display headings) + Outfit (sans body); oversized type, asymmetrical editorial layouts; original SVG/CSS decoration only — no stock imagery, no emoji, no generic IT-company look, no icon overload, no purple outside the palette.
- **Page scrolls naturally** — no fixed background layers or `background-attachment: fixed`; only the nav is sticky. Decorative backdrops live inside sections and scroll with them.
- **Home is frozen by user request**: hero layout ("A creative mind in a digital world."), typography, circular decorations, spinning dashed ring, floating badge, and film strip must not be redesigned. Photo frame now contains the user's profile photo.
- Post-Home sections each have a distinct decorative identity (About arch + tilted browser card, Journey circuit timeline, Skills interface panels, Projects browser-window galleries, Contact converging traces).
- Interactions: EN/FR switcher, light/dark mode (light default), smooth scroll, IntersectionObserver `.reveal` animations, `prefers-reduced-motion` respected, responsive mobile menu.
- Centralized bilingual content file (`src/i18n/translations.ts`).

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind; `@/` path alias; lucide-react only for icons (per `.bolt/prompt` global instructions).
- Scrolling bug precedent: screen-pinned background layers break scroll — decorations must be in-flow, section-scoped.
- Home preservation is a hard constraint.
- Name fixed to "Ines Mzita"; real email (inesmzt@gmail.com) and LinkedIn (linkedin.com/in/ines-mzita-ebusiness) in Contact. Exclusions: no downloadable CV, no GitHub links, no invented personal info/projects/results, no fake screenshots.
- Profile photo: user's uploaded original integrated into Home frame — face/hair untouched; only background/lighting/tone/clothing color harmonized to the palette; keep natural, not artificially edited.
- Project galleries: BiblioNova = bib1–bib5 in order (no video); InfoLab = infolab1–infolab4. Each file only in its own project; no image-count limit; no empty placeholders/broken-image slots; responsive, preserve aspect and quality. Data in `src/data/projects.ts`.
- Vertical spacing between sections deliberately reduced (slightly, not fully) for a more compact, continuous scroll — keep readability breathing room.
- Contrast boost applied: deep plum #522B5B and deep purple #2B124C made more visible across backgrounds/cards/text/decor; palette preserved, elegant, not fully dark.
- Build fix precedent: quote `spin-slow` keyframe name in tailwind.config (PostCSS parse error on dashed keyframe names).
- A project summary exists at `PORTFOLIO_SUMMARY.md` for duplication.

## Open questions & assumptions

- French copy beyond the film strip may need user-provided translations (proofreading pass pending).
- Assumed single-page scroll layout with section anchors for nav.