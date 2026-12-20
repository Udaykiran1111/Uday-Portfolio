import { useRef } from 'react';
import { bigLine } from '../content';
import { useReducedMotion } from '../lib/motion';
import { Frame } from './Media';
import Scene from './Scene';

// Pushes in from the right, then one giant line travels over a still picture.
export default function BigLine() {
  const text = useRef(null);
  const picture = useRef(null);
  const reduced = useReducedMotion();
  const travel = (vw) => (reduced ? 0 : (text.current?.offsetWidth ?? 0) + vw * 0.1);

  const onFrame = ({ enter, p, mode }) => {
    if (mode === 'plain') {
      text.current.style.transform = '';
      picture.current.style.transform = '';
      return;
    }
    const vw = document.documentElement.clientWidth;
    const x = vw * (0.55 + 0.15 * (1 - enter)) - p * travel(vw);
    text.current.style.transform = `translate3d(${x}px, 0, 0) skewX(-9deg)`;
    picture.current.style.transform = `scale(${0.88 + 0.16 * p})`;
  };

  return (
    <Scene className="dark-grid" enter="left" mode="push" lead="#050a1f" hold={travel} onFrame={onFrame} aria-label={bigLine.lines.join(' ')}>
      <div className="bigline-stage">
        <div ref={picture} className="bigline-picture">
          <Frame item={{ type: 'image', src: bigLine.image, alt: '' }} />
        </div>
        <p ref={text} aria-hidden="true" className={reduced ? 'relative font-display uppercase text-[min(9vw,4rem)] w-full text-center' : 'bigline-text'}>
          {bigLine.lines.map((line) => <span key={line} className="block">{line}</span>)}
        </p>
      </div>
    </Scene>
  );
}
