import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { projects } from '../content';
import { gsap, useReducedMotion } from '../lib/motion';
import { Frame } from './Media';
import Label from './Label';
import ProjectCards from './ProjectCards';
import projectMedia from './projectMedia';
import Scene from './Scene';

const pad = (n) => String(n).padStart(2, '0');

// Where the small floating copies wait, as fractions of the screen.
function slot(side, i) {
  const phone = window.innerWidth < 768;
  const x = phone ? [0.26, -0.24, 0.02] : [0.39, 0.4, 0.34];
  // past pictures (side -1) stay clear of the title at the top left
  let y = [-0.2, 0.2, 0.01];
  if (phone) y = side > 0 ? [0.25, 0.27, 0.3] : [0.17, 0.175, 0.165];
  else if (side < 0) y = [-0.06, 0.23, 0.09];
  const k = i % 3;
  if (phone) return { x: () => x[k] * window.innerWidth, y: () => side * y[k] * window.innerHeight, scale: 0.3 };
  return { x: () => side * x[k] * window.innerWidth, y: () => y[k] * window.innerHeight, scale: 0.22 };
}

function useViewport() {
  const [size, setSize] = useState(() => `${window.innerWidth}x${window.innerHeight}`);
  useLayoutEffect(() => {
    const update = () => setSize(`${window.innerWidth}x${window.innerHeight}`);
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return size;
}

function Chapter({ project, index, total, onOpen }) {
  const ref = useRef(null);
  const motion = useRef(null);
  const last = useRef({ enter: 0, p: 0 });
  const reduced = useReducedMotion();
  const viewport = useViewport();
  const [active, setActive] = useState(0);
  const media = projectMedia(project).chapter;
  const count = media.length;
  // chapters take turns: up over the last one, then in from the right
  const sideways = index % 2 === 1;

  const apply = useCallback(({ enter, p }) => {
    last.current = { enter, p };
    if (!motion.current) return;
    motion.current.arrive.progress(enter);
    motion.current.play.progress(p);
    setActive(Math.min(count - 1, Math.floor(p * count)));
  }, [count]);

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      const root = ref.current;
      const items = gsap.utils.toArray('.chapter-item', root);
      const word = root.querySelector('.chapter-word');
      // each small picture drifts at its own speed
      const drift = (i) => window.innerHeight * (0.05 + (i % 3) * 0.045);

      items.forEach((item, i) => {
        if (i) gsap.set(item, { ...slot(1, i - 1), zIndex: 1 });
        else gsap.set(item, { zIndex: 3 });
      });

      // while the chapter slides in
      const arrive = gsap.timeline({ paused: true })
        .fromTo(items[0].firstChild, { scale: 0.5 }, { scale: 1, duration: 1, ease: 'none' }, 0);
      items.slice(1).forEach((item, j) => {
        arrive.fromTo(item.firstChild, { y: drift(j) * 3 }, { y: 0, duration: 1, ease: 'none' }, 0);
      });

      // while it stays
      const play = gsap.timeline({ paused: true });
      play.fromTo(word, { x: window.innerWidth * 0.25 }, { x: -window.innerWidth * 0.6, duration: count, ease: 'none' }, 0);
      for (let i = 1; i < count; i += 1) {
        const at = i - 0.55;
        const past = slot(-1, i - 1);
        play
          .to(items[i - 1], { x: -window.innerWidth * 1.05, scale: 1.3, duration: 0.55, ease: 'power2.in' }, at)
          .set(items[i - 1], { zIndex: 2, x: -window.innerWidth * 0.75, y: past.y, scale: past.scale }, at + 0.55)
          .to(items[i - 1], { x: past.x, duration: 0.25, ease: 'power2.out' }, at + 0.55)
          .set(items[i], { zIndex: 3 }, at + 0.25)
          .to(items[i], { x: 0, y: 0, scale: 1, duration: 0.8, ease: 'power2.inOut' }, at);
        if (count - (at + 0.8) > 0.1) {
          play.to(items[i - 1], { y: () => past.y() - drift(i - 1), duration: count - (at + 0.8), ease: 'none' }, at + 0.8);
        }
      }
      play.set({}, {}, count);
      motion.current = { arrive, play };
    }, ref);
    apply(last.current);
    return () => {
      motion.current = null;
      ctx.revert();
    };
  }, [reduced, viewport, count, apply]);

  const heading = (
    <>
      <Label className="w-56 md:w-80">{`Project ${pad(index + 1)} / ${pad(total)}`}</Label>
      <h2 className="font-display uppercase text-[min(9.5vw,4.25rem)] md:text-[min(4.25rem,8vh)] leading-[1.05] mt-3">{project.title}</h2>
      <p className="mt-4 w-[min(78vw,21rem)] text-sm md:text-base leading-snug opacity-90">{project.tagline}</p>
    </>
  );
  const button = (
    <button type="button" className="pill" onClick={() => onOpen(project.slug)}>
      Open project →
    </button>
  );
  const anchor = `project-${project.slug}`;

  return (
    <Scene
      id={index === 0 ? 'projects' : undefined}
      className="dark-grid"
      enter={sideways ? 'left' : 'up'}
      mode={sideways ? 'push' : 'cover'}
      lead="#E32219"
      accent="#F2F2F2"
      hold={(vw, vh) => (reduced ? 0 : vh * count * 0.65)}
      onFrame={apply}
    >
      {reduced ? (
        <article id={anchor} className="px-6 md:px-14 py-24">
          {heading}
          <div className="my-10 grid gap-6 md:grid-cols-2 items-center justify-items-center">
            {media.map((item) => <Frame key={`${item.type}${item.src}`} item={item} />)}
          </div>
          {button}
        </article>
      ) : (
        <article id={anchor} ref={ref} className="chapter-stage">
          <span className="chapter-word" aria-hidden="true">{project.title}</span>
          <div className="absolute left-6 md:left-14 top-20 z-10">{heading}</div>

          {media.map((item) => (
            <div key={`${item.type}${item.src}`} className="chapter-item">
              <Frame item={item} onClick={() => onOpen(project.slug)} />
            </div>
          ))}

          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col-reverse items-center gap-4 px-6 pb-6 md:flex-row md:justify-between md:px-14 md:pb-8">
            <span className="hidden md:block md:w-40 text-xs tracking-widest">{pad(active + 1)} / {pad(count)}</span>
            <p className="text-sm md:text-base" aria-live="polite">{media[active]?.caption}</p>
            <div className="md:w-52 flex justify-end">{button}</div>
          </div>
        </article>
      )}
    </Scene>
  );
}

export default function Projects({ onOpen }) {
  return (
    <>
      {projects.map((project, i) => (
        <Chapter key={project.slug} project={project} index={i} total={projects.length} onOpen={onOpen} />
      ))}
      <ProjectCards onOpen={onOpen} />
    </>
  );
}
