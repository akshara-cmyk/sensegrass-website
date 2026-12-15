'use client';
// Generated from the approved design (Investors). Text lives in content/investors.json.
import React from 'react';
import { css, words, wordCount, maskWords } from '@/lib/dc';
import Footer from './Footer';
import Nav from './Nav';
import { makeSubmit, focusOnMount } from '@/lib/forms';
import './Investors.css';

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

  constructor(p) { super(p); this.state = { th: 3, sent: false, sending: false, error: false }; this._submit = makeSubmit(this); }
  _rv() {
    return {
      sent: this.state.sent, notSent: !this.state.sent, submit: this._submit, sending: this.state.sending, error: this.state.error,
      th: (this.props.content.data.thesis || [])[this.state.th] || {},
      points: (this.props.content.data.thesis || []).slice(0, 4).map((x, k) => ({ k, pos: ['top', 'left', 'right', 'mid'][k], label: String(x.n || '').replace(/^\d+\s*·\s*/, ''), on: k === this.state.th, pick: () => this.setState({ th: k }) })),
      model: this.props.content.data.model
    };
  }
  renderVals() { return Object.assign(this._rv(), { rootRef: (n) => { this._root = n; } }); }

  render() {
    const v = this.renderVals();
    const c = this.props.content;
    return (
      <div ref={v.rootRef} style={css("font-family: var(--f-barlow), system-ui, sans-serif; color: #16323A; background: #F3F2EB")}>
        <Nav active="investors" content={this.props.content && this.props.content.nav} />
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
              {c.hero.investors}
            </div>
            <h1 className="sg-h1" style={css("margin: 22px 0 0; max-width: 900px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 64px; line-height: 1.04; color: #FAF8F1")}>{maskWords(c.hero.investingInTheAction, 0)}</h1>
            <p style={css("margin: 24px 0 0; max-width: 640px; font-size: 18px; line-height: 1.6; color: rgba(250,248,241,0.8)")}>{c.hero.climateMonitoringIsCrowded}</p>
          </div>
        </section>
        <section style={css("padding: 112px 0;")}>
          <div className="sg-wrap">
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #4A6B55")}>
              <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
              {c.theThesisFour.theThesis}
            </div>
            <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #102D27")}>{c.theThesisFour.fourReasonsThisIs}</h2>
            {/* Thesis triangle: Problem, Category and Engine at the corners, the Moat in the middle.
                Hover, focus or tap a point to read it; the Moat shows by default. */}
            <div className="iv-th">
              <div key={"th" + v.th.n} className="iv-read" aria-live="polite">
                <div className="iv-rn">{v.th.n}</div>
                <h3 className="iv-rt">{v.th.t}</h3>
                <p className="iv-rd">{v.th.d}</p>
                <div className="iv-hint">{c.theThesisFour.hint}</div>
              </div>
              <div className="iv-tri">
                <svg viewBox="0 0 600 520" className="iv-svg" aria-hidden="true">
                  <polygon points="300,40 40,480 560,480" className="iv-edge" />
                  <line x1="300" y1="40" x2="300" y2="333" className="iv-spoke" />
                  <line x1="40" y1="480" x2="300" y2="333" className="iv-spoke" />
                  <line x1="560" y1="480" x2="300" y2="333" className="iv-spoke" />
                  <circle cx="300" cy="333" r="70" className="iv-halo" />
                </svg>
                {v.points.map((p) => (
                  <button key={p.k} type="button" className={'iv-pt iv-' + p.pos + (p.on ? ' is-on' : '')}
                    onMouseEnter={p.pick} onFocus={p.pick} onClick={p.pick} aria-pressed={p.on}>
                    <span className="iv-dot" aria-hidden="true"></span>
                    <span className="iv-pl">{p.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section style={css("padding: 112px 0; background: #102D27; color: #FAF8F1;")}>
          <div className="sg-wrap">
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #B7C8A7")}>
              <span style={css("width: 24px; height: 1px; background: #B7C8A7")}></span>
              {c.businessModelHow.businessModel}
            </div>
            <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #FAF8F1")}>{c.businessModelHow.howSensegrassMakesMoney}</h2>
            <div className="sg-g3" style={css("margin-top: 48px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; border-top: 1px solid rgba(250,248,241,0.2)")}>
              {(v.model || []).map((m, $index) => (
                <React.Fragment key={$index}>
                  <div style={css("padding: 28px 32px 0 0")}>
                    <div style={css("font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.2em; color: #B7C8A7")}>{m.k}</div>
                    <p style={css("margin: 10px 0 0; font-family: var(--f-bc), sans-serif; font-size: 21px; line-height: 1.35")}>{m.v}</p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
        <section style={css("padding: 112px 0; background: #EAE8DE;")}>
          <div className="sg-wrap">
            <div className="sg-g2" style={css("display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 64px; align-items: start")}>
              <div>
                <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #4A6B55")}>
                  <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
                  {c.requestTheDeck.requestTheDeck}
                </div>
                <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 40px; line-height: 1.08; color: #102D27")}>{c.requestTheDeck.getTheInvestorDeck}</h2>
                <p style={css("margin: 20px 0 0; font-size: 16px; line-height: 1.6; color: #566E70")}>{c.requestTheDeck.weShareTheFull}</p>
              </div>
              {v.sent ? (<>
                <div role="status" tabIndex={-1} ref={focusOnMount} style={css("padding: 40px; border-radius: 4px; background: #102D27; color: #FAF8F1; outline: none")}>
                  <h3 style={css("margin: 0; font-family: var(--f-bc), sans-serif; font-size: 26px; font-weight: 500")}>{c.requestTheDeck.thankYou}</h3>
                  <p style={css("margin: 10px 0 0; font-size: 15px; color: rgba(250,248,241,0.8)")}>{c.requestTheDeck.weWillSendThe}</p>
                </div>
              </>) : null}
              {v.notSent ? (<>
                <form name="investor-deck" method="POST" data-netlify="true" netlify-honeypot="company-website" className="sg-form" onSubmit={v.submit} style={css("display: grid; grid-template-columns: 1fr 1fr; gap: 16px; padding: 32px; border-radius: 4px; background: #FAF9F4; border: 1px solid rgba(22,50,58,0.12)")}><input type="hidden" name="form-name" value="investor-deck" /><p hidden><label>Leave empty <input name="company-website" /></label></p>
                  <label style={css("display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600")}>
                    {c.requestTheDeck.name}
                    <input name="name" className="sg-field" type="text" required />
                  </label>
                  <label style={css("display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600")}>
                    {c.requestTheDeck.workEmail}
                    <input name="email" className="sg-field" type="email" required />
                  </label>
                  <label style={css("display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600")}>
                    {c.requestTheDeck.firm}
                    <input name="firm" className="sg-field" type="text" />
                  </label>
                  <label style={css("display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600")}>
                    {c.requestTheDeck.stageOfInterest}
                    <select name="stage" className="sg-field">
                      <option>{c.requestTheDeck.seed}</option>
                      <option>{c.requestTheDeck.seriesA}</option>
                      <option>{c.requestTheDeck.strategic}</option>
                    </select>
                  </label>
                  <label style={css("grid-column: 1 / -1; display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600")}>
                    {c.requestTheDeck.message}
                    <textarea name="message" className="sg-field" rows="4" style={css("height: 110px; padding: 10px 12px")}></textarea>
                  </label>
                  {v.error ? <p role="alert" style={css("grid-column: 1 / -1; margin: 0; padding: 12px 14px; border-radius: 4px; background: #FBEAEA; color: #8A1414; font-size: 14px; line-height: 1.5")}>{c.requestTheDeck.sendError}</p> : null}
                  <button type="submit" className="iv-glow" disabled={v.sending} aria-disabled={v.sending} style={css("grid-column: 1 / -1; justify-self: start; height: 44px; padding: 0 28px; border: none; border-radius: 4px; background: #102D27; color: #FAF8F1; font-family: inherit; font-size: 14px; font-weight: 500; cursor: pointer")}>{v.sending ? c.requestTheDeck.sending : c.requestTheDeck.requestTheDeck2}</button>
                </form>
              </>) : null}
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
