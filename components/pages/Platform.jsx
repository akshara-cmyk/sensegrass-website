'use client';
// Generated from the approved design (Platform). Text lives in content/platform.json.
import React from 'react';
import { css, words, wordCount, maskWords } from '@/lib/dc';
import Footer from './Footer';
import Nav from './Nav';
import './Platform.css';

class Component extends React.Component {
  sgInit() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const upd = () => {
      const root = this._root; if (!root) return;
      const vh = window.innerHeight || 900, full = vh > 1600;
      root.querySelectorAll('[data-sgp]').forEach((el) => {
        const r = el.getBoundingClientRect(), m = el.getAttribute('data-sgp');
        let p = m === 'read' ? (vh * 0.9 - r.top) / (r.height + vh * 0.4) : m === 'float' ? (vh - r.top) / (vh + r.height) : (vh - r.top) / (vh * 0.85);
        if (full) p = m === 'float' ? 0.5 : 1;
        el.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(3));
      });
    };
    this._upd = upd; this._sc = () => requestAnimationFrame(upd);
    document.addEventListener('scroll', this._sc, true); window.addEventListener('resize', this._sc); upd();
  }
  sgStop() { if (this._sc) { document.removeEventListener('scroll', this._sc, true); window.removeEventListener('resize', this._sc); } }
  componentDidMount() {
    this.sgInit();
    const rows = this._root ? this._root.querySelectorAll('.pf-row') : [];
    if (!('IntersectionObserver' in window) || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      rows.forEach((r) => r.classList.add('is-on')); return;
    }
    this._io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-on'); this._io.unobserve(e.target); } }), { rootMargin: '0px 0px -25% 0px' });
    rows.forEach((r) => this._io.observe(r));
  }
  componentDidUpdate() { if (this._upd) this._upd(); }
  componentWillUnmount() { this.sgStop(); if (this._io) this._io.disconnect(); }

  _rv() {
    return { flow: this.props.content.data.flow || [] };
  }
  renderVals() { return Object.assign(this._rv(), { rootRef: (n) => { this._root = n; } }); }

  render() {
    const v = this.renderVals();
    const c = this.props.content;
    return (
      <div ref={v.rootRef} style={css("font-family: var(--f-barlow), system-ui, sans-serif; color: #16323A; background: #F3F2EB")}>
        <Nav active="platform" content={this.props.content && this.props.content.nav} />
        <main id="main" tabIndex={-1} style={css("outline: none")}>
        <section className="sg-hero" style={css("position: relative; overflow: hidden; background: #102D27; color: #FAF8F1; padding: 104px 0 96px")}>
          <div aria-hidden="true" className="sg-diamond" style={css("position: absolute; left: 82%; top: 50%; width: 380px; height: 380px; border: 1px solid rgba(183,200,167,0.28); transform: translate(-50%,-50%) rotate(45deg)")}>
            <div style={css("position: absolute; left: -4px; top: -4px; width: 7px; height: 7px; border-radius: 50%; background: #B7C8A7")}></div>
          </div>
          <div aria-hidden="true" className="sg-diamond-r" style={css("position: absolute; left: 82%; top: 50%; width: 220px; height: 220px; border: 1px solid rgba(250,248,241,0.14); transform: translate(-50%,-50%) rotate(45deg)")}></div>
          <div aria-hidden="true" className="sg-scan" style={css("position: absolute; top: 0; bottom: 0; width: 160px; background: linear-gradient(90deg, rgba(183,200,167,0), rgba(183,200,167,0.07), rgba(183,200,167,0))")}></div>
          <div className="sg-wrap sg-intro" style={css("position: relative")}>
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #B7C8A7")}>
              <span style={css("width: 24px; height: 1px; background: #B7C8A7")}></span>
              {c.hero.platformTheEnvironmentalAction}
            </div>
            <h1 className="sg-h1" style={css("margin: 22px 0 0; max-width: 900px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 64px; line-height: 1.04; color: #FAF8F1")}>{maskWords(c.hero.oneEngineThatSenses, 0)}</h1>
            <p style={css("margin: 24px 0 0; max-width: 640px; font-size: 18px; line-height: 1.6; color: rgba(250,248,241,0.8)")}>{c.hero.sensegrassConnectsSatelliteSenso}</p>
          </div>
        </section>
        {/* HOW IT WORKS: each stage with the architecture layer that runs it */}
        <section id="how-it-works" className="pf" style={css("padding: 112px 0")}>
          <div className="sg-wrap">
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #4A6B55")}>
              <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
              {c.howItWorks.howItWorks}
            </div>
            <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #102D27")}>{c.howItWorks.senseThinkActIn}</h2>
            <p style={css("margin: 16px 0 0; max-width: 560px; font-size: 17px; line-height: 1.6; color: #566E70")}>{c.howItWorks.intro}</p>
            <ol className="pf-flow" data-sgp="read">
              <span className="pf-rail" aria-hidden="true"><span className="pf-fill"></span></span>
              {(v.flow || []).map((s, k) => (
                <li key={k} className={'pf-row' + (k === 0 || (v.flow[k - 1] || {}).group !== s.group ? ' pf-first' : '')}>
                  <div className="pf-group">
                    {k === 0 || (v.flow[k - 1] || {}).group !== s.group ? (<>
                      <span className="pf-gname">{s.group}</span>
                      <span className="pf-gd">{s.groupD}</span>
                    </>) : null}
                  </div>
                  <span className="pf-dot" aria-hidden="true"></span>
                  <div className="pf-body">
                    <h3 className="pf-stage"><span className="pf-n">{s.n}</span>{s.t}</h3>
                    <p className="pf-d">{s.d}</p>
                    {(s.layers || []).map((l, j) => (
                      <div key={j} className="pf-layer">
                        <div className="pf-ll">{c.howItWorks.architectureLayer}</div>
                        <div className="pf-lt">{l.t}</div>
                        <p className="pf-ld">{l.d}</p>
                        <ul className="pf-items">
                          {String(l.items || '').split('\n').filter(Boolean).map((it, q) => <li key={q}>{it}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section style={css("padding: 96px 0; background: #102D27; color: #FAF8F1")}>
          <div className="sg-wrap" style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 24px 48px")}>
            <h2 className="sg-h2 sg-words" data-sgp="read" style={{ ...css("margin: 0; max-width: 720px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 52px; line-height: 1.05"), "--n": wordCount(c.seeTheEngine.seeTheEngineOn) }}>{words(c.seeTheEngine.seeTheEngineOn)}</h2>
            <div style={css("display: flex; flex-wrap: wrap; gap: 14px")}>
              <a href="/demo/" style={css("display: inline-flex; align-items: center; height: 44px; padding: 0 28px; border-radius: 4px; background: #B7C8A7; color: #102D27; font-size: 14px; font-weight: 500; text-decoration: none")}>
                <span className="sg-roll">
                  <span>{c.seeTheEngine.bookADemo}</span>
                </span>
              </a>
              <a href="/demo/" style={css("display: inline-flex; align-items: center; height: 44px; padding: 0 28px; border-radius: 4px; border: 0.8px solid rgba(250,248,241,0.55); color: #FAF8F1; font-size: 14px; font-weight: 500; text-decoration: none")}>
                <span className="sg-roll">
                  <span>{c.seeTheEngine.runAPilot}</span>
                </span>
              </a>
            </div>
          </div>
        </section>
        </main>
        <Footer  content={this.props.content && this.props.content.footer} />
      </div>
    );
  }
}

export default Component;
