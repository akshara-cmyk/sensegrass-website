// Turns a blog post saved by the Sensegrass admin panel (adminfarmos, MongoDB collection "blogsubmissions")
// into the website's post format. Shared by the build step (scripts/sync_admin_blogs.mjs) and the live
// blog endpoint of the site's server (server/api.mjs), so both show a post the same way.
//
// The layout is version 1's article template (components/BlogPosts/new-template/blog-view.jsx and
// core/utils/blogData.js formatBlogData in the old code): an introduction, then up to five sections of text
// beside an image (graphs, maps, photos) with its caption, alternating sides; the third section's image runs
// full width below its text. Then references (the post's hyperLinks), the closing note (wishesText) and
// "About the author" with photo and LinkedIn.
//
// Images are kept exactly as the admin panel saved them (its S3 storage); the page hides one that does not
// load, so nothing is lost and images come back by themselves when the storage answers again.

// Which posts the website shows (the same rule version 1 used), newest first.
export const LIVE_QUERY = { isPublished: true, isLiveInWeb: true, alreadyInWeb: { $ne: true } };
export const isLive = (p, now = Date.now()) => p && p.isPublished && p.isLiveInWeb && !p.alreadyInWeb && (when(p.publishAt) || when(p.createdAt) || new Date(0)).getTime() <= now;

const clean = (s) => String(s ?? '').replace(/\r/g, '').replace(/\u00a0/g, ' ').replace(/[ \t]+/g, ' ').trim();
export const when = (v) => { const x = v && typeof v === 'object' && '$date' in v ? v.$date : v; const d = x ? new Date(x) : null; return d && !isNaN(d) ? d : null; };
const url = (s) => { const u = clean(s); return /^https?:\/\/\S+$/i.test(u) ? u : ''; };

// Plain text from the admin panel's form -> paragraphs and bullet lists: [{ p: '…' } | { ul: ['…'] }]
export function blocks(text) {
  const t = clean(text); if (!t) return [];
  const out = []; let list = [];
  const flush = () => { if (list.length) { out.push({ ul: list }); list = []; } };
  for (const raw of t.split('\n')) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    const m = line.match(/^[-•–*]\s*(.+)$/);
    if (m) list.push(m[1].trim()); else { flush(); out.push({ p: line }); }
  }
  flush();
  return out;
}

export const blockText = (bs) => (bs || []).map((b) => b.p || (b.ul || []).join(' ')).join(' ');

// All the words of a structured post (for reading time and search).
export function postText(p) {
  return [blockText(p.intro), ...(p.sections || []).map((s) => [s.heading, s.sub, blockText(s.blocks), blockText(s.after), s.caption?.text].join(' ')), p.wishes].join(' ');
}

function summary(text) {
  let s = clean(text).replace(/\s+/g, ' ');
  if (s.length > 180) { const cut = s.slice(0, 180); const i = cut.lastIndexOf('. '); s = i > 80 ? cut.slice(0, i + 1) : cut.replace(/\s+\S*$/, '') + '…'; }
  return s;
}

// A site photo for posts without a banner, and to show if the banner does not load.
const FALLBACK = ['/images/solutions/land-solution.webp', '/images/farm/sprout.webp', '/images/farm/golden.webp', '/images/farm/ploughed.webp',
  '/images/solutions/farm-solution.webp', '/images/farm/stubble.webp', '/images/forest/forest.webp', '/images/farm/green.webp'];
export const fallbackCover = (slug) => FALLBACK[[...String(slug)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % FALLBACK.length];

// The guest-post template (the admin panel's preview): sections 1, 2, 4 and 5 are text (with its heading) beside
// the picture, which is on the left in 2 and 5; section 3 is full width with its picture large below the text.
const ARRANGE = { 2: 'side-rev', 3: 'stack', 5: 'side-rev' };

// The author's other links (website, portfolio, organisation page, academic profiles), whatever the form calls
// them: every web address in the author's details other than LinkedIn and the photo. Each gets an icon by site.
const KIND = [[/linkedin\./i, 'linkedin'], [/scholar\.google\./i, 'scholar'], [/researchgate\./i, 'researchgate'], [/orcid\.org/i, 'orcid'],
  [/github\.com/i, 'github'], [/(twitter|x)\.com/i, 'x'], [/academia\.edu/i, 'academia']];
export const linkKind = (u) => (KIND.find(([re]) => re.test(u)) || [null, 'web'])[1];
function authorLinks(a) {
  const seen = new Set([url(a.linkedInUrl), url(a.imageUrl)]);
  const out = [];
  const add = (v) => {
    if (Array.isArray(v)) return v.forEach(add);
    if (v && typeof v === 'object') return add(v.url || v.link || v.href || v.value);
    const u = url(v);
    if (u && !seen.has(u) && !/\.(png|jpe?g|webp|gif|avif|svg)(\?|$)/i.test(u)) { seen.add(u); out.push({ url: u, kind: linkKind(u) }); }
  };
  for (const [k, v] of Object.entries(a)) if (!/^(imageUrl|linkedInUrl|email|name|paragraph)$/.test(k)) add(v);
  return out;
}

export function convert(p) {
  const d = p.data || {};
  const slug = clean(p.blogSlug).toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
  const date = when(p.publishAt) || when(p.createdAt);
  if (!slug || !date) return null;
  const title = clean(d.blogTitle) || slug;
  const a = d.authorDetails || {};
  const sections = [];
  for (let i = 1; i < 10; i++) {
    const s = d['section' + i]; if (!s) continue;
    const heading = clean(s.heading), img = url(s.imageUrl), cap = clean(s.imageCaption);
    const sec = { n: i, heading, headingInText: true, sub: '', blocks: blocks(s.paragraph), after: [], arrange: ARRANGE[i] || 'side' };
    if (img) sec.media = { type: /\.(mp4|webm|mov)(\?|$)/i.test(img) ? 'video' : 'image', src: img, alt: heading || title };
    if (cap) sec.caption = { text: cap, href: '' };
    if (sec.heading || sec.blocks.length || sec.media) sections.push(sec);
  }
  const banner = url(d.bannerImage);
  const post = {
    slug,
    title,
    date: date.toISOString().slice(0, 10),
    publishAt: date.toISOString(),
    author: clean(a.name) || 'Sensegrass',
    authorAbout: clean(a.paragraph),
    authorLink: url(a.linkedInUrl),
    authorWebsite: '',
    authorLinks: authorLinks(a),
    authorEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(a.email)) ? clean(a.email) : '',
    authorImage: url(a.imageUrl),
    category: 'Digital Agriculture',
    summary: summary(d.introParagraph),
    cover: banner || fallbackCover(slug),
    coverFallback: fallbackCover(slug),
    coverAlt: title,
    externalUrl: '',
    hidden: false,
    source: 'admin',
    layout: 'sections',
    intro: blocks(d.introParagraph),
    sections,
    references: (p.hyperLinks || []).map(url).filter(Boolean),
    wishes: clean(p.wishesText),
  };
  post.words = postText(post).split(/\s+/).filter(Boolean).length;
  return post;
}

// The parts of a post the blog list needs.
export const listItem = (p) => ({
  slug: p.slug, title: p.title, date: p.date, category: p.category, summary: p.summary,
  cover: p.cover, coverFallback: p.coverFallback || '', coverAlt: p.coverAlt, externalUrl: p.externalUrl || '',
  minutes: Math.max(1, Math.round((p.words || 0) / 220)),
});

// For a saved copy of posts: keep what the article shows (the author's email is shown under their name, as
// in version 1 and the admin panel's preview); drop anything else private, such as a phone number.
export function publicCopy(p) {
  const { data = {}, ...rest } = p;
  const d = { ...data }; delete d.email; // the submitter's contact address, not the author box
  const author = { ...(data.authorDetails || {}) }; delete author.phone;
  return { ...rest, data: { ...d, authorDetails: author } };
}
