import { useEffect, useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import FilmStrip from './components/FilmStrip';
import About from './components/About';
import Journey from './components/Journey';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Blobs from './components/Blobs';
import { translations, type Lang } from './i18n/translations';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = translations[lang];

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Blobs />
      <Nav
        lang={lang}
        dark={dark}
        labels={t}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'fr' : 'en'))}
        onToggleDark={() => setDark((d) => !d)}
      />
      <main>
        <Hero t={t.hero} name="Ines Mzita" />
        <FilmStrip label={t.film.label} lang={lang} />
        <About t={t.about} />
        <Journey t={t.journey} />
        <Skills t={t.skills} />
        <Projects t={t.projects} />
        <Contact t={t.contact} />
      </main>
    </div>
  );
}
