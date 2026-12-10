import { Code2, Database, Palette, HeartHandshake } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { translations } from '../i18n/translations';

type T = (typeof translations)['en']['skills'];

const GROUP_META = [
  { Icon: Code2, bg: 'bg-blush/60', accent: 'text-grape' },
  { Icon: Database, bg: 'bg-mauve/60', accent: 'text-plum' },
  { Icon: Palette, bg: 'bg-lavender', accent: 'text-grape' },
  { Icon: HeartHandshake, bg: 'bg-blush/50', accent: 'text-plum' },
];

// Decorative identity: interface panels — each group sits on a subtle
// browser-window/grid backdrop with hairline connectors, like a dashboard sketch.
export default function Skills({ t }: { t: T }) {
  const ref = useReveal();
  return (
    <section id="skills" ref={ref} className="relative overflow-hidden py-20 sm:py-28">
      {/* terminal fragment, top right */}
      <svg className="pointer-events-none absolute -right-8 top-14 hidden w-72 text-plum/70 lg:block" viewBox="0 0 300 150" aria-hidden="true">
        <rect x="10" y="10" width="260" height="118" rx="12" fill="#2B124C" opacity="0.92" />
        <path d="M10 38h260" stroke="#B995B8" strokeWidth="1.2" opacity="0.5" />
        <circle cx="30" cy="25" r="4" fill="#DFB6B2" />
        <circle cx="46" cy="25" r="4" fill="#B995B8" />
        <circle cx="62" cy="25" r="4" fill="#854F6C" />
        <text x="28" y="64" fontFamily="monospace" fontSize="13" fill="#EADBE8">$ passion --build</text>
        <text x="28" y="86" fontFamily="monospace" fontSize="13" fill="#B995B8">&gt; loading ideas…</text>
        <text x="28" y="108" fontFamily="monospace" fontSize="13" fill="#DFB6B2">✓ creativity enabled</text>
      </svg>
      {/* connected nodes web, bottom left */}
      <svg className="pointer-events-none absolute -left-16 bottom-10 hidden h-72 w-80 text-dusty/30 lg:block" viewBox="0 0 320 240" fill="none" aria-hidden="true">
        {[[40, 60, 130, 30], [130, 30, 230, 70], [230, 70, 180, 160], [180, 160, 70, 150], [70, 150, 40, 60], [130, 30, 180, 160], [40, 60, 180, 160]].map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1.4" />
        ))}
        {[[40, 60], [130, 30], [230, 70], [180, 160], [70, 150]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={i === 2 ? 8 : 5} fill={i % 2 ? '#B995B8' : '#854F6C'} opacity="0.8" />
        ))}
      </svg>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-plum/70 dark:text-blush/80">{t.tag}</p>
          <h2 className="font-serif-display mt-4 text-4xl font-light text-ink dark:text-cream sm:text-5xl">{t.title}</h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:gap-x-16">
          {t.groups.map((group, gi) => {
            const { Icon, bg, accent } = GROUP_META[gi % GROUP_META.length];
            return (
              <div
                key={group.title}
                className="reveal group relative"
                style={{ ['--reveal-delay' as string]: `${gi * 100}ms` }}
              >
                {/* interface panel backdrop: header bar + corner ticks */}
                <div className="relative overflow-hidden rounded-2xl border border-plum/10 bg-cream-deep/75 p-6 shadow-[0_18px_40px_-30px_rgba(82,43,91,0.4)] backdrop-blur transition-shadow duration-500 hover:shadow-[0_26px_50px_-28px_rgba(82,43,91,0.5)] dark:border-cream/10 dark:bg-night-raised/70 sm:p-8">
                  <div className="absolute inset-x-0 top-0 h-8 bg-lavender dark:bg-night-soft" aria-hidden="true">
                    <div className="flex h-full items-center gap-1.5 px-4">
                      {[0, 1, 2].map((d) => (
                        <span key={d} className={`h-2 w-2 rounded-full ${['bg-blush', 'bg-dusty', 'bg-mauve'][d]}`} />
                      ))}
                      <span className="ml-3 hidden h-4 flex-1 rounded-full bg-cream/70 dark:bg-night sm:block" />
                    </div>
                  </div>
                  <span className="absolute right-4 top-10 font-mono text-[10px] tracking-widest text-dusty/70" aria-hidden="true">0{gi + 1}</span>

                  <div className="mt-8 flex items-center gap-4">
                    <span className={`relative flex h-12 w-12 items-center justify-center rounded-xl shadow-inner ${bg} ${accent} transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-serif-display text-xl text-ink dark:text-cream sm:text-2xl">{group.title}</h3>
                  </div>
                  <ul className="mt-6 flex flex-wrap gap-2.5 pl-1">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-plum/15 bg-cream px-3.5 py-2 text-sm font-medium text-ink/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-plum hover:bg-plum hover:text-cream dark:border-cream/15 dark:bg-night dark:text-cream/75 dark:hover:bg-cream dark:hover:text-ink"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  {/* mini sparkline as data-viz accent */}
                  <svg className="mt-6 h-6 w-24 text-plum/40" viewBox="0 0 96 24" fill="none" aria-hidden="true">
                    <path d="M2 20c10-2 12-12 22-10s12 8 22 4 14-10 24-6 18 2 24-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>

        <div className="reveal mt-16 rounded-2xl border border-plum/20 bg-lavender/35 px-5 py-7 shadow-[0_18px_40px_-32px_rgba(82,43,91,0.55)] dark:border-cream/15 dark:bg-night-raised/45 sm:px-7">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-plum/70 dark:text-blush/80">{t.languagesLabel}</p>
            <span className="font-mono text-[10px] tracking-widest text-dusty/70">LANG</span>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            {t.languages.map((language) => (
              <div key={language.name} className="flex items-center justify-between gap-3 border-l-2 border-blush/70 pl-3">
                <span className="text-sm font-medium text-ink dark:text-cream">{language.name}</span>
                <span className="text-xs text-ink/60 dark:text-cream/60">{language.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
