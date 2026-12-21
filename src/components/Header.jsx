import { useEffect, useRef, useState } from 'react';
import { contact, site } from '../content';
import { chapters } from '../chapters';
import { scrollToId, useScrollLock } from '../lib/motion';

export function MenuIcon() {
  return (
    <span className="menu-icon" aria-hidden="true">
      <span />
      <span />
    </span>
  );
}

// The two notched tabs: logo on the left, chapters and menu on the right.
// One header for every section, including the opening screen.
export function HeaderTabs({ onTop, setPanel, resume = false }) {
  return (
    <>
      <button type="button" className="tab tab-left" onClick={onTop} aria-label="Back to top">
        <span className="font-display text-3xl leading-none">{site.initials}<span className="text-red">.</span></span>
      </button>
      <div className="tab tab-right">
        {resume && (
          <a className="pill pill-sm pill-black" href={site.resume.href} target="_blank" rel="noopener noreferrer">Resume</a>
        )}
        <button type="button" className="text-xs font-bold uppercase tracking-widest whitespace-nowrap" onClick={() => setPanel('chapters')}>
          Chapters ▾
        </button>
        <button type="button" onClick={() => setPanel('menu')} aria-label="Open menu">
          <MenuIcon />
        </button>
      </div>
    </>
  );
}

// Fixed bar (after the opening screen), the chapter drawer and the full menu.
export default function Header({ panel, setPanel }) {
  const [pastOpening, setPastOpening] = useState(false);
  const closeRef = useRef({});
  useScrollLock(Boolean(panel));

  useEffect(() => {
    const update = () => setPastOpening(window.scrollY > window.innerHeight * 0.85);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!panel) return undefined;
    closeRef.current[panel]?.focus({ preventScroll: true });
    const onKey = (e) => e.key === 'Escape' && setPanel(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [panel, setPanel]);

  const go = (id) => {
    setPanel(null);
    scrollToId(id);
  };

  return (
    <>
      <header className={`site-header ${pastOpening ? 'is-visible' : ''}`} inert={!pastOpening}>
        <HeaderTabs onTop={() => go('top')} setPanel={setPanel} />
      </header>

      <div className={`scrim ${panel === 'chapters' ? 'is-open' : ''}`} onClick={() => setPanel(null)} />
      <aside className={`drawer ${panel === 'chapters' ? 'is-open' : ''}`} inert={panel !== 'chapters'} aria-label="Chapters">
        <div className="flex items-center justify-between">
          <span className="text-sm">Select your chapter</span>
          <button type="button" ref={(el) => { closeRef.current.chapters = el; }} className="close-tab" onClick={() => setPanel(null)}>
            Close
          </button>
        </div>
        <ol className="mt-10 flex flex-col gap-3">
          {chapters.map((chapter, i) => (
            <li key={chapter.id}>
              <button type="button" className="drawer-link" onClick={() => go(chapter.id)}>
                <sup>{String(i + 1).padStart(2, '0')}</sup>
                {chapter.name}
              </button>
            </li>
          ))}
        </ol>
      </aside>

      <nav className={`fullmenu ${panel === 'menu' ? 'is-open' : ''}`} inert={panel !== 'menu'} aria-label="Menu">
        <button type="button" ref={(el) => { closeRef.current.menu = el; }} className="fullmenu-close" onClick={() => setPanel(null)} aria-label="Close menu">
          ✕
        </button>
        <div className="fullmenu-main">
          <ul>
            {chapters.filter((c) => c.big).map((chapter, i) => (
              <li key={chapter.id} style={{ '--i': i }}>
                <button type="button" onClick={() => go(chapter.id)}>{chapter.name}</button>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-6 text-base">
            {chapters.filter((c) => !c.big).map((chapter) => (
              <button type="button" key={chapter.id} className="hover:text-red" onClick={() => go(chapter.id)}>{chapter.name}</button>
            ))}
          </div>
        </div>
        <div className="fullmenu-cards">
          <a className="menu-card" href={site.resume.href} target="_blank" rel="noopener noreferrer">
            <span>Download</span>
            <strong>{site.resume.label}</strong>
          </a>
          <a className="menu-card" href={contact.github} target="_blank" rel="noopener noreferrer">
            <span>Code</span>
            <strong>GitHub ↗</strong>
          </a>
          <a className="menu-card" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            <span>Connect</span>
            <strong>LinkedIn ↗</strong>
          </a>
        </div>
      </nav>
    </>
  );
}
