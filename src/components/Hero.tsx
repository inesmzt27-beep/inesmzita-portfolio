import { ArrowDown, ArrowRight, Mail } from 'lucide-react';
import type { translations } from '../i18n/translations';

type T = (typeof translations)['en']['hero'];

export default function Hero({ t, name }: { t: T; name: string }) {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6">
        <div className="reveal is-visible">
          <p className="mb-6 inline-flex items-center gap-3 rounded-full border border-plum/20 bg-lavender/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-plum dark:border-cream/20 dark:bg-night-raised dark:text-blush">
            <span className="h-1.5 w-1.5 rounded-full bg-blush" />
            {t.role}
          </p>
          <h1 className="font-serif-display text-[13vw] font-light text-ink dark:text-cream sm:text-7xl lg:text-[5.2rem] xl:text-[6rem]">
            {t.headlineA}
            <span className="block italic text-plum dark:text-blush">
              {t.headlineB}
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-ink/70 dark:text-cream/70 sm:text-lg">
            {t.intro}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-full bg-plum px-7 py-3.5 text-sm font-semibold tracking-wide text-cream shadow-[0_12px_30px_-10px_rgba(133,79,108,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-grape hover:shadow-[0_18px_38px_-10px_rgba(82,43,91,0.55)]"
            >
              {t.cta}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full border border-ink/15 px-7 py-3.5 text-sm font-semibold tracking-wide text-ink transition-all duration-300 hover:border-plum hover:text-plum dark:border-cream/25 dark:text-cream dark:hover:border-blush dark:hover:text-blush"
            >
              <Mail className="h-4 w-4" />
              {t.ctaSecondary}
            </a>
          </div>
        </div>

        <div className="relative mx-auto hidden aspect-square w-full max-w-md lg:block">
          <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
            <defs>
              <clipPath id="hero-portrait-clip">
                <circle cx="200" cy="190" r="100" />
              </clipPath>
            </defs>
            <circle cx="200" cy="190" r="150" fill="#EADBE8" />
            <circle cx="200" cy="190" r="150" fill="none" stroke="#B995B8" strokeWidth="1.2" strokeDasharray="4 8" className="origin-center animate-spin-slow motion-reduce:animate-none" />
            <path d="M90 260c40-70 120-110 200-90-30 70-110 110-200 90Z" fill="#DFB6B2" opacity="0.75" />
            <path d="M120 140c30-40 90-55 140-30-25 45-85 60-140 30Z" fill="#D6BED8" opacity="0.9" />
            <circle cx="200" cy="190" r="102" fill="#F7EEE9" opacity="0.96" />
            <image href={`${import.meta.env.BASE_URL}ma_photo.png`} x="100" y="90" width="200" height="200" preserveAspectRatio="xMidYMid slice" clipPath="url(#hero-portrait-clip)" style={{ filter: 'saturate(0.92) contrast(1.05) brightness(1.03)' }} />
            <circle cx="200" cy="190" r="100" fill="none" stroke="#522B5B" strokeWidth="2" />
            <circle cx="285" cy="130" r="34" fill="#854F6C" />
            <circle cx="285" cy="130" r="12" fill="#F7EEE9" opacity="0.9" />
            <circle cx="120" cy="300" r="46" fill="#522B5B" opacity="0.92" />
            <path d="M104 300h32M120 284v32" stroke="#DFB6B2" strokeWidth="3" strokeLinecap="round" />
            <circle cx="330" cy="250" r="9" fill="#2B124C" />
            <circle cx="70" cy="150" r="7" fill="#854F6C" />
            <path d="M150 330c30 20 80 22 110 4" stroke="#854F6C" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="2 8" fill="none" />
          </svg>
          <div className="absolute -bottom-4 -left-6 rounded-2xl bg-cream px-5 py-4 shadow-[0_20px_45px_-18px_rgba(43,18,76,0.35)] dark:bg-night-raised">
            <p className="font-serif-display text-2xl italic text-plum dark:text-blush">{name.split(' ')[0]}</p>
            <p className="text-[11px] uppercase tracking-[0.25em] text-ink/50 dark:text-cream/50">{name.split(' ').slice(1).join(' ')}</p>
          </div>
        </div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-plum/60 transition-colors hover:text-plum dark:text-cream/50 sm:flex">
        {t.scroll}
        <ArrowDown className="h-4 w-4 animate-bounce motion-reduce:animate-none" />
      </a>
    </section>
  );
}
