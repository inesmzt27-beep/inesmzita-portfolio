import { Mail, Linkedin, ArrowUpRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { translations } from '../i18n/translations';

type T = (typeof translations)['en']['contact'];

const EMAIL = 'inesmzt@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/ines-mzita-ebusiness';

// Decorative identity: a network of interconnected traces that converges on the
// contact cards, with small pixel accents — "connect with me", literally.
export default function Contact({ t }: { t: T }) {
  const ref = useReveal();
  return (
    <section id="contact" ref={ref} className="relative overflow-hidden py-20 sm:py-28">
      {/* converging connection lines above the cards */}
      <svg className="pointer-events-none absolute left-1/2 top-16 hidden h-72 w-[52rem] -translate-x-1/2 text-dusty/35 lg:block" viewBox="0 0 840 290" fill="none" aria-hidden="true">
        {[
          'M20 30C240 30 320 210 420 240',
          'M110 8c140 60 210 170 310 226',
          'M830 20C640 40 540 200 424 240',
          'M760 6C620 80 540 180 430 236',
          'M420 10v220',
        ].map((d, i) => (
          <path key={i} d={d} stroke="currentColor" strokeWidth={i === 4 ? 1.6 : 1.2} strokeDasharray={i % 2 ? '4 8' : undefined} />
        ))}
        {[[20, 30], [110, 8], [830, 20], [760, 6], [420, 10]].map(([cx, cy], i) => (
          <rect key={i} x={cx - 4} y={cy - 4} width="8" height="8" rx="2" fill={i % 2 ? '#B995B8' : '#854F6C'} />
        ))}
        <circle cx="420" cy="248" r="7" fill="#DFB6B2" stroke="#854F6C" strokeWidth="2" />
      </svg>

      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <div className="reveal relative">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-plum/70 dark:text-blush/80">{t.tag}</p>
          <h2 className="font-serif-display mt-6 text-5xl font-light text-ink dark:text-cream sm:text-6xl">
            {t.title.split(' ').slice(0, -2).join(' ')}{' '}
            <span className="italic text-plum dark:text-blush">{t.title.split(' ').slice(-2).join(' ')}</span>
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-ink/70 dark:text-cream/70 sm:text-lg">{t.invite}</p>
        </div>

        <div className="reveal mt-14 flex flex-col items-center justify-center gap-5 sm:flex-row" style={{ ['--reveal-delay' as string]: '120ms' }}>
          <a
            href={`mailto:${EMAIL}`}
            className="group flex items-center gap-4 rounded-full bg-plum px-8 py-4 text-sm font-semibold tracking-wide text-cream shadow-[0_16px_35px_-12px_rgba(133,79,108,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-grape"
          >
            <Mail className="h-5 w-5" />
            <span className="flex flex-col items-start leading-tight">
              <span className="text-[10px] uppercase tracking-[0.25em] text-cream/70">{t.emailLabel}</span>
              {EMAIL}
            </span>
            <ArrowUpRight className="h-4 w-4 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-full border border-plum/25 bg-cream/60 px-8 py-4 text-sm font-semibold tracking-wide text-ink backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-plum dark:border-cream/25 dark:bg-night-raised dark:text-cream dark:hover:border-blush"
          >
            <Linkedin className="h-5 w-5 text-plum dark:text-blush" />
            <span className="flex flex-col items-start leading-tight">
              <span className="text-[10px] uppercase tracking-[0.25em] text-ink/50 dark:text-cream/50">{t.linkedinLabel}</span>
              linkedin.com/in/ines-mzita
            </span>
            <ArrowUpRight className="h-4 w-4 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
          </a>
        </div>

        {/* signature line: a single flowing trace with a node at each end */}
        <svg className="reveal mx-auto mt-20 w-64 text-plum dark:text-blush" viewBox="0 0 260 40" fill="none" aria-hidden="true" style={{ ['--reveal-delay' as string]: '200ms' }}>
          <path d="M8 20c40-18 70 18 110 0s60-14 134 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="8" cy="20" r="4.5" fill="#B995B8" />
          <circle cx="252" cy="20" r="4.5" fill="#854F6C" />
        </svg>
        <p className="reveal mt-2 font-serif-display text-sm italic text-dusty dark:text-mauve" style={{ ['--reveal-delay' as string]: '240ms' }}>
          Ines Mzita — {new Date().getFullYear()}
        </p>
      </div>
    </section>
  );
}
