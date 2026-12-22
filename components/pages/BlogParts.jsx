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
      {post.html && post.html.trim() ? (
        <div className="sg-wrap bl-narrow">
          <div className="bl-prose" dangerouslySetInnerHTML={{ __html: post.html }} />
        </div>
      ) : null}
      <PdfDocument post={post} c={c} />
      <div className="sg-wrap bl-narrow">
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

// A designed PDF attached to a post, shown as its pages in the site's style, with Open and Download buttons.
// Each page opens full size (pinch-zoom on phones), so the small print stays readable.
export function PdfDocument({ post, c }) {
  const pages = post.pdfPages || [];
  if (!pages.length && !post.pdf) return null;
  const n = pages.length;
  const pad = (x) => String(x).padStart(2, '0');
  const file = post.pdf ? encodeURI(post.pdf) : '';
  const fileName = `${(post.title || 'document').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-')}.pdf`;
  return (
    <section className="sg-wrap bl-docwrap" aria-label={c.docLabel}>
      <div className="bl-doc-bar">
        <div>
          <div className="bl-doc-k">{c.docEyebrow}</div>
          <div className="bl-doc-n">{n ? `${n} ${c.docPages} · PDF` : 'PDF'}</div>
        </div>
        {file ? (
          <div className="bl-doc-actions">
            <a className="bl-btn bl-btn-ghost" href={file} target="_blank" rel="noopener">{c.openPdf} ↗</a>
            <a className="bl-btn bl-btn-light" href={file} download={fileName}>{c.downloadPdf} ↓</a>
          </div>
        ) : null}
      </div>
      {n ? (
        <ol className="bl-doc-pages">
          {pages.map((pg, i) => (
            <li key={pg.src}>
              <a className="bl-doc-page" href={pg.src} target="_blank" rel="noopener">
                <img
                  src={pg.sm || pg.src}
                  srcSet={pg.sm ? `${pg.sm} 800w, ${pg.src} 1600w` : undefined}
                  sizes="(max-width: 1000px) 100vw, 920px"
                  width={pg.width || undefined}
                  height={pg.height || undefined}
                  alt={pg.alt || `${c.docPage} ${i + 1}`}
                  loading={i ? 'lazy' : undefined}
                />
                <span className="bl-sr"> ({c.docZoom})</span>
              </a>
              <div className="bl-doc-num" aria-hidden="true">{c.docPage} {pad(i + 1)} / {pad(n)}</div>
            </li>
          ))}
        </ol>
      ) : null}
    </section>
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
