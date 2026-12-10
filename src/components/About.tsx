import { Sparkles } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { translations } from '../i18n/translations';

type T = (typeof translations)['en']['about'];

// Decorative identity: an asymmetric editorial collage — a tilted browser-window
// portrait card over an arch outline, with a code snippet, pixel grid and circuit lines.
export default function About({ t }: { t: T }) {
  const ref = useReveal();
  return (
    <section id="about" ref={ref} className="relative overflow-hidden py-20 sm:py-28">
      {/* section-level decoration: cut-out arch, right edge */}
      <svg className="pointer-events-none absolute -right-10 top-10 hidden h-[26rem] w-64 text-lavender lg:block" viewBox="0 0 200 420" fill="none" aria-hidden="true">
        <path d="M10 420V150a90 90 0 0 1 180 0v270" stroke="currentColor" strokeWidth="2" />
        <path d="M40 420V160a60 60 0 0 1 120 0v260" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" />
      </svg>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <svg viewBox="0 0 480 480" className="w-full" aria-hidden="true">
            <defs>
              <clipPath id="about-portrait-clip">
                <circle cx="205" cy="215" r="24" />
              </clipPath>
            </defs>
            {/* architectural arch backdrop */}
            <path d="M110 430V240a130 130 0 0 1 260 0v190" fill="#EADBE8" />
            <path d="M140 430V250a100 100 0 0 1 200 0v180" fill="none" stroke="#B995B8" strokeWidth="1.6" strokeDasharray="3 7" />
            {/* tilted browser-window card */}
            <g transform="rotate(-6 240 240)">
              <rect x="140" y="130" width="210" height="220" rx="14" fill="#DFB6B2" opacity="0.9" />
              <rect x="152" y="142" width="186" height="196" rx="9" fill="#F7EEE9" />
              {/* browser chrome */}
              <path d="M152 168h186" stroke="#D6BED8" strokeWidth="1.4" />
              <circle cx="167" cy="156" r="4" fill="#854F6C" />
              <circle cx="181" cy="156" r="4" fill="#DFB6B2" />
              <circle cx="195" cy="156" r="4" fill="#B995B8" />
              <rect x="210" y="150" width="110" height="11" rx="5.5" fill="#EADBE8" />
              {/* abstract interface content: avatar + lines + chart */}
              <circle cx="205" cy="215" r="24" fill="#B995B8" />
              <image href={`${import.meta.env.BASE_URL}ma_photo.png`} x="181" y="191" width="48" height="48" preserveAspectRatio="xMidYMid slice" clipPath="url(#about-portrait-clip)" />
              <circle cx="205" cy="215" r="24" fill="none" stroke="#854F6C" strokeWidth="1.5" />
              <rect x="242" y="200" width="84" height="7" rx="3.5" fill="#D6BED8" />
              <rect x="242" y="216" width="66" height="7" rx="3.5" fill="#EADBE8" />
              <rect x="170" y="256" width="156" height="7" rx="3.5" fill="#EADBE8" />
              <rect x="170" y="274" width="120" height="7" rx="3.5" fill="#EADBE8" />
              {/* small bar-chart data block */}
              {[18, 30, 12, 24].map((h, i) => (
                <rect key={i} x={172 + i * 22} y={316 - h} width="12" height={h} rx="3" fill={i % 2 ? '#B995B8' : '#854F6C'} opacity="0.85" />
              ))}
            </g>
            {/* code snippet fragment */}
            <g transform="rotate(5 96 96)" fontFamily="monospace" fontSize="13">
              <rect x="34" y="66" width="118" height="76" rx="10" fill="#522B5B" />
              <text x="48" y="92" fill="#DFB6B2">{'<creativity>'}</text>
              <text x="60" y="110" fill="#EADBE8">mode =</text>
              <text x="60" y="128" fill="#F7EEE9">{'"curious" />'};</text>
            </g>
            {/* pixel grid accent */}
            {Array.from({ length: 9 }).map((_, i) => (
              <rect key={i} x={356 + (i % 3) * 18} y={330 + Math.floor(i / 3) * 18} width={i % 2 ? 6 : 10} height={i % 2 ? 6 : 10} rx="1.5" fill={i % 2 ? '#B995B8' : '#854F6C'} opacity="0.7" />
            ))}
            {/* circuit line with pads */}
            <path d="M330 400c50 18 96 6 118-24" stroke="#854F6C" strokeWidth="2" fill="none" />
            <circle cx="330" cy="400" r="5" fill="#854F6C" />
            <circle cx="448" cy="376" r="5" fill="#DFB6B2" stroke="#854F6C" strokeWidth="1.6" />
            <path d="M62 372c-16-18-12-38 4-48" stroke="#B995B8" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </svg>
          <div className="absolute -right-2 top-6 flex h-16 w-16 items-center justify-center rounded-full bg-plum text-cream shadow-lg animate-float-slow motion-reduce:animate-none sm:-right-6">
            <Sparkles className="h-6 w-6" />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="reveal text-[11px] font-semibold uppercase tracking-[0.32em] text-plum/70 dark:text-blush/80">{t.tag}</p>
          <h2 className="reveal font-serif-display mt-4 text-4xl font-light text-ink dark:text-cream sm:text-5xl" style={{ ['--reveal-delay' as string]: '80ms' }}>
            {t.title}
          </h2>
          <div className="reveal mt-8 space-y-5 text-base leading-relaxed text-ink/70 dark:text-cream/70" style={{ ['--reveal-delay' as string]: '160ms' }}>
            <p>{t.p1}</p>
            <p>{t.p2}</p>
            {t.p3 && <p className="border-l-2 border-blush pl-5 font-serif-display text-lg italic text-plum dark:text-blush">{t.p3}</p>}
          </div>
          <dl className="reveal mt-10 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2" style={{ ['--reveal-delay' as string]: '240ms' }}>
            {t.facts.map((f) => (
              <div key={f.k} className="border-t border-plum/15 pt-3 dark:border-cream/15">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.28em] text-dusty dark:text-mauve">{f.k}</dt>
                <dd className="mt-1.5 text-sm font-medium text-ink dark:text-cream">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
