import { useReveal } from '../hooks/useReveal';
import ProjectCard from './ProjectCard';
import { PROJECTS } from '../data/projects';
import type { translations } from '../i18n/translations';

type T = (typeof translations)['en']['projects'];

export default function Projects({ t }: { t: T }) {
  const ref = useReveal();
  return (
    <section id="projects" ref={ref} className="relative overflow-hidden bg-lavender/60 py-20 dark:bg-night-soft sm:py-28">
            {/* section decoration: faint blueprint grid */}
      <svg className="pointer-events-none absolute inset-x-0 top-24 h-64 w-full text-plum/[0.06]" aria-hidden="true">
        <defs>
          <pattern id="bp-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0v48" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bp-grid)" />
      </svg>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-plum/70 dark:text-blush/80">{t.tag}</p>
          <h2 className="font-serif-display mt-4 text-4xl font-light text-ink dark:text-cream sm:text-5xl">{t.title}</h2>
          <p className="mt-4 text-ink/60 dark:text-cream/60">{t.subtitle}</p>
        </div>
        <div className="mt-20 space-y-24 lg:space-y-28">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
