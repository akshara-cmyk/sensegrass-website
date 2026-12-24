// Form receiver for the Sensegrass website. Runs next to the static site (nginx sends /api/* here) and saves
// entries in the same MongoDB database, collections and fields as version 1 of the website, so the admin panel
// keeps seeing them exactly as before:
//   POST /api/consult-form     -> collection "consultforms"     (Book a demo, Request the deck)
//   POST /api/subscribe-email  -> collection "subscribeemails"  (newsletter sign-up, if a form uses it)
//   GET  /api/blogs            -> blog posts published in the admin panel (newest first), like version 1
//   GET  /api/blogs/<address>  -> one of those posts, ready to show
//   GET  /api/health           -> {"ok":true}
//   GET  /api/health?db=1      -> {"ok":true,"database":"connected" | "not configured" | "unreachable"}
//
// Settings: the database address, from MONGODB_URI or a .env file in the project (see dburl.mjs); PORT (default 3001).
import http from 'node:http';
import { convert, isLive, listItem, LIVE_QUERY } from './blogs.mjs';
import { databaseUrl } from './dburl.mjs';

const EMAIL = /^\S+@\S+\.\S+$/;
const SUBJECTS = ['investment', 'collaboration', 'pilotTesting', 'solution', 'other'];
const CONSULT_SOURCES = ['contact_us_modal', 'contact_us_page', 'footer_quick_contact', 'other'];
const SUBSCRIBE_SOURCES = ['website_footer', 'contact_page', 'blog_page', 'landing_page', 'other'];
const str = (v, max = 5000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

// Turns a website form into a version-1 consultation entry.
export function toConsultation(body) {
  const form = str(body.form, 40);
  const name = str(body.name, 200) || [str(body.firstName, 100), str(body.lastName, 100)].filter(Boolean).join(' ');
  const [firstName, ...rest] = name.split(/\s+/).filter(Boolean);
  let subject = str(body.subject, 40);
  if (!SUBJECTS.includes(subject)) {
    const intent = str(body.intent, 40);
    subject = form === 'investor-deck' ? 'investment' : intent === 'pilot' ? 'pilotTesting' : intent === 'partner' ? 'collaboration' : form === 'demo' ? 'solution' : 'other';
  }
  const details = [
    form === 'investor-deck' ? 'Request: investor deck' : form === 'demo' ? 'Request: ' + ({ pilot: 'run a pilot', partner: 'partner with Sensegrass' }[str(body.intent, 40)] || 'book a demo') : '',
    str(body.industry, 200) && 'Industry: ' + str(body.industry, 200),
    str(body.solution, 200) && 'Solution: ' + str(body.solution, 200),
    str(body.product, 60) && 'Came from: ' + str(body.product, 60) + ' page',
    str(body.stage, 200) && 'Investor stage: ' + str(body.stage, 200),
  ].filter(Boolean);
  const message = [details.join('\n'), str(body.message)].filter(Boolean).join('\n\n');
  const source = CONSULT_SOURCES.includes(str(body.source, 40)) ? str(body.source, 40) : form ? 'contact_us_page' : 'contact_us_modal';
  return {
    firstName: firstName || '',
    lastName: rest.join(' ') || '-',
    email: str(body.email, 320).toLowerCase(),
    organizationName: str(body.organisation, 300) || str(body.organizationName, 300) || str(body.firm, 300),
    subject,
    message,
    source,
  };
}

function reply(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': res.getHeader('Cache-Control') || 'no-store' });
  res.end(JSON.stringify(data));
}

function readBody(req, limit = 32 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', (c) => { size += c.length; if (size > limit) { reject(Object.assign(new Error('too large'), { status: 413 })); req.destroy(); } else chunks.push(c); });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      try {
        if ((req.headers['content-type'] || '').includes('application/json')) resolve(raw ? JSON.parse(raw) : {});
        else resolve(Object.fromEntries(new URLSearchParams(raw)));
      } catch { reject(Object.assign(new Error('bad body'), { status: 400 })); }
    });
    req.on('error', reject);
  });
}

// A few requests per minute per visitor is plenty for these forms.
const hits = new Map();
function limited(ip) {
  const now = Date.now(), list = (hits.get(ip) || []).filter((t) => now - t < 60000);
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < 60000)) hits.delete(k);
  return list.length > 10;
}

// Live blog: posts are read from the admin panel's database when someone opens the blog (as version 1 did),
// kept for one minute so a busy page does not query the database on every visit.
const BLOG_TTL = 60 * 1000;
function blogReader(getDb) {
  let cache = null;
  return async () => {
    if (cache && Date.now() - cache.t < BLOG_TTL) return cache.posts;
    const db = await getDb();
    const rows = await db.collection('blogsubmissions').find(LIVE_QUERY).sort({ publishAt: -1 }).limit(200).toArray();
    const posts = [];
    for (const r of rows) if (isLive(r)) { const p = convert(r); if (p) posts.push(p); }
    posts.sort((a, b) => (a.publishAt < b.publishAt ? 1 : -1));
    cache = { t: Date.now(), posts };
    return posts;
  };
}

export function createHandler(getDb) {
  const readBlogs = blogReader(getDb);
  return async (req, res) => {
    const url = new URL(req.url, 'http://x');
    if (req.method === 'GET' && url.pathname === '/api/health') {
      if (!url.searchParams.has('db')) return reply(res, 200, { ok: true });
      // Lets whoever deploys the site check the database connection (no address or password is shown).
      let database = 'connected';
      try {
        const db = await Promise.race([getDb(), new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 8000))]);
        if (db && typeof db.command === 'function') await db.command({ ping: 1 });
      } catch (e) {
        database = /not set/i.test(String(e && e.message)) ? 'not configured' : 'unreachable';
      }
      res.setHeader('Cache-Control', 'no-store');
      return reply(res, 200, { ok: true, database });
    }
    if (req.method === 'GET' && /^\/api\/blogs\/?$|^\/api\/blogs\/[a-z0-9-]+\/?$/.test(url.pathname)) {
      let posts;
      try { posts = await readBlogs(); } catch (e) {
        console.error('Blog read failed:', String(e.message).replace(/mongodb(\+srv)?:\/\/\S+/g, '<hidden>'));
        return reply(res, 503, { success: false, error: 'Blog temporarily unavailable' });
      }
      const slug = url.pathname.replace(/^\/api\/blogs\/?/, '').replace(/\/$/, '');
      res.setHeader('Cache-Control', 'public, max-age=60');
      if (!slug) return reply(res, 200, { success: true, data: posts.map(listItem) });
      const post = posts.find((p) => p.slug === slug);
      if (!post) return reply(res, 404, { success: false, error: 'Not found' });
      return reply(res, 200, { success: true, data: { ...post, minutes: listItem(post).minutes } });
    }
    if (req.method !== 'POST' || !['/api/consult-form', '/api/subscribe-email'].includes(url.pathname)) return reply(res, 404, { success: false, error: 'Not found' });
    const ip = String(req.headers['x-real-ip'] || req.socket.remoteAddress || '');
    if (limited(ip)) return reply(res, 429, { success: false, error: 'Too many requests. Please try again in a minute.' });
    let body;
    try { body = await readBody(req); } catch (e) { return reply(res, e.status || 400, { success: false, error: 'Invalid request' }); }
    if (str(body.company) || str(body['company-website'])) return reply(res, 201, { success: true }); // spam trap filled in

    let db;
    try { db = await getDb(); } catch (e) {
      console.error('Database unavailable:', String(e.message).replace(/mongodb(\+srv)?:\/\/\S+/g, '<hidden>'));
      return reply(res, 503, { success: false, error: 'The form is temporarily unavailable. Please try again later.' });
    }
    const now = new Date();
    try {
      if (url.pathname === '/api/consult-form') {
        const c = toConsultation(body);
        if (!c.firstName || !c.email || !c.organizationName || !c.message) return reply(res, 400, { success: false, error: 'All fields are required' });
        if (!EMAIL.test(c.email)) return reply(res, 400, { success: false, error: 'Please provide a valid email address' });
        const col = db.collection('consultforms');
        const recent = await col.findOne({ email: c.email, submittedAt: { $gte: new Date(now - 24 * 3600 * 1000) } });
        if (recent) return reply(res, 429, { success: false, error: 'You have already submitted a consultation request recently. Please wait 24 hours before submitting again.' });
        await col.insertOne({ ...c, submittedAt: now, createdAt: now, updatedAt: now, __v: 0 });
        return reply(res, 201, { success: true, message: 'Thank you for your consultation request! We will get back to you soon.' });
      }
      const email = str(body.email, 320).toLowerCase();
      if (!email || !EMAIL.test(email)) return reply(res, 400, { success: false, error: 'Please provide a valid email address' });
      const col = db.collection('subscribeemails');
      if (await col.findOne({ email, isActive: true })) return reply(res, 409, { success: false, error: 'This email is already subscribed to our newsletter' });
      const source = SUBSCRIBE_SOURCES.includes(str(body.source, 40)) ? str(body.source, 40) : 'website_footer';
      await col.insertOne({ email, source, isActive: true, subscribedAt: now, createdAt: now, updatedAt: now, __v: 0 });
      return reply(res, 201, { success: true, message: 'Successfully subscribed to our newsletter!' });
    } catch (e) {
      if (e && e.code === 11000) return reply(res, 409, { success: false, error: 'This email is already subscribed to our newsletter' });
      console.error('Form save failed:', e && e.message);
      return reply(res, 500, { success: false, error: 'Failed to submit form. Please try again.' });
    }
  };
}

// Started directly (not imported by tests): connect to the database and listen.
if (import.meta.url === `file://${process.argv[1]}`) {
  const uri = databaseUrl();
  if (!uri) console.warn('No database address found (MONGODB_URI or .env): forms will answer "temporarily unavailable".');
  let clientPromise = null;
  const getDb = async () => {
    if (!uri) throw new Error('MONGODB_URI is not set');
    if (!clientPromise) {
      const { MongoClient } = await import('mongodb');
      clientPromise = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 }).connect().catch((e) => { clientPromise = null; throw e; });
    }
    return (await clientPromise).db();
  };
  const port = Number(process.env.PORT || 3001);
  http.createServer(createHandler(getDb)).listen(port, '127.0.0.1', () => console.log('Form API listening on 127.0.0.1:' + port));
}
