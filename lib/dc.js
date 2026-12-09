import React from 'react';

// Turns an inline CSS string ("position: absolute; --t: 0.2") into a React style object.
const cache = new Map();
export function css(str) {
  if (!str) return undefined;
  const hit = cache.get(str);
  if (hit) return hit;
  const out = {};
  // split on ; that are not inside parentheses (url(), rgba(), calc() ...)
  let depth = 0, cur = '';
  const decls = [];
  for (const ch of str) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ';' && depth === 0) { decls.push(cur); cur = ''; } else cur += ch;
  }
  decls.push(cur);
  for (const d of decls) {
    const i = d.indexOf(':');
    if (i < 0) continue;
    const prop = d.slice(0, i).trim();
    const val = d.slice(i + 1).trim();
    if (!prop || val === '') continue;
    if (prop.startsWith('--')) out[prop] = val;
    else out[prop.replace(/^-(webkit|moz|ms)-/, (m, p) => p.charAt(0).toUpperCase() + p.slice(1) + '-')
      .replace(/-([a-z])/g, (m, c) => c.toUpperCase())] = val;
  }
  if (cache.size > 5000) cache.clear();
  cache.set(str, out);
  return out;
}

const splitWords = (text) => String(text || '').trim().split(/\s+/).filter(Boolean);

export const wordCount = (text) => splitWords(text).length;

// Word-by-word reveal: each word is a span the page's scroll script fades in.
export function words(text) {
  const w = splitWords(text);
  return w.map((word, i) => (
    <React.Fragment key={i}>
      <span className="w" style={{ '--i': i }}>{word}</span>{i < w.length - 1 ? ' ' : null}
    </React.Fragment>
  ));
}

// Headline words that rise out of a mask, staggered from `start`.
export function maskWords(text, start = 0) {
  const w = splitWords(text);
  return w.map((word, i) => (
    <React.Fragment key={i}>
      <span className="sg-mask"><span style={{ '--i': start + i }}>{word}</span></span>{i < w.length - 1 ? ' ' : null}
    </React.Fragment>
  ));
}
