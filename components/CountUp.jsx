'use client';
// Counts every number in a figure such as "$18", "250+" or "10–15%" up from 0
// when it scrolls into view (1, 2, 3 … 18). The server renders the final value,
// so the real figure shows without JavaScript and for reduced-motion visitors.
import React from 'react';

// A number is either grouped with commas ("12,000", "1,250.5", or Indian style "1,20,000")
// or plain ("18", "2.4"). Grouped numbers always end in ",ddd"; any other comma is left
// as text, so "1,5" stays "1,5".
const NUM = /(\d{1,3}(?:,\d{2,3})*,\d{3}(?:\.\d+)?|\d+(?:\.\d+)?)/;
const parts = (s) => String(s).split(NUM);

// The in-between value of one number at progress p (0 to 1), written the same way as
// the final one: same decimals, same thousands commas and same leading zeros.
function tween(t, p) {
  const raw = t.replace(/,/g, '');
  const [whole, frac = ''] = raw.split('.');
  const dec = frac.length;
  const n = parseFloat(raw) * p;
  if (t.includes(',')) {
    const locale = /,\d{2},/.test(t) ? 'en-IN' : 'en-US';
    return n.toLocaleString(locale, { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }
  const [w, f] = n.toFixed(dec).split('.');
  const padded = whole.length > 1 && whole[0] === '0' ? w.padStart(whole.length, '0') : w;
  return f === undefined ? padded : padded + '.' + f;
}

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
    return p >= 1 ? t : tween(t, p);
  }).join('');
  return (
    <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>
      <span aria-hidden="true">{shown}</span>
      <span className="sg-sr">{value}</span>
    </span>
  );
}
