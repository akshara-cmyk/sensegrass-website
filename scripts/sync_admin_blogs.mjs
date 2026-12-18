// Fetches the blog posts published in the Sensegrass admin panel (adminfarmos) and writes them to
// content/blog-admin/*.json, which the blog pages read alongside content/blog/*.md. Runs before every build.
//
// The admin panel saves posts in its MongoDB database (collection "blogsubmissions"). A post appears on the
// website when it is published and live there (isPublished, isLiveInWeb) and its publish date has passed.
//
// Settings (environment variables, kept in the hosting settings, never in the code):
//   MONGODB_URI           database address with password. Server-side only: never give it a NEXT_PUBLIC_ name.
//                         (Docker: pass it as a build secret named mongodb_uri.)
//   ADMIN_BLOGS_FILE      optional: read posts from an exported JSON file instead of the database (for testing)
//
// Without either setting the step is skipped and the site builds with the posts in content/blog only.
// If the database cannot be reached the build carries on with the posts fetched last time (if any).
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(root, 'content', 'blog-admin');

function secret() {
  if (process.env.MONGODB_URI) return process.env.MONGODB_URI.trim();
  for (const f of ['/run/secrets/mongodb_uri']) if (fs.existsSync(f)) return fs.readFileSync(f, 'utf8').trim();
  return '';
}

async function load() {
  if (process.env.ADMIN_BLOGS_FILE) {
    return JSON.parse(fs.readFileSync(process.env.ADMIN_BLOGS_FILE, 'utf8').replace(/^\uFEFF/, ''));
  }
  const uri = secret();
  if (!uri) return null;
  const { MongoClient } = await import('mongodb');
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 15000 });
  try {
    await client.connect();
    return await client.db().collection('blogsubmissions').find({ isPublished: true, isLiveInWeb: true }).sort({ publishAt: -1 }).toArray();
  } finally {
    await client.close().catch(() => {});
  }
}

// ---------- conversion (same rules as the one-off import of the old posts) ----------
const clean = (s) => String(s ?? '').replace(/\r/g, '').replace(/\u00a0/g, ' ').replace(/[ \t]+/g, ' ').trim();
const when = (v) => { const x = v && typeof v === 'object' && '$date' in v ? v.$date : v; const d = x ? new Date(x) : null; return d && !isNaN(d) ? d : null; };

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
  if (okCache.has(url)) return okCache.get(url);
  let ok = false;
  try {
    const r = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(8000) });
    ok = r.ok && /^image\//.test(r.headers.get('content-type') || 'image/');
  } catch { ok = false; }
  okCache.set(url, ok);
  return ok;
}

const FALLBACK = ['/images/solutions/land-solution.webp', '/images/farm/sprout.webp', '/images/farm/golden.webp', '/images/farm/ploughed.webp',
  '/images/solutions/farm-solution.webp', '/images/farm/stubble.webp', '/images/forest/forest.webp', '/images/farm/green.webp'];
const pick = (slug) => FALLBACK[[...slug].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % FALLBACK.length];

async function convert(p) {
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

// ---------- run ----------
let posts;
try {
  posts = await load();
} catch (e) {
  console.warn('admin blog sync: could not read the admin panel\'s database (' + String(e.message || e).replace(/mongodb(\+srv)?:\/\/\S+/g, '<hidden>') + '). Using the posts fetched last time.');
  process.exit(0);
}
if (!posts) { console.log('admin blog sync: skipped (no MONGODB_URI set)'); process.exit(0); }

const now = Date.now();
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
let n = 0, skipped = 0, missing = 0;
for (const p of posts) {
  if (!p.isPublished || !p.isLiveInWeb || p.alreadyInWeb) { skipped++; continue; }
  const post = await convert(p);
  if (!post || Date.parse(post.publishAt) > now) { skipped++; continue; }
  missing += post._missingImages; delete post._missingImages;
  fs.writeFileSync(path.join(OUT, post.slug + '.json'), JSON.stringify(post, null, 2));
  n++;
}
console.log(`admin blog sync: ${n} posts from the admin panel${skipped ? `, ${skipped} skipped (not live, scheduled, or already on the site)` : ''}${missing ? `, ${missing} images left out because they did not load` : ''}`);
