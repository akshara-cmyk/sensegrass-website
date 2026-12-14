'use client';
// Counts every number in a figure such as "$18", "250+" or "10–15%" up from 0
// when it scrolls into view (1, 2, 3 … 18). The server renders the final value,
// so the real figure shows without JavaScript and for reduced-motion visitors.
import React from 'react';

const parts = (s) => String(s).split(/(\d+(?:[.,]\d+)?)/);

export default function CountUp({ value, duration = 1600 }) {
  const ref = React.useRef(null);
  const [p, setP] = React.useState(1);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    setP(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / duration);
        setP(1 - Math.pow(1 - k, 3));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value, duration]);
  const shown = parts(value).map((t, i) => {
    if (i % 2 === 0) return t;
    const n = parseFloat(t.replace(',', '.'));
    return p >= 1 ? t : String(Math.round(n * p));
  }).join('');
  return (
    <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>
      <span aria-hidden="true">{shown}</span>
      <span className="sg-sr">{value}</span>
    </span>
  );
}
