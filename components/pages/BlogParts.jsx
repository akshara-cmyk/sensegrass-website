// Blog building blocks used both on pages built ahead of time and for posts loaded live from the admin panel.
// No server-only imports here.
import React from 'react';
import { formatDate } from '@/lib/blog-format';

export const postHref = (p) => p.externalUrl || `/blog/${p.slug}/`;
export const postTarget = (p) => (p.externalUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {});

export function PostMeta({ p, extra }) {
  return <div className="bl-meta">{[p.category, formatDate(p.date), extra].filter(Boolean).join(' · ')}{p.externalUrl ? ' ↗' : ''}</div>;
}

export function Cover({ p, lazy }) {
  return (
    <div className="bl-img">
      {p.cover ? <img src={p.cover} alt={p.coverAlt || ''} loading={lazy ? 'lazy' : undefined} /> : <span className="bl-ph" aria-hidden="true"></span>}
    </div>
  );
}

// The list of posts: the newest one large, the rest in a grid.
export function PostList({ posts, c, minRead }) {
  const [first, ...rest] = posts;
  if (!first) {
    return (
      <div className="bl-empty">
        <p>{c.empty}</p>
        <a className="bl-btn" href="/demo/">{c.emptyButton}</a>
      </div>
    );
  }
  return (
    <>
      <a className="bl-feature" href={postHref(first)} {...postTarget(first)}>
        <Cover p={first} />
        <div className="bl-fbody">
          <PostMeta p={first} extra={first.externalUrl ? '' : `${first.minutes} ${minRead}`} />
          <h2 className="bl-ftitle">{first.title}</h2>
          {first.summary ? <p className="bl-sum">{first.summary}</p> : null}
          <span className="bl-more">{c.readMore} →</span>
        </div>
      </a>
      {rest.length ? (
        <ul className="bl-grid">
          {rest.map((p) => (
            <li key={p.slug}>
              <a className="bl-card" href={postHref(p)} {...postTarget(p)}>
                <Cover p={p} lazy />
                <PostMeta p={p} />
                <h3 className="bl-ctitle">{p.title}</h3>
                {p.summary ? <p className="bl-sum">{p.summary}</p> : null}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}

// One article: title, byline, cover, text, author box.
export function Article({ post, c }) {
  return (
    <article>
      <header className="bl-phero">
        <div className="sg-wrap bl-narrow">
          <a className="bl-back" href="/blog/">← {c.back}</a>
          {post.category ? <div className="bl-cat">{post.category}</div> : null}
          <h1 className="bl-ptitle">{post.title}</h1>
          <div className="bl-pmeta">
            <span>{c.by} {post.author}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.minutes} {c.minRead}</span>
          </div>
        </div>
      </header>
      {post.cover ? <div className="sg-wrap bl-cover"><img src={post.cover} alt={post.coverAlt || ''} /></div> : null}
      <div className="sg-wrap bl-narrow">
        <div className="bl-prose" dangerouslySetInnerHTML={{ __html: post.html }} />
        {post.authorAbout ? (
          <aside className="bl-author">
            {post.authorImage ? <img src={post.authorImage} alt="" width="72" height="72" /> : null}
            <div>
              <div className="bl-author-k">{c.aboutAuthor}</div>
              <div className="bl-author-n">{post.authorLink ? <a href={post.authorLink} target="_blank" rel="noopener noreferrer">{post.author}</a> : post.author}</div>
              <p>{post.authorAbout}</p>
            </div>
          </aside>
        ) : null}
      </div>
    </article>
  );
}

export function ArticleCta({ c }) {
  return (
    <section className="bl-cta">
      <div className="sg-wrap bl-narrow">
        <p>{c.ctaTitle}</p>
        <a className="bl-btn bl-btn-light" href="/demo/">{c.ctaButton}</a>
      </div>
    </section>
  );
}
