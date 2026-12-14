import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import Lenis from 'lenis';
import { scrollPositionOf } from './track';

export { gsap };

const REDUCED = '(prefers-reduced-motion: reduce)';
// wide enough for the pinned, sideways layout
const PINNED = '(min-width: 1024px) and (min-height: 540px)';

export const prefersReduced = () => window.matchMedia(REDUCED).matches;

function useMedia(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener('change', update);
    return () => list.removeEventListener('change', update);
  }, [query]);
  return matches;
}

export const useReducedMotion = () => useMedia(REDUCED);

export function useScrollMode() {
  const reduced = useReducedMotion();
  const wide = useMedia(PINNED);
  if (reduced) return 'plain';
  return wide ? 'pinned' : 'stack';
}

// One smooth-scroll instance for the main page.
let lenis = null;
let locks = 0;

export function useSmoothScroll(reduced) {
  useEffect(() => {
    if (reduced) return undefined;
    lenis = new Lenis({ lerp: 0.09 });
    if (locks) lenis.stop();
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenis = null;
    };
  }, [reduced]);
}

// Holds the page still while a menu or project screen is open.
export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return undefined;
    locks += 1;
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      locks -= 1;
      if (locks) return;
      document.documentElement.style.overflow = '';
      lenis?.start();
    };
  }, [active]);
}

export function scrollToId(id) {
  const element = document.getElementById(id);
  if (!element) return;
  // wait a frame so a closing menu has released the scroll lock
  requestAnimationFrame(() => {
    const top = id === 'top' ? 0 : scrollPositionOf(element);
    if (top === null) element.scrollIntoView();
    else if (lenis) lenis.scrollTo(top, { duration: 1.4, force: true });
    else window.scrollTo(0, top);
  });
}

// Marks elements with data-reveal as "in" when they come on screen.
export function useReveal(ref, reduced) {
  useEffect(() => {
    if (reduced) return undefined;
    const root = ref.current;
    const nodes = root.matches('[data-reveal]') ? [root] : [...root.querySelectorAll('[data-reveal]')];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('in', entry.isIntersecting));
    }, { threshold: 0.15 });
    nodes.forEach((node) => { node.classList.add('reveal'); observer.observe(node); });
    return () => {
      observer.disconnect();
      nodes.forEach((node) => node.classList.remove('reveal', 'in'));
    };
  }, [ref, reduced]);
}
