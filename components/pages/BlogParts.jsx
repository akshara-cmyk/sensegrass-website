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

const ICON_PATHS = {
  web: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-2.9a15.7 15.7 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8zM12 4.1c.8 1.2 1.5 2.5 1.9 3.9h-3.8c.4-1.4 1.1-2.7 1.9-3.9zM4.3 14a8 8 0 0 1 0-4h3.3a16.5 16.5 0 0 0 0 4H4.3zm.8 2h2.9c.3 1.3.8 2.5 1.4 3.6A8 8 0 0 1 5.1 16zM8 8H5.1a8 8 0 0 1 4.3-3.6C8.8 5.5 8.3 6.7 8 8zm4 11.9c-.8-1.2-1.5-2.5-1.9-3.9h3.8c-.4 1.4-1.1 2.7-1.9 3.9zm2.3-5.9H9.7a14.7 14.7 0 0 1 0-4h4.6a14.7 14.7 0 0 1 0 4zm.3 5.6c.6-1.1 1.1-2.3 1.4-3.6h2.9a8 8 0 0 1-4.3 3.6zm1.8-5.6a16.5 16.5 0 0 0 0-4h3.3a8 8 0 0 1 0 4h-3.3z',
  scholar: 'M12 3 1 9l11 6 9-4.9V17h2V9L12 3zm-6 9.2v4.3C6 18.4 8.7 20 12 20s6-1.6 6-3.5v-4.3l-6 3.3-6-3.3z',
  github: 'M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.3 1.9 1.3 1.1 1.8 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z',
  x: 'M18.2 2H21l-6.5 7.4L22 22h-6l-4.7-6.1L5.9 22H3l7-8L2.5 2h6.1l4.2 5.6L18.2 2zm-1 18h1.7L7.4 3.9H5.6L17.2 20z',
};
const LINK_LABEL = { web: 'Website', scholar: 'Google Scholar', researchgate: 'ResearchGate', orcid: 'ORCID', github: 'GitHub', x: 'X (Twitter)', academia: 'Academia.edu', linkedin: 'LinkedIn' };
function LinkIcon({ kind }) {
  if (kind === 'researchgate' || kind === 'orcid') return <span className="bl-author-badge" aria-hidden="true">{kind === 'orcid' ? 'iD' : 'RG'}</span>;
  const d = ICON_PATHS[kind === 'academia' ? 'scholar' : kind] || ICON_PATHS.web;
  return <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d={d} /></svg>;
}
const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };

// "About the author", as in the admin panel's preview: photo, name with LinkedIn and their other links as
// icons, their email, and their note.
function Author({ post, c }) {
  if (!post.authorAbout && !post.authorImage && !post.authorEmail) return null;
  const links = post.authorLinks || (post.authorWebsite ? [{ url: post.authorWebsite, kind: 'web' }] : []);
  return (
    <aside className="bl-author" aria-label={c.aboutAuthor}>
      <h2 className="bl-author-k">{c.aboutAuthor}</h2>
      <div className="bl-author-row">
        <AuthorPhoto src={post.authorImage} name={post.author} />
        <div>
          <div className="bl-author-n">
            <span>{post.author}</span>
            {post.authorLink ? <a className="bl-author-li" href={post.authorLink} target="_blank" rel="noopener noreferrer" aria-label={`${post.author}: ${c.linkedIn || 'LinkedIn'}`} title="LinkedIn"><LinkedInIcon /></a> : null}
            {links.map((l) => (
              <a key={l.url} className="bl-author-ic" href={l.url} target="_blank" rel="noopener noreferrer" aria-label={`${post.author}: ${LINK_LABEL[l.kind] || hostOf(l.url)}`} title={l.kind === 'web' ? hostOf(l.url) : LINK_LABEL[l.kind]}><LinkIcon kind={l.kind} /></a>
            ))}
          </div>
          {post.authorEmail ? <a className="bl-author-mail" href={`mailto:${post.authorEmail}`}>{post.authorEmail}</a> : null}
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
          {s.heading && (!s.headingInText || s.arrange === 'stack') ? <h2 className="bl-sec-h">{s.heading}</h2> : null}
          {s.arrange === 'stack' ? (
            <>
              {s.sub ? <h3 className="bl-sec-sub">{s.sub}</h3> : null}
              <Blocks items={s.blocks} className="bl-sec-text" />
              <Figure media={s.media} caption={s.caption} wide />
            </>
          ) : (
            <div className="bl-sec-row">
              <div className="bl-sec-text">
                {s.heading && s.headingInText ? <h2 className="bl-sec-h">{s.heading}</h2> : null}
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
      {post.pdfPages && post.pdfPages.length ? (
        <>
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
        </>
      ) : (
        // The guest-post template: the banner with the title across its foot, then the date.
        <header className="bl-thero">
          <div className="sg-wrap bl-mid">
            <a className="bl-back" href="/blog/">← {c.back}</a>
            {post.cover ? (
              <div className="bl-banner">
                <Img src={post.cover} fallback={post.coverFallback} alt={post.coverAlt || ''} />
                <h1 className="bl-banner-t">{post.title}</h1>
              </div>
            ) : <h1 className="bl-ptitle">{post.title}</h1>}
            <time className="bl-tdate" dateTime={post.date}>{formatDate(post.date)}</time>
          </div>
        </header>
      )}
      {post.layout === 'sections' ? <Sections post={post} c={c} /> : (
        <>
          {post.html && post.html.trim() ? (
            <div className="sg-wrap bl-narrow">
              <div className="bl-prose" dangerouslySetInnerHTML={{ __html: post.html }} />
            </div>
          ) : null}
          <PdfDocument post={post} c={c} />
          <div className="sg-wrap bl-narrow">
            <Author post={post} c={c} />
          </div>
        </>
      )}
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
