// Blog list and article pages built ahead of time. Text lives in content/blog.json; posts come from
// content/blog/*.md and the admin panel. Newer admin-panel posts are added live (BlogLive.jsx).
import React from 'react';
import Nav from './Nav';
import Footer from './Footer';
import { Article, ArticleCta } from './BlogParts';
import { LivePostList } from './BlogLive';
import { postMinutes } from '@/lib/blog-format';
import './Blog.css';

// Only what the list needs (no article text), so the page stays small.
const listFields = (p) => ({
  slug: p.slug, title: p.title, date: p.date, category: p.category, summary: p.summary,
  cover: p.cover, coverFallback: p.coverFallback || '', coverAlt: p.coverAlt, externalUrl: p.externalUrl, minutes: postMinutes(p),
});

export function BlogList({ posts, content }) {
  const c = content.blog.listing;
  return (
    <div className="bl">
      <Nav active="blog" content={content.nav} />
      <main id="main" tabIndex={-1}>
        <section className="bl-hero">
          <div className="sg-wrap">
            <div className="bl-eyebrow"><span aria-hidden="true"></span>{c.eyebrow}</div>
            <h1 className="bl-h1">{c.title}</h1>
            <p className="bl-intro">{c.intro}</p>
          </div>
        </section>
        <section className="bl-list">
          <div className="sg-wrap">
            <LivePostList initial={posts.map(listFields)} c={c} minRead={content.blog.post.minRead} />
          </div>
        </section>
      </main>
      <Footer content={content.footer} />
    </div>
  );
}

export function BlogPost({ post, content }) {
  const c = content.blog.post;
  return (
    <div className="bl">
      <Nav active="blog" content={content.nav} />
      <main id="main" tabIndex={-1}>
        <Article post={{ ...post, minutes: postMinutes(post) }} c={c} />
        <ArticleCta c={c} />
      </main>
      <Footer content={content.footer} />
    </div>
  );
}
