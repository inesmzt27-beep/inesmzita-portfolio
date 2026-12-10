import { useEffect, useState } from 'react';
import { Moon, Sun, Languages } from 'lucide-react';
import type { Lang } from '../i18n/translations';

type Props = {
  lang: Lang;
  dark: boolean;
  labels: { nav: Record<'home' | 'about' | 'journey' | 'skills' | 'projects' | 'contact', string> };
  onToggleLang: () => void;
  onToggleDark: () => void;
};

const LINKS = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'journey', key: 'journey' },
  { id: 'skills', key: 'skills' },
  { id: 'projects', key: 'projects' },
  { id: 'contact', key: 'contact' },
] as const;

export default function Nav({ lang, dark, labels, onToggleLang, onToggleDark }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/85 shadow-[0_1px_0_rgba(133,79,108,0.12)] backdrop-blur-md dark:bg-night/85'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#home" className="font-serif-display text-[1.35rem] tracking-wide text-plum transition-colors hover:text-grape dark:text-blush sm:text-[1.65rem]">
          Ines Mzita<span className="text-blush">.</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {LINKS.map(({ id, key }) => (
            <a
              key={id}
              href={`#${id}`}
              className="group relative text-[13px] font-medium uppercase tracking-[0.18em] text-ink/70 transition-colors hover:text-plum dark:text-cream/70 dark:hover:text-blush"
            >
              {labels.nav[key]}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-plum transition-all duration-300 group-hover:w-full dark:bg-blush" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onToggleLang}
            aria-label="Switch language"
            className="flex items-center gap-1.5 rounded-full border border-plum/25 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-plum transition-all hover:border-plum hover:bg-plum hover:text-cream dark:border-cream/25 dark:text-cream dark:hover:bg-cream dark:hover:text-ink"
          >
            <Languages className="h-3.5 w-3.5" />
            {lang === 'en' ? 'FR' : 'EN'}
          </button>
          <button
            onClick={onToggleDark}
            aria-label="Toggle color theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-plum/25 text-plum transition-all hover:border-plum hover:bg-plum hover:text-cream dark:border-cream/25 dark:text-cream dark:hover:bg-cream dark:hover:text-ink"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-full border border-plum/25 lg:hidden"
          >
            <span className={`h-px w-4 bg-plum transition-transform dark:bg-cream ${open ? 'translate-y-[3px] rotate-45' : ''}`} />
            <span className={`h-px w-4 bg-plum transition-transform dark:bg-cream ${open ? '-translate-y-[3px] -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden bg-cream/95 backdrop-blur-md transition-all duration-500 dark:bg-night/95 lg:hidden ${
          open ? 'max-h-80 border-t border-plum/10' : 'max-h-0'
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {LINKS.map(({ id, key }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium uppercase tracking-[0.18em] text-ink/80 transition-colors hover:bg-lavender hover:text-plum dark:text-cream/80 dark:hover:bg-night-raised"
            >
              {labels.nav[key]}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
