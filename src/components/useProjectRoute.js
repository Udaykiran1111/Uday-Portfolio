import { useCallback, useEffect, useRef, useState } from 'react';
import { projects, site } from '../content';
import { scrollToId } from '../lib/motion';

const slugFromPath = () => {
  const slug = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1];
  return projects.some((p) => p.slug === slug) ? slug : null;
};

// /projects/<slug> opens that project over the main page, which stays where it is.
export default function useProjectRoute() {
  const [slug, setSlug] = useState(slugFromPath);
  const [initialSlug] = useState(slug);
  const slugRef = useRef(slug);

  useEffect(() => {
    slugRef.current = slug;
    const project = projects.find((p) => p.slug === slug);
    document.title = `${project ? `${project.title} | ` : ''}${site.name} | Portfolio`;
  }, [slug]);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    if (!slugFromPath() && window.location.pathname !== '/') window.history.replaceState(null, '', '/');
    const onPop = () => setSlug(slugFromPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const open = useCallback((next) => {
    window.history.pushState({ fromSite: true }, '', `/projects/${next}`);
    setSlug(next);
  }, []);

  const close = useCallback(() => {
    if (window.history.state?.fromSite) {
      window.history.back();
      return;
    }
    // arrived by a direct link: go to that project's chapter
    const current = slugRef.current;
    window.history.replaceState(null, '', '/');
    setSlug(null);
    scrollToId(`project-${current}`);
  }, []);

  return { slug, initialSlug, open, close };
}
