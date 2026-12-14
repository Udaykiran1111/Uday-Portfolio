import { useEffect, useRef, useState } from 'react';
import { prefersReduced } from '../lib/motion';

export function Placeholder({ label, className = '' }) {
  return (
    <div className={`placeholder ${className}`}>
      <span className="font-display text-2xl uppercase">To add</span>
      {label && <span className="text-xs opacity-60 break-all">{label}</span>}
    </div>
  );
}

// Muted video that only plays while it is on screen, unless the viewer paused it.
function Video({ item, autoPlay, controls, onRatio, onError }) {
  const ref = useRef(null);
  const inView = useRef(false);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const auto = autoPlay && !prefersReduced();

  useEffect(() => {
    const video = ref.current;
    if (!auto) {
      inView.current = false;
      video.pause();
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
      if (!entry.isIntersecting) video.pause();
      else if (!userPaused.current) video.play().catch(() => {});
    }, { threshold: 0.3 });
    observer.observe(video);
    return () => {
      inView.current = false;
      observer.disconnect();
    };
  }, [auto]);

  const toggle = () => {
    const video = ref.current;
    userPaused.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <video
        ref={ref}
        src={item.src}
        poster={item.poster}
        muted
        loop
        playsInline
        controls={controls}
        preload="metadata"
        onLoadedMetadata={(e) => onRatio(e.target.videoWidth / e.target.videoHeight)}
        onPlay={() => { userPaused.current = false; setPlaying(true); }}
        onPause={() => { if (inView.current) userPaused.current = true; setPlaying(false); }}
        onError={onError}
      />
      {!controls && autoPlay && (
        <button type="button" className="video-toggle" onClick={toggle} aria-label={playing ? 'Pause video' : 'Play video'}>
          {playing ? '❚❚ Pause' : '▶ Play'}
        </button>
      )}
    </>
  );
}

// A screenshot or video in a white mat. The frame takes the media's own shape,
// so nothing is ever stretched or cropped. Size it with the --w and --h
// (maximum width and height) CSS variables.
export function Frame({ item, className = '', controls = false, autoPlay = false, onClick }) {
  const [ratio, setRatio] = useState(16 / 10);
  const [failed, setFailed] = useState(false);

  let media;
  if (!item?.src || failed) {
    media = <Placeholder label={item?.src} />;
  } else if (item.type === 'video') {
    media = <Video item={item} autoPlay={autoPlay} controls={controls} onRatio={setRatio} onError={() => setFailed(true)} />;
  } else {
    media = (
      <img
        src={item.src}
        alt={item.alt ?? ''}
        loading="lazy"
        decoding="async"
        onLoad={(e) => setRatio(e.target.naturalWidth / e.target.naturalHeight)}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div className={`frame ${className}`} style={{ '--ratio': ratio }}>
      <div className="frame-media">
        {media}
        {onClick && <button type="button" className="frame-open" onClick={onClick} aria-label={`Open: ${item?.alt ?? 'project'}`} />}
      </div>
    </div>
  );
}
