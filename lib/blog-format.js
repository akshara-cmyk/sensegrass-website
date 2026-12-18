// Small formatting helpers for blog posts, safe to use in the browser.
export function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function readingMinutes(text) {
  return Math.max(1, Math.round((text || '').split(/\s+/).filter(Boolean).length / 220));
}
