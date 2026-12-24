'use client';
// Generated from the approved design (Footer). Text lives in content/footer.json.
import React from 'react';
import { css, words, wordCount, maskWords } from '@/lib/dc';

import Newsletter from './Newsletter';
import './Footer.css';

class Component extends React.Component { renderVals() { return {}; }

  render() {
    const v = this.renderVals();
    const c = this.props.content;
    return (
      <footer style={css("background: #0B211C; color: rgba(250,248,241,0.72); font-family: var(--f-barlow), system-ui, sans-serif")}>
        <div style={css("max-width: 1296px; margin: 0 auto; padding: 64px clamp(20px, 4vw, 72px) 32px")}>
          <div style={css("display: flex; flex-wrap: wrap; justify-content: space-between; gap: 40px")}>
            <div style={css("max-width: 340px")}>
              <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 20px; letter-spacing: 0.2em; color: #FAF8F1")}>
                <img src="/images/logo-mark.svg" alt="" width="34" height="34" style={css("display: block; width: 34px; height: 34px")} />
                <span><span style={css("font-weight: 600")}>{c.footer.sense}</span><span style={css("font-weight: 200")}>{c.footer.grass}</span></span>
              </div>
              <p style={css("margin: 10px 0 0; font-size: 14px; line-height: 1.6")}>{c.footer.theWorldSFirst}</p>
              {c.footer.newsletter ? <Newsletter c={c.footer.newsletter} /> : null}
            </div>
            <div className="sg-foot-grid" style={css("display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 56px; font-size: 13.5px")}>
              <div style={css("display: flex; flex-direction: column; gap: 10px")}>
                <span style={css("font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.2em; color: #B7C8A7")}>{c.footer.platform}</span>
                <a href="/platform/" style={css("color: inherit; text-decoration: none")}>{c.footer.howItWorks}</a>
                <a href="/platform/#how-it-works" style={css("color: inherit; text-decoration: none")}>{c.footer.technology}</a>
              </div>
              <div style={css("display: flex; flex-direction: column; gap: 10px")}>
                <span style={css("font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.2em; color: #B7C8A7")}>{c.footer.solutions}</span>
                <a href="/solutions/#yieldsync" style={css("color: inherit; text-decoration: none")}>{c.footer.yieldsync}</a>
                <a href="/solutions/#terrainsync" style={css("color: inherit; text-decoration: none")}>{c.footer.terrainsync}</a>
                <a href="/solutions/#urbansync" style={css("color: inherit; text-decoration: none")}>{c.footer.urbansync}</a>
                <a href="/solutions/#eco" style={css("color: inherit; text-decoration: none")}>{c.footer.ecoForEnterprises}</a>
              </div>
              <div style={css("display: flex; flex-direction: column; gap: 10px")}>
                <span style={css("font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.2em; color: #B7C8A7")}>{c.footer.company}</span>
                <a href="/company/" style={css("color: inherit; text-decoration: none")}>{c.footer.about}</a>
                <a href="/#proof" style={css("color: inherit; text-decoration: none")}>{c.footer.impact}</a>
                <a href="/company/#newsroom" style={css("color: inherit; text-decoration: none")}>{c.footer.newsroom}</a>
                {c.footer.blog ? <a href="/blog/" style={css("color: inherit; text-decoration: none")}>{c.footer.blog}</a> : null}
                <a href="/company/#partners" style={css("color: inherit; text-decoration: none")}>{c.footer.partners}</a>
              </div>
              <div style={css("display: flex; flex-direction: column; gap: 10px")}>
                <span style={css("font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.2em; color: #B7C8A7")}>{c.footer.connect}</span>
                <a href="/demo/" style={css("color: inherit; text-decoration: none")}>{c.footer.bookADemo}</a>
                <a href="/demo/" style={css("color: inherit; text-decoration: none")}>{c.footer.runAPilot}</a>
                <a href="/investors/" style={css("color: inherit; text-decoration: none")}>{c.footer.investors}</a>
                {c.footer.email ? <a href={`mailto:${c.footer.email}`} style={css("color: inherit; text-decoration: none")}>{c.footer.email}</a> : null}
                <a href="#" style={css("color: inherit; text-decoration: none")}>{c.footer.logIn}</a>
              </div>
            </div>
          </div>
          <div style={css("margin-top: 56px; padding-top: 20px; border-top: 1px solid rgba(250,248,241,0.12); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; font-size: 12px; color: rgba(250,248,241,0.5)")}>
            <span>{c.footer.sensegrass}</span>
            <span>{c.footer.makingEnvironmentalIntelligenceA}</span>
          </div>
        </div>
      </footer>
    );
  }
}

export default Component;
