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
  componentDidMount() { this.sgInit(); }
  componentDidUpdate() { if (this._upd) this._upd(); }
  componentWillUnmount() { this.sgStop(); }

  constructor(p) { super(p); this.state = { layer: 3 }; }
  _rv() {
    const L = this.props.content.data.layers;
    const i = this.state.layer, cur = L[i];
    return {
      groups: this.props.content.data.groups,
      layers: L.map((x, k) => ({ t: x.t, n: '0' + (k + 1), on: k === i ? 'true' : 'false', pick: () => this.setState({ layer: k }), border: k === i ? '#B7C8A7' : 'rgba(250,248,241,0.16)', bg: k === i ? 'rgba(183,200,167,0.14)' : 'transparent' })),
      layerN: 'LAYER 0' + (i + 1), layerT: cur.t, layerD: cur.d, layerItems: cur.items,
      tools: this.props.content.data.tools,
      tech: this.props.content.data.tech
    };
  }
  renderVals() { return Object.assign(this._rv(), { rootRef: (n) => { this._root = n; } }); }

  render() {
    const v = this.renderVals();
    const c = this.props.content;
    return (
      <div ref={v.rootRef} style={css("font-family: 'Barlow', system-ui, sans-serif; color: #16323A; background: #F3F2EB")}>
        <Nav active="platform" content={this.props.content && this.props.content.nav} />
        <section className="sg-hero" style={css("position: relative; overflow: hidden; background: #102D27; color: #FAF8F1; padding: 104px 0 96px")}>
          <div aria-hidden="true" className="sg-diamond" style={css("position: absolute; left: 82%; top: 50%; width: 380px; height: 380px; border: 1px solid rgba(183,200,167,0.28); transform: translate(-50%,-50%) rotate(45deg)")}>
            <div style={css("position: absolute; left: -4px; top: -4px; width: 7px; height: 7px; border-radius: 50%; background: #B7C8A7")}></div>
          </div>
          <div aria-hidden="true" className="sg-diamond-r" style={css("position: absolute; left: 82%; top: 50%; width: 220px; height: 220px; border: 1px solid rgba(250,248,241,0.14); transform: translate(-50%,-50%) rotate(45deg)")}></div>
          <div aria-hidden="true" className="sg-scan" style={css("position: absolute; top: 0; bottom: 0; width: 160px; background: linear-gradient(90deg, rgba(183,200,167,0), rgba(183,200,167,0.07), rgba(183,200,167,0))")}></div>
          <div className="sg-wrap sg-intro" style={css("position: relative")}>
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #B7C8A7")}>
              <span style={css("width: 24px; height: 1px; background: #B7C8A7")}></span>
              {c.hero.platformTheEnvironmentalAction}
            </div>
            <h1 className="sg-h1" style={css("margin: 22px 0 0; max-width: 900px; font-family: 'Barlow Condensed', sans-serif; font-weight: 500; font-size: 64px; line-height: 1.04; color: #FAF8F1")}>{maskWords(c.hero.oneEngineThatSenses, 0)}</h1>
            <p style={css("margin: 24px 0 0; max-width: 640px; font-size: 18px; line-height: 1.6; color: rgba(250,248,241,0.8)")}>{c.hero.sensegrassConnectsSatelliteSenso}</p>
          </div>
        </section>
        <section style={css("padding: 112px 0")}>
          <div className="sg-wrap">
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #63866D")}>
              <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
              {c.howItWorks.howItWorks}
            </div>
            <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: 'Barlow Condensed', sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #102D27")}>{c.howItWorks.senseThinkActIn}</h2>
            <div className="sg-g3" style={css("margin-top: 56px; display: grid; grid-template-columns: 1fr 2fr 2fr; gap: 24px")}>
              {(v.groups || []).map((g, $index) => (
                <React.Fragment key={$index}>
                  <div style={css("border-top: 2px solid #102D27; padding-top: 16px")}>
                    <div style={css("font-size: 11.2px; font-weight: 700; letter-spacing: 0.08em; color: #63866D")}>{g.name}</div>
                    <p style={css("margin: 6px 0 0; font-size: 14px; color: #566E70")}>{g.d}</p>
                    <div style={css(`margin-top: 20px; display: grid; grid-template-columns: ${g.cols}; gap: 16px`)}>
                      {(g.stages || []).map((s, $index) => (
                        <React.Fragment key={$index}>
                          <div style={css("padding: 20px; border-radius: 4px; background: #FAF9F4; border: 1px solid rgba(22,50,58,0.12)")}>
                            <div style={css("font-family: 'Barlow Condensed', sans-serif; font-size: 13px; color: #63866D")}>{s.n}</div>
                            <h3 style={css("margin: 6px 0 0; font-family: 'Barlow Condensed', sans-serif; font-size: 22px; font-weight: 500; color: #102D27")}>{s.t}</h3>
                            <p style={css("margin: 8px 0 0; font-size: 14px; line-height: 1.55; color: #566E70")}>{s.d}</p>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
        <section style={css("padding: 112px 0; background: #102D27; color: #FAF8F1;")}>
          <div className="sg-wrap">
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #B7C8A7")}>
              <span style={css("width: 24px; height: 1px; background: #B7C8A7")}></span>
              {c.architectureFromRaw.architecture}
            </div>
            <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: 'Barlow Condensed', sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #FAF8F1")}>{c.architectureFromRaw.fromRawSignalTo}</h2>
            <div className="sg-g2" style={css("margin-top: 56px; display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 40px; align-items: start")}>
              <div style={css("display: grid; grid-template-columns: 1fr 64px; gap: 12px")}>
                <div role="tablist" aria-label="Architecture layers" style={css("display: flex; flex-direction: column; gap: 8px")}>
                  {(v.layers || []).map((l, $index) => (
                    <React.Fragment key={$index}>
                      <button type="button" role="tab" aria-selected={l.on} onClick={l.pick} style={css(`display: flex; align-items: center; justify-content: space-between; min-height: 64px; padding: 0 24px; border-radius: 4px; border: 1px solid ${l.border}; background: ${l.bg}; color: #FAF8F1; font-family: inherit; cursor: pointer; text-align: left`)}>
                        <span style={css("font-family: 'Barlow Condensed', sans-serif; font-size: 19px; font-weight: 500")}>{l.t}</span>
                        <span style={css("font-size: 12px; color: #B7C8A7")}>{l.n}</span>
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <div style={css("border-radius: 4px; border: 1px dashed rgba(183,200,167,0.5); display: flex; align-items: center; justify-content: center")}>
                  <span style={css("writing-mode: vertical-rl; transform: rotate(180deg); font-size: 12px; font-weight: 700; letter-spacing: 0.1em; color: #B7C8A7")}>{c.architectureFromRaw.securityAndGovernance}</span>
                </div>
              </div>
              <div style={css("padding: 32px; border-radius: 4px; background: rgba(250,248,241,0.05); border: 1px solid rgba(250,248,241,0.14)")}>
                <div style={css("font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.2em; color: #B7C8A7")}>{v.layerN}</div>
                <h3 style={css("margin: 10px 0 0; font-family: 'Barlow Condensed', sans-serif; font-size: 28px; font-weight: 500")}>{v.layerT}</h3>
                <p style={css("margin: 14px 0 0; font-size: 16px; line-height: 1.6; color: rgba(250,248,241,0.82)")}>{v.layerD}</p>
                <div style={css("margin-top: 20px; padding-top: 16px; border-top: 1px solid rgba(250,248,241,0.14); font-size: 14px; line-height: 1.9; color: rgba(250,248,241,0.75); white-space: pre-line")}>{v.layerItems}</div>
              </div>
            </div>
          </div>
        </section>
        <section style={css("padding: 112px 0;")}>
          <div className="sg-wrap">
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #63866D")}>
              <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
              {c.senseInThe.senseInTheField}
            </div>
            <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: 'Barlow Condensed', sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #102D27")}>{c.senseInThe.detectorsAlreadyRunningOn}</h2>
            <div className="sg-g4" style={css("margin-top: 48px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid rgba(22,50,58,0.16)")}>
              {(v.tools || []).map((t, $index) => (
                <React.Fragment key={$index}>
                  <div style={css("padding: 28px 24px 0 0")}>
                    <h3 style={css("margin: 0; font-family: 'Barlow Condensed', sans-serif; font-size: 20px; font-weight: 500; color: #102D27")}>{t.t}</h3>
                    <p style={css("margin: 10px 0 0; font-size: 14.5px; line-height: 1.6; color: #566E70")}>{t.d}</p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
        <section style={css("padding: 112px 0; background: #EAE8DE;")}>
          <div className="sg-wrap">
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #63866D")}>
              <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
              {c.technologyTheIntelligence.technology}
            </div>
            <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: 'Barlow Condensed', sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #102D27")}>{c.technologyTheIntelligence.theIntelligenceBehindThe}</h2>
            <div className="sg-g4" style={css("margin-top: 48px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px")}>
              {(v.tech || []).map((t, $index) => (
                <React.Fragment key={$index}>
                  <div style={css("padding: 24px; border-radius: 4px; background: #FAF9F4; border: 1px solid rgba(22,50,58,0.12); min-height: 150px")}>
                    <div style={css("font-family: 'Barlow Condensed', sans-serif; font-size: 12px; color: #63866D")}>{t.n}</div>
                    <h3 style={css("margin: 8px 0 0; font-family: 'Barlow Condensed', sans-serif; font-size: 19px; font-weight: 500; color: #102D27")}>{t.t}</h3>
                    <p style={css("margin: 8px 0 0; font-size: 14px; line-height: 1.55; color: #566E70")}>{t.d}</p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
        <section style={css("padding: 112px 0;")}>
          <div className="sg-wrap">
            <div className="sg-g2" style={css("display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 64px; align-items: center")}>
              <div>
                <div style={css("display: flex; align-items: center; gap: 12px; font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #63866D")}>
                  <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
                  {c.whyItCompounds.whyItCompounds}
                </div>
                <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: 'Barlow Condensed', sans-serif; font-weight: 500; font-size: 44px; line-height: 1.08; color: #102D27")}>{c.whyItCompounds.aClosedLoopThat}</h2>
                <p style={css("margin: 20px 0 0; font-size: 17px; line-height: 1.6; color: #566E70")}>{c.whyItCompounds.everyInterventionIsMeasured}</p>
              </div>
              <div style={css("position: relative; height: 360px")}>
                <div style={css("position: absolute; left: 50%; top: 50%; width: 280px; height: 280px; transform: translate(-50%, -50%); border-radius: 50%; border: 1px solid rgba(16,45,39,0.35)")}></div>
                <div style={css("position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); text-align: center; font-family: 'Barlow Condensed', sans-serif; font-size: 15px; color: #566E70")}>
                  {c.whyItCompounds.everyOutcome}
                  <br />
                  {c.whyItCompounds.becomesSignal}
                </div>
                <span style={css("position: absolute; left: 50%; top: 22px; transform: translateX(-50%); padding: 8px 16px; border-radius: 4px; background: #FAF9F4; border: 1px solid #102D27; font-family: 'Barlow Condensed', sans-serif; font-weight: 500; color: #102D27")}>{c.whyItCompounds.sense}</span>
                <span style={css("position: absolute; right: calc(50% - 176px); top: 50%; transform: translateY(-50%); padding: 8px 16px; border-radius: 4px; background: #FAF9F4; border: 1px solid #102D27; font-family: 'Barlow Condensed', sans-serif; font-weight: 500; color: #102D27")}>{c.whyItCompounds.think}</span>
                <span style={css("position: absolute; left: 50%; bottom: 22px; transform: translateX(-50%); padding: 8px 16px; border-radius: 4px; background: #102D27; border: 1px solid #102D27; font-family: 'Barlow Condensed', sans-serif; font-weight: 500; color: #FAF8F1")}>{c.whyItCompounds.act}</span>
                <span style={css("position: absolute; left: calc(50% - 196px); top: 50%; transform: translateY(-50%); padding: 8px 16px; border-radius: 4px; background: #FAF9F4; border: 1px solid #102D27; font-family: 'Barlow Condensed', sans-serif; font-weight: 500; color: #102D27")}>{c.whyItCompounds.measure}</span>
              </div>
            </div>
          </div>
        </section>
        <section style={css("padding: 96px 0; background: #102D27; color: #FAF8F1")}>
          <div className="sg-wrap" style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 24px 48px")}>
            <h2 className="sg-h2 sg-words" data-sgp="read" style={{ ...css("margin: 0; max-width: 720px; font-family: 'Barlow Condensed', sans-serif; font-weight: 500; font-size: 52px; line-height: 1.05"), "--n": wordCount(c.seeTheEngine.seeTheEngineOn) }}>{words(c.seeTheEngine.seeTheEngineOn)}</h2>
            <div style={css("display: flex; flex-wrap: wrap; gap: 14px")}>
              <a href="/demo" style={css("display: inline-flex; align-items: center; height: 44px; padding: 0 28px; border-radius: 4px; background: #B7C8A7; color: #102D27; font-size: 14px; font-weight: 500; text-decoration: none")}>
                <span className="sg-roll">
                  <span>{c.seeTheEngine.bookADemo}</span>
                </span>
              </a>
              <a href="/demo" style={css("display: inline-flex; align-items: center; height: 44px; padding: 0 28px; border-radius: 4px; border: 0.8px solid rgba(250,248,241,0.55); color: #FAF8F1; font-size: 14px; font-weight: 500; text-decoration: none")}>
                <span className="sg-roll">
                  <span>{c.seeTheEngine.runAPilot}</span>
                </span>
              </a>
            </div>
          </div>
        </section>
        <Footer  content={this.props.content && this.props.content.footer} />
      </div>
    );
  }
}

export default Component;
