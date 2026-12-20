import { useEffect, useState } from 'react';
import { projects } from './content';
import Hero from './components/1_Hero';
import Header from './components/Header';
import Profile from './components/Profile';
import Skills from './components/Skills';
import BigLine from './components/BigLine';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Journey from './components/Journey';
import Track from './components/Track';
import Education from './components/Education';
import Contact from './components/Contact';
import { Viewer } from './components/Media';
import ProjectScreen from './components/ProjectScreen';
import useProjectRoute from './components/useProjectRoute';
import { useScrollLock, useScrollMode, useSmoothScroll } from './lib/motion';

function App() {
  const [panel, setPanel] = useState(null);
  const { slug, initialSlug, open, close } = useProjectRoute();
  const [shown, setShown] = useState(slug);
  if (slug && slug !== shown) setShown(slug);

  const mode = useScrollMode();
  useSmoothScroll(mode === 'plain');
  useScrollLock(Boolean(slug));

  // pause the page's videos behind a project screen, and give focus back after
  useEffect(() => {
    if (!slug) return undefined;
    const opener = document.activeElement;
    const playing = [...document.querySelectorAll('main video')].filter((v) => !v.paused);
    playing.forEach((v) => v.pause());
    return () => {
      playing.forEach((v) => v.play().catch(() => {}));
      requestAnimationFrame(() => opener?.focus?.({ preventScroll: true }));
    };
  }, [slug]);

  const project = projects.find((p) => p.slug === shown);

  return (
    <div className="site">
      <div inert={Boolean(slug)}>
        <Header panel={panel} setPanel={setPanel} />
        <main>
          <Track mode={mode}>
            <Hero
              onOpenChapters={() => setPanel('chapters')}
              onOpenMenu={() => setPanel('menu')}
              skipIntro={Boolean(initialSlug)}
            />
            <Profile />
            <Skills />
            <BigLine />
            <Projects onOpen={open} />
            <Certificates />
            <Journey />
            <Education />
            <Contact />
          </Track>
        </main>
      </div>
      <Viewer />
      {project && (
        <ProjectScreen
          key={project.slug}
          project={project}
          closing={!slug}
          onClose={close}
          onClosed={() => setShown(null)}
        />
      )}
    </div>
  );
}

export default App;
