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

// An image or video with its caption. If the image does not load, its replacement (media.fallback, with its
// own caption) is shown; if there is none or it fails too, the figure renders nothing.
export function Figure({ media, caption, wide }) {
  const [stage, setStage] = React.useState(0); // 0 original, 1 replacement, 2 nothing
  if (!media || !media.src || stage === 2) return null;
  const fb = media.fallback && media.fallback.src ? media.fallback : null;
  const showing = stage === 1 && fb ? fb : media;
  const cap0 = stage === 1 && fb ? fb.caption : caption;
  const failed = () => setStage((s) => (s === 0 && fb ? 1 : 2));
  const cap = cap0 && (cap0.label || cap0.text) ? (
    <figcaption>
      {cap0.label ? <span className="bl-cap-k">{cap0.label} </span> : null}
      {cap0.href ? <a href={cap0.href} target="_blank" rel="noopener noreferrer">{cap0.text || cap0.href}</a> : cap0.text}
    </figcaption>
  ) : null;
  return (
    <figure className={'bl-fig' + (wide ? ' bl-fig--wide' : '')}>
      {showing.type === 'video'
        ? <video controls preload="metadata" playsInline src={showing.src} onError={failed} />
        : <FigImg key={showing.src} src={showing.src} alt={showing.alt || ''} onGone={failed} />}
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
