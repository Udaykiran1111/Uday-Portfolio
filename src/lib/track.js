// Drives every section from the one scroll position.
//
// pinned (wide screens): all sections share one screen. Each next one slides in
//   from below or from the right, either over the last one ("cover") or pushing
//   it out ("push"). One pixel of scroll is one pixel of movement.
// stack (phones): normal scrolling, with each section held while the next one
//   slides up over it.
// plain (reduced motion): an ordinary page.

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

let current = null;

export function createTrack(space, mode) {
  let scenes = [];
  let raf = 0;

  const read = () => {
    scenes = [...space.querySelectorAll('.scene')].map((el) => ({
      el,
      body: el.querySelector(':scope > .scene-clip > .scene-body'),
      config: el.sceneConfig ?? {},
      enter: el.dataset.enter,
      push: el.dataset.mode === 'push',
      axis: el.dataset.axis,
      lags: [...el.querySelectorAll('[data-lag]')],
      last: '',
    }));
  };

  const reset = (scene) => {
    scene.el.style.cssText = '';
    scene.body.style.cssText = '';
    scene.lags.forEach((node) => { node.style.translate = ''; });
  };

  const measure = () => {
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    let end = 0;
    scenes.forEach((scene, i) => {
      scene.last = '';
      const hold = scene.config.hold?.(vw, vh, scene.body) ?? 0;
      if (mode === 'pinned') {
        const overflow = scene.axis === 'x'
          ? Math.max(0, scene.body.scrollWidth - vw)
          : Math.max(0, scene.body.offsetHeight - vh);
        const enterLength = i === 0 ? 0 : (scene.enter === 'left' ? vw : vh);
        const start = end + enterLength;
        Object.assign(scene, { overflow, hold, enterStart: end, enterLength, start, vw, vh });
        end = start + overflow + hold;
      } else {
        const bodyHeight = scene.body.offsetHeight;
        const height = Math.max(bodyHeight, vh) + hold;
        const overflow = Math.max(0, bodyHeight - vh);
        scene.el.style.height = hold ? `${height}px` : '';
        scene.el.style.top = `${Math.min(0, vh - height)}px`;
        scene.body.style.top = `${Math.min(0, vh - bodyHeight)}px`;
        Object.assign(scene, { overflow, hold, enterStart: end - vh, enterLength: vh, start: end, vw, vh });
        end += height;
      }
    });
    space.style.height = mode === 'pinned' ? `${end + window.innerHeight}px` : '';
  };

  const draw = () => {
    raf = 0;
    const s = window.scrollY - space.offsetTop;
    scenes.forEach((scene, i) => {
      const next = scenes[i + 1];
      const enter = i === 0 ? 1 : clamp((s - scene.enterStart) / scene.enterLength);
      const exit = next ? clamp((s - next.enterStart) / next.enterLength) : 0;
      const travel = clamp(s - scene.start, 0, scene.overflow + scene.hold);
      const shift = Math.min(travel, scene.overflow);
      const p = scene.hold ? clamp((travel - scene.overflow) / scene.hold) : 0;

      const key = `${enter.toFixed(4)} ${exit.toFixed(4)} ${travel.toFixed(1)}`;
      if (key === scene.last) return;
      scene.last = key;

      if (mode === 'pinned') {
        const seen = (i === 0 || enter > 0) && exit < 1;
        // transparent rather than hidden, so its links can still be tabbed to
        scene.el.style.opacity = seen ? '' : '0';
        scene.el.style.pointerEvents = seen ? '' : 'none';
        let x = scene.enter === 'left' ? (1 - enter) * scene.vw : 0;
        let y = scene.enter === 'up' ? (1 - enter) * scene.vh : 0;
        if (next?.push) {
          if (next.enter === 'left') x -= exit * scene.vw;
          else y -= exit * scene.vh;
        }
        scene.el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        scene.body.style.transform = scene.axis === 'x'
          ? `translate3d(${-shift}px, 0, 0)`
          : `translate3d(0, ${-shift}px, 0)`;
      }

      // the slanted blocks on the leading edge grow and then tuck away
      scene.el.style.setProperty('--lead', Math.sin(Math.PI * enter).toFixed(3));
      scene.lags.forEach((node) => { node.style.translate = `0 ${(1 - enter) * Number(node.dataset.lag)}px`; });
      scene.config.onFrame?.({ enter, exit, p, shift, mode });
    });
  };

  const schedule = () => { if (!raf) raf = requestAnimationFrame(draw); };

  // where to scroll so that an element is in view
  const positionOf = (element) => {
    const scene = scenes.find((sc) => sc.el === element.closest('.scene'));
    if (!scene) return null;
    let offset = 0;
    if (element !== scene.el) {
      const a = element.getBoundingClientRect();
      const b = scene.body.getBoundingClientRect();
      offset = mode === 'pinned' && scene.axis === 'x' ? a.left - b.left : a.top - b.top - (scene.axis === 'x' ? 0 : 80);
      offset = mode === 'pinned' ? clamp(offset, 0, scene.overflow) : Math.max(0, offset);
    }
    return space.offsetTop + scene.start + offset;
  };

  // keyboard users: bring whatever takes focus onto the screen
  const onFocus = (e) => {
    if (mode === 'plain' || !space.contains(e.target)) return;
    // after the browser's own attempt to scroll to it
    requestAnimationFrame(() => {
      const r = e.target.getBoundingClientRect();
      const front = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (front && (e.target === front || e.target.contains(front) || front.contains(e.target))) return;
      const top = positionOf(e.target);
      if (top !== null) window.scrollTo(0, top);
    });
  };

  const refresh = () => {
    const before = mode === 'pinned' ? scenes.findLast((sc) => window.scrollY - space.offsetTop >= sc.start) : null;
    const into = before ? window.scrollY - space.offsetTop - before.start : 0;
    const oldStart = before?.start;
    measure();
    // keep the same section on screen when its position moves
    if (before && before.start !== oldStart) window.scrollTo(0, space.offsetTop + before.start + into);
    draw();
  };

  let observer;
  let timer;
  if (mode !== 'plain') {
    read();
    measure();
    draw();
    observer = new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(refresh, 120); });
    scenes.forEach((scene) => observer.observe(scene.body));
    window.addEventListener('resize', refresh);
    window.addEventListener('scroll', schedule, { passive: true });
    document.addEventListener('focusin', onFocus);
  } else {
    read();
    scenes.forEach((scene) => scene.config.onFrame?.({ enter: 1, exit: 0, p: 0, shift: 0, mode }));
  }

  const track = {
    positionOf: (element) => (mode === 'plain' ? null : positionOf(element)),
    destroy() {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      observer?.disconnect();
      window.removeEventListener('resize', refresh);
      window.removeEventListener('scroll', schedule);
      document.removeEventListener('focusin', onFocus);
      scenes.forEach(reset);
      space.style.height = '';
      if (current === track) current = null;
    },
  };
  current = track;
  return track;
}

export const scrollPositionOf = (element) => current?.positionOf(element) ?? null;
