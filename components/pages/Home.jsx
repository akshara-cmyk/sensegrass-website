'use client';
// Generated from the approved design (Website). Text lives in content/home.json.
import React from 'react';
import { css, words, wordCount, maskWords } from '@/lib/dc';
import CountUp from '@/components/CountUp';
import Footer from './Footer';
import Landscapes from './Landscapes';
import Nav from './Nav';
import './Home.css';

class Component extends React.Component {
  constructor(p) { super(p); this.state = { env: 'agriculture', envHeld: false, stage: 0, full: false }; }
  componentDidMount() {
    this._sc = () => { if (this._raf) return; this._raf = requestAnimationFrame(() => { this._raf = 0; this.upd(); }); };
    document.addEventListener('scroll', this._sc, true); window.addEventListener('resize', this._sc); this.upd();
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { this.setState({ envHeld: true }); return; }
    this._t1 = setInterval(() => { if (!this.state.envHeld) this.setState({ env: this.state.env === 'urban' ? 'agriculture' : 'urban' }); }, 6000);
  }
  componentWillUnmount() { document.removeEventListener('scroll', this._sc, true); window.removeEventListener('resize', this._sc); clearInterval(this._t1); if (this._raf) cancelAnimationFrame(this._raf); }
  upd() {
    const root = this._root; if (!root) return;
    const vh = window.innerHeight || 900, full = vh > 1600, c = (v) => Math.max(0, Math.min(1, v));
    if (full !== this.state.full) this.setState({ full });
    root.querySelectorAll('[data-sgp]').forEach((el) => {
      const r = el.getBoundingClientRect(), m = el.getAttribute('data-sgp'); let p;
      if (m === 'pin') {
        p = full ? 1 : c(-r.top / Math.max(1, r.height - Math.min(vh, 980)));
        el.style.setProperty('--e', (full ? 1 : c((vh - r.top) / vh)).toFixed(3));
        const n = Math.max(1, Math.min(5, this.props.content.data.stages.length)), s = Math.min(n - 1, Math.floor(p * n)); if (s !== this.state.stage) this.setState({ stage: s });
      } else if (m === 'read') p = full ? 1 : (vh * 0.9 - r.top) / (r.height + vh * 0.4);
      else if (m === 'float') p = full ? 0.5 : (vh - r.top) / (vh + r.height);
      else p = full ? 1 : (vh - r.top) / (vh * 0.85);
      el.style.setProperty('--p', c(p).toFixed(4));
    });
  }
  goStage(i) {
    const el = this._pin; if (!el) return;
    const r = el.getBoundingClientRect(), range = r.height - Math.min(window.innerHeight, 980);
    window.scrollTo({ top: window.scrollY + r.top + (i * 0.2 + 0.1) * range, behavior: 'smooth' });
  }
  art() {
    if (this._art) return this._art;
    let s = 11; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    const greens = ['#2E4A2A', '#3A5530', '#44603A', '#2A4226', '#516B3E', '#3F5A2F', '#5A6E44'];
    const fields = [];
    for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) fields.push({ x: j * 112 + r() * 8, y: i * 118 + r() * 8, w: 100 + r() * 14, h: 104 + r() * 14, c: greens[Math.floor(r() * greens.length)] });
    const greys = ['#3B4A4C', '#46575A', '#52615F', '#3E4E52', '#5C6A68', '#2F3D40'];
    const blocks = [];
    for (let i = 0; i < 14; i++) for (let j = 0; j < 14; j++) { if (r() < 0.12) continue; blocks.push({ x: 790 + j * 48 + r() * 4, y: i * 50 + r() * 4, w: 30 + r() * 12, h: 30 + r() * 12, c: j < 2 && r() < 0.6 ? '#3A5530' : greys[Math.floor(r() * greys.length)] }); }
    let s2 = 7; const R = () => { s2 = (s2 * 16807) % 2147483647; return (s2 - 1) / 2147483646; };
    const f = (n) => n.toFixed(1);
    const mosaic = [];
    for (let rr = 0; rr < 7; rr++) for (let cc = 0; cc < 8; cc++) mosaic.push({ x: (cc * 12.5) + '%', y: (rr * 14.2857).toFixed(3) + '%', bx: (cc / 7 * 100).toFixed(3) + '%', by: (rr / 6 * 100).toFixed(3) + '%', dx: Math.round((cc - 3.5) * 60 + (R() - 0.5) * 160), dy: Math.round((rr - 3) * 60 + (R() - 0.5) * 160), t: (0.1 + R() * 0.65).toFixed(3) });
    const ry = (x) => 437 - 274 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 550) / 334, 2)));
    const ipins = [330, 410, 490, 570, 650, 730].map((x, i) => ({ x: f(x), y: f(ry(x) + 8), y2: f(ry(x) - 30 - (i % 2) * 16), t: (0.4 + i * 0.02).toFixed(3) }));
    const sensor = { x: '800', y: f(ry(800) + 6), y2: f(ry(800) - 46) };
    this._art = { fields, blocks, mosaic, ipins, sensor };
    return this._art;
  }
  renderVals() {
    const st = this.state, A = this.art();
    const ENV = {
      agriculture: { label: this.props.content.hero.agriculture, x: '34%', y: '58%', spot: 'radial-gradient(circle at 34% 58%, rgba(183,200,167,0.16) 0%, rgba(183,200,167,0) 28%)' },
      urban: { label: this.props.content.hero.urban, x: '78%', y: '34%', spot: 'radial-gradient(circle at 78% 34%, rgba(183,200,167,0.16) 0%, rgba(183,200,167,0) 26%)' }
    };
    const env = ENV[st.env];
    const tabs = ['agriculture', 'urban'].map((k) => ({ label: ENV[k].label, on: st.env === k ? 'true' : 'false', pick: () => this.setState({ env: k, envHeld: true }), bar: st.env === k && !st.envHeld, bg: st.env === k ? 'rgba(250,248,241,0.16)' : 'transparent', fg: '#FAF8F1' }));
    const CO = [
      { a: [720, 250], e: [820, 140], z: [950, 140], side: 'r' },
      { a: [560, 268], e: [460, 230], z: [330, 230], side: 'l' },
      { a: [790, 345], e: [860, 350], z: [950, 350], side: 'r' },
      { a: [525, 400], e: [450, 450], z: [330, 450], side: 'l' },
      { a: [700, 455], e: [800, 560], z: [950, 560], side: 'r' }
    ];
    const STAGES = this.props.content.data.stages.slice(0, CO.length);
    const stages = STAGES.map((x, i) => { const c = CO[i], r = c.side === 'r', top = (c.z[1] / 720 * 100).toFixed(2), cur = i === st.stage; return {
      n: '0' + (i + 1), t2: x.t, g: x.g, b: x.b, tags: x.tags, on: cur, cur: cur ? 'step' : undefined,
      op: cur ? 1 : 0.6, fw: cur ? 500 : 300, pick: () => this.goStage(i),
      t: (i * 0.2 + 0.02).toFixed(2), dir: r ? 1 : -1, jc: r ? 'flex-start' : 'flex-end',
      pos: r ? 'left: ' + ((c.z[0] + 10) / 1280 * 100).toFixed(2) + '%; top: calc(' + top + '% - 14px); text-align: left' : 'right: ' + ((1280 - c.z[0] + 10) / 1280 * 100).toFixed(2) + '%; top: calc(' + top + '% - 14px); text-align: right',
      ax: c.a[0], ay: c.a[1], ex: c.z[0], ey: c.z[1], d: 'M' + c.a.join(' ') + ' L' + c.e.join(' ') + ' L' + c.z.join(' ')
    }; });
    return {
      rootRef: (n) => { this._root = n; }, pinRef: (n) => { this._pin = n; },
      fields: A.fields, blocks: A.blocks, tabs, isAgri: st.env === 'agriculture', isUrban: st.env === 'urban',
      pings: [{ x: '22%', y: '72%', d: '0s' }, { x: '48%', y: '38%', d: '1.1s' }, { x: '66%', y: '64%', d: '2.2s' }, { x: '90%', y: '22%', d: '0.6s' }], markX: env.x, markY: env.y, spot: env.spot,
      problems: this.props.content.data.problems.map((p, i) => Object.assign(p, { rule: i < 3 ? '1px solid rgba(22,50,58,0.16)' : '0' })),
      proof: this.props.content.data.proof,
      awards: (() => { const a = this.props.content.data.awards; return a.concat(a); })(),
      partnerTypes: this.props.content.data.partnerTypes || [],
      regions: (this.props.content.data.regions || []).map((r) => ({ name: r.name, x: Number(r.x) || 100, y: Number(r.y) || 100 })),
      faqs: this.props.content.data.faqs,
      pinH: st.full ? '980px' : '3600px', stages, stageTag: (STAGES[st.stage] || STAGES[0] || {}).tag,
      mosaic: A.mosaic
    };
  }

  render() {
    const v = this.renderVals();
    const c = this.props.content;
    return (
      <div ref={v.rootRef} style={css("position: relative; font-family: var(--f-barlow), system-ui, sans-serif; color: #16323A; background: #F3F2EB")}>
        <div className="sg-ov" aria-hidden="true">
          <span>{c.loadingScreen.sense}</span>
          <span>{c.loadingScreen.grass}</span>
        </div>
        <Nav active="home" content={this.props.content && this.props.content.nav} />
        <main id="main" tabIndex={-1} style={css("outline: none")}>
        {/* HERO (exact Lovable layout, two tabs) */}
        <section className="sg-hero" style={css("position: relative; height: 690px; overflow: hidden; background: #102D27; color: #FAF8F1")}>
          <svg className="sg-ken" viewBox="0 0 1440 690" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={css("position: absolute; inset: 0; width: 100%; height: 100%")}>
            <rect width="1440" height="690" fill="#24412F"></rect>
            {(v.fields || []).map((f, $index) => (
              <React.Fragment key={$index}>
                <rect x={f.x} y={f.y} width={f.w} height={f.h} fill={f.c} stroke="rgba(0,0,0,0.25)" strokeWidth="2"></rect>
              </React.Fragment>
            ))}
            {(v.blocks || []).map((b, $index) => (
              <React.Fragment key={$index}>
                <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={b.c}></rect>
              </React.Fragment>
            ))}
            <path d="M-20 520 C 220 470, 380 600, 620 520 S 980 330, 1180 300 S 1400 160, 1460 120" fill="none" stroke="#1C3A44" strokeWidth="26"></path>
            <path d="M-20 520 C 220 470, 380 600, 620 520 S 980 330, 1180 300 S 1400 160, 1460 120" fill="none" stroke="#2A5160" strokeWidth="10" opacity="0.7"></path>
          </svg>
          <div aria-hidden="true" style={css("position: absolute; inset: 0; background: linear-gradient(90deg, rgba(16,45,39,0.94) 0%, rgba(16,45,39,0.76) 46%, rgba(24,60,80,0.25) 100%)")}></div>
          <div aria-hidden="true" style={css(`position: absolute; inset: 0; background: ${v.spot}; transition: background 900ms ease`)}></div>
          <div aria-hidden="true" className="sg-scan" style={css("position: absolute; top: 0; bottom: 0; width: 140px; background: linear-gradient(90deg, rgba(183,200,167,0), rgba(183,200,167,0.10), rgba(183,200,167,0))")}></div>
          {(v.pings || []).map((p, $index) => (
            <React.Fragment key={$index}>
              <div aria-hidden="true" style={css(`position: absolute; left: ${p.x}; top: ${p.y}; width: 6px; height: 6px; margin: -3px 0 0 -3px; border-radius: 50%; background: rgba(250,248,241,0.8)`)}></div>
              <div aria-hidden="true" className="sg-ping" style={css(`position: absolute; left: ${p.x}; top: ${p.y}; width: 36px; height: 36px; border-radius: 50%; border: 1px solid rgba(250,248,241,0.55); animation-delay: ${p.d}`)}></div>
            </React.Fragment>
          ))}
          <div aria-hidden="true" style={css(`position: absolute; left: ${v.markX}; top: ${v.markY}; width: 120px; height: 120px; transform: translate(-50%, -50%); border-radius: 50%; border: 1px solid rgba(250,248,241,0.55); transition: left 1200ms cubic-bezier(.6,0,.2,1), top 1200ms cubic-bezier(.6,0,.2,1)`)}>
            <div className="sg-diamond" style={css("position: absolute; left: 50%; top: 50%; width: 200px; height: 200px; border: 1px solid rgba(250,248,241,0.35); transform: translate(-50%,-50%) rotate(45deg)")}>
              <div style={css("position: absolute; left: -4px; top: -4px; width: 7px; height: 7px; border-radius: 50%; background: #B7C8A7")}></div>
            </div>
            <div className="sg-ping" style={css("position: absolute; left: 50%; top: 50%; width: 120px; height: 120px; border-radius: 50%; border: 1px solid #B7C8A7")}></div>
            <div style={css("position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: #B7C8A7")}></div>
          </div>
          <div className="sg-wrap" style={css("position: relative; height: 100%; display: flex; align-items: center")}>
            <div className="sg-intro" style={css("max-width: 640px")}>
              <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #B7C8A7")}>
                <span style={css("width: 24px; height: 1px; background: #B7C8A7")}></span>
                {c.hero.aiPlanetaryIntelligence}
              </div>
              <h1 className="sg-h1" style={css("margin: 22px 0 0; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 72px; line-height: 1.03; letter-spacing: 0.005em; color: #FAF8F1")}>
                <span style={css("font-weight: 200")}>{maskWords(c.hero.understandTheEnvironment, 0)}</span>
                <br />
                <b >{maskWords(c.hero.transformTheWayWe, 3)}</b>
              </h1>
              <p style={css("margin: 24px 0 0; max-width: 560px; font-size: 17px; line-height: 1.6; color: rgba(250,248,241,0.85)")}>{c.hero.sensegrassTurnsComplexEnvironmen}</p>
              <p style={css("margin: 10px 0 0; font-size: 13.1px; color: rgba(250,248,241,0.68)")}>{c.hero.poweredByAiSatellite}</p>
              <div style={css("display: flex; flex-wrap: wrap; gap: 14px; margin-top: 28px")}>
                <a href="/platform/" style={css("display: inline-flex; align-items: center; gap: 10px; height: 40px; padding: 0 32px; border-radius: 4px; background: #B7C8A7; color: #102D27; font-size: 14px; font-weight: 500; text-decoration: none")}>
                  <span className="sg-roll">
                    <span>{c.hero.exploreThePlatform}</span>
                  </span>
                  {" "}
                  <svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true">
                    <path d="M1 6.5h10M7.5 3l3.5 3.5L7.5 10" fill="none" stroke="currentColor" strokeWidth="1.3"></path>
                  </svg>
                </a>
                <a href="/demo/" style={css("display: inline-flex; align-items: center; gap: 10px; height: 40px; padding: 0 32px; border-radius: 4px; border: 0.8px solid rgba(250,248,241,0.55); color: #FAF8F1; font-size: 14px; font-weight: 500; text-decoration: none")}>
                  <span className="sg-roll">
                    <span>{c.hero.bookADemo}</span>
                  </span>
                  {" "}
                  <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true">
                    <path d="M2 9L9 2M4 2h5v5" fill="none" stroke="currentColor" strokeWidth="1.2"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="sg-hero-panel sg-late" style={css("position: absolute; right: clamp(20px, 4vw, 72px); bottom: 56px; width: 340px; border-top: 1px solid rgba(250,248,241,0.3); padding-top: 18px")}>
            <div role="group" aria-label="Choose an environment" style={css("display: flex; gap: 8px")}>
              {(v.tabs || []).map((t, $index) => (
                <React.Fragment key={$index}>
                  <button type="button" aria-pressed={t.on} onClick={t.pick} style={css(`position: relative; overflow: hidden; height: 32px; padding: 0 12px; border-radius: 4px; border: 0.8px solid rgba(250,248,241,0.55); background: ${t.bg}; color: ${t.fg}; font-family: inherit; font-size: 12px; font-weight: 500; cursor: pointer`)}>
                    {t.label}
                    {t.bar ? (<>
                      <span className="sg-bar" style={css("position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: #B7C8A7")}></span>
                    </>) : null}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <div style={css("margin-top: 16px; display: flex; align-items: baseline; gap: 20px")}>
              <span style={css("font-size: 10.5px; letter-spacing: 0.06em; color: rgba(250,248,241,0.65)")}>{c.hero.activeLayer}</span>
              {v.isAgri ? (<>
                <span className="sg-swap" style={css("font-family: var(--f-bc), sans-serif; font-size: 17px; font-weight: 500; color: #FAF8F1")}>{c.hero.vegetationAndLand}</span>
              </>) : null}
              {v.isUrban ? (<>
                <span className="sg-swap" style={css("font-family: var(--f-bc), sans-serif; font-size: 17px; font-weight: 500; color: #FAF8F1")}>{c.hero.urbanHeatAndGreen}</span>
              </>) : null}
            </div>
            <p style={css("margin: 10px 0 0; font-size: 11.2px; color: rgba(250,248,241,0.65)")}>{c.hero.illustrativeViewOneConnected}</p>
          </div>
        </section>
        {/* 2. THE PROBLEM (statement + four problems, from v2 homepage) */}
        <section style={css("padding: 140px 0 112px")}>
          <div className="sg-wrap">
            <h2 className="sg-label" style={css("margin: 0; display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #4A6B55")}>
              <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
              {c.theProblem.theProblemWithClimate}
            </h2>
            <p className="sg-words" data-sgp="read" style={{ ...css("margin: 24px 0 0; max-width: 1080px; font-family: var(--f-bc), sans-serif; font-size: 64px; font-weight: 300; line-height: 1.08; color: #102D27"), "--n": wordCount(c.theProblem.dashboardsTellUsThe) }}>{words(c.theProblem.dashboardsTellUsThe)}</p>
            <div className="g4" style={css("margin-top: 80px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0; border-top: 1px solid rgba(22,50,58,0.16)")}>
              {(v.problems || []).map((p, $index) => (
                <React.Fragment key={$index}>
                  <div style={css(`padding: 28px 28px 0 0; border-right: ${p.rule}; margin-right: 28px`)}>
                    <div style={css("font-family: var(--f-bc), sans-serif; font-size: 13px; color: #4A6B55")}>{p.n}</div>
                    <h3 style={css("margin: 14px 0 0; font-family: var(--f-bc), sans-serif; font-size: 22px; font-weight: 500; color: #102D27")}>{p.t}</h3>
                    <p style={css("margin: 10px 0 0; font-size: 15px; line-height: 1.6; color: #566E70")}>{p.d}</p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
        {/* 3. HOW IT WORKS: THE LIVING ROCK (from v2) */}
        <div className="rk" style={css("--pad: clamp(20px, 4vw, 64px); background: #0B110E; color: #ECEAE0; font-family: var(--f-inter), system-ui, sans-serif")}>
          {/* 5. THE LIVING ROCK: five-stage loop, scroll-driven */}
          <div id="platform" role="region" aria-label="From environmental intelligence to intervention" ref={v.pinRef} data-sgp="pin" style={css(`position: relative; height: ${v.pinH}; border-top: 1px solid rgba(236,234,224,0.12)`)}>
            <div style={css("position: sticky; top: 0; height: min(100vh, 980px); overflow: hidden; box-sizing: border-box; padding: 40px var(--pad) 24px; display: flex; flex-direction: column; align-items: center")}>
              <div style={css("text-align: center")}>
                <div className="m" style={css("color: #C3D9A5")}>{c.theLivingRock.aNewCategoryAi}</div>
                <h2 className="h2" style={css("margin-top: 14px; font-size: clamp(28px, 2.8vw, 44px)")}>
                  {c.theLivingRock.fromEnvironmentalIntelligence}{" "}
                  <b>{c.theLivingRock.toIntervention}</b>
                </h2>
              </div>
              <div className="co-scene" style={css("position: relative; flex: none; margin-top: 16px; width: min(100%, calc((min(100vh, 980px) - 250px) * 1.7778)); aspect-ratio: 1280 / 720")}>
                {/* the rock, centred */}
                <div style={css("position: absolute; left: 28.125%; top: 16.667%; width: 43.75%; height: 62.222%")}>
                  <div aria-hidden="true" style={css("position: absolute; inset: -10%; background: radial-gradient(circle at 50% 62%, rgba(140,150,135,0.14), rgba(11,17,14,0) 60%)")}></div>
                  <div className="gx-glow" aria-hidden="true" style={css("position: absolute; inset: -10%; background: radial-gradient(circle at 50% 55%, rgba(150,200,110,0.22), rgba(11,17,14,0) 58%)")}></div>
                  <div className="rk-fade" role="img" aria-label="Photo: a bare granite boulder that grows moss, ferns and small trees as you scroll" style={css("position: absolute; inset: 0")}>
                    {(v.mosaic || []).map((z, $index) => (
                      <React.Fragment key={$index}>
                        <div className="gx-tile rk-bare" style={css(`--t: ${z.t}; --dx: ${z.dx}; --dy: ${z.dy}; position: absolute; left: ${z.x}; top: ${z.y}; width: 12.5%; height: 14.286%; background-size: 800% 700%; background-position: ${z.bx} ${z.by}`)}></div>
                      </React.Fragment>
                    ))}
                    <picture>
                      {/* Same media as the .rk-bare rule in Home.css, so the photo and the tiles share one file. */}
                      <source media="(max-width: 900px), (max-resolution: 1.5dppx)" srcSet="/images/sm/rock-bare.webp" />
                      <img className="rk-full" src="/images/rock-bare.webp" width="1100" height="880" alt="" style={css("position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover")} />
                    </picture>
                    <img className="rk-moss" src="/images/rock-moss.webp" srcSet="/images/sm/rock-moss.webp 560w, /images/rock-moss.webp 1100w" sizes="(max-width: 900px) 40vw, 506px" width="1100" height="880" alt="" style={css("position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover")} />
                    <img className="rk-trees" src="/images/rock-forest.webp" srcSet="/images/sm/rock-forest.webp 560w, /images/rock-forest.webp 1100w" sizes="(max-width: 900px) 40vw, 506px" width="1100" height="880" alt="" style={css("position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover")} />
                  </div>
                  <svg viewBox="0 0 1100 880" aria-hidden="true" style={css("position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible")}>
                    <defs>
                      <radialGradient id="sgHeat">
                        <stop offset="0" stopColor="#E0904E" stopOpacity="0.75"></stop>
                        <stop offset="1" stopColor="#E0904E" stopOpacity="0"></stop>
                      </radialGradient>
                      <clipPath id="sgRockClip">
                        <ellipse cx="550" cy="437" rx="334" ry="274"></ellipse>
                      </clipPath>
                    </defs>
                    <g clipPath="url(#sgRockClip)">
                      <ellipse className="gx-heat" cx="450" cy="320" rx="100" ry="62" fill="url(#sgHeat)"></ellipse>
                      <ellipse className="gx-heat" cx="690" cy="360" rx="90" ry="66" fill="url(#sgHeat)"></ellipse>
                      <ellipse className="gx-heat" cx="400" cy="560" rx="110" ry="70" fill="url(#sgHeat)"></ellipse>
                      <ellipse className="gx-heat" cx="670" cy="580" rx="100" ry="72" fill="url(#sgHeat)"></ellipse>
                      <g className="gx-cont" fill="none" stroke="#ECEAE0" strokeWidth="1.2" strokeDasharray="3 7">
                        <ellipse cx="550" cy="450" rx="100" ry="70"></ellipse>
                        <ellipse cx="550" cy="450" rx="190" ry="135"></ellipse>
                        <ellipse cx="550" cy="450" rx="280" ry="200"></ellipse>
                        <ellipse cx="550" cy="450" rx="370" ry="265"></ellipse>
                      </g>
                    </g>
                    <g className="gx-scan2">
                      <rect x="180" y="90" width="740" height="70" fill="#C3D9A5" opacity="0.14"></rect>
                      <rect x="180" y="158" width="740" height="2" fill="#C3D9A5"></rect>
                    </g>
                  </svg>
                </div>
                {/* call-out lines from the rock */}
                <svg viewBox="0 0 1280 720" aria-hidden="true" style={css("position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none")}>
                  {(v.stages || []).map((s, $index) => (
                    <React.Fragment key={$index}>
                      <g className="co-g" style={css(`--t: ${s.t}; opacity: ${s.op}`)}>
                        <circle className="co-dot ping" cx={s.ax} cy={s.ay} r="11" fill="none" stroke="#C3D9A5" strokeWidth="1"></circle>
                        <circle className="co-dot" cx={s.ax} cy={s.ay} r="4.5" fill="#C3D9A5"></circle>
                        <path className="co-l" pathLength="1" d={s.d} fill="none" stroke="#C3D9A5" strokeWidth="1.2"></path>
                        <circle className="co-end" cx={s.ex} cy={s.ey} r="3" fill="#ECEAE0"></circle>
                      </g>
                    </React.Fragment>
                  ))}
                </svg>
                {/* call-out titles */}
                {(v.stages || []).map((s, $index) => (
                  <React.Fragment key={$index}>
                    <button type="button" className="co" aria-current={s.cur} onClick={s.pick} style={css(`--t: ${s.t}; --s: ${s.dir}; ${s.pos}; opacity: ${s.op}`)}>
                      <span className="co-x" style={css("display: block")}>
                        <span style={css(`display: flex; align-items: baseline; gap: 10px; justify-content: ${s.jc}`)}>
                          <span className="m" style={css("font-size: 11px; color: #C3D9A5")}>{s.n}{" \u00b7 "}{s.g}</span>
                          <span style={css(`font-family: var(--f-archivo), sans-serif; font-stretch: 112%; font-size: 24px; font-weight: ${s.fw}; line-height: 1.1`)}>{s.t2}</span>
                        </span>
                        {s.on ? (<>
                          <span className="co-b co-box" style={css("display: block; margin-top: 12px; padding: 14px 16px; box-sizing: border-box; border: 1px solid rgba(236,234,224,0.12); border-radius: 4px; background: rgba(236,234,224,0.035); text-align: left")}>
                            <span style={css("display: block; font-size: 14px; line-height: 1.55; color: rgba(236,234,224,0.86)")}>{s.b}</span>
                            <span className="m" style={css("display: block; margin-top: 10px; font-size: 10px; line-height: 1.5; color: rgba(195,217,165,0.75)")}>{s.tags}</span>
                          </span>
                        </>) : null}
                      </span>
                    </button>
                  </React.Fragment>
                ))}
              </div>
              <div className="m" style={css("margin-top: auto; font-size: 10.5px; color: rgba(236,234,224,0.6); text-align: center")}>{c.theLivingRock.everyMeasuredOutcomeFeeds}</div>
            </div>
          </div>
          {/* Phones and tablets: the same five stages as a plain list (the callouts above are hidden there) */}
          <ol className="rk-mlist">
            {(v.stages || []).map((s) => (
              <li key={s.n}><span className="m">{s.n}{" \u00b7 "}{s.g}</span><strong>{s.t2}</strong><p>{s.b}</p></li>
            ))}
          </ol>
        </div>
        {/* 4. WHY IT COMPOUNDS: the closed loop (from v1 Platform) */}
        <section style={css("padding: 112px 0;")}>
          <div className="sg-wrap">
            <div className="sg-g2" style={css("display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 64px; align-items: center")}>
              <div>
                <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #4A6B55")}>
                  <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
                  {c.whyItCompounds.whyItCompounds}
                </div>
                <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 44px; line-height: 1.08; color: #102D27")}>{c.whyItCompounds.aClosedLoopThat}</h2>
                <p style={css("margin: 20px 0 0; font-size: 17px; line-height: 1.6; color: #566E70")}>{c.whyItCompounds.everyInterventionIsMeasured}</p>
              </div>
              <div style={css("position: relative; height: 360px")}>
                <div style={css("position: absolute; left: 50%; top: 50%; width: 280px; height: 280px; transform: translate(-50%, -50%); border-radius: 50%; border: 1px solid rgba(16,45,39,0.35)")}></div>
                {/* A dot travels Sense → Think → Act → Measure; the centre explains each step */}
                <div className="lp-ring" aria-hidden="true">
                  <span className="lp-tail"></span>
                  <span className="lp-arm"><span className="lp-dot"></span></span>
                </div>
                <div className="lp-mid lp-still">
                  {c.whyItCompounds.everyOutcome}
                  <br />
                  {c.whyItCompounds.becomesSignal}
                </div>
                <ol className="lp-legs">
                  {(this.props.content.data.loopLegs || []).slice(0, 4).map((l, k) => (
                    <li key={k} className={'lp-mid lp-leg lp-leg' + k}>
                      <span className="lp-step">{l.from}<span aria-hidden="true"> → </span>{l.to}</span>
                      <span className="lp-txt">{l.text}</span>
                    </li>
                  ))}
                </ol>
                <span className="lp-node lp-n0" style={css("position: absolute; left: 50%; top: 22px; transform: translateX(-50%); padding: 8px 16px; border-radius: 4px; background: #FAF9F4; border: 1px solid #102D27; font-family: var(--f-bc), sans-serif; font-weight: 500; color: #102D27")}>{c.whyItCompounds.sense}</span>
                <span className="lp-node lp-n1" style={css("position: absolute; right: calc(50% - 176px); top: 50%; transform: translateY(-50%); padding: 8px 16px; border-radius: 4px; background: #FAF9F4; border: 1px solid #102D27; font-family: var(--f-bc), sans-serif; font-weight: 500; color: #102D27")}>{c.whyItCompounds.think}</span>
                <span className="lp-node lp-n2" style={css("position: absolute; left: 50%; bottom: 22px; transform: translateX(-50%); padding: 8px 16px; border-radius: 4px; background: #102D27; border: 1px solid #102D27; font-family: var(--f-bc), sans-serif; font-weight: 500; color: #FAF8F1")}>{c.whyItCompounds.act}</span>
                <span className="lp-node lp-n3" style={css("position: absolute; left: calc(50% - 196px); top: 50%; transform: translateY(-50%); padding: 8px 16px; border-radius: 4px; background: #FAF9F4; border: 1px solid #102D27; font-family: var(--f-bc), sans-serif; font-weight: 500; color: #102D27")}>{c.whyItCompounds.measure}</span>
              </div>
            </div>
          </div>
        </section>
        {/* 5. WHO IT'S FOR: YieldSync and TerrainSync, animated tabs */}
        <Landscapes  content={this.props.content && this.props.content.landscapes} />
        {/* 6. PROOF: results from the field. The "Impact" menu item links here (/#proof). */}
        <section id="proof" style={css("padding: 112px 0; scroll-margin-top: 24px")}>
          <div className="sg-wrap">
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #4A6B55")}>
              <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
              {c.proof.proof}
            </div>
            <div style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 24px 64px; margin-top: 20px")}>
              <h2 className="sg-h2" style={css("margin: 0; max-width: 640px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #102D27")}>{c.proof.resultsFromTheField}</h2>
            </div>
            <div className="g4" style={css("margin-top: 56px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid rgba(22,50,58,0.16)")}>
              {(v.proof || []).map((m, $index) => (
                <React.Fragment key={$index}>
                  <div style={css("padding: 32px 24px 0 0")}>
                    {m.t ? <div style={css("margin-bottom: 14px; font-size: 11.2px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #4A6B55")}>{m.t}</div> : null}
                    <div style={css("font-family: var(--f-bc), sans-serif; font-size: 64px; font-weight: 200; line-height: 1; color: #102D27")}><CountUp value={m.v} /></div>
                    <div style={css("margin-top: 12px; font-size: 14px; line-height: 1.5; color: #566E70")}>{m.k}</div>
                  </div>
                </React.Fragment>
              ))}
            </div>
            {c.proof.placeholdersReplaceWithVerified ? <p style={css("margin: 28px 0 0; font-size: 13px; color: #4E6466")}>{c.proof.placeholdersReplaceWithVerified}</p> : null}
          </div>
        </section>
        {/* 7. TRUST: recognition and partners */}
        <section style={css("padding: 112px 0; background: #EAE8DE; overflow: hidden")}>
          <div className="sg-wrap">
            <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #4A6B55")}>
              <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
              {c.trust.recognisedAndTrusted}
            </div>
            <h2 className="sg-h2" style={css("margin: 20px 0 0; max-width: 760px; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #102D27")}>{c.trust.backedByPeopleWho}</h2>
          </div>
          <div style={css("margin-top: 56px; padding: 28px 0; border-top: 1px solid rgba(22,50,58,0.12); border-bottom: 1px solid rgba(22,50,58,0.12); overflow: hidden")}>
            <div className="sg-marquee" style={css("gap: 40px; align-items: center")}>
              {(v.awards || []).map((a, $index) => (
                <React.Fragment key={$index}>
                  <span style={css("font-family: var(--f-bc), sans-serif; font-size: 24px; font-weight: 300; letter-spacing: 0.06em; color: #16323A; white-space: nowrap")}>{a}</span>
                  <span aria-hidden="true" style={css("width: 6px; height: 6px; border-radius: 50%; background: #63866D; flex: none")}></span>
                </React.Fragment>
              ))}
            </div>
          </div>
          <div className="sg-wrap">
            <div className="g2" style={css("margin-top: 56px; display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 48px; align-items: start")}>
              <figure className={"sg-bq" + ((c.trust.quotes || []).length > 1 ? "" : " is-one")} style={{ '--n': (c.trust.quotes || []).length || 1 }}>
                <div className="sg-bq-label m">{c.trust.beliefLabel}</div>
                <svg className="sg-bq-mark" viewBox="0 0 120 96" aria-hidden="true"><path d="M0 96V58C0 26 16 6 46 0l6 12C34 18 26 30 25 46h23v50H0zm66 0V58C66 26 82 6 112 0l6 12c-18 6-26 18-27 34h23v50H66z" fill="currentColor"/></svg>
                <div className="sg-bq-stack">
                  {(c.trust.quotes || []).map((q, i) => (
                    <div key={i} className="sg-bq-q" style={{ '--i': i }} aria-hidden={i ? 'true' : undefined}>
                      <blockquote className="sg-bq-text">{q.q}</blockquote>
                      <figcaption className="sg-bq-by"><span className="sg-bq-line" aria-hidden="true"></span>{q.by}</figcaption>
                    </div>
                  ))}
                </div>
                {(c.trust.quotes || []).length > 1 ? <div className="sg-bq-dots" aria-hidden="true">
                  {(c.trust.quotes || []).map((q, i) => <span key={i} style={{ '--i': i }}></span>)}
                </div> : null}
              </figure>
              <aside className="sg-gp" aria-labelledby="sg-gp-h">
                <svg className="sg-gp-globe" viewBox="0 0 200 200" aria-hidden="true">
                  <g fill="none" stroke="currentColor" strokeWidth="0.6">
                    <circle cx="100" cy="100" r="92" />
                    <g className="sg-gp-spin">
                      <ellipse cx="100" cy="100" rx="22" ry="92" />
                      <ellipse cx="100" cy="100" rx="52" ry="92" />
                      <ellipse cx="100" cy="100" rx="78" ry="92" />
                    </g>
                    <ellipse cx="100" cy="100" rx="92" ry="30" />
                    <ellipse cx="100" cy="100" rx="92" ry="62" />
                    <line x1="8" y1="100" x2="192" y2="100" />
                  </g>
                  {(v.regions || []).map((r, k) => (
                    <circle key={k} className="sg-gp-dot" style={{ animationDelay: (k * 0.6) + 's' }} cx={r.x} cy={r.y} r="2.6" />
                  ))}
                </svg>
                <div className="sg-gp-label">{c.trust.partnersAndCustomers}</div>
                <h3 id="sg-gp-h" className="sg-gp-h">{c.trust.globalHeadline}</h3>
                <p className="sg-gp-p">{c.trust.globalBody}</p>
                <ul className="sg-gp-types">
                  {(v.partnerTypes || []).map((t, k) => <li key={k}>{t}</li>)}
                </ul>
                <div className="sg-gp-where">
                  <span className="sg-gp-where-l">{c.trust.activeIn}</span>
                  {(v.regions || []).map((r, k) => <span key={k} className="sg-gp-c">{r.name}</span>)}
                </div>
              </aside>
            </div>
          </div>
        </section>
        {/* 8. FAQ */}
        <section style={css("padding: 112px 0")}>
          <div className="sg-wrap">
            <div className="g2" style={css("display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 64px; align-items: start")}>
              <div>
                <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #4A6B55")}>
                  <span style={css("width: 24px; height: 1px; background: #63866D")}></span>
                  {c.faq.questions}
                </div>
                <h2 className="sg-h2" style={css("margin: 20px 0 0; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 48px; line-height: 1.08; color: #102D27")}>{c.faq.beforeYouBookA}</h2>
                <p style={css("margin: 20px 0 0; max-width: 380px; font-size: 16px; line-height: 1.6; color: #566E70")}>
                  {c.faq.somethingWeHavenT}{" "}
                  <a href="/demo/" style={css("color: #102D27; font-weight: 600")}>{c.faq.talkToTheTeam}</a>
                  {"."}
                </p>
              </div>
              <div style={css("border-top: 1px solid rgba(22,50,58,0.16)")}>
                {(v.faqs || []).map((q, $index) => (
                  <React.Fragment key={$index}>
                    <details style={css("border-bottom: 1px solid rgba(22,50,58,0.16)")}>
                      <summary style={css("display: flex; justify-content: space-between; align-items: center; gap: 24px; min-height: 44px; padding: 22px 0; cursor: pointer; list-style: none; font-family: var(--f-bc), sans-serif; font-size: 22px; font-weight: 500; color: #102D27")}>
                        {q.q}
                        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" style={css("flex: none")}>
                          <path d="M7 1v12M1 7h12" fill="none" stroke="#102D27" strokeWidth="1.3"></path>
                        </svg>
                      </summary>
                      <p style={css("margin: 0 0 24px; max-width: 620px; font-size: 15px; line-height: 1.65; color: #566E70")}>{q.a}</p>
                    </details>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>
        {/* 9. FINAL CTA (from v2 homepage) */}
        <section style={css("position: relative; overflow: hidden; padding: 200px 0 160px; background: #102D27; color: #FAF8F1")}>
          <svg className="sg-draw" data-sgp="in" aria-hidden="true" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice" fill="none" stroke="rgba(183,200,167,0.35)" strokeWidth="1" style={css("position: absolute; inset: 0; width: 100%; height: 100%")}>
            <path pathLength="1" d="M420 700 V360 A300 300 0 0 1 1020 360 V700"></path>
            <path pathLength="1" d="M520 700 V380 A200 200 0 0 1 920 380 V700"></path>
            <circle pathLength="1" cx="1180" cy="170" r="90"></circle>
            <path pathLength="1" d="M0 560 C 300 500, 500 640, 760 560 S 1200 420, 1440 470"></path>
          </svg>
          <div className="sg-float" data-sgp="float" aria-hidden="true" style={css("--s: 260; --r: 12; position: absolute; left: 9%; top: 18%")}>
            <svg width="84" height="84" viewBox="0 0 84 84" fill="none" stroke="#B7C8A7" strokeWidth="1">
              <rect x="30" y="30" width="24" height="24" transform="rotate(45 42 42)"></rect>
              <rect x="4" y="34" width="20" height="16"></rect>
              <rect x="60" y="34" width="20" height="16"></rect>
              <path d="M24 42h6M54 42h6M42 58v14M34 76h16"></path>
            </svg>
          </div>
          <div className="sg-float" data-sgp="float" aria-hidden="true" style={css("--s: -200; --r: -18; position: absolute; left: 76%; top: 58%")}>
            <svg width="70" height="70" viewBox="0 0 70 70" fill="none" stroke="#B7C8A7" strokeWidth="1">
              <path d="M35 64C14 52 10 26 35 6c25 20 21 46 0 58z"></path>
              <path d="M35 64V22M35 36l-9-8M35 46l10-9"></path>
            </svg>
          </div>
          <div className="sg-float" data-sgp="float" aria-hidden="true" style={css("--s: 340; --r: 8; position: absolute; left: 58%; top: 12%")}>
            <svg width="48" height="60" viewBox="0 0 48 60" fill="none" stroke="#FAF8F1" strokeWidth="1" opacity="0.7">
              <path d="M24 4C14 20 6 30 6 40a18 18 0 0 0 36 0C42 30 34 20 24 4z"></path>
            </svg>
          </div>
          <div className="sg-float" data-sgp="float" aria-hidden="true" style={css("--s: -280; --r: 0; position: absolute; left: 22%; top: 70%")}>
            <svg width="96" height="64" viewBox="0 0 96 64" fill="none" stroke="#FAF8F1" strokeWidth="1" opacity="0.6">
              <path d="M4 60V30h18v30M22 60V12h22v48M44 60V24h20v36M64 60V36h28v24M0 60h96"></path>
            </svg>
          </div>
          <div className="sg-wrap" style={css("position: relative; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 32px 64px")}>
            <div style={css("max-width: 720px")}>
              <div style={css("display: flex; align-items: center; gap: 12px; font-family: var(--f-bc), sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.22em; color: #B7C8A7")}>
                <span style={css("width: 24px; height: 1px; background: #B7C8A7")}></span>
                {c.finalCta.startAConversation}
              </div>
              <h2 className="sg-h2" style={css("margin: 20px 0 0; font-family: var(--f-bc), sans-serif; font-weight: 500; font-size: 56px; line-height: 1.05")}>{c.finalCta.stopWatchingThePlanet}</h2>
            </div>
            <div style={css("display: flex; flex-wrap: wrap; gap: 14px")}>
              <a href="/demo/" style={css("display: inline-flex; align-items: center; height: 44px; padding: 0 24px; border-radius: 4px; background: #B7C8A7; color: #102D27; font-size: 14px; font-weight: 500; text-decoration: none")}>
                <span className="sg-roll">
                  <span>{c.finalCta.bookADemo}</span>
                </span>
              </a>
              <a href="/demo/" style={css("display: inline-flex; align-items: center; height: 44px; padding: 0 24px; border-radius: 4px; border: 0.8px solid rgba(250,248,241,0.55); color: #FAF8F1; font-size: 14px; font-weight: 500; text-decoration: none")}>
                <span className="sg-roll">
                  <span>{c.finalCta.runAPilot}</span>
                </span>
              </a>
              <a href="/company/" style={css("display: inline-flex; align-items: center; height: 44px; padding: 0 24px; border-radius: 4px; border: 0.8px solid rgba(250,248,241,0.55); color: #FAF8F1; font-size: 14px; font-weight: 500; text-decoration: none")}>
                <span className="sg-roll">
                  <span>{c.finalCta.partner}</span>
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
