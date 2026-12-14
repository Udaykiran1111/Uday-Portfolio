import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap, useReducedMotion } from '../lib/motion';
import { TODO } from '../content';
import { Frame, Placeholder } from './Media';
import Label from './Label';
import projectMedia from './projectMedia';

const WIDE = '(min-width: 900px) and (min-height: 500px)';

function useWide() {
  const [wide, setWide] = useState(() => window.matchMedia(WIDE).matches);
  useEffect(() => {
    const query = window.matchMedia(WIDE);
    const update = () => setWide(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return wide;
}

// The full-screen view of one project. On wide screens, scrolling down
// travels sideways through the panels; on phones they simply stack.
export default function ProjectScreen({ project, closing, onClose, onClosed }) {
  const reduced = useReducedMotion();
  const horizontal = useWide() && !reduced;
  const rootRef = useRef(null);
  const scrollRef = useRef(null);
  const spaceRef = useRef(null);
  const trackRef = useRef(null);
  const coverText = useRef(null);
  const media = projectMedia(project);
  const cover = media.find((item) => item.type === 'image') ?? media[0];

  // slide in from the right, and back out before unmounting
  useLayoutEffect(() => {
    if (reduced) {
      if (closing) onClosed();
      return undefined;
    }
    const tween = gsap.fromTo(rootRef.current,
      { xPercent: closing ? 0 : 100 },
      {
        xPercent: closing ? 100 : 0,
        duration: 0.7,
        ease: 'power3.inOut',
        onComplete: closing ? onClosed : () => gsap.set(rootRef.current, { clearProps: 'transform' }),
      });
    return () => tween.kill();
    // onClosed only needs to be current when the tween starts
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [closing, reduced]);

  useEffect(() => {
    scrollRef.current.focus({ preventScroll: true });
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    if (!horizontal) return undefined;
    const scroller = scrollRef.current;
    const space = spaceRef.current;
    const track = trackRef.current;
    const column = coverText.current;

    const measure = () => {
      space.style.height = `${track.scrollWidth - window.innerWidth + window.innerHeight}px`;
    };
    const move = () => {
      track.style.transform = `translate3d(${-scroller.scrollTop}px, 0, 0)`;
      // the title holds still while the picture slides over it
      column.style.transform = `translate3d(${Math.min(scroller.scrollTop, column.offsetWidth)}px, 0, 0)`;
    };
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener('resize', measure);
    scroller.addEventListener('scroll', move, { passive: true });
    measure();
    move();

    const lenis = new Lenis({ wrapper: scroller, content: space, lerp: 0.1 });
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      observer.disconnect();
      window.removeEventListener('resize', measure);
      scroller.removeEventListener('scroll', move);
      space.style.height = '';
      track.style.transform = '';
      column.style.transform = '';
    };
  }, [horizontal]);

  // keyboard users: bring the focused panel into view
  const onFocus = (e) => {
    const panel = e.target.closest('.panel');
    if (horizontal && panel && e.target !== scrollRef.current) scrollRef.current.scrollTop = panel.offsetLeft;
  };

  const section = (title, text) => (
    <section className="panel panel-text">
      <h2>{title}</h2>
      <p className="text-base md:text-lg leading-relaxed opacity-90 whitespace-pre-line">{text}</p>
    </section>
  );

  return (
    <div
      ref={rootRef}
      className={`screen dark-grid ${horizontal ? 'is-horizontal' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      data-lenis-prevent
    >
      <button type="button" className="screen-close close-tab" onClick={onClose}>Close</button>
      <div ref={scrollRef} className="screen-scroll" tabIndex={-1} onFocus={onFocus}>
        <div ref={spaceRef}>
          <div className="screen-stage">
            <div ref={trackRef} className="screen-track">

              <section className="panel panel-intro">
                <div ref={coverText} className={`flex flex-col justify-between gap-10 ${horizontal ? 'h-full min-h-0 p-10' : 'mb-10'}`}>
                  <Label>Projects</Label>
                  <div>
                    <h1 className="font-display uppercase leading-[0.95] text-6xl lg:text-[7vw]">{project.title}</h1>
                    <p className="mt-5 max-w-md text-base md:text-lg">{project.summary}</p>
                    <p className="mt-8 flex items-center gap-4 text-xs font-bold uppercase tracking-widest">
                      <span className="w-8 h-px bg-current" />Scroll to explore
                    </p>
                  </div>
                </div>
                <div className={`relative z-10 flex items-center justify-center bg-red ${horizontal ? 'h-full p-10' : 'rounded-lg p-4'}`}>
                  <Frame item={cover} />
                </div>
              </section>

              {section('The problem', project.problem)}
              {section('What I built', project.built)}
              {section('Tech', project.tech)}
              {section('Results', project.results)}

              <section className="panel panel-video">
                <h2>Demo video</h2>
                {project.video
                  ? <div className="flex justify-center"><Frame item={media[0]} controls autoPlay /></div>
                  : <Placeholder className="aspect-video w-full max-h-[60vh]" label="Demo video" />}
              </section>

              <section className="panel panel-gallery space-y-4" aria-label="Gallery">
                <h2 className="self-stretch flex-none flex flex-col justify-center !border-0">Gallery</h2>
                {project.images.length
                  ? media.filter((item) => item.type === 'image').map((item) => (
                    <figure key={item.src} className="flex flex-col items-center gap-3 flex-none">
                      <Frame item={item} />
                      <figcaption className="text-sm opacity-80">{item.caption}</figcaption>
                    </figure>
                  ))
                  : <Placeholder className="h-72 w-full" label="Gallery" />}
              </section>

              <section className="panel panel-text">
                <h2>Links</h2>
                {project.links.length ? (
                  <ul className="flex flex-wrap gap-3">
                    {project.links.map((link) => (
                      <li key={link.href}>
                        <a className="pill" href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>
                      </li>
                    ))}
                  </ul>
                ) : <p className="opacity-90">{TODO}</p>}
              </section>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
