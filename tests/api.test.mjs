// Tests for the form receiver (server/api.mjs) with an in-memory stand-in for the database.
// Run: node --test tests/api.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createHandler, toConsultation } from '../server/api.mjs';

function fakeDb() {
  const cols = {};
  const match = (doc, q) => Object.entries(q).every(([k, v]) => (v && v.$gte ? doc[k] >= v.$gte : doc[k] === v));
  return {
    cols,
    collection(name) {
      cols[name] ||= [];
      return { findOne: async (q) => cols[name].find((d) => match(d, q)) || null, insertOne: async (d) => { cols[name].push(d); return { acknowledged: true }; } };
    },
  };
}

async function serve(getDb) {
  const server = http.createServer(createHandler(getDb));
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  const post = (path, body, ip = '1.1.1.1') => fetch(base + path, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Real-IP': ip }, body: JSON.stringify(body) });
  return { server, post, base };
}

const demo = { form: 'demo', name: 'Asha Rao Kumar', email: 'Asha@Example.com', organisation: 'Green Farms', industry: 'Agriculture', solution: 'YieldSync', intent: 'pilot', product: 'yieldsync', message: 'Hello' };

test('maps the Book a demo form to a version-1 consultation', () => {
  const c = toConsultation(demo);
  assert.deepEqual(Object.keys(c).sort(), ['email', 'firstName', 'lastName', 'message', 'organizationName', 'source', 'subject']);
  assert.equal(c.firstName, 'Asha');
  assert.equal(c.lastName, 'Rao Kumar');
  assert.equal(c.email, 'asha@example.com');
  assert.equal(c.organizationName, 'Green Farms');
  assert.equal(c.subject, 'pilotTesting');
  assert.equal(c.source, 'contact_us_page');
  assert.match(c.message, /Request: run a pilot\nIndustry: Agriculture\nSolution: YieldSync\nCame from: yieldsync page\n\nHello/);
  assert.equal(toConsultation({ form: 'investor-deck', name: 'Li', email: 'a@b.co', firm: 'Fund' }).subject, 'investment');
  assert.equal(toConsultation({ form: 'investor-deck', name: 'Li', email: 'a@b.co', firm: 'Fund' }).lastName, '-');
});

test('saves an entry with the same fields as version 1, and blocks a repeat within 24 hours', async () => {
  const db = fakeDb();
  const { server, post } = await serve(async () => db);
  try {
    let r = await post('/api/consult-form', demo, '2.2.2.2');
    assert.equal(r.status, 201);
    const saved = db.cols.consultforms[0];
    for (const k of ['firstName', 'lastName', 'email', 'organizationName', 'subject', 'message', 'source', 'submittedAt', 'createdAt', 'updatedAt']) assert.ok(k in saved, k);
    assert.ok(saved.submittedAt instanceof Date);
    r = await post('/api/consult-form', demo, '2.2.2.2');
    assert.equal(r.status, 429);
    assert.match((await r.json()).error, /24 hours/);
    assert.equal(db.cols.consultforms.length, 1);
  } finally { server.close(); }
});

test('rejects missing fields and bad emails; ignores the spam trap', async () => {
  const db = fakeDb();
  const { server, post } = await serve(async () => db);
  try {
    assert.equal((await post('/api/consult-form', { form: 'demo', name: 'A', email: 'a@b.co' }, '3.3.3.3')).status, 400);
    assert.equal((await post('/api/consult-form', { ...demo, email: 'nope' }, '3.3.3.4')).status, 400);
    assert.equal((await post('/api/consult-form', { ...demo, email: 'x@y.co', company: 'bot' }, '3.3.3.5')).status, 201);
    assert.equal(db.cols.consultforms?.length || 0, 0);
  } finally { server.close(); }
});

test('newsletter sign-up matches version 1 and refuses duplicates', async () => {
  const db = fakeDb();
  const { server, post } = await serve(async () => db);
  try {
    assert.equal((await post('/api/subscribe-email', { email: 'Me@Site.com' }, '4.4.4.4')).status, 201);
    assert.equal((await post('/api/subscribe-email', { email: 'me@site.com' }, '4.4.4.4')).status, 409);
    assert.deepEqual(Object.keys(db.cols.subscribeemails[0]).sort(), ['__v', 'createdAt', 'email', 'isActive', 'source', 'subscribedAt', 'updatedAt']);
  } finally { server.close(); }
});

test('says "temporarily unavailable" when the database cannot be reached', async () => {
  const { server, post, base } = await serve(async () => { throw new Error('down'); });
  try {
    assert.equal((await post('/api/consult-form', demo, '5.5.5.5')).status, 503);
    assert.equal((await fetch(base + '/api/health')).status, 200);
  } finally { server.close(); }
});

test('live blog: lists published posts newest first and serves one post with its text', async () => {
  const rows = [
    { isPublished: true, isLiveInWeb: true, alreadyInWeb: false, blogSlug: 'older-post', publishAt: new Date('2026-01-01'), data: { blogTitle: 'Older', introParagraph: 'Intro text.', section1: { heading: 'Part one', paragraph: 'Body text.', imageUrl: 'https://farmos-prod.s3.ap-south-1.amazonaws.com/blogs/chart.png', imageCaption: 'Figure 1' }, authorDetails: { name: 'A. Writer', email: 'writer@example.com', linkedInUrl: 'https://www.linkedin.com/in/writer', websiteUrl: 'https://writer.example.org', academicProfileLinks: ['https://scholar.google.com/citations?user=abc', 'https://orcid.org/0000-0001'] }, email: 'submitter-private@example.com' } },
    { isPublished: true, isLiveInWeb: true, alreadyInWeb: false, blogSlug: 'new-post', publishAt: new Date('2026-12-01'), data: { blogTitle: 'Newest', introParagraph: 'Fresh.' } },
    { isPublished: true, isLiveInWeb: true, alreadyInWeb: false, blogSlug: 'future-post', publishAt: new Date(Date.now() + 864e5 * 30), data: { blogTitle: 'Later' } },
  ];
  const db = { collection: () => ({ find: () => ({ sort: () => ({ limit: () => ({ toArray: async () => rows }) }) }) }) };
  const { server, base } = await serve(async () => db);
  try {
    const list = await (await fetch(base + '/api/blogs')).json();
    assert.deepEqual(list.data.map((p) => p.slug), ['new-post', 'older-post']);
    assert.ok(!('body' in list.data[0]));
    const one = await (await fetch(base + '/api/blogs/older-post')).json();
    assert.equal(one.data.layout, 'sections');
    assert.equal(one.data.sections[0].heading, 'Part one');
    assert.deepEqual(one.data.sections[0].blocks, [{ p: 'Body text.' }]);
    assert.equal(one.data.author, 'A. Writer');
    assert.equal(one.data.sections[0].media.src, 'https://farmos-prod.s3.ap-south-1.amazonaws.com/blogs/chart.png', 'images are kept as the admin panel saved them');
    assert.equal(one.data.sections[0].caption.text, 'Figure 1');
    assert.equal(one.data.authorEmail, 'writer@example.com', 'the author box shows the email, as in the admin preview');
    assert.deepEqual(one.data.authorLinks.map((l) => l.kind), ['web', 'scholar', 'orcid'], 'other links get icons by site');
    assert.equal(one.data.sections[0].headingInText, true);
    assert.ok(!JSON.stringify(one).includes('submitter-private@example.com'));
    assert.equal((await fetch(base + '/api/blogs/future-post')).status, 404);
  } finally { server.close(); }
});

test('health check reports whether the database is set up', async () => {
  const run = async (getDb) => { const { server, base } = await serve(getDb); try { return await (await fetch(base + '/api/health?db=1')).json(); } finally { server.close(); } };
  assert.deepEqual(await run(async () => ({ command: async () => ({ ok: 1 }) })), { ok: true, database: 'connected' });
  assert.deepEqual(await run(async () => { throw new Error('MONGODB_URI is not set'); }), { ok: true, database: 'not configured' });
  assert.deepEqual(await run(async () => { throw new Error('connect ECONNREFUSED'); }), { ok: true, database: 'unreachable' });
});
