import { useReveal } from '../hooks/useReveal';
import type { translations } from '../i18n/translations';

type T = (typeof translations)['en']['journey'];

// Decorative identity: a circuit-board timeline — connected nodes, dashed signal
// paths and small chip accents instead of bubbles.
const MARKERS = [
  <svg key="0" viewBox="0 0 40 40" className="h-full w-full"><rect x="6" y="6" width="28" height="28" rx="6" fill="#DFB6B2" /><path d="M20 12v16M12 20h16" stroke="#522B5B" strokeWidth="2.4" strokeLinecap="round" /><circle cx="20" cy="20" r="3.4" fill="#522B5B" /><path d="M20 2v4M20 34v4M2 20h4M34 20h4" stroke="#854F6C" strokeWidth="2" strokeLinecap="round" /></svg>,
  <svg key="1" viewBox="0 0 40 40" className="h-full w-full"><path d="M8 32V16l12-8 12 8v16" fill="#B995B8" /><path d="M8 32V16l12-8 12 8v16" fill="none" stroke="#522B5B" strokeWidth="2" strokeLinejoin="round" /><rect x="16" y="22" width="8" height="10" rx="1.5" fill="#F7EEE9" /></svg>,
  <svg key="2" viewBox="0 0 40 40" className="h-full w-full"><rect x="6" y="6" width="28" height="28" rx="5" fill="#D6BED8" /><path d="M13 16h6M13 21h9M13 26h5" stroke="#522B5B" strokeWidth="2.2" strokeLinecap="round" /><circle cx="28" cy="15" r="3" fill="#854F6C" /></svg>,
  <svg key="3" viewBox="0 0 40 40" className="h-full w-full"><path d="M20 4l4.6 10.4L36 16l-8 8 2 11.6L20 30l-10 5.6L12 24l-8-8 11.4-1.6Z" fill="#854F6C" /><circle cx="20" cy="20" r="3" fill="#DFB6B2" /></svg>,
];

export default function Journey({ t }: { t: T }) {
  const ref = useReveal();
  return (
    <section id="journey" ref={ref} className="relative overflow-hidden bg-lavender/60 py-20 dark:bg-night-soft sm:py-28">
      {/* section decoration: flowing signal traces, left edge */}
      <svg className="pointer-events-none absolute -left-14 top-24 h-[30rem] w-72 text-dusty/30 hidden lg:block" viewBox="0 0 240 480" fill="none" aria-hidden="true">
        <path d="M-10 40h90a20 20 0 0 1 20 20v90a20 20 0 0 0 20 20h60" stroke="currentColor" strokeWidth="2" />
        <path d="M-10 120h50a20 20 0 0 1 20 20v130a20 20 0 0 0 20 20h80" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 8" />
        <circle cx="180" cy="170" r="5" fill="currentColor" />
        <circle cx="160" cy="310" r="5" fill="#854F6C" />
        <rect x="150" y="390" width="18" height="18" rx="4" fill="currentColor" />
      </svg>
      {/* pixel rain, right edge */}
      <svg className="pointer-events-none absolute -right-10 bottom-16 h-72 w-56 text-plum/15 hidden lg:block" viewBox="0 0 180 240">
        {Array.from({ length: 24 }).map((_, i) => (
          <rect key={i} x={(i % 6) * 28 + 8} y={Math.floor(i / 6) * 38 + 8} width={(i * 7) % 3 === 0 ? 12 : 6} height={(i * 7) % 3 === 0 ? 12 : 6} rx="1.5" fill="currentColor" opacity={0.35 + ((i % 4) * 0.2)} />
        ))}
      </svg>

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="reveal text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-plum/70 dark:text-blush/80">{t.tag}</p>
          <h2 className="font-serif-display mt-4 text-4xl font-light text-ink dark:text-cream sm:text-5xl">{t.title}</h2>
          <p className="mt-4 text-ink/60 dark:text-cream/60">{t.subtitle}</p>
        </div>

        <ol className="relative mt-16 space-y-12 before:absolute before:bottom-0 before:left-[27px] before:top-2 before:w-px before:bg-[repeating-linear-gradient(to_bottom,theme(colors.blush)_0px,theme(colors.blush)_8px,transparent_8px,transparent_16px)] sm:space-y-16 md:before:left-1/2">
          {t.items.map((item, i) => (
            <li
              key={i}
              className={`reveal relative flex flex-col gap-4 pl-16 sm:pl-20 md:w-1/2 md:pl-0 ${
                i % 2 === 0 ? 'md:pr-14 md:text-right' : 'md:ml-auto md:pl-14'
              }`}
              style={{ ['--reveal-delay' as string]: `${i * 90}ms` }}
            >
              <span
                className={`absolute left-0 top-0 h-14 w-14 transition-transform duration-500 hover:rotate-6 hover:scale-110 md:left-auto ${
                  i % 2 === 0 ? 'md:-right-7' : 'md:-left-7'
                }`}
              >
                {MARKERS[i]}
              </span>
              <div className="group relative rounded-2xl rounded-tl-none bg-cream-deep/80 p-6 shadow-[0_14px_35px_-20px_rgba(82,43,91,0.35)] backdrop-blur transition-transform duration-500 hover:-translate-y-1 dark:bg-night-raised">
                {/* tiny node connector, like a trace entering the card */}
                <span className={`absolute top-7 hidden h-px w-6 bg-dusty md:block ${
                  i % 2 === 0 ? '-right-6' : '-left-6'
                }`} aria-hidden="true" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-blush">{item.year}</p>
                <h3 className="font-serif-display mt-2 text-xl text-ink dark:text-cream sm:text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65 dark:text-cream/65">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
