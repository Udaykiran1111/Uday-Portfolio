import { useRef } from 'react';
import { useReducedMotion, useReveal } from '../lib/motion';

// A heading whose letters rise out of a mask when it comes on screen.
// `lines` is a list of [text, className] pairs.
export default function Title({ lines, className = '', as = 'h2' }) {
  const Tag = as;
  const ref = useRef(null);
  useReveal(ref, useReducedMotion());
  let n = 0;

  return (
    <Tag ref={ref} data-reveal="title" className={`font-display uppercase ${className}`} aria-label={lines.map(([text]) => text).join(' ')}>
      {lines.map(([text, tone]) => (
        <span key={text} className={`block ${tone ?? ''}`} aria-hidden="true">
          {text.split(' ').map((word, w) => (
            // words stay whole; the space between them can wrap
            <span key={`${word}${w}`}>
              {w > 0 && ' '}
              <span className="word">
                {[...word].map((letter, i) => {
                  n += 1;
                  return <span key={i} className="letter" style={{ '--d': `${n * 22}ms` }}>{letter}</span>;
                })}
              </span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
