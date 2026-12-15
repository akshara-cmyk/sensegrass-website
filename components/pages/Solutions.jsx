'use client';
// Generated from the approved design (Solutions). Text lives in content/solutions.json.
import React from 'react';
import { css, words, wordCount, maskWords } from '@/lib/dc';
import Footer from './Footer';
import Nav from './Nav';
import SolutionScene, { CapIcon } from '@/components/SolutionScene';
import './Solutions.css';

class Component extends React.Component {
  sgInit() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const upd = () => {
      const root = this._root; if (!root) return;
      const vh = window.innerHeight || 900, full = vh > 1600;
      root.querySelectorAll('[data-sgp]').forEach((el) => {
        const r = el.getBoundingClientRect(), m = el.getAttribute('data-sgp');
        let p = m === 'pin' ? -r.top / Math.max(1, r.height - vh) : m === 'read' ? (vh * 0.9 - r.top) / (r.height + vh * 0.4) : m === 'float' ? (vh - r.top) / (vh + r.height) : (vh - r.top) / (vh * 0.85);
        if (full && m !== 'pin') p = m === 'float' ? 0.5 : 1;
        el.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(3));
      });
    };
    this._upd = upd; this._sc = () => requestAnimationFrame(upd);
    document.addEventListener('scroll', this._sc, true); window.addEventListener('resize', this._sc); upd();
  }
  sgStop() { if (this._sc) { document.removeEventListener('scroll', this._sc, true); window.removeEventListener('resize', this._sc); } }
  componentDidMount() {
    this.sgInit();
    // /solutions/#terrainsync opens that tab (footer links)
    this._hash = () => {
      const h = decodeURIComponent(window.location.hash.slice(1)).toLowerCase();
      const k = this.props.content.data.solutions.findIndex((x) => String(x.name).toLowerCase().replace(/[^a-z0-9]/g, '') === h);
      if (k >= 0) this.setState({ s: k });
    };
    this._hash(); window.addEventListener('hashchange', this._hash);
  }
  componentDidUpdate() { if (this._upd) this._upd(); }
  componentWillUnmount() { this.sgStop(); window.removeEventListener('hashchange', this._hash); }

  constructor(p) { super(p); this.state = { s: 0 }; }
  _rv() {
    const S = this.props.content.data.solutions;
    const i = Math.max(0, Math.min(this.state.s, S.length - 1)), c = S[i] || {};
    const BADGE = { ESTABLISHED: ['#102D27', '#FAF8F1'], SCALING: ['rgba(99,134,109,0.18)', '#2F5A3E'], 'IN DEVELOPMENT': ['rgba(22,50,58,0.08)', '#4E6466'] };
    const badge = BADGE[String(c.status || '').trim().toUpperCase()] || BADGE['IN DEVELOPMENT'];
    return {
      tabs: S.map((x, k) => ({ name: x.name, land: x.land, on: k === i ? 'true' : 'false', pick: () => { this.setState({ s: k }); const bar = this._root && this._root.querySelector('.sv'); if (bar && bar.getBoundingClientRect().top < 0) bar.scrollIntoView(); }, line: k === i ? '#102D27' : 'transparent', fg: k === i ? '#102D27' : '#566E70' })),
      status: c.status, badgeBg: badge[0], badgeFg: badge[1], headline: c.headline, problem: c.problem, solution: c.solution, caps: c.caps, who: c.who, cta: c.cta,
      workflow: (c.wf || []).slice(0, 4).map((t, k) => ({ n: '0' + (k + 1), t })),
      key: String(c.name || '').toLowerCase().replace(/[^a-z0-9]/g, ''), name: c.name, land: c.land,
      capList: String(c.caps || '').split('\n').map((x) => x.trim()).filter(Boolean),
      whoList: String(c.who || '').split('\n').map((x) => x.trim()).filter(Boolean),
      industries: this.props.content.data.industries
    };
  }
  renderVals() { return Object.assign(this._rv(), { rootRef: (n) => { this._root = n; } }); }

  render() {
    const v = this.renderVals();
    const c = this.props.content;
    return (
      <div ref={v.rootRef} style={css("font-family: var(--f-barlow), system-ui, sans-serif; color: #16323A; background: #F3F2EB")}>
        <Nav active="solutions" content={this.props.content && this.props.content.nav} />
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
              {c.hero.solutions}
            </div>
            <h1 className="sg-h1" style={css("margin: 22px 0 0; max-width: 900px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 64px; line-height: 1.04; color: #FAF8F1")}>{maskWords(c.hero.oneEngineThreeLandscapes, 0)}</h1>
            <p style={css("margin: 24px 0 0; max-width: 640px; font-size: 18px; line-height: 1.6; color: rgba(250,248,241,0.8)")}>{c.hero.yieldsyncProvedTheEngine}</p>
          </div>
        </section>
        <section className="sv">
          <div className="sv-tabs-bar">
            <div className="sg-wrap">
              <div role="group" aria-label="Solutions" style={css("display: flex; flex-wrap: wrap; gap: 0; border-bottom: 1px solid rgba(22,50,58,0.16)")}>
                {(v.tabs || []).map((t, $index) => (
                  <React.Fragment key={$index}>
                    <button type="button" aria-pressed={t.on} onClick={t.pick} style={css(`display: flex; flex-direction: column; align-items: flex-start; gap: 2px; min-height: 64px; padding: 12px 28px 14px 0; margin-right: 28px; border: none; border-bottom: 2px solid ${t.line}; margin-bottom: -1px; background: transparent; cursor: pointer; font-family: inherit; text-align: left`)}>
                      <span style={css(`font-family: var(--f-bc), sans-serif; font-size: 22px; font-weight: 500; color: ${t.fg}`)}>{t.name}</span>
                      <span style={css("font-size: 12.5px; color: #566E70")}>{t.land}</span>
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
          {/* Scroll story: problem state cross-fades to the Sensegrass state, like the Living Rock */}
          <div key={'story' + v.key} className="sv-pin" data-sgp="pin">
            <div className="sv-stage">
              <div className="sv-scene sv-before"><SolutionScene kind={v.key} fixed={false} /></div>
              <div className="sv-scene sv-after"><SolutionScene kind={v.key} fixed={true} /></div>
              <span className="sv-scan" aria-hidden="true"></span>
              <div className="sv-shade" aria-hidden="true"></div>
              <div className="sg-wrap sv-copy">
                <div className="sv-meta">
                  <span className={'sv-badge' + (/ESTABLISHED/i.test(v.status || '') ? ' is-live' : '')}>{v.status}</span>
                  <span className="sv-land">{v.name} · {v.land}</span>
                </div>
                <h2 className="sv-h">{v.headline}</h2>
                <div className="sv-cards">
                  <div className="sv-card sv-c1">
                    <div className="sv-label">{c.theProblemWhat.theProblem}</div>
                    <p>{v.problem}</p>
                  </div>
                  <div className="sv-card sv-c2">
                    <div className="sv-label">{c.theProblemWhat.whatSensegrassDoes}</div>
                    <p>{v.solution}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="sg-wrap">
            {/* Workflow as a signal pipeline: a pulse travels the wave and lights each step */}
            <div className="sv-sec">
              <div className="sv-label sv-dark">{c.theProblemWhat.exampleWorkflow}</div>
              <div key={'wf' + v.key} className="sv-wave">
                <svg viewBox="0 0 1000 160" preserveAspectRatio="none" className="sv-wave-svg" aria-hidden="true">
                  <path id={'sv-path-' + v.key} d="M40 80 C 142 10, 245 10, 347 80 S 551 150, 653 80 S 858 10, 960 80" fill="none" stroke="rgba(16,45,39,0.18)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                  <path d="M40 80 C 142 10, 245 10, 347 80 S 551 150, 653 80 S 858 10, 960 80" className="sv-wave-trail" fill="none" stroke="#63866D" strokeWidth="2" vectorEffect="non-scaling-stroke" pathLength="1" />
                  <path d="M40 80 C 142 10, 245 10, 347 80 S 551 150, 653 80 S 858 10, 960 80" className="sv-wave-pulse" fill="none" stroke="#102D27" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" pathLength="1" />
                </svg>
                <ol className="sv-steps">
                  {(v.workflow || []).map((w, k) => (
                    <li key={k} className={'sv-step sv-s' + k}>
                      <span className="sv-node" aria-hidden="true"></span>
                      <span className="sv-sn">{w.n}</span>
                      <span className="sv-st">{w.t}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            {/* Key capabilities as icon tiles, then who it is for */}
            <div className="sv-sec sv-two">
              <div>
                <div className="sv-label sv-dark">{c.theProblemWhat.keyCapabilities}</div>
                <ul key={'cap' + v.key} className="sv-caps">
                  {v.capList.map((t, k) => (
                    <li key={k} style={{ animationDelay: (k * 80) + 'ms' }}>
                      <span className="sv-ci"><CapIcon name={t} /></span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <aside className="sv-who">
                <div className="sv-label">{c.theProblemWhat.whoItIsFor}</div>
                <ul>
                  {v.whoList.map((t, k) => <li key={k}>{t}</li>)}
                </ul>
                <a href={'/demo/?product=' + v.key} className="sv-cta">
                  <span className="sg-roll">
                    <span>{v.cta}</span>
                  </span>
                </a>
              </aside>
            </div>
          </div>
        </section>
        <section style={css("padding: 112px 0; background: #EAE8DE;")}>
          <div className="sg-wrap">
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #4A6B55")}>
              <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
              {c.bySectorWherever.bySector}
            </div>
            <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #102D27")}>{c.bySectorWherever.whereverLandBuildingsAnd}</h2>
            <div className="sg-g4" style={css("margin-top: 48px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid rgba(22,50,58,0.16); border-left: 1px solid rgba(22,50,58,0.16)")}>
              {(v.industries || []).map((i, $index) => (
                <React.Fragment key={$index}>
                  <div style={css("display: flex; flex-direction: column; gap: 10px; min-height: 170px; padding: 24px; border-right: 1px solid rgba(22,50,58,0.16); border-bottom: 1px solid rgba(22,50,58,0.16)")}>
                    <span style={css("font-family: var(--f-bc), sans-serif; font-size: 19px; font-weight: 500; color: #102D27")}>{i.t}</span>
                    <span style={css("font-size: 14px; line-height: 1.55; color: #566E70")}>{i.d}</span>
                    <span style={css("margin-top: auto; font-size: 12px; font-weight: 600; color: #4A6B55")}>{i.p}</span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
        <section style={css("padding: 96px 0; background: #102D27; color: #FAF8F1")}>
          <div className="sg-wrap" style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 24px 48px")}>
            <h2 className="sg-h2 sg-words" data-sgp="read" style={{ ...css("margin: 0; max-width: 720px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 52px; line-height: 1.05"), "--n": wordCount(c.notSureWhich.notSureWhichFits) }}>{words(c.notSureWhich.notSureWhichFits)}</h2>
            <div style={css("display: flex; flex-wrap: wrap; gap: 14px")}>
              <a href="/demo/" style={css("display: inline-flex; align-items: center; height: 44px; padding: 0 28px; border-radius: 4px; background: #B7C8A7; color: #102D27; font-size: 14px; font-weight: 500; text-decoration: none")}>
                <span className="sg-roll">
                  <span>{c.notSureWhich.talkToOurTeam}</span>
                </span>
              </a>
              <a href="/platform/" style={css("display: inline-flex; align-items: center; height: 44px; padding: 0 28px; border-radius: 4px; border: 0.8px solid rgba(250,248,241,0.55); color: #FAF8F1; font-size: 14px; font-weight: 500; text-decoration: none")}>
                <span className="sg-roll">
                  <span>{c.notSureWhich.seeThePlatform}</span>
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
