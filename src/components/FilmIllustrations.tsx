import type { JSX } from 'react';

// Original abstract SVG illustrations, one per film-strip keyword.
// All share the same palette and 120x120 viewBox so they read as one family.

const P = {
  plum: '#854F6C',
  grape: '#522B5B',
  ink: '#2B124C',
  blush: '#DFB6B2',
  mauve: '#D6BED8',
  dusty: '#B995B8',
  cream: '#F7EEE9',
};

export function ChipIllustration() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <rect x="34" y="34" width="52" height="52" rx="10" fill={P.blush} opacity="0.55" />
      <rect x="44" y="44" width="32" height="32" rx="7" fill={P.plum} />
      <circle cx="60" cy="60" r="6" fill={P.cream} />
      {[
        [60, 24, 60, 36], [46, 30, 48, 40], [74, 30, 72, 40],
        [60, 84, 60, 96], [46, 90, 48, 80], [74, 90, 72, 80],
        [24, 60, 36, 60], [30, 46, 40, 48], [30, 74, 40, 72],
        [96, 60, 84, 60], [90, 46, 80, 48], [90, 74, 80, 72],
      ].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={P.grape} strokeWidth="2.4" strokeLinecap="round" />
      ))}
      {[[60, 24], [60, 96], [24, 60], [96, 60]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3.4" fill={P.blush} stroke={P.grape} strokeWidth="1.6" />
      ))}
    </svg>
  );
}

export function BulbIllustration() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <circle cx="60" cy="52" r="26" fill={P.mauve} opacity="0.45" />
      <path d="M60 30a22 22 0 0 1 13 39.6c-2.4 1.8-3.6 4-3.9 6.9h-18.2c-.3-2.9-1.5-5.1-3.9-6.9A22 22 0 0 1 60 30Z" fill={P.blush} stroke={P.plum} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M51 80h18M53 87h14" stroke={P.plum} strokeWidth="3" strokeLinecap="round" />
      <path d="M56 50c1-4 4-6 7-6" stroke={P.cream} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {[[22, 30], [98, 34], [28, 76], [94, 78], [60, 14], [18, 54], [102, 56]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y}l3.2 6.4-6.4 0Z`} fill={P.dusty} transform={`rotate(${i * 47} ${x} ${y})`} />
      ))}
    </svg>
  );
}

export function ShapesIllustration() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <circle cx="46" cy="46" r="20" fill={P.blush} />
      <path d="M62 74a16 16 0 0 1 32 0 16 16 0 0 1-32 0Z" fill={P.plum} opacity="0.9" />
      <rect x="24" y="70" width="24" height="24" rx="5" fill={P.dusty} transform="rotate(-8 36 82)" />
      <path d="M84 28l16 12-16 12Z" fill={P.grape} />
      <path d="M18 56c6-8 4-16-2-20" stroke={P.plum} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <circle cx="98" cy="66" r="3" fill={P.ink} />
      <circle cx="30" cy="30" r="3" fill={P.plum} />
    </svg>
  );
}

export function PencilIllustration() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <rect x="30" y="18" width="60" height="60" rx="14" fill={P.mauve} opacity="0.5" />
      <g transform="rotate(42 62 60)">
        <rect x="50" y="24" width="24" height="52" rx="3" fill={P.plum} />
        <rect x="50" y="24" width="24" height="12" rx="3" fill={P.blush} />
        <rect x="50" y="40" width="24" height="5" fill={P.cream} opacity="0.7" />
        <path d="M50 76h24L62 92Z" fill={P.ink} />
        <path d="M57 84l5 8 5-8Z" fill={P.cream} />
      </g>
      <path d="M28 92c14 8 40 10 60 2" stroke={P.dusty} strokeWidth="2.6" strokeLinecap="round" fill="none" strokeDasharray="1 7" />
    </svg>
  );
}

export function MagnifierIllustration() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <circle cx="54" cy="52" r="27" fill={P.mauve} opacity="0.4" />
      <circle cx="54" cy="52" r="21" fill={P.cream} stroke={P.plum} strokeWidth="4" />
      <line x1="72" y1="70" x2="88" y2="88" stroke={P.plum} strokeWidth="6" strokeLinecap="round" />
      <path d="M54 41l3.6 7.6 7.6 3.6-7.6 3.6L54 63.4 50.4 56.2 42.8 52.2l7.6-3.6Z" fill={P.blush} stroke={P.grape} strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="46" cy="44" r="4.4" fill={P.cream} opacity="0.8" />
      <circle cx="98" cy="30" r="3" fill={P.dusty} />
      <circle cx="22" cy="88" r="3" fill={P.dusty} />
      <path d="M92 96c4-6 10-8 14-6" stroke={P.plum} strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function NodesIllustration() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <circle cx="60" cy="60" r="34" fill={P.mauve} opacity="0.3" />
      {[[60, 28], [28, 60], [92, 60], [60, 92], [40, 40], [80, 40], [40, 80], [80, 80]].map(([x1, y1], i) =>
        [[60, 28], [28, 60], [92, 60], [60, 92], [40, 40], [80, 40], [40, 80], [80, 80]].map(([x2, y2], j) =>
          i < j && (Math.abs(x1 - x2) + Math.abs(y1 - y2) === 64 || (Math.abs(x1 - x2) === 40 && Math.abs(y1 - y2) === 40)) ? (
            <line key={`${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={P.plum} strokeWidth="1.8" opacity="0.65" />
          ) : null
        )
      )}
      {[[60, 28, P.blush], [28, 60, P.dusty], [92, 60, P.dusty], [60, 92, P.blush], [40, 40, P.cream], [80, 40, P.cream], [40, 80, P.cream], [80, 80, P.cream]].map(([x, y, f], i) => (
        <circle key={i} cx={x as number} cy={y as number} r="6.5" fill={f as string} stroke={P.grape} strokeWidth="2.2" />
      ))}
      <circle cx="60" cy="60" r="8" fill={P.plum} />
      <circle cx="60" cy="60" r="3" fill={P.cream} />
    </svg>
  );
}

export function GridIllustration() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <rect x="26" y="26" width="68" height="68" rx="16" fill={P.blush} opacity="0.4" />
      {[
        [38, 38, P.plum], [60, 38, P.dusty], [82, 38, P.mauve],
        [38, 60, P.mauve], [60, 60, P.blush], [82, 60, P.plum],
        [38, 82, P.dusty], [60, 82, P.plum], [82, 82, P.dusty],
      ].map(([x, y, f], i) => (
        <rect key={i} x={x as number} y={y as number} width="14" height="14" rx="4" fill={f as string} opacity="0.9" />
      ))}
      <circle cx="60" cy="60" r="4" fill={P.ink} />
    </svg>
  );
}

export function OrbitIllustration() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <circle cx="60" cy="60" r="30" fill={P.blush} opacity="0.45" />
      <circle cx="60" cy="60" r="15" fill={P.plum} />
      <circle cx="60" cy="60" r="5" fill={P.cream} />
      <ellipse cx="60" cy="60" rx="44" ry="18" fill="none" stroke={P.grape} strokeWidth="2" transform="rotate(-24 60 60)" />
      <ellipse cx="60" cy="60" rx="44" ry="18" fill="none" stroke={P.dusty} strokeWidth="2" strokeDasharray="3 6" transform="rotate(32 60 60)" />
      <circle cx="96" cy="44" r="5.5" fill={P.grape} />
      <circle cx="26" cy="80" r="4.5" fill={P.ink} />
    </svg>
  );
}

export const FILM_KEYWORDS = [
  { en: 'TECHNOLOGY', fr: 'TECHNOLOGIE', Illustration: ChipIllustration },
  { en: 'INNOVATION', fr: 'INNOVATION', Illustration: BulbIllustration },
  { en: 'CREATIVITY', fr: 'CREATIVITE', Illustration: ShapesIllustration },
  { en: 'DIGITAL WORLD', fr: 'MONDE NUMERIQUE', Illustration: NodesIllustration },
  { en: 'DESIGN', fr: 'DESIGN', Illustration: PencilIllustration },
  { en: 'IDEAS', fr: 'IDEES', Illustration: GridIllustration },
  { en: 'DISCOVERY', fr: 'DECOUVERTE', Illustration: MagnifierIllustration },
  { en: 'FUTURE', fr: 'AVENIR', Illustration: OrbitIllustration },
] as const;
