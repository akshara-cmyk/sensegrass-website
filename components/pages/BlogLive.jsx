'use client';
// Live blog, as in version 1 of the website: posts published in the admin panel appear as soon as they are
// published, without rebuilding the site. The site's server reads them from the admin panel's database
// (GET /api/blogs, see server/api.mjs).
import React from 'react';
import Nav from './Nav';
import Footer from './Footer';
import { PostList, Article, ArticleCta } from './BlogParts';

// Blog list: starts with the posts built into the page, then adds any newer ones from the admin panel.
export function LivePostList({ initial, c, minRead }) {
  const [posts, setPosts] = React.useState(initial);
  React.useEffect(() => {
    let off = false;
    fetch('/api/blogs', { headers: { Accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (off || !j || !Array.isArray(j.data)) return;
        const known = new Set(initial.map((p) => p.slug));
        const fresh = j.data.filter((p) => p && p.slug && !known.has(p.slug));
        if (fresh.length) setPosts([...initial, ...fresh].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)));
      })
      .catch(() => {});
    return () => { off = true; };
  }, [initial]);
  return <PostList posts={posts} c={c} minRead={minRead} />;
}

// A post that was published after the site was built: its address (/blog/<name>/) is served by this page,
// which loads the post from the admin panel.
export function LiveArticle({ content }) {
  const c = content.blog.post;
  const [state, setState] = React.useState({ status: 'loading', post: null });
  React.useEffect(() => {
    const slug = (window.location.pathname.match(/^\/blog\/([a-z0-9-]+)\/?/) || [])[1];
    if (!slug || slug === 'live') { setState({ status: 'missing', post: null }); return; }
    fetch(`/api/blogs/${slug}`, { headers: { Accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (j && j.data) {
          setState({ status: 'ok', post: j.data });
          document.title = `${j.data.title} | Sensegrass`;
        } else setState({ status: 'missing', post: null });
      })
      .catch(() => setState({ status: 'missing', post: null }));
  }, []);
  return (
    <div className="bl">
      <Nav active="blog" content={content.nav} />
      <main id="main" tabIndex={-1}>
        {state.status === 'ok' ? (
          <Article post={state.post} c={c} />
        ) : (
          <section className="bl-phero">
            <div className="sg-wrap bl-narrow">
              <a className="bl-back" href="/blog/">← {c.back}</a>
              <p className="bl-live-msg" role="status">{state.status === 'loading' ? c.loading : c.notFound}</p>
            </div>
          </section>
        )}
        <ArticleCta c={c} />
      </main>
      <Footer content={content.footer} />
    </div>
  );
}
