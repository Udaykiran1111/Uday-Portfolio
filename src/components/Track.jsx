import { useLayoutEffect, useRef } from 'react';
import { createTrack } from '../lib/track';

export default function Track({ mode, children }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const track = createTrack(ref.current, mode);
    return () => track.destroy();
  }, [mode]);

  return (
    <div ref={ref} className={`track track-${mode}`}>
      <div className="track-stage">{children}</div>
    </div>
  );
}
