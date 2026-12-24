'use client';
// Generated from the approved design (Demo). Text lives in content/demo.json.
import React from 'react';
import { css, words, wordCount, maskWords } from '@/lib/dc';
import Footer from './Footer';
import Nav from './Nav';
import { makeSubmit, focusOnMount } from '@/lib/forms';
import './Demo.css';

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
    // /demo/?product=yieldsync (from the Solutions page) preselects the industry and solution and records the product
    const p = new URLSearchParams(window.location.search).get('product');
    const map = { yieldsync: 0, terrainsync: 1, urbansync: 7, eco: 8 };
    if (p && this._root) {
      const sel = this._root.querySelector('select[name="industry"]');
      if (sel && map[p] !== undefined && sel.options[map[p]]) sel.selectedIndex = map[p];
      const sol = this._root.querySelector('select[name="solution"]'), solMap = { yieldsync: 0, terrainsync: 1, urbansync: 2, eco: 3 };
      if (sol && solMap[p] !== undefined && sol.options[solMap[p]]) sol.selectedIndex = solMap[p];
      const hid = this._root.querySelector('input[name="product"]');
      if (hid) hid.value = p;
    }
  }
  componentDidUpdate() { if (this._upd) this._upd(); }
  componentWillUnmount() { this.sgStop(); }

  constructor(p) { super(p); this.state = { sent: false, sending: false, error: false }; this._submit = makeSubmit(this); }
  _rv() {
    return {
      sent: this.state.sent, notSent: !this.state.sent, submit: this._submit, sending: this.state.sending, error: this.state.error,
      steps: this.props.content.data.steps,
      offices: this.props.content.data.offices || []
    };
  }
  renderVals() { return Object.assign(this._rv(), { rootRef: (n) => { this._root = n; } }); }

  render() {
    const v = this.renderVals();
    const c = this.props.content;
    return (
      <div ref={v.rootRef} style={css("font-family: var(--f-barlow), system-ui, sans-serif; color: #16323A; background: #F3F2EB")}>
        <Nav active="demo" content={this.props.content && this.props.content.nav} />
        <main id="main" tabIndex={-1} style={css("outline: none")}>
        <section className="sg-hero" style={css("position: relative; overflow: hidden; background: #102D27; color: #FAF8F1; padding: 104px 0 96px")}>
          <div className="sg-wrap sg-dhero">
          <div className="sg-intro" style={css("position: relative")}>
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #B7C8A7")}>
              <span style={css("width: 24px; height: 1px; background: #B7C8A7")}></span>
              {c.hero.bookADemo}
            </div>
            <h1 className="sg-h1" style={css("margin: 22px 0 0; max-width: 900px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 64px; line-height: 1.04; color: #FAF8F1")}>{maskWords(c.hero.letSLookAt, 0)}</h1>
            <p style={css("margin: 24px 0 0; max-width: 640px; font-size: 18px; line-height: 1.6; color: rgba(250,248,241,0.8)")}>{c.hero.tellUsAboutYour}</p>
          </div>
          {c.hero.visual ? (
            <figure className="sg-eng">
              <div className="sg-eng-frame">
                <img className="sg-ken" src={c.hero.visual.image} alt={c.hero.visual.alt} width="1400" height="933" />
                <div aria-hidden="true" className="sg-scan"></div>
                <svg className="sg-eng-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <path className="sg-eng-area" pathLength="1" d="M22 30 L58 22 L76 38 L70 70 L40 78 L18 60 Z" />
                </svg>
                <span aria-hidden="true" className="sg-eng-pin" style={{ left: '46%', top: '48%' }}><i className="sg-ping"></i></span>
                <span aria-hidden="true" className="sg-eng-c sg-eng-c1"></span><span aria-hidden="true" className="sg-eng-c sg-eng-c2"></span>
                <span aria-hidden="true" className="sg-eng-c sg-eng-c3"></span><span aria-hidden="true" className="sg-eng-c sg-eng-c4"></span>
                <span className="sg-eng-tag">{c.hero.visual.tag}</span>
                <span className="sg-eng-area-l">{c.hero.visual.area}</span>
                <ul className="sg-eng-read">
                  {(c.hero.visual.readings || []).map((r) => (
                    <li key={r.k}><span className="k">{r.k}</span><span className="v">{r.v}<small>{r.u}</small></span></li>
                  ))}
                </ul>
              </div>
              <figcaption>{c.hero.visual.caption}</figcaption>
            </figure>
          ) : null}
          </div>
        </section>
        <section style={css("padding: 112px 0;")}>
          <div className="sg-wrap">
            <div className="sg-g2" style={css("display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 56px; align-items: start")}>
              {v.sent ? (<>
                <div role="status" tabIndex={-1} ref={focusOnMount} style={css("padding: 48px; border-radius: 4px; background: #102D27; color: #FAF8F1; outline: none")}>
                  <h2 style={css("margin: 0; font-family: var(--f-bc), sans-serif; font-size: 32px; font-weight: 500")}>{c.form.thankYouWeWill}</h2>
                  <a href="/" style={css("display: inline-block; margin-top: 20px; font-size: 14px; font-weight: 600; color: #B7C8A7; text-decoration: none")}>{c.form.backToHome}</a>
                </div>
              </>) : null}
              {v.notSent ? (<>
                <form name="demo" method="POST" className="sg-form" onSubmit={v.submit} style={css("display: grid; grid-template-columns: 1fr 1fr; gap: 18px; padding: 36px; border-radius: 4px; background: #FAF9F4; border: 1px solid rgba(22,50,58,0.12)")}><input type="hidden" name="product" defaultValue="" /><p hidden><label>Leave empty <input name="company-website" /></label></p>
                  <label style={css("display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600")}>
                    {c.form.name}
                    <input name="name" className="sg-field" type="text" required />
                  </label>
                  <label style={css("display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600")}>
                    {c.form.workEmail}
                    <input name="email" className="sg-field" type="email" required />
                  </label>
                  <label style={css("display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600")}>
                    {c.form.organisation}
                    <input name="organisation" className="sg-field" type="text" required />
                  </label>
                  <label style={css("display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600")}>
                    {c.form.industry}
                    <select name="industry" className="sg-field">
                      <option>{c.form.agriculture}</option>
                      <option>{c.form.landRestorationAndCarbon}</option>
                      <option>{c.form.realEstate}</option>
                      <option>{c.form.education}</option>
                      <option>{c.form.healthcareFacilities}</option>
                      <option>{c.form.industrialOperations}</option>
                      <option>{c.form.infrastructure}</option>
                      <option>{c.form.urbanDevelopment}</option>
                      <option>{c.form.other}</option>
                    </select>
                  </label>
                  <label style={css("display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600")}>
                    {c.form.solution}
                    <select name="solution" className="sg-field">
                      <option>{c.form.yieldsync}</option>
                      <option>{c.form.terrainsync}</option>
                      <option>{c.form.urbansync}</option>
                      <option>{c.form.ecoForEnterprises}</option>
                      <option>{c.form.notSureYet}</option>
                    </select>
                  </label>
                  <label style={css("display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600")}>
                    {c.form.iWouldLikeTo}
                    <select name="intent" className="sg-field">
                      <option value="demo">{c.form.seeADemo}</option>
                      <option value="pilot">{c.form.runAPilot}</option>
                      <option value="partner">{c.form.partnerWithSensegrass}</option>
                    </select>
                  </label>
                  <label style={css("grid-column: 1 / -1; display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600")}>
                    {c.form.message}
                    <textarea name="message" className="sg-field" rows="5" style={css("height: 130px; padding: 10px 12px")}></textarea>
                  </label>
                  {v.error ? <p role="alert" style={css("grid-column: 1 / -1; margin: 0; padding: 12px 14px; border-radius: 4px; background: #FBEAEA; color: #8A1414; font-size: 14px; line-height: 1.5")}>{this.state.errorText || c.form.sendError}</p> : null}
                  <button type="submit" disabled={v.sending} aria-disabled={v.sending} style={css("grid-column: 1 / -1; justify-self: start; height: 46px; padding: 0 32px; border: none; border-radius: 4px; background: #102D27; color: #FAF8F1; font-family: inherit; font-size: 14px; font-weight: 500; cursor: pointer")}>{v.sending ? c.form.sending : c.form.bookADemo}</button>
                </form>
              </>) : null}
              <aside>
                <h2 className="sg-label" style={css("margin: 0; display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #4A6B55")}>
                  <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
                  {c.form.whatHappensNext}
                </h2>
                <div style={css("margin-top: 24px; border-top: 1px solid rgba(22,50,58,0.16)")}>
                  {(v.steps || []).map((r, $index) => (
                    <React.Fragment key={$index}>
                      <div style={css("display: grid; grid-template-columns: 48px 1fr; gap: 12px; padding: 20px 0; border-bottom: 1px solid rgba(22,50,58,0.16)")}>
                        <span style={css("font-family: var(--f-bc), sans-serif; font-size: 14px; color: #4A6B55")}>{r.n}</span>
                        <div>
                          <h3 style={css("margin: 0; font-family: var(--f-bc), sans-serif; font-size: 19px; font-weight: 500; color: #102D27")}>{r.t}</h3>
                          <p style={css("margin: 6px 0 0; font-size: 14.5px; line-height: 1.55; color: #566E70")}>{r.d}</p>
                        </div>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                <p style={css("margin: 28px 0 0; font-size: 14px; color: #566E70")}>
                  {c.form.investor}{" "}
                  <a href="/investors/" style={css("font-weight: 600; color: #102D27")}>{c.form.requestTheDeck}</a>
                </p>
                {c.form.email ? (
                  <div className="sg-contact">
                    <h2 className="sg-label sg-contact-k">
                      <span aria-hidden="true"></span>
                      {c.form.contactUs}
                    </h2>
                    <p className="sg-contact-mail">{c.form.emailLabel}: <a href={`mailto:${c.form.email}`}>{c.form.email}</a></p>
                  </div>
                ) : null}
              </aside>
            </div>
          </div>
        </section>
        {v.offices.length ? (
          <section className="sg-where" aria-labelledby="sg-where-h">
            <img className="sg-where-bg" src="/images/solutions/farm-solution.webp" alt="" width="1400" height="933" loading="lazy" />
            <div className="sg-wrap sg-where-in">
              <div className="sg-where-k">
                <span aria-hidden="true"></span>
                {c.form.wherePresent}
              </div>
              <h2 id="sg-where-h" className="sg-where-h">{c.form.whereTitle}</h2>
              <p className="sg-where-p">{c.form.whereText}</p>
              <ul className="sg-offices">
                {v.offices.map((o) => (
                  <li key={o.country}><span>{o.country}</span>{o.city ? <span className="sg-office-city"><span className="sg-sr">, </span>{o.city}</span> : null}{o.address ? <span className="sg-office-addr"><span className="sg-sr">, </span>{o.address}</span> : null}</li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}
        </main>
        <Footer  content={this.props.content && this.props.content.footer} />
      </div>
    );
  }
}

export default Component;
