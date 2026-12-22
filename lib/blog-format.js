// Small formatting helpers for blog posts, safe to use in the browser.
export function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function readingMinutes(text) {
  return Math.max(1, Math.round((text || '').split(/\s+/).filter(Boolean).length / 220));
}

// Reading time for a whole post: its text, plus about a minute per page of an attached PDF.
export function postMinutes(p) {
  const pages = (p.pdfPages && p.pdfPages.length) || 0;
  const hasText = Boolean((p.body || '').trim());
  if (!pages) return readingMinutes(p.body);
  return (hasText ? readingMinutes(p.body) : 0) + pages;
}
