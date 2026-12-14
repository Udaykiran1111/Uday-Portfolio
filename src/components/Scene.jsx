import { useLayoutEffect, useRef } from 'react';

// Blocks on the leading edge. [top %, height %, length %, colour] for a section
// arriving from the right, [left or right, bottom %, height %, width %, colour]
// for one arriving from below.
const FROM_RIGHT = [
  [0, 9, 62, 'accent'], [9, 24, 100, 'base'], [33, 4, 45, 'accent'], [37, 21, 70, 'accent'],
  [58, 8, 100, 'base'], [66, 16, 34, 'accent'], [82, 18, 82, 'base'],
];
const FROM_BELOW = [
  ['left', 0, 22, 101, 'base'], ['right', 22, 14, 70, 'base'], ['left', 22, 10, 18, 'accent'],
  ['left', 36, 30, 34, 'base'], ['right', 36, 34, 26, 'accent'], ['left', 70, 6, 46, 'accent'],
  ['right', 74, 26, 14, 'base'],
];

function Lead({ from, color, accent }) {
  const tone = (t) => (t === 'accent' ? accent : color);
  return (
    <div className={`lead lead-${from}`} aria-hidden="true">
      {from === 'left'
        ? FROM_RIGHT.map(([top, height, width, t]) => (
          <span key={top} style={{ top: `${top}%`, height: `calc(${height}% + 1px)`, width: `${width}%`, background: tone(t) }} />
        ))
        : FROM_BELOW.map(([side, bottom, height, width, t]) => (
          <span key={`${side}${bottom}`} style={{ [side]: '-3%', bottom: `${bottom}%`, height: `calc(${height}% + 1px)`, width: `${width}%`, background: tone(t), transformOrigin: side }} />
        ))}
    </div>
  );
}

// One section on the track.
//   enter: 'up' | 'left'   mode: 'cover' | 'push'   axis: 'y' | 'x'
//   hold(vw, vh, body): extra scroll the section stays for
//   onFrame({ enter, exit, p, shift, mode })
export default function Scene({
  id, enter = 'up', mode = 'cover', axis = 'y', hold, onFrame,
  className = '', lead, accent = '#E32219', children, ...rest
}) {
  const ref = useRef(null);
  const config = useRef({ hold, onFrame });

  useLayoutEffect(() => {
    config.current = { hold, onFrame };
  });
  useLayoutEffect(() => {
    ref.current.sceneConfig = {
      hold: (...args) => config.current.hold?.(...args) ?? 0,
      onFrame: (state) => config.current.onFrame?.(state),
    };
  }, []);

  return (
    <section id={id} ref={ref} className={`scene ${className}`} data-enter={enter} data-mode={mode} data-axis={axis} {...rest}>
      {lead && <Lead from={enter} color={lead} accent={accent} />}
      <div className="scene-clip">
        <div className="scene-body">{children}</div>
      </div>
    </section>
  );
}
