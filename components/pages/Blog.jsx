// Blog listing and article pages. Text lives in content/blog.json; posts in content/blog/*.md.
import React from 'react';
import Nav from './Nav';
import Footer from './Footer';
import { formatDate, readingMinutes } from '@/lib/blog';
import './Blog.css';

const href = (p) => p.externalUrl || `/blog/${p.slug}/`;
const ext = (p) => (p.externalUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {});
const Meta = ({ p, extra }) => (
  <div className="bl-meta">{[p.category, formatDate(p.date), extra].filter(Boolean).join(' · ')}{p.externalUrl ? ' ↗' : ''}</div>
);

function Eyebrow({ children }) {
  return (
    <div className="bl-eyebrow"><span aria-hidden="true"></span>{children}</div>
  );
}

export function BlogList({ posts, content }) {
  const c = content.blog.listing;
  const [first, ...rest] = posts;
  return (
    <div className="bl">
      <Nav active="blog" content={content.nav} />
      <main id="main" tabIndex={-1}>
        <section className="bl-hero">
          <div className="sg-wrap">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h1 className="bl-h1">{c.title}</h1>
            <p className="bl-intro">{c.intro}</p>
          </div>
        </section>
        <section className="bl-list">
          <div className="sg-wrap">
            {!first ? (
              <div className="bl-empty">
                <p>{c.empty}</p>
                <a className="bl-btn" href="/demo/">{c.emptyButton}</a>
              </div>
            ) : (
              <>
                <a className="bl-feature" href={href(first)} {...ext(first)}>
                  <div className="bl-img">{first.cover ? <img src={first.cover} alt={first.coverAlt || ''} /> : <span className="bl-ph" aria-hidden="true"></span>}</div>
                  <div className="bl-fbody">
                    <Meta p={first} extra={first.externalUrl ? '' : `${readingMinutes(first.body)} ${content.blog.post.minRead}`} />
                    <h2 className="bl-ftitle">{first.title}</h2>
                    {first.summary ? <p className="bl-sum">{first.summary}</p> : null}
                    <span className="bl-more">{c.readMore} →</span>
                  </div>
                </a>
                {rest.length ? (
                  <ul className="bl-grid">
                    {rest.map((p) => (
                      <li key={p.slug}>
                        <a className="bl-card" href={href(p)} {...ext(p)}>
                          <div className="bl-img">{p.cover ? <img src={p.cover} alt={p.coverAlt || ''} loading="lazy" /> : <span className="bl-ph" aria-hidden="true"></span>}</div>
                          <Meta p={p} />
                          <h3 className="bl-ctitle">{p.title}</h3>
                          {p.summary ? <p className="bl-sum">{p.summary}</p> : null}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </>
            )}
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
                <span>{readingMinutes(post.body)} {c.minRead}</span>
              </div>
            </div>
          </header>
          {post.cover ? (
            <div className="sg-wrap bl-cover"><img src={post.cover} alt={post.coverAlt || ''} /></div>
          ) : null}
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
        <section className="bl-cta">
          <div className="sg-wrap bl-narrow">
            <p>{c.ctaTitle}</p>
            <a className="bl-btn bl-btn-light" href="/demo/">{c.ctaButton}</a>
          </div>
        </section>
      </main>
      <Footer content={content.footer} />
    </div>
  );
}
