'use client';
// Generated from the approved design (Impact). Text lives in content/impact.json.
import React from 'react';
import { css, words, wordCount, maskWords } from '@/lib/dc';
import CountUp from '@/components/CountUp';
import Footer from './Footer';
import Nav from './Nav';
import './Impact.css';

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
  componentDidMount() { this.sgInit(); }
  componentDidUpdate() { if (this._upd) this._upd(); }
  componentWillUnmount() { this.sgStop(); }

  _rv() {
    return {
      results: this.props.content.data.results,
      cases: this.props.content.data.cases,
      awards: this.props.content.data.awards,
      rules: this.props.content.data.rules
    };
  }
  renderVals() { return Object.assign(this._rv(), { rootRef: (n) => { this._root = n; } }); }

  render() {
    const v = this.renderVals();
    const c = this.props.content;
    return (
      <div ref={v.rootRef} style={css("font-family: var(--f-barlow), system-ui, sans-serif; color: #16323A; background: #F3F2EB")}>
        <Nav active="impact" content={this.props.content && this.props.content.nav} />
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
              {c.hero.impact}
            </div>
            <h1 className="sg-h1" style={css("margin: 22px 0 0; max-width: 900px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 64px; line-height: 1.04; color: #FAF8F1")}>{maskWords(c.hero.measuredNotClaimed, 0)}</h1>
            <p style={css("margin: 24px 0 0; max-width: 640px; font-size: 18px; line-height: 1.6; color: rgba(250,248,241,0.8)")}>{c.hero.impactIsTheLast}</p>
          </div>
        </section>
        <section style={css("padding: 112px 0;")}>
          <div className="sg-wrap">
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #4A6B55")}>
              <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
              {c.resultsWhatThe.results}
            </div>
            <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #102D27")}>{c.resultsWhatThe.whatTheEngineHas}</h2>
            <div className="sg-g4" style={css("margin-top: 48px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid rgba(22,50,58,0.16)")}>
              {(v.results || []).map((m, $index) => (
                <React.Fragment key={$index}>
                  <div style={css("padding: 32px 24px 0 0")}>
                    {m.t ? <div style={css("margin-bottom: 14px; font-size: 11.2px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #4A6B55")}>{m.t}</div> : null}
                    <div style={css("font-family: var(--f-bc), sans-serif; font-size: 60px; font-weight: 300; line-height: 1; color: #102D27")}><CountUp value={m.v} /></div>
                    <div style={css("margin-top: 12px; font-size: 14px; line-height: 1.5; color: #566E70")}>{m.k}</div>
                  </div>
                </React.Fragment>
              ))}
            </div>
            {c.resultsWhatThe.placeholdersReplaceWithVerified ? <p style={css("margin: 24px 0 0; font-size: 13px; color: #4E6466")}>{c.resultsWhatThe.placeholdersReplaceWithVerified}</p> : null}
          </div>
        </section>
        <section style={css("padding: 112px 0; background: #EAE8DE;")}>
          <div className="sg-wrap">
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #4A6B55")}>
              <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
              {c.caseStudiesAnd.caseStudiesAndPilots}
            </div>
            <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #102D27")}>{c.caseStudiesAnd.fromFieldTrialsTo}</h2>
            <div className="sg-g3" style={css("margin-top: 48px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px")}>
              {(v.cases || []).map((c, $index) => (
                <React.Fragment key={$index}>
                  <div style={css("display: flex; flex-direction: column; gap: 14px; padding: 28px; border-radius: 4px; background: #FAF9F4; border: 1px dashed rgba(22,50,58,0.3)")}>
                    <span style={css("align-self: flex-start; padding: 4px 8px; border-radius: 3px; font-family: var(--f-bc), sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 0.16em; background: rgba(99,134,109,0.16); color: #2F5A3E")}>{c.p}</span>
                    <h3 style={css("margin: 0; font-family: var(--f-bc), sans-serif; font-size: 22px; font-weight: 500; color: #102D27")}>{c.t}</h3>
                    <div style={css("font-size: 14px; line-height: 1.7; color: #566E70; white-space: pre-line")}>{c.d}</div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
        <section style={css("padding: 112px 0; background: #102D27; color: #FAF8F1;")}>
          <div className="sg-wrap">
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #B7C8A7")}>
              <span style={css("width: 24px; height: 1px; background: #B7C8A7")}></span>
              {c.recognitionRecognisedOn.recognition}
            </div>
            <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #FAF8F1")}>{c.recognitionRecognisedOn.recognisedOnGlobalStages}</h2>
            <div style={css("margin-top: 40px; border-top: 1px solid rgba(250,248,241,0.16)")}>
              {(v.awards || []).map((r, $index) => (
                <React.Fragment key={$index}>
                  <div className="sg-g3" style={css("display: grid; grid-template-columns: 160px minmax(0, 4fr) minmax(0, 7fr); gap: 24px; padding: 24px 0; border-bottom: 1px solid rgba(250,248,241,0.16)")}>
                    <span style={css("font-family: var(--f-bc), sans-serif; font-size: 14px; color: #B7C8A7")}>{r.n}</span>
                    <h3 style={css("margin: 0; font-family: var(--f-bc), sans-serif; font-size: 21px; font-weight: 500; color: #FAF8F1")}>{r.t}</h3>
                    <p style={css("margin: 0; font-size: 15px; line-height: 1.6; color: rgba(250,248,241,0.75)")}>{r.d}</p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
        <section style={css("padding: 112px 0;")}>
          <div className="sg-wrap">
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #4A6B55")}>
              <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
              {c.howWeMeasure.howWeMeasure}
            </div>
            <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #102D27")}>{c.howWeMeasure.threeRulesForEvery}</h2>
            <div style={css("margin-top: 40px; border-top: 1px solid rgba(22,50,58,0.16)")}>
              {(v.rules || []).map((r, $index) => (
                <React.Fragment key={$index}>
                  <div className="sg-g3" style={css("display: grid; grid-template-columns: 160px minmax(0, 4fr) minmax(0, 7fr); gap: 24px; padding: 24px 0; border-bottom: 1px solid rgba(22,50,58,0.16)")}>
                    <span style={css("font-family: var(--f-bc), sans-serif; font-size: 14px; color: #4A6B55")}>{r.n}</span>
                    <h3 style={css("margin: 0; font-family: var(--f-bc), sans-serif; font-size: 21px; font-weight: 500; color: #102D27")}>{r.t}</h3>
                    <p style={css("margin: 0; font-size: 15px; line-height: 1.6; color: #566E70")}>{r.d}</p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
        <section style={css("padding: 96px 0; background: #102D27; color: #FAF8F1")}>
          <div className="sg-wrap" style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 24px 48px")}>
            <h2 className="sg-h2 sg-words" data-sgp="read" style={{ ...css("margin: 0; max-width: 720px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 52px; line-height: 1.05"), "--n": wordCount(c.runAPilot.runAPilotAnd) }}>{words(c.runAPilot.runAPilotAnd)}</h2>
            <div style={css("display: flex; flex-wrap: wrap; gap: 14px")}>
              <a href="/demo/" style={css("display: inline-flex; align-items: center; height: 44px; padding: 0 28px; border-radius: 4px; background: #B7C8A7; color: #102D27; font-size: 14px; font-weight: 500; text-decoration: none")}>
                <span className="sg-roll">
                  <span>{c.runAPilot.runAPilot}</span>
                </span>
              </a>
              <a href="/solutions/" style={css("display: inline-flex; align-items: center; height: 44px; padding: 0 28px; border-radius: 4px; border: 0.8px solid rgba(250,248,241,0.55); color: #FAF8F1; font-size: 14px; font-weight: 500; text-decoration: none")}>
                <span className="sg-roll">
                  <span>{c.runAPilot.seeSolutions}</span>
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
