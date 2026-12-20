import { useEffect, useRef, useState } from 'react';

export function Placeholder({ label, className = '' }) {
  return (
    <div className={`placeholder ${className}`}>
      <span className="font-display text-lg uppercase">No image</span>
      {label && <span className="text-xs opacity-60 break-all">{label}</span>}
    </div>
  );
}

// Anything can ask the viewer to open an image or a demo video.
// eslint-disable-next-line react-refresh/only-export-components
export const openViewer = (item) => window.dispatchEvent(new CustomEvent('viewer:open', { detail: item }));

const driveId = (url) => url?.match(/\/file\/d\/([^/?#]+)/)?.[1];
const drivePreview = (url) => (driveId(url) ? `https://drive.google.com/file/d/${driveId(url)}/preview` : null);

// Full-screen overlay: an enlarged image, or the demo video. The video plays from
// the local file when it exists, otherwise the Google Drive preview is shown.
export function Viewer() {
  const [item, setItem] = useState(null);
  const [localFailed, setLocalFailed] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    const open = (e) => { setLocalFailed(false); setItem(e.detail); };
    window.addEventListener('viewer:open', open);
    return () => window.removeEventListener('viewer:open', open);
  }, []);

  useEffect(() => {
    if (!item) return undefined;
    const opener = document.activeElement;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      e.stopImmediatePropagation();
      setItem(null);
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      opener?.focus?.({ preventScroll: true });
    };
  }, [item]);

  if (!item) return null;
  const preview = drivePreview(item.drive);
  const useLocal = item.type === 'video' && item.local && !localFailed;

  let body;
  if (item.type !== 'video') {
    body = <img className="viewer-media" src={item.src} alt={item.alt ?? ''} />;
  } else if (useLocal) {
    body = (
      <video className="viewer-media" src={item.local} poster={item.poster} controls autoPlay playsInline onError={() => setLocalFailed(true)} />
    );
  } else if (preview) {
    body = <iframe className="viewer-media viewer-frame" src={preview} title={item.alt} allow="autoplay; fullscreen" allowFullScreen />;
  } else {
    body = <p className="viewer-media">The demo video is not available.</p>;
  }

  return (
    <div className="viewer" role="dialog" aria-modal="true" aria-label={item.alt ?? 'Media'} data-lenis-prevent onClick={() => setItem(null)}>
      <button ref={closeRef} type="button" className="close-tab viewer-close" onClick={() => setItem(null)}>Close</button>
      <div className="viewer-body" onClick={(e) => e.stopPropagation()}>
        {body}
        <p className="viewer-caption">
          <span>{item.caption}</span>
          {item.type === 'video' && item.drive && (
            <a className="pill" href={item.drive} target="_blank" rel="noopener noreferrer">Watch full demo ↗</a>
          )}
        </p>
      </div>
    </div>
  );
}

// A screenshot, or a video shown as its poster with a play button, in a white
// mat. The frame takes the media's own shape, so nothing is stretched or
// cropped. Size it with the --w and --h (maximum width and height) CSS variables.
//   onClick: what a click on an image does (default: enlarge it)
export function Frame({ item, className = '', onClick, zoom = false }) {
  const [ratio, setRatio] = useState(16 / 10);
  const [failed, setFailed] = useState(false);
  const isVideo = item?.type === 'video';
  const src = isVideo ? item.poster : item?.src;

  const media = !src || failed
    ? <Placeholder label={item?.alt} />
    : (
      <img
        src={src}
        alt={item.alt ?? ''}
        loading="lazy"
        decoding="async"
        onLoad={(e) => setRatio(e.target.naturalWidth / e.target.naturalHeight)}
        onError={() => setFailed(true)}
      />
    );

  let action = null;
  if (isVideo) {
    action = (
      <button type="button" className="frame-open frame-play" onClick={() => openViewer(item)} aria-label={`Play: ${item.alt}`}>
        <span aria-hidden="true">▶</span>
      </button>
    );
  } else if (onClick || zoom) {
    action = <button type="button" className="frame-open" onClick={onClick ?? (() => openViewer(item))} aria-label={`Open: ${item?.alt ?? 'image'}`} />;
  }

  return (
    <div className={`frame ${className}`} style={{ '--ratio': ratio }}>
      <div className="frame-media">
        {media}
        {action}
      </div>
    </div>
  );
}
