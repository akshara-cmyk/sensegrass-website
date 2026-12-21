'use client';
// Pictures in blog posts. Images uploaded through the admin panel live in its own storage (AWS S3); if one
// does not load, show the fallback picture if there is one, otherwise leave it out so the text closes up.
// Nothing is removed from the post, so pictures come back by themselves once the storage answers again.
import React from 'react';

export function Img({ src, fallback, alt = '', className, loading, width, height }) {
  const [state, setState] = React.useState({ src, failed: false });
  const ref = React.useRef(null);
  React.useEffect(() => { setState({ src, failed: false }); }, [src]);
  const fail = React.useCallback(() => {
    setState((s) => (fallback && s.src !== fallback ? { src: fallback, failed: false } : { ...s, failed: true }));
  }, [fallback]);
  // An image can fail before the page's script starts; check once it has.
  React.useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0 && el.getAttribute('src')) fail();
  }, [state.src, fail]);
  if (!state.src || state.failed) return null;
  return <img ref={ref} src={state.src} alt={alt} className={className} loading={loading} width={width} height={height} onError={fail} />;
}

// An image or video with its caption. Renders nothing when the image does not load.
export function Figure({ media, caption, wide }) {
  const [gone, setGone] = React.useState(false);
  if (!media || !media.src || gone) return null;
  const cap = caption && (caption.label || caption.text) ? (
    <figcaption>
      {caption.label ? <span className="bl-cap-k">{caption.label} </span> : null}
      {caption.href ? <a href={caption.href} target="_blank" rel="noopener noreferrer">{caption.text || caption.href}</a> : caption.text}
    </figcaption>
  ) : null;
  return (
    <figure className={'bl-fig' + (wide ? ' bl-fig--wide' : '')}>
      {media.type === 'video'
        ? <video controls preload="metadata" playsInline src={media.src} onError={() => setGone(true)} />
        : <FigImg src={media.src} alt={media.alt || ''} onGone={() => setGone(true)} />}
      {cap}
    </figure>
  );
}

function FigImg({ src, alt, onGone }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) onGone();
  }, [onGone]);
  return <img ref={ref} src={src} alt={alt} loading="lazy" onError={onGone} />;
}

// The author's photo, or their initials if there is none or it does not load.
export function AuthorPhoto({ src, name }) {
  const [failed, setFailed] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, [src]);
  const initials = String(name || '').split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
  if (!src || failed) return <span className="bl-author-ph" aria-hidden="true">{initials || 'S'}</span>;
  return <img ref={ref} className="bl-author-img" src={src} alt="" width="112" height="112" onError={() => setFailed(true)} />;
}
