'use client';
// Generated from the approved design (Solutions). Text lives in content/solutions.json.
import React from 'react';
import { css, words, wordCount, maskWords } from '@/lib/dc';
import Footer from './Footer';
import Nav from './Nav';
import './Solutions.css';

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
      tabs: S.map((x, k) => ({ name: x.name, land: x.land, on: k === i ? 'true' : 'false', pick: () => this.setState({ s: k }), line: k === i ? '#102D27' : 'transparent', fg: k === i ? '#102D27' : '#566E70' })),
      status: c.status, badgeBg: badge[0], badgeFg: badge[1], headline: c.headline, problem: c.problem, solution: c.solution, caps: c.caps, who: c.who, cta: c.cta,
      workflow: (c.wf || []).map((t, k) => ({ n: '0' + (k + 1), t })),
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
        <section style={css("padding: 112px 0;")}>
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
            <div className="sg-g2" style={css("margin-top: 48px; display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 56px; align-items: start")}>
              <div>
                <span style={css(`display: inline-block; padding: 4px 8px; border-radius: 3px; font-family: var(--f-bc), sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 0.16em; background: ${v.badgeBg}; color: ${v.badgeFg}`)}>{v.status}</span>
                <h2 className="sg-h2" style={css("margin: 16px 0 0; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 44px; line-height: 1.08; color: #102D27")}>{v.headline}</h2>
                <div style={css("margin-top: 32px; display: grid; grid-template-columns: 1fr 1fr; gap: 24px")}>
                  <div style={css("border-top: 1px solid rgba(22,50,58,0.16); padding-top: 16px")}>
                    <div style={css("font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.2em; color: #4A6B55")}>{c.theProblemWhat.theProblem}</div>
                    <p style={css("margin: 8px 0 0; font-size: 15.5px; line-height: 1.6; color: #16323A")}>{v.problem}</p>
                  </div>
                  <div style={css("border-top: 1px solid rgba(22,50,58,0.16); padding-top: 16px")}>
                    <div style={css("font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.2em; color: #4A6B55")}>{c.theProblemWhat.whatSensegrassDoes}</div>
                    <p style={css("margin: 8px 0 0; font-size: 15.5px; line-height: 1.6; color: #16323A")}>{v.solution}</p>
                  </div>
                </div>
                <div style={css("margin-top: 32px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.2em; color: #4A6B55")}>{c.theProblemWhat.exampleWorkflow}</div>
                <ol style={css("margin: 12px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; border-top: 1px solid rgba(22,50,58,0.16)")}>
                  {(v.workflow || []).map((w, $index) => (
                    <React.Fragment key={$index}>
                      <li style={css("display: grid; grid-template-columns: 40px 1fr; padding: 14px 0; border-bottom: 1px solid rgba(22,50,58,0.16); font-size: 15px; color: #16323A")}>
                        <span style={css("font-family: var(--f-bc), sans-serif; color: #4A6B55")}>{w.n}</span>
                        {w.t}
                      </li>
                    </React.Fragment>
                  ))}
                </ol>
              </div>
              <aside style={css("padding: 32px; border-radius: 4px; background: #102D27; color: #FAF8F1")}>
                <div style={css("font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.2em; color: #B7C8A7")}>{c.theProblemWhat.keyCapabilities}</div>
                <div style={css("margin-top: 12px; font-size: 15px; line-height: 2; white-space: pre-line")}>{v.caps}</div>
                <div style={css("margin-top: 24px; padding-top: 20px; border-top: 1px solid rgba(250,248,241,0.16); font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.2em; color: #B7C8A7")}>{c.theProblemWhat.whoItIsFor}</div>
                <p style={css("margin: 8px 0 0; font-size: 15px; line-height: 1.6; color: rgba(250,248,241,0.82)")}>{v.who}</p>
                <a href="/demo/" style={css("display: inline-flex; align-items: center; margin-top: 28px; height: 44px; padding: 0 24px; border-radius: 4px; background: #B7C8A7; color: #102D27; font-size: 14px; font-weight: 500; text-decoration: none")}>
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
