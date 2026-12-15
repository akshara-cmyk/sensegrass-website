'use client';
// Generated from the approved design (Nav). Text lives in content/nav.json.
import React from 'react';
import { css, words, wordCount, maskWords } from '@/lib/dc';

import './Nav.css';

class Component extends React.Component {
  state = { open: false };
  componentDidMount() {
    // Escape closes the mobile menu and returns focus to the menu button.
    this._key = (e) => { if (e.key === 'Escape' && this.state.open) { this.setState({ open: false }); if (this._btn) this._btn.focus(); } };
    document.addEventListener('keydown', this._key);
  }
  componentWillUnmount() { document.removeEventListener('keydown', this._key); }
  renderVals() {
    const a = this.props.active ?? 'home';
    const L = this.props.content.data.links;
    return { links: L.map(({ page: k, label }) => ({ label, href: k === 'impact' ? '/#proof' : '/' + k + '/', current: k === a ? 'page' : undefined,
      color: k === a ? '#102D27' : '#566E70', line: k === a ? '#102D27' : 'transparent' })) };
  }

  render() {
    const v = this.renderVals();
    const c = this.props.content;
    return (
      <header style={css("position: relative; z-index: 40; height: 77px; background: #F4F2EA; border-bottom: 1px solid rgba(22,50,58,0.08); font-family: var(--f-barlow), system-ui, sans-serif")}>
        <a href="#main" className="sg-skip">{c.nav.skipToContent || 'Skip to content'}</a>
        <div style={css("max-width: 1296px; height: 100%; margin: 0 auto; padding: 0 clamp(20px, 4vw, 72px); display: flex; align-items: center; justify-content: space-between; gap: 24px")}>
          <a href="/" style={css("display: flex; align-items: center; gap: 12px; text-decoration: none")}>
            <svg width="31" height="31" viewBox="0 0 31 31" aria-hidden="true">
              <circle cx="15.5" cy="15.5" r="15" fill="none" stroke="#102D27" strokeWidth="0.8"></circle>
              <path d="M10 21c0-6 4.2-9.6 10-9.6-.8 5.8-4.2 9.6-10 9.6z" fill="none" stroke="#102D27" strokeWidth="1"></path>
              <path d="M10 21l6-5" stroke="#102D27" strokeWidth="1" strokeLinecap="round"></path>
            </svg>
            <span style={css("display: flex; flex-direction: column; gap: 1px")}>
              <span style={css("font-family: var(--f-bc), sans-serif; font-size: 19px; letter-spacing: 0.2em; color: #16323A")}>
                <span style={css("font-weight: 600")}>{c.nav.sense}</span>
                <span style={css("font-weight: 200")}>{c.nav.grass}</span>
              </span>
              <span style={css("font-size: 9.9px; color: #566E70")}>{c.nav.environmentalIntelligence}</span>
            </span>
          </a>
          <nav id="sg-menu-links" aria-label="Primary" className={"sg-navlinks" + (this.state.open ? " is-open" : "")} style={css("display: flex; flex-wrap: wrap; gap: 34px; font-family: var(--f-bc), sans-serif; font-size: 14px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase")}>
            {(v.links || []).map((l, $index) => (
              <React.Fragment key={$index}>
                <a href={l.href} aria-current={l.current} style={css(`padding: 6px 0; text-decoration: none; color: ${l.color}; border-bottom: 1px solid ${l.line}`)}>{l.label}</a>
              </React.Fragment>
            ))}
            <a href="/demo/" className="sg-menu-cta">{c.nav.bookADemo}</a>
          </nav>
          <a href="/demo/" className="sg-navcta" style={css("display: inline-flex; align-items: center; gap: 8px; height: 36px; padding: 0 16px; border-radius: 4px; background: #102D27; color: #FAF8F1; font-family: var(--f-bc), sans-serif; font-size: 13.5px; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; text-decoration: none")}>
            <span className="sg-roll">
              <span>{c.nav.bookADemo}</span>
            </span>
            {" "}
            <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true">
              <path d="M2 9L9 2M4 2h5v5" fill="none" stroke="currentColor" strokeWidth="1.2"></path>
            </svg>
          </a>
          <button type="button" ref={(n) => { this._btn = n; }} className="sg-menu" aria-expanded={this.state.open ? 'true' : 'false'} aria-controls="sg-menu-links" aria-label={this.state.open ? 'Close menu' : 'Open menu'} onClick={() => this.setState({ open: !this.state.open })}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d={this.state.open ? 'M4 4l12 12M16 4L4 16' : 'M3 6h14M3 10h14M3 14h14'} fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
          </button>
        </div>
      </header>
    );
  }
}

export default Component;
