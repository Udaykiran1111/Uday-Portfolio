import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap, useReducedMotion } from '../lib/motion';
import { Frame } from './Media';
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
  const { cover, video, gallery } = projectMedia(project);
  const { links } = project;
  const buttons = [
    ['github', 'View code'],
    ['demo', 'Watch demo'],
    ['live', 'Live site'],
  ].filter(([key]) => links[key]);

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

  // text is one paragraph, or a list of points
  const section = (title, text) => (
    <section className="panel panel-text">
      <h2>{title}</h2>
      {Array.isArray(text) ? (
        <ul className="panel-list">{text.map((point) => <li key={point}>{point}</li>)}</ul>
      ) : (
        <p className="text-base leading-relaxed opacity-90">{text}</p>
      )}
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
                  <Label>{project.tag}</Label>
                  <div>
                    <h1 className="font-display uppercase leading-[1.05] text-[min(11vw,4.5rem)] lg:text-[min(6vw,5.5rem)]">{project.title}</h1>
                    <p className="mt-5 max-w-md text-base md:text-lg leading-snug">{project.tagline}</p>
                    {project.video && links.demo && (
                      <a className="pill mt-6" href={links.demo} target="_blank" rel="noopener noreferrer">Watch full demo ↗</a>
                    )}
                    <p className="mt-8 flex items-center gap-4 text-xs font-bold uppercase tracking-widest">
                      <span className="w-8 h-px bg-current" />Scroll to explore
                    </p>
                  </div>
                </div>
                <div className={`relative z-10 flex items-center justify-center bg-red ${horizontal ? 'h-full p-10' : 'rounded-lg p-4'}`}>
                  <Frame item={video ?? cover} />
                </div>
              </section>

              {section('The problem', project.problem)}
              {section('What I built', project.built)}
              {section('Tech', project.tech)}
              {section('Results', project.results)}

              <section className="panel panel-status">
                <h2>Status</h2>
                <p className="text-sm leading-relaxed opacity-80">{project.status}</p>
              </section>

              <section className="panel panel-gallery space-y-4" aria-label="Gallery">
                <h2 className="self-stretch flex-none flex flex-col justify-center !border-0">Gallery</h2>
                {gallery.map((item) => (
                  <figure key={`${item.type}${item.src}`} className="flex flex-col items-center gap-3 flex-none">
                    <Frame item={item} zoom />
                    <figcaption className="text-sm opacity-80">{item.caption}</figcaption>
                  </figure>
                ))}
              </section>

              {buttons.length > 0 && (
                <section className="panel panel-text panel-links">
                  <h2>Links</h2>
                  <ul className="flex flex-wrap gap-3">
                    {buttons.map(([key, label]) => (
                      <li key={key}>
                        <a className="pill" href={links[key]} target="_blank" rel="noopener noreferrer">{label} ↗</a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
