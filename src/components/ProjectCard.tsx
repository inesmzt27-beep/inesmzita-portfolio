import { useState } from 'react';
import { Play, Expand } from 'lucide-react';
import Modal from './Modal';
import { useReveal } from '../hooks/useReveal';
import type { translations } from '../i18n/translations';
import type { Project } from '../data/projects';

type T = (typeof translations)['en']['projects'];

function ProjectMedia({ project, t, onOpen }: { project: Project; t: T; onOpen: (index: number) => void }) {
  const tone =
    project.accent === 'blush'
      ? 'bg-blush/50'
      : project.accent === 'mauve'
        ? 'bg-mauve/50'
        : project.accent === 'dusty'
          ? 'bg-dusty/40'
          : 'bg-lavender';
  const images = project.images.filter(Boolean);
  const featured = images[0];
  const gallery = images.slice(1);

  return (
    <div className="p-2 pt-0">
      <div className="flex items-center gap-2 px-4 pb-3 pt-4" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-blush" />
        <span className="h-2.5 w-2.5 rounded-full bg-dusty" />
        <span className="h-2.5 w-2.5 rounded-full bg-mauve" />
        <span className="ml-3 h-5 flex-1 rounded-md bg-lavender/70 dark:bg-night-soft" />
      </div>
      <div className="grid gap-3 rounded-b-3xl rounded-t-lg p-3 pt-0 sm:grid-cols-[1.25fr_1fr]">
        <button
          type="button"
          onClick={() => onOpen(0)}
          className={`group relative min-h-[18rem] overflow-hidden rounded-2xl ${tone} transition-transform duration-500 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-plum`}
          aria-label={`${t.gallery} 1`}
        >
          <img src={featured} alt={`${project.title} — ${t.gallery} 1`} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-cream/85 text-ink opacity-0 transition-opacity group-hover:opacity-100">
            <Expand className="h-4 w-4" />
          </span>
        </button>
        <div className={`grid min-h-[18rem] gap-3 ${gallery.length === 4 ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {gallery.map((src, i) => (
            <button
              type="button"
              key={src}
              onClick={() => onOpen(i + 1)}
              className={`group relative min-h-24 overflow-hidden rounded-2xl ${tone} transition-transform duration-500 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-plum`}
              aria-label={`${t.gallery} ${i + 2}`}
            >
              <img src={src} alt={`${project.title} — ${t.gallery} ${i + 2}`} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-cream/85 text-ink opacity-0 transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
export default function ProjectCard({ project, index, t }: { project: Project; index: number; t: T }) {
  const ref = useReveal();
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [video, setVideo] = useState(false);

  const flip = index % 2 === 1;
  const firstImageIndex = project.images.findIndex(Boolean);

  return (
    <article ref={ref} className="reveal relative">
      <div
        className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 ${flip ? '' : ''}`}
      >
        <div className={`relative overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-30px_rgba(43,18,76,0.35)] ${flip ? 'lg:order-2' : ''}`}>
          <ProjectMedia project={project} t={t} onOpen={setLightbox} />
          {project.video && (
            <button
              onClick={() => project.video?.src && setVideo(true)}
              className="absolute bottom-5 left-5 flex items-center gap-3 rounded-full bg-ink/85 py-2.5 pl-2.5 pr-6 text-sm font-semibold text-cream backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-ink disabled:opacity-40"
              disabled={!project.video.src}
              title={project.video.src ? undefined : 'Add your video link later'}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blush text-ink">
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              </span>
              {t.watch}
            </button>
          )}
        </div>

        <div className={flip ? 'lg:order-1' : ''}>
          <p className="font-serif-display text-6xl font-light text-plum/15 dark:text-cream/10">{String(index + 1).padStart(2, '0')}</p>
          {project.year && <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-blush">{project.year}</p>}
          <h3 className="font-serif-display mt-3 text-3xl font-light text-ink dark:text-cream sm:text-4xl">{project.title}</h3>
          <p className="mt-2 font-serif-display text-lg italic text-plum dark:text-blush">{project.subtitle}</p>

          <div className="mt-7 space-y-5 text-sm leading-relaxed text-ink/70 dark:text-cream/70">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-dusty dark:text-mauve">{t.description}</p>
              <p className="mt-1.5">{project.description}</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-dusty dark:text-mauve">{t.projectType}</p>
              <p className="mt-1.5">{project.type}</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-dusty dark:text-mauve">{t.whatLearned}</p>
              <p className="mt-1.5">{project.whatLearned}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="rounded-full bg-lavender px-3.5 py-1.5 text-xs font-semibold tracking-wide text-plum dark:bg-night-raised dark:text-blush">
                {tech}
              </span>
            ))}
          </div>

          <button
            onClick={() => firstImageIndex >= 0 && setLightbox(firstImageIndex)}
            disabled={firstImageIndex < 0}
            className="group mt-8 inline-flex items-center gap-3 rounded-full border border-plum px-6 py-3 text-sm font-semibold text-plum transition-all duration-300 hover:bg-plum hover:text-cream disabled:cursor-not-allowed disabled:opacity-50 dark:border-blush dark:text-blush dark:hover:bg-blush dark:hover:text-ink"
          >
            {t.explore}
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </div>
      </div>

      {lightbox !== null && project.images[lightbox] && (
        <Modal title={project.title} onClose={() => setLightbox(null)}>
          <img src={project.images[lightbox]} alt={`${project.title} — ${t.gallery} ${lightbox + 1}`} className="w-full rounded-2xl object-contain" />
          <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
            {project.images.map((src, i) => (
              <button
                key={i}
                onClick={() => src && setLightbox(i)}
                disabled={!src}
                className={`h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition-colors disabled:cursor-not-allowed ${i === lightbox ? 'border-plum' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                {src ? <img src={src} alt="" className="h-full w-full object-cover" /> : <span className="flex h-full w-full items-center justify-center bg-lavender text-[10px] text-plum">—</span>}
              </button>
            ))}
          </div>
        </Modal>
      )}

      {video && project.video?.src && (
        <Modal title={project.title} onClose={() => setVideo(false)}>
          <div className="aspect-video w-full overflow-hidden rounded-2xl bg-ink">
            {project.video.type === 'youtube' ? (
              <iframe
                src={project.video.src}
                title={`${project.title} — video`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video src={project.video.src} controls playsInline className="h-full w-full" />
            )}
          </div>
        </Modal>
      )}
    </article>
  );
}
