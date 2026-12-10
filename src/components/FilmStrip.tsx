import { FILM_KEYWORDS } from './FilmIllustrations';
import type { Lang } from '../i18n/translations';

type Keyword = (typeof FILM_KEYWORDS)[number];

function Frame({ word, lang }: { word: Keyword; lang: Lang }) {
  const Illustration = word.Illustration;
  return (
    <div className="group relative flex shrink-0 cursor-default items-center gap-4 px-7 py-5 sm:gap-5 sm:px-9 sm:py-6">
      <div className="h-16 w-16 shrink-0 rounded-2xl bg-cream/95 shadow-[0_2px_12px_rgba(43,18,76,0.18)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 sm:h-20 sm:w-20">
        <Illustration />
      </div>
      <span className="font-serif-display whitespace-nowrap text-lg tracking-[0.25em] text-cream/90 transition-colors duration-500 group-hover:text-blush sm:text-2xl">
        {lang === 'fr' ? word.fr : word.en}
      </span>
    </div>
  );
}

export default function FilmStrip({ label, lang }: { label: string; lang: Lang }) {
  const strip = [...FILM_KEYWORDS, ...FILM_KEYWORDS];
  return (
    <section aria-label={label} className="relative overflow-hidden bg-ink py-7 dark:bg-night-soft sm:py-9">
      <div className="film-edge absolute inset-x-0 top-0 h-4 text-cream/25" />
      <div className="film-edge absolute inset-x-0 bottom-0 h-4 text-cream/25" />
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent sm:w-32 dark:from-night-soft" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent sm:w-32 dark:from-night-soft" />
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex" aria-hidden={copy === 1}>
            {strip.map((word, i) => (
              <Frame key={`${copy}-${i}`} word={word} lang={lang} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
