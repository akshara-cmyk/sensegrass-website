// Blog building blocks used both on pages built ahead of time and for posts loaded live from the admin panel.
// No server-only imports here.
import React from 'react';
import { formatDate } from '@/lib/blog-format';
import { Img, Figure, AuthorPhoto } from './BlogImg';

export const postHref = (p) => p.externalUrl || `/blog/${p.slug}/`;
export const postTarget = (p) => (p.externalUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {});

export function PostMeta({ p, extra }) {
  return <div className="bl-meta">{[p.category, formatDate(p.date), extra].filter(Boolean).join(' · ')}{p.externalUrl ? ' ↗' : ''}</div>;
}

export function Cover({ p, lazy }) {
  return (
    <div className="bl-img">
      {p.cover ? <Img src={p.cover} fallback={p.coverFallback} alt={p.coverAlt || ''} loading={lazy ? 'lazy' : undefined} /> : <span className="bl-ph" aria-hidden="true"></span>}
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

// Paragraphs and bullet lists of a structured post.
function Blocks({ items, className }) {
  if (!items || !items.length) return null;
  return (
    <div className={className}>
      {items.map((b, i) => (b.ul ? <ul key={i}>{b.ul.map((li, j) => <li key={j}>{li}</li>)}</ul> : <p key={i}>{b.p}</p>))}
    </div>
  );
}

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
);

// "About the author", as in version 1: photo, name with LinkedIn, and their note.
function Author({ post, c }) {
  if (!post.authorAbout && !post.authorImage) return null;
  return (
    <aside className="bl-author" aria-label={c.aboutAuthor}>
      <h2 className="bl-author-k">{c.aboutAuthor}</h2>
      <div className="bl-author-row">
        <AuthorPhoto src={post.authorImage} name={post.author} />
        <div>
          <div className="bl-author-n">
            <span>{post.author}</span>
            {post.authorLink ? <a className="bl-author-li" href={post.authorLink} target="_blank" rel="noopener noreferrer" aria-label={`${post.author}: ${c.linkedIn || 'LinkedIn'}`}><LinkedInIcon /></a> : null}
            {post.authorWebsite ? <a className="bl-author-web" href={post.authorWebsite} target="_blank" rel="noopener noreferrer">{c.website || 'Website'}</a> : null}
          </div>
          {post.authorAbout ? <p>{post.authorAbout}</p> : null}
          {post.authorAboutExtra ? <p>{post.authorAboutExtra}</p> : null}
        </div>
      </div>
    </aside>
  );
}

// Version 1's article layout: sections of text beside a picture (graphs, maps, photos) with its caption,
// alternating sides; a "stack" section has its picture full width under the text.
function Sections({ post, c }) {
  return (
    <div className="sg-wrap bl-mid">
      <Blocks items={post.intro} className="bl-lead" />
      {(post.sections || []).map((s, i) => (
        <section key={i} className={`bl-sec bl-sec--${s.arrange || 'side'}`}>
          {s.heading ? <h2 className="bl-sec-h">{s.heading}</h2> : null}
          {s.arrange === 'stack' ? (
            <>
              {s.sub ? <h3 className="bl-sec-sub">{s.sub}</h3> : null}
              <Blocks items={s.blocks} className="bl-sec-text" />
              <Figure media={s.media} caption={s.caption} wide />
            </>
          ) : (
            <div className="bl-sec-row">
              <div className="bl-sec-text">
                {s.sub ? <h3 className="bl-sec-sub">{s.sub}</h3> : null}
                <Blocks items={s.blocks} />
              </div>
              <Figure media={s.media} caption={s.caption} />
            </div>
          )}
          <Blocks items={s.after} className="bl-sec-text bl-sec-after" />
        </section>
      ))}
      {post.references && post.references.length ? (
        <section className="bl-refs">
          <h2>{c.references || 'References'}</h2>
          <ol>{post.references.map((r, i) => <li key={i}><a href={r} target="_blank" rel="noopener noreferrer">{r}</a></li>)}</ol>
        </section>
      ) : null}
      {post.wishes ? <p className="bl-wishes">{post.wishes}</p> : null}
      <Author post={post} c={c} />
    </div>
  );
}

// One article: title, byline, cover, then the text (version 1 layout, or Markdown), and the author.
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
      {post.cover ? <div className="sg-wrap bl-cover"><Img src={post.cover} fallback={post.coverFallback} alt={post.coverAlt || ''} /></div> : null}
      {post.layout === 'sections' ? <Sections post={post} c={c} /> : (
        <div className="sg-wrap bl-narrow">
          <div className="bl-prose" dangerouslySetInnerHTML={{ __html: post.html }} />
          <Author post={post} c={c} />
        </div>
      )}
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
