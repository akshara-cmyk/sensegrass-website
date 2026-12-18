// Blog listing and article pages. Text lives in content/blog.json; posts in content/blog/*.md.
import React from 'react';
import Nav from './Nav';
import Footer from './Footer';
import { formatDate, readingMinutes } from '@/lib/blog';
import './Blog.css';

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
                <a className="bl-feature" href={`/blog/${first.slug}/`}>
                  <div className="bl-img">{first.cover ? <img src={first.cover} alt={first.coverAlt || ''} /> : <span className="bl-ph" aria-hidden="true"></span>}</div>
                  <div className="bl-fbody">
                    <div className="bl-meta">{formatDate(first.date)} · {readingMinutes(first.body)} {content.blog.post.minRead}</div>
                    <h2 className="bl-ftitle">{first.title}</h2>
                    {first.summary ? <p className="bl-sum">{first.summary}</p> : null}
                    <span className="bl-more">{c.readMore} →</span>
                  </div>
                </a>
                {rest.length ? (
                  <ul className="bl-grid">
                    {rest.map((p) => (
                      <li key={p.slug}>
                        <a className="bl-card" href={`/blog/${p.slug}/`}>
                          <div className="bl-img">{p.cover ? <img src={p.cover} alt={p.coverAlt || ''} loading="lazy" /> : <span className="bl-ph" aria-hidden="true"></span>}</div>
                          <div className="bl-meta">{formatDate(p.date)}</div>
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
