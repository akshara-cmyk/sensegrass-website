// Turns a blog post saved by the Sensegrass admin panel (adminfarmos, MongoDB collection "blogsubmissions")
// into the website's post format. Shared by the build step (scripts/sync_admin_blogs.mjs) and the live
// blog endpoint of the site's server (server/api.mjs), so both show a post the same way.

// Which posts the website shows (the same rule version 1 used), newest first.
export const LIVE_QUERY = { isPublished: true, isLiveInWeb: true, alreadyInWeb: { $ne: true } };
export const isLive = (p, now = Date.now()) => p && p.isPublished && p.isLiveInWeb && !p.alreadyInWeb && (when(p.publishAt) || when(p.createdAt) || new Date(0)).getTime() <= now;

const clean = (s) => String(s ?? '').replace(/\r/g, '').replace(/\u00a0/g, ' ').replace(/[ \t]+/g, ' ').trim();
export const when = (v) => { const x = v && typeof v === 'object' && '$date' in v ? v.$date : v; const d = x ? new Date(x) : null; return d && !isNaN(d) ? d : null; };

function prose(text) {
  const t = clean(text); if (!t) return '';
  const out = []; let list = [];
  const flush = () => { if (list.length) { out.push(list.map((l) => '- ' + l).join('\n')); list = []; } };
  for (const raw of t.split('\n')) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    const m = line.match(/^[-•–*]\s*(.+)$/);
    if (m) list.push(m[1].trim()); else { flush(); out.push(line.replace(/^(#+)/, '\\$1')); }
  }
  flush();
  return out.join('\n\n');
}

function summary(text) {
  let s = clean(text).replace(/\s+/g, ' ');
  if (s.length > 180) { const cut = s.slice(0, 180); const i = cut.lastIndexOf('. '); s = i > 80 ? cut.slice(0, i + 1) : cut.replace(/\s+\S*$/, '') + '…'; }
  return s;
}

// Images live in the admin panel's storage. Only use the ones that actually load.
const okCache = new Map();
async function loads(url) {
  if (!url || !/^https:\/\//.test(url)) return false;
  const hit = okCache.get(url);
  if (hit && Date.now() - hit.t < 30 * 60 * 1000) return hit.ok; // re-check images every 30 minutes
  let ok = false;
  try {
    const r = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(8000) });
    ok = r.ok && /^image\//.test(r.headers.get('content-type') || 'image/');
  } catch { ok = false; }
  okCache.set(url, { ok, t: Date.now() });
  return ok;
}

const FALLBACK = ['/images/solutions/land-solution.webp', '/images/farm/sprout.webp', '/images/farm/golden.webp', '/images/farm/ploughed.webp',
  '/images/solutions/farm-solution.webp', '/images/farm/stubble.webp', '/images/forest/forest.webp', '/images/farm/green.webp'];
const pick = (slug) => FALLBACK[[...slug].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % FALLBACK.length];

export async function convert(p) {
  const d = p.data || {};
  const slug = clean(p.blogSlug).toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
  const date = when(p.publishAt) || when(p.createdAt);
  if (!slug || !date) return null;
  const title = clean(d.blogTitle) || slug;
  const a = d.authorDetails || {};
  const parts = [prose(d.introParagraph)];
  let missing = 0;
  for (let i = 1; i < 10; i++) {
    const s = d['section' + i]; if (!s) continue;
    const img = clean(s.imageUrl);
    const show = img && await loads(img);
    if (img && !show) missing++;
    parts.push([
      clean(s.heading) ? '## ' + clean(s.heading) : '',
      prose(s.paragraph),
      show ? `![${clean(s.heading || title).replace(/[[\]]/g, '')}](${img})` + (clean(s.imageCaption) ? `\n*${clean(s.imageCaption)}*` : '') : '',
    ].filter(Boolean).join('\n\n'));
  }
  if (p.wishesText) parts.push('*' + clean(p.wishesText) + '*');
  const links = (p.hyperLinks || []).map(clean).filter((l) => /^https?:\/\//.test(l));
  if (links.length) parts.push('## References\n\n' + links.map((l) => `- <${l}>`).join('\n'));
  const banner = clean(d.bannerImage);
  const cover = banner && await loads(banner) ? banner : '';
  const authorImage = clean(a.imageUrl) && await loads(clean(a.imageUrl)) ? clean(a.imageUrl) : '';
  return {
    slug,
    title,
    date: date.toISOString().slice(0, 10),
    publishAt: date.toISOString(),
    author: clean(a.name) || 'Sensegrass',
    authorAbout: clean(a.paragraph),
    authorLink: clean(a.linkedInUrl) || clean(a.websiteUrl),
    authorImage,
    category: 'Digital Agriculture',
    summary: summary(d.introParagraph),
    cover: cover || pick(slug),
    coverAlt: cover ? title : 'Sensegrass field imagery',
    coverIsFallback: !cover,
    externalUrl: '',
    hidden: false,
    source: 'admin',
    body: parts.filter(Boolean).join('\n\n'),
    _missingImages: missing + (banner && !cover ? 1 : 0),
  };
}

