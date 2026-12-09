'use client';
// Generated from the approved design (Company). Text lives in content/company.json.
import React from 'react';
import { css, words, wordCount, maskWords } from '@/lib/dc';
import Footer from './Footer';
import Nav from './Nav';
import './Company.css';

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
      chapters: this.props.content.data.chapters,
      team: this.props.content.data.team,
      partners: this.props.content.data.partners,
      news: this.props.content.data.news
    };
  }
  renderVals() { return Object.assign(this._rv(), { rootRef: (n) => { this._root = n; } }); }

  render() {
    const v = this.renderVals();
    const c = this.props.content;
    return (
      <div ref={v.rootRef} style={css("font-family: 'Barlow', system-ui, sans-serif; color: #16323A; background: #F3F2EB")}>
        <Nav active="company" content={this.props.content && this.props.content.nav} />
        <section className="sg-hero" style={css("position: relative; overflow: hidden; background: #102D27; color: #FAF8F1; padding: 104px 0 96px")}>
          <div aria-hidden="true" className="sg-diamond" style={css("position: absolute; left: 82%; top: 50%; width: 380px; height: 380px; border: 1px solid rgba(183,200,167,0.28); transform: translate(-50%,-50%) rotate(45deg)")}>
            <div style={css("position: absolute; left: -4px; top: -4px; width: 7px; height: 7px; border-radius: 50%; background: #B7C8A7")}></div>
          </div>
          <div aria-hidden="true" className="sg-diamond-r" style={css("position: absolute; left: 82%; top: 50%; width: 220px; height: 220px; border: 1px solid rgba(250,248,241,0.14); transform: translate(-50%,-50%) rotate(45deg)")}></div>
          <div aria-hidden="true" className="sg-scan" style={css("position: absolute; top: 0; bottom: 0; width: 160px; background: linear-gradient(90deg, rgba(183,200,167,0), rgba(183,200,167,0.07), rgba(183,200,167,0))")}></div>
          <div className="sg-wrap sg-intro" style={css("position: relative")}>
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #B7C8A7")}>
              <span style={css("width: 24px; height: 1px; background: #B7C8A7")}></span>
              {c.hero.company}
            </div>
            <h1 className="sg-h1" style={css("margin: 22px 0 0; max-width: 900px; font-family: 'Barlow Condensed', sans-serif; font-weight: 500; font-size: 64px; line-height: 1.04; color: #FAF8F1")}>{maskWords(c.hero.fromOneFarmS, 0)}</h1>
            <p style={css("margin: 24px 0 0; max-width: 640px; font-size: 18px; line-height: 1.6; color: rgba(250,248,241,0.8)")}>{c.hero.sensegrassBeganByHelping}</p>
          </div>
        </section>
        <section style={css("padding: 112px 0;")}>
          <div className="sg-wrap">
            <div className="sg-g2" style={css("display: grid; grid-template-columns: 1fr 1fr; gap: 24px")}>
              <div style={css("padding: 40px; border-radius: 4px; background: #102D27; color: #FAF8F1")}>
                <div style={css("font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.2em; color: #B7C8A7")}>{c.missionMakeEnvironmental.mission}</div>
                <p style={css("margin: 14px 0 0; font-family: 'Barlow Condensed', sans-serif; font-size: 30px; font-weight: 400; line-height: 1.25")}>{c.missionMakeEnvironmental.makeEnvironmentalIntelligenceAcc}</p>
              </div>
              <div style={css("padding: 40px; border-radius: 4px; background: #FAF9F4; border: 1px solid rgba(22,50,58,0.12)")}>
                <div style={css("font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.2em; color: #63866D")}>{c.missionMakeEnvironmental.vision}</div>
                <p style={css("margin: 14px 0 0; font-family: 'Barlow Condensed', sans-serif; font-size: 30px; font-weight: 400; line-height: 1.25; color: #102D27")}>{c.missionMakeEnvironmental.aWorldWhereDecisions}</p>
              </div>
            </div>
          </div>
        </section>
        <section style={css("padding: 112px 0; background: #EAE8DE;")}>
          <div className="sg-wrap">
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #63866D")}>
              <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
              {c.ourEvolutionProven.ourEvolution}
            </div>
            <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: 'Barlow Condensed', sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #102D27")}>{c.ourEvolutionProven.provenInTheField}</h2>
            <div className="sg-g3" style={css("margin-top: 56px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px")}>
              {(v.chapters || []).map((c, $index) => (
                <React.Fragment key={$index}>
                  <div style={css("position: relative; padding-top: 28px; border-top: 1px solid #102D27")}>
                    <div style={css(`position: absolute; top: -5px; left: 0; width: 9px; height: 9px; border-radius: 50%; background: ${c.dot}`)}></div>
                    <div style={css("font-size: 13px; color: #63866D")}>{c.n}</div>
                    <h3 style={css("margin: 6px 0 0; font-family: 'Barlow Condensed', sans-serif; font-size: 24px; font-weight: 500; color: #102D27")}>{c.t}</h3>
                    <p style={css("margin: 10px 0 0; font-size: 15px; line-height: 1.6; color: #566E70")}>{c.d}</p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
        <section style={css("padding: 112px 0;")}>
          <div className="sg-wrap">
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #63866D")}>
              <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
              {c.teamThePeople.team}
            </div>
            <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: 'Barlow Condensed', sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #102D27")}>{c.teamThePeople.thePeopleBuildingIt}</h2>
            <div className="sg-g4" style={css("margin-top: 48px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px")}>
              {(v.team || []).map((m, $index) => (
                <React.Fragment key={$index}>
                  <div>
                    <div style={css("aspect-ratio: 1 / 1; border-radius: 4px; background: #E2E0D6; border: 1px dashed rgba(22,50,58,0.25); display: flex; align-items: center; justify-content: center; font-size: 12px; color: #566E70")}>{c.teamThePeople.photo}</div>
                    <h3 style={css("margin: 14px 0 0; font-family: 'Barlow Condensed', sans-serif; font-size: 19px; font-weight: 500; color: #102D27")}>{m.name}</h3>
                    <p style={css("margin: 4px 0 0; font-size: 14px; color: #566E70")}>{m.role}</p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
        <section style={css("padding: 112px 0; background: #183C50; color: #FAF8F1;")}>
          <div className="sg-wrap">
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #B7C8A7")}>
              <span style={css("width: 24px; height: 1px; background: #B7C8A7")}></span>
              {c.partnersBuiltWith.partners}
            </div>
            <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: 'Barlow Condensed', sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #FAF8F1")}>{c.partnersBuiltWith.builtWithTheOrganisations}</h2>
            <div className="sg-g3" style={css("margin-top: 48px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; border-top: 1px solid rgba(250,248,241,0.2)")}>
              {(v.partners || []).map((p, $index) => (
                <React.Fragment key={$index}>
                  <div style={css("padding: 28px 32px 0 0")}>
                    <h3 style={css("margin: 0; font-family: 'Barlow Condensed', sans-serif; font-size: 22px; font-weight: 500")}>{p.t}</h3>
                    <p style={css("margin: 10px 0 0; font-size: 15px; line-height: 1.6; color: rgba(250,248,241,0.75)")}>{p.d}</p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
        <section style={css("padding: 112px 0;")}>
          <div className="sg-wrap">
            <div style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px")}>
              <div>
                <div style={css("display: flex; align-items: center; gap: 12px; font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #63866D")}>
                  <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
                  {c.newsroomlatestFromSensegrass.newsroom}
                </div>
                <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: 'Barlow Condensed', sans-serif; font-weight: 500; font-size: 40px; line-height: 1.08; color: #102D27")}>{c.newsroomlatestFromSensegrass.latestFromSensegrass}</h2>
              </div>
              <a href="#" style={css("font-size: 14px; font-weight: 600; color: #102D27; text-decoration: none")}>{c.newsroomlatestFromSensegrass.allNews}</a>
            </div>
            <div className="sg-g3" style={css("margin-top: 40px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px")}>
              {(v.news || []).map((n, $index) => (
                <React.Fragment key={$index}>
                  <a href="#" style={css("display: flex; flex-direction: column; gap: 12px; padding: 24px; border-radius: 4px; background: #FAF9F4; border: 1px solid rgba(22,50,58,0.12); text-decoration: none; min-height: 170px")}>
                    <span style={css("font-size: 12.5px; color: #63866D")}>{n.d}</span>
                    <span style={css("font-family: 'Barlow Condensed', sans-serif; font-size: 19px; font-weight: 500; line-height: 1.3; color: #102D27")}>{n.t}</span>
                    <span style={css("margin-top: auto; font-size: 13px; font-weight: 600; color: #102D27")}>{c.newsroomlatestFromSensegrass.read}</span>
                  </a>
                </React.Fragment>
              ))}
            </div>
            <div style={css("margin-top: 64px; padding: 28px 32px; border-radius: 4px; border: 1px solid rgba(22,50,58,0.16); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px")}>
              <span style={css("font-family: 'Barlow Condensed', sans-serif; font-size: 22px; font-weight: 500; color: #102D27")}>{c.newsroomlatestFromSensegrass.careersHelpBuildThe}</span>
              <a href="#" style={css("font-size: 14px; font-weight: 600; color: #102D27; text-decoration: none")}>{c.newsroomlatestFromSensegrass.openRoles}</a>
            </div>
          </div>
        </section>
        <Footer  content={this.props.content && this.props.content.footer} />
      </div>
    );
  }
}

export default Component;
