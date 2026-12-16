'use client';
// Generated from the approved design (Landscapes3Tabs). Text lives in content/landscapes.json.
import React from 'react';
import { css, words, wordCount, maskWords } from '@/lib/dc';

import './Landscapes.css';

class Component extends React.Component {
  constructor(p) {
    super(p);
    // Same first render on the server and in the browser; reduced motion is applied after mount.
    this.state = { tab: 0, stage: 0, playing: true };
    this._ts = [0, 0]; this._last = 0; this._raf = 0; this._vis = false;
  }
  componentDidMount() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this._ts = [20.6, 13.6];
      this.setState({ stage: 2, playing: false });
    }
    // Run the animation loop only while the scene is on screen.
    if ('IntersectionObserver' in window && this._root) {
      this._io = new IntersectionObserver(([e]) => { this._vis = e.isIntersecting; if (this._vis) this.kick(); }, { rootMargin: '50px' });
      this._io.observe(this._root);
    } else { this._vis = true; this.kick(); }
  }
  componentDidUpdate(pp, ps) { if (ps.tab !== this.state.tab || ps.playing !== this.state.playing) this.kick(); }
  componentWillUnmount() { if (this._io) this._io.disconnect(); cancelAnimationFrame(this._raf); this._raf = 0; }
  kick() { if (!this._raf) { this._last = 0; this._raf = requestAnimationFrame((ts) => this.tick(ts)); } }
  static get SY() { return [0, 7, 14, 21, 28, 36]; }
  static get ST() { return [0, 8, 16, 24, 32, 40]; }
  spans() { return this.state.tab === 1 ? Component.ST : Component.SY; }
  tick(ts) {
    // Draw this frame; keep looping only while visible and playing (one frame is still drawn when paused).
    this._raf = this._vis && this.state.playing ? requestAnimationFrame((t2) => this.tick(t2)) : 0;
    const dt = this._last ? Math.min(0.1, (ts - this._last) / 1000) : 0; this._last = ts;
    const tab = this.state.tab, scene = this._scene; if (!scene || !scene.isConnected) return;
    const r = scene.getBoundingClientRect(); if (r.bottom < -50 || r.top > (window.innerHeight || 900) + 50) return;
    const L = this.spans()[5];
    if (this.state.playing) this._ts[tab] = (this._ts[tab] + dt) % L;
    this.frame(this._ts[tab]);
  }
  els() {
    if (this._elsFor === this._scene && this._E) return this._E;
    const E = {}, root = this._scene.parentNode;
    root.querySelectorAll('[data-k]').forEach((n) => { E[n.getAttribute('data-k')] = n; });
    ['g-road', 'g-clear', 'g-burn', 'g-sap', 'g-sapb', 'g-reg', 'g-regb'].forEach((c) => { E[c] = Array.from(root.querySelectorAll('.' + c)); });
    this._E = E; this._elsFor = this._scene; return E;
  }
  frame(t) {
    const S = this.spans(), st = S.findIndex((s, i) => t >= s && t < S[i + 1]), p = (t - S[st]) / (S[st + 1] - S[st]);
    if (st !== this.state.stage) this.setState({ stage: st });
    const E = this.els(); if (this.state.tab === 1) this.frameT(E, st, p, t); else this.frameY(E, st, p, t);
    const c = (v) => Math.max(0, Math.min(1, v));
    for (let i = 0; i < 5; i++) {
      const d = i === st ? Math.min(c((p - 0.1) / 0.12), c((0.97 - p) / 0.04)) : 0;
      ['a', 'b'].forEach((ab) => { const g = E['co' + i + ab], tx = E['ct' + i + ab]; if (g) g.style.setProperty('--d', d.toFixed(3)); if (tx) tx.style.setProperty('--d', d.toFixed(3)); });
      const ch = E['chip' + i]; if (ch) ch.style.setProperty('--f', i < st ? 1 : i === st ? p.toFixed(3) : 0);
    }
  }
  frameY(E, st, p, t) {
    const c = (v) => Math.max(0, Math.min(1, v));
    const op = {}, mask = {}; ['stubble', 'ploughed', 'sown', 'sprout', 'green', 'weak', 'ndvi', 'golden', 'stubble2'].forEach((k) => { op[k] = 0; mask[k] = 'none'; });
    const M = { 'm-plough': null, 'm-drill': null, 'm-sprayer': null, 'm-combine': null };
    const fwd = (x) => 'linear-gradient(90deg, #000 ' + (x - 1.4).toFixed(2) + '%, transparent ' + (x + 0.3).toFixed(2) + '%)';
    const back = (x) => 'linear-gradient(90deg, transparent ' + (x - 0.3).toFixed(2) + '%, #000 ' + (x + 1.4).toFixed(2) + '%)';
    const pass = (q, W, dir) => (dir > 0 ? -W - 3 + q * (106 + W) : 103 - q * (106 + W));
    let scanS = 0, zoneO = 0, mistO = 0, mistX = 0;
    if (st === 0) {
      const q = c((p - 0.06) / 0.86), W = 41, L = pass(q, W, 1);
      op.stubble = 1; op.ploughed = 1; mask.ploughed = fwd(L + W * 0.12); M['m-plough'] = { L, dir: 1, on: q > 0 && q < 1 };
    } else if (st === 1) {
      const q = c((p - 0.06) / 0.86), W = 40, L = pass(q, W, -1);
      op.ploughed = 1; op.sown = 1; mask.sown = back(L + W * 0.92); M['m-drill'] = { L, dir: -1, on: q > 0 && q < 1 };
    } else if (st === 2) {
      op.sown = 1; op.sprout = c(p / 0.3); op.green = c((p - 0.34) / 0.3); op.weak = op.green;
      scanS = c((p - 0.64) / 0.28); op.ndvi = scanS > 0 ? 0.92 : 0; zoneO = c((p - 0.86) / 0.08);
    } else if (st === 3) {
      const q = c((p - 0.05) / 0.88), W = 16.5, L = pass(q, W, 1), x = L + W * 0.06;
      op.green = 1; op.ndvi = 0.92 * c(1 - p / 0.12); scanS = 1;
      mistO = x > 52 && x < 76 ? Math.min(c((x - 52) / 2), c((76 - x) / 2)) : 0; mistX = x;
      op.weak = 1 - c((x - 58) / 30); zoneO = 1 - c((p - 0.82) / 0.12);
      M['m-sprayer'] = { L, dir: 1, on: q > 0 && q < 1 };
    } else {
      const q = c((p - 0.24) / 0.7), W = 37, L = pass(q, W, 1);
      op.green = 1; op.golden = c(p / 0.2); op.stubble2 = q > 0 ? 1 : 0; mask.stubble2 = fwd(L + W * 0.86); M['m-combine'] = { L, dir: 1, on: q > 0 && q < 1 };
    }
    Object.keys(op).forEach((k) => { const n = E[k]; if (!n) return; n.style.opacity = op[k]; n.style.webkitMaskImage = mask[k]; n.style.maskImage = mask[k]; });
    if (E.ndvi) E.ndvi.style.clipPath = 'inset(0 0 ' + ((1 - scanS) * 100).toFixed(2) + '% 0)';
    if (E.scan) { E.scan.style.top = (scanS * 100).toFixed(2) + '%'; E.scan.style.opacity = st === 2 && scanS > 0 && scanS < 1 ? 1 : 0; }
    if (E.zone) E.zone.style.opacity = zoneO;
    if (E.mist) { E.mist.style.opacity = mistO; E.mist.style.left = (mistX - 2.5).toFixed(2) + '%'; }
    const jig = Math.sin(t * 38) * 0.6;
    Object.keys(M).forEach((k) => { const n = E[k]; if (!n) return; const m = M[k];
      if (!m) { n.style.opacity = 0; return; }
      n.style.opacity = m.on ? 1 : 0; n.style.left = m.L.toFixed(2) + '%';
      n.style.transform = 'translateY(calc(-50% + ' + jig.toFixed(2) + 'px))' + (m.dir < 0 ? ' scaleX(-1)' : ''); });
    if (E.day) E.day.textContent = this.props.content.labels.day + ' ' + String(Math.round(t / 36 * 150)).padStart(3, '0');
  }
  frameT(E, st, p, t) {
    const c = (v) => Math.max(0, Math.min(1, v)), ease = (v) => v * v * (3 - 2 * v);
    const clearM = (g) => { g = Math.max(g, 0.001); return 'radial-gradient(' + (11 * g).toFixed(2) + '% ' + (30 * g).toFixed(2) + '% at 62% 48%, #000 55%, transparent 100%), radial-gradient(' + (7 * g).toFixed(2) + '% ' + (16 * g).toFixed(2) + '% at 55% 62%, #000 50%, transparent 100%)'; };
    const burnM = (b) => { b = Math.max(b, 0.001); return 'radial-gradient(' + (6 * b).toFixed(2) + '% ' + (15 * b).toFixed(2) + '% at 72% 32%, #000 50%, transparent 100%)'; };
    let g = 0, rg = 0, roadO = 1, b = 0, sap = 0, reg = 0, clouds = 0, ndvi = 0, sar = 0, heat = 0, hot = 0, smoke = 0, aC = 0, aF = 0, before = 0, bx = 50, gain = 0;
    const T = this.props.content.labels;
    let sat = null, season = this.props.content.header.clearSky;
    const passX = (q) => -12 + q * 124;
    if (st === 0) {
      const q = c((p - 0.06) / 0.8); sat = { k: 'opt', q, lbl: T.opticalPass }; ndvi = 0.9 * (1 - c((p - 0.9) / 0.1));
    } else if (st === 1) {
      season = T.monsoon; clouds = 0.92 * c(p / 0.2); rg = c((p - 0.1) / 0.3); g = c((p - 0.25) / 0.35);
      const q = c((p - 0.38) / 0.52); sat = { k: 'rad', q, lbl: T.radarPass }; sar = q > 0 ? 1 : 0; aC = c((p - 0.88) / 0.06);
    } else if (st === 2) {
      season = T.drySeason; g = 1; rg = 1; clouds = 0.92 * (1 - c(p / 0.15)); aC = 1 - c((p - 0.05) / 0.1);
      sar = 1 - c(p / 0.12);
      const q = c((p - 0.14) / 0.5); sat = { k: 'opt', q, lbl: T.thermalPass, th: true }; heat = 0.95 * (1 - c((p - 0.82) / 0.12));
      hot = c((p - 0.18) / 0.08); b = c((p - 0.38) / 0.3); smoke = c((p - 0.3) / 0.12) * (1 - c((p - 0.78) / 0.15)); aF = c((p - 0.5) / 0.08);
    } else if (st === 3) {
      season = T.restoration; g = 1; rg = 1; b = 1; aF = 1 - c(p / 0.12); sap = c((p - 0.08) / 0.35); reg = 0.55 * c((p - 0.5) / 0.5);
    } else {
      season = T.verification; g = 1; rg = 1; b = 1; sap = 1; reg = 0.55 + 0.45 * c(p / 0.55); roadO = 1 - c((p - 0.6) / 0.3);
      before = c(p / 0.06) * (1 - c((p - 0.62) / 0.08)); bx = 88 - 76 * ease(c((p - 0.06) / 0.5)); gain = 0.8 * c((p - 0.62) / 0.1) * (1 - c((p - 0.9) / 0.08));
    }
    const cm = clearM(sap > 0 || reg > 0 ? 1 : g), bm = burnM(sap > 0 || reg > 0 ? 1 : b);
    const set = (arr, o, m) => (arr || []).forEach((n) => { n.style.opacity = o; if (m !== undefined) { n.style.webkitMaskImage = m; n.style.maskImage = m; } });
    set(E['g-clear'], g > 0 ? 1 : 0, cm); set(E['g-burn'], b > 0 ? 1 : 0, bm);
    set(E['g-sap'], sap, clearM(1)); set(E['g-sapb'], sap, burnM(1)); set(E['g-reg'], reg, clearM(1)); set(E['g-regb'], reg, burnM(1));
    (E['g-road'] || []).forEach((n) => { n.style.opacity = rg > 0 ? roadO : 0; n.style.transform = 'rotate(-27.3deg) scaleX(' + rg.toFixed(3) + ')'; });
    const fx = (sx) => Math.max(0, Math.min(100, (sx - 6.25) / 87.5 * 100));
    let swx = -1;
    ['sat-opt', 'sat-rad'].forEach((k) => { if (E[k]) E[k].style.opacity = 0; });
    if (sat && sat.q > 0 && sat.q < 1) {
      const n = E['sat-' + sat.k], w = sat.k === 'opt' ? 13 : 18, cx = passX(sat.q);
      if (n) { n.style.opacity = 1; n.style.left = (cx - w / 2).toFixed(2) + '%'; n.style.transform = 'translateY(' + (Math.sin(t * 1.3) * 2).toFixed(2) + 'px)'; }
      if (E.beam) { E.beam.style.opacity = 1; E.beam.style.left = (cx - 3).toFixed(2) + '%'; E.beam.style.background = sat.k === 'rad' ? 'linear-gradient(180deg, rgba(150,195,225,0.04), rgba(150,195,225,0.26))' : sat.th ? 'linear-gradient(180deg, rgba(240,170,90,0.04), rgba(240,170,90,0.24))' : 'linear-gradient(180deg, rgba(195,217,165,0.04), rgba(195,217,165,0.24))'; }
      if (E.satlbl) { E.satlbl.style.opacity = 1; E.satlbl.style.left = cx.toFixed(2) + '%'; E.satlbl.textContent = sat.lbl; }
      swx = fx(cx);
    } else { if (E.beam) E.beam.style.opacity = 0; if (E.satlbl) E.satlbl.style.opacity = 0; }
    if (E.swath) { E.swath.style.opacity = swx >= 0 && swx <= 100 ? 1 : 0; E.swath.style.left = Math.max(0, swx).toFixed(2) + '%'; }
    const clip = (n, o, x) => { if (!n) return; n.style.opacity = o; n.style.clipPath = 'inset(0 ' + (100 - x).toFixed(2) + '% 0 0)'; };
    clip(E['ov-ndvi'], ndvi, st === 0 ? Math.max(0, swx < 0 && sat && sat.q >= 1 ? 100 : swx) : 0);
    clip(E['ov-sar'], sar, st === 1 ? Math.max(0, swx < 0 && sat && sat.q >= 1 ? 100 : swx) : 100);
    clip(E['ov-heat'], heat, st === 2 ? Math.max(0, swx < 0 && sat && sat.q >= 1 ? 100 : swx) : 0);
    if (E.hot) E.hot.style.opacity = hot * (0.8 + 0.2 * Math.sin(t * 6));
    if (E.clouds) { E.clouds.style.opacity = clouds; E.clouds.style.transform = 'translateX(' + ((t % 40) * 0.25).toFixed(2) + '%)'; }
    if (E.smoke) { E.smoke.style.opacity = smoke * 0.9; E.smoke.style.transform = 'scale(' + (0.6 + 0.5 * c((p - 0.3) / 0.5)).toFixed(3) + ')'; }
    if (E['alert-clear']) E['alert-clear'].style.opacity = aC;
    if (E['alert-fire']) E['alert-fire'].style.opacity = aF;
    clip(E.before, before, bx);
    if (E.swipe) { E.swipe.style.opacity = before; E.swipe.style.left = bx.toFixed(2) + '%'; }
    if (E.gain) E.gain.style.opacity = gain;
    if (E.gainlbl) E.gainlbl.style.opacity = gain > 0 ? 1 : 0;
    if (E.season) E.season.textContent = season;
  }
  jump(i) { const tab = this.state.tab; this._ts[tab] = this.spans()[i] + 0.01; this.setState({ stage: i }); if (this._scene) this.frame(this._ts[tab]); }
  renderVals() {
    const st = this.state;
    const TABS = this.props.content.data.tabs;
    const STAGES_T = this.props.content.data.terrainStages;
    const STAGES_Y = this.props.content.data.yieldStages;
    const STAGES = (st.tab === 1 ? STAGES_T : STAGES_Y).slice(0, 5);
    const callouts = [];
    if (st.tab === 1) {
      const CO = this.props.content.data.terrainCallouts.slice(0, 5);
      CO.forEach((pair, i) => pair.forEach((x, j) => {
        const left = j === 0, ax = Math.round(80 + x.fx * 1120), ay = Math.round(210 + x.fy * 360), ab = j ? 'b' : 'a';
        callouts.push({ i, k: 'co' + i + ab, kt: 'ct' + i + ab, ax, ay, ey: 600, d: 'M' + ax + ' ' + ay + ' V600 H' + (left ? 84 : 1196),
          pos: (left ? 'left: 6.25%' : 'right: 6.25%') + '; top: 84.6%', align: left ? 'left' : 'right', tag: x.tag, t: x.t, b: x.b });
      }));
    } else {
      const CO = this.props.content.data.yieldCallouts.slice(0, 5);
      // Each caption is 26% of the stage wide. If a pair would share the same edge and overlap, move the second one to the other edge.
      const span = (x) => { const ax = 80 + x.fx * 1120; return x.left ? [(ax - 14) / 12.8, (ax - 14) / 12.8 + 26] : [100 - (1280 - ax - 14) / 12.8 - 26, 100 - (1280 - ax - 14) / 12.8]; };
      CO.forEach((pair, i) => pair.forEach((x0, j) => {
        let x = x0;
        if (j === 1 && pair[0] && !!pair[0].top === !!x0.top) { const a = span(pair[0]), b = span(x0); if (a[0] < b[1] && b[0] < a[1]) x = { ...x0, top: !x0.top }; }
        const ax = Math.round(80 + x.fx * 1120), ay = Math.round(180 + x.fy * 360), ey = x.top ? 150 : 572, ab = j ? 'b' : 'a';
        const pos = (x.left ? 'left: ' + ((ax - 14) / 12.8).toFixed(2) + '%' : 'right: ' + ((1280 - ax - 14) / 12.8).toFixed(2) + '%') + '; ' + (x.top ? 'bottom: ' + ((720 - 142) / 7.2).toFixed(2) + '%' : 'top: ' + (582 / 7.2).toFixed(2) + '%');
        callouts.push({ i, k: 'co' + i + ab, kt: 'ct' + i + ab, ax, ay, ey, d: 'M' + ax + ' ' + ay + ' V' + ey, pos, align: x.left ? 'left' : 'right', tag: x.tag, t: x.t, b: x.b });
      }));
    }
    return {
      rootRef: (n) => { this._root = n; }, sceneRef: (n) => { this._scene = n; this._E = null; },
      tabs: TABS.map((x, i) => Object.assign({}, x, { on: i === st.tab, sc: i === st.tab ? '#C3D9A5' : 'rgba(236,234,224,0.62)', pick: () => { if (i !== st.tab) this.setState({ tab: i, stage: 0 }); } })),
      isYield: st.tab === 0, isTerrain: st.tab === 1,
      chips: STAGES.map((x, i) => ({ k: 'chip' + i, n: x.n, t: x.t, cur: i === st.stage ? 'step' : undefined, mob: callouts.filter((x) => x.i === i), pick: () => this.jump(i) })),
      callouts, playing: st.playing, paused: !st.playing, playLabel: st.playing ? 'Pause the animation' : 'Play the animation',
      togglePlay: () => this.setState({ playing: !st.playing })
    };
  }

  render() {
    const v = this.renderVals();
    const c = this.props.content;
    return (
      <div ref={v.rootRef} className="rk" style={css("background: #0B110E; color: #ECEAE0; font-family: var(--f-inter), system-ui, sans-serif; padding: 112px 0 96px")}>
        <svg aria-hidden="true" width="0" height="0" style={css("position: absolute")}>
          <filter id="ys-ndvi" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="-1.3 2.1 -0.7 0 0.30  -1.3 2.1 -0.7 0 0.30  -1.3 2.1 -0.7 0 0.30  0 0 0 1 0"></feColorMatrix>
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.62 0.84 0.88 0.45 0.12"></feFuncR>
              <feFuncG type="table" tableValues="0.18 0.44 0.76 0.68 0.44"></feFuncG>
              <feFuncB type="table" tableValues="0.12 0.16 0.30 0.24 0.18"></feFuncB>
            </feComponentTransfer>
          </filter>
          <filter id="ts-sar" colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" result="g"></feColorMatrix>
            <feComponentTransfer in="g" result="c">
              <feFuncR type="linear" slope="1.7" intercept="-0.18"></feFuncR>
              <feFuncG type="linear" slope="1.7" intercept="-0.18"></feFuncG>
              <feFuncB type="linear" slope="1.7" intercept="-0.18"></feFuncB>
            </feComponentTransfer>
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n"></feTurbulence>
            <feColorMatrix in="n" type="saturate" values="0" result="ng"></feColorMatrix>
            <feComposite in="c" in2="ng" operator="arithmetic" k1="0.9" k2="0.45" k3="0.2" k4="-0.12" result="sp"></feComposite>
            <feColorMatrix in="sp" type="matrix" values="0.92 0 0 0 0.02  0 0.95 0 0 0.03  0 0 1 0 0.05  0 0 0 1 0"></feColorMatrix>
          </filter>
          <filter id="ts-heat" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="0.9 -0.9 0.5 0 0.25  0.9 -0.9 0.5 0 0.25  0.9 -0.9 0.5 0 0.25  0 0 0 1 0"></feColorMatrix>
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.08 0.22 0.70 0.92 0.98"></feFuncR>
              <feFuncG type="table" tableValues="0.16 0.40 0.52 0.36 0.86"></feFuncG>
              <feFuncB type="table" tableValues="0.34 0.52 0.30 0.16 0.52"></feFuncB>
            </feComponentTransfer>
          </filter>
        </svg>
        <div className="ls-wrap">
          <div style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 24px 64px")}>
            <div>
              <div className="m" style={css("color: #C3D9A5")}>{c.header.oneEngineEveryLandscape}</div>
              <h2 className="ls-h2" style={css("margin-top: 16px")}>
                {c.header.farmsAndForests}{" "}
                <b>{c.header.onOneIntelligenceLayer}</b>
              </h2>
            </div>
            <p style={css("margin: 0; max-width: 380px; font-size: 15px; line-height: 1.6; color: rgba(236,234,224,0.72)")}>{c.header.watchEachLandscapeFrom}</p>
          </div>
          <div className="ls-tabs" role="group" aria-label="Choose a landscape" style={css("display: flex; margin-top: 48px")}>
            {(v.tabs || []).map((t, $index) => (
              <React.Fragment key={$index}>
                <button type="button" className="ls-tab" aria-pressed={t.on} onClick={t.pick}>
                  <span className="m" style={css(`color: ${t.sc}`)}>{t.n}{" \u00b7 "}{t.place}</span>
                  <span style={css("font-family: var(--f-archivo), sans-serif; font-stretch: 112%; font-size: 26px; font-weight: 300; letter-spacing: -0.01em")}>{t.name}</span>
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>
        {v.isYield ? (<>
          <div style={css("margin: 20px auto 0; max-width: 1360px; padding: 0 clamp(8px, 2vw, 40px)")}>
            <div ref={v.sceneRef} role="img" aria-label="Animation: a wheat field seen from a drone through one season. A tractor ploughs it, another sows it, the crop grows, a satellite scan flags a weak zone, a sprayer treats only that zone, and a combine harvests it." style={css("position: relative; width: 100%; aspect-ratio: 1280 / 720")}>
              <div style={css("position: absolute; left: 6.25%; top: 25%; width: 87.5%; height: 50%; -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 5%, #000 95%, transparent 100%); mask-image: linear-gradient(90deg, transparent 0, #000 5%, #000 95%, transparent 100%)")}>
                <div style={css("position: absolute; inset: 0; overflow: hidden; -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 9%, #000 91%, transparent 100%); mask-image: linear-gradient(180deg, transparent 0, #000 9%, #000 91%, transparent 100%)")}>
                  <div className="surf" data-k="stubble" style={css("--bg: url(/images/farm/stubble.webp); --bg-sm: url(/images/farm/sm/stubble.webp); opacity: 1")}></div>
                  <div className="surf" data-k="ploughed" style={css("--bg: url(/images/farm/ploughed.webp); --bg-sm: url(/images/farm/sm/ploughed.webp)")}></div>
                  <div className="surf" data-k="sown" style={css("--bg: url(/images/farm/sown.webp); --bg-sm: url(/images/farm/sm/sown.webp)")}></div>
                  <div className="surf" data-k="sprout" style={css("--bg: url(/images/farm/sprout.webp); --bg-sm: url(/images/farm/sm/sprout.webp)")}></div>
                  <div className="surf" data-k="green" style={css("--bg: url(/images/farm/green.webp); --bg-sm: url(/images/farm/sm/green.webp)")}></div>
                  <div className="surf" data-k="weak" style={css("--bg: url(/images/farm/sprout.webp); --bg-sm: url(/images/farm/sm/sprout.webp); -webkit-mask-image: radial-gradient(12% 26% at 64% 46%, #000 35%, transparent 100%), radial-gradient(7% 15% at 56% 62%, #000 30%, transparent 100%); mask-image: radial-gradient(12% 26% at 64% 46%, #000 35%, transparent 100%), radial-gradient(7% 15% at 56% 62%, #000 30%, transparent 100%)")}></div>
                  <div className="surf" data-k="ndvi" style={css("filter: url(#ys-ndvi)")}>
                    <div className="bgi" style={css("position: absolute; inset: 0; --bg: url(/images/farm/green.webp); --bg-sm: url(/images/farm/sm/green.webp)")}></div>
                    <div className="bgi" style={css("position: absolute; inset: 0; --bg: url(/images/farm/sprout.webp); --bg-sm: url(/images/farm/sm/sprout.webp); -webkit-mask-image: radial-gradient(12% 26% at 64% 46%, #000 35%, transparent 100%), radial-gradient(7% 15% at 56% 62%, #000 30%, transparent 100%); mask-image: radial-gradient(12% 26% at 64% 46%, #000 35%, transparent 100%), radial-gradient(7% 15% at 56% 62%, #000 30%, transparent 100%)")}></div>
                  </div>
                  <div className="surf" data-k="golden" style={css("--bg: url(/images/farm/golden.webp); --bg-sm: url(/images/farm/sm/golden.webp)")}></div>
                  <div className="surf" data-k="stubble2" style={css("--bg: url(/images/farm/stubble.webp); --bg-sm: url(/images/farm/sm/stubble.webp)")}></div>
                  <div data-k="scan" style={css("position: absolute; left: 0; right: 0; top: 0; height: 1px; background: rgba(236,234,224,0.9); opacity: 0")}>
                    <span className="m" style={css("position: absolute; right: 7%; top: 6px; font-size: 10px; color: #ECEAE0")}>{c.header.satellitePassCropVigour}</span>
                  </div>
                  <div data-k="zone" style={css("position: absolute; left: 49%; top: 17%; width: 27%; height: 63%; border: 1px dashed rgba(236,234,224,0.9); border-radius: 50%; opacity: 0")}></div>
                  <div className="mist" data-k="mist" style={css("top: 18%; height: 62%")}></div>
                  <div className="mach" data-k="m-plough" style={css("width: 41%")}>
                    <span className="dust"></span>
                    <span className="dust d2"></span>
                    <img src="/images/farm/plough.webp" srcSet="/images/farm/sm/plough.webp 480w, /images/farm/plough.webp 900w" sizes="(max-width: 900px) 35vw, 470px" width="900" height="269" alt="" />
                  </div>
                  <div className="mach" data-k="m-drill" style={css("width: 40%")}>
                    <span className="dust" style={css("left: 100%; transform: translate(-20%,-50%)")}></span>
                    <img src="/images/farm/drill.webp" srcSet="/images/farm/sm/drill.webp 480w, /images/farm/drill.webp 900w" sizes="(max-width: 900px) 35vw, 470px" width="900" height="399" alt="" />
                  </div>
                  <div className="mach" data-k="m-sprayer" style={css("width: 16.5%")}>
                    <img src="/images/farm/sprayer.webp" srcSet="/images/farm/sm/sprayer.webp 200w, /images/farm/sprayer.webp 472w" sizes="(max-width: 900px) 14vw, 190px" width="472" height="900" alt="" />
                  </div>
                  <div className="m" style={css("position: absolute; left: 7%; bottom: 12%; z-index: 2; font-size: 10.5px; color: rgba(250,248,241,0.92); text-shadow: 0 1px 3px rgba(0,0,0,0.85)")}>
                    {c.header.droneViewWheatField}{" "}
                    <span data-k="day">{c.header.day000}</span>
                  </div>
                  <div className="m ls-cap-r" style={css("position: absolute; right: 7%; bottom: 12%; z-index: 2; font-size: 10.5px; color: rgba(250,248,241,0.8); text-shadow: 0 1px 3px rgba(0,0,0,0.85)")}>{c.header.illustrativeImagery}</div>
                  <div className="mach" data-k="m-combine" style={css("width: 37%")}>
                    <span className="dust" style={css("opacity: 0.6")}></span>
                    <img src="/images/farm/combine.webp" srcSet="/images/farm/sm/combine.webp 480w, /images/farm/combine.webp 900w" sizes="(max-width: 900px) 35vw, 470px" width="900" height="539" alt="" />
                  </div>
                </div>
              </div>
              <svg viewBox="0 0 1280 720" aria-hidden="true" style={css("position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none")}>
                {(v.callouts || []).map((c, $index) => (
                  <React.Fragment key={$index}>
                    <g data-k={c.k} style={css("--d: 0; opacity: var(--d)")}>
                      <circle className="ls-ping" cx={c.ax} cy={c.ay} r="10" fill="none" stroke="#C3D9A5" strokeWidth="1"></circle>
                      <circle cx={c.ax} cy={c.ay} r="4" fill="#C3D9A5"></circle>
                      <path className="ls-l" pathLength="1" d={c.d}></path>
                      <circle cx={c.ax} cy={c.ey} r="2.5" fill="#ECEAE0"></circle>
                    </g>
                  </React.Fragment>
                ))}
              </svg>
              {(v.callouts || []).map((c, $index) => (
                <React.Fragment key={$index}>
                  <div className="ls-txt" data-k={c.kt} style={css(`--d: 0; position: absolute; ${c.pos}; width: 26%; pointer-events: none`)}>
                    <div className="ls-t" style={css(`text-align: ${c.align}`)}>
                      <div className="m" style={css("font-size: 10.5px; color: #C3D9A5")}>{c.tag}</div>
                      <div style={css("margin-top: 6px; font-family: var(--f-archivo), sans-serif; font-stretch: 112%; font-size: clamp(15px, 1.5vw, 21px); font-weight: 400; line-height: 1.15")}>{c.t}</div>
                      <div style={css("margin-top: 6px; font-size: clamp(11.5px, 1vw, 13.5px); line-height: 1.5; color: rgba(236,234,224,0.72)")}>{c.b}</div>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
            <div className="ls-wrap" style={css("margin-top: 8px; display: flex; align-items: flex-start; gap: 20px")}>
              <button type="button" onClick={v.togglePlay} aria-label={v.playLabel} style={css("flex: none; width: 44px; height: 44px; margin-top: 2px; border-radius: 50%; border: 1px solid rgba(236,234,224,0.3); background: none; color: #ECEAE0; cursor: pointer; display: flex; align-items: center; justify-content: center")}>
                {v.playing ? (<>
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M3 1.5v9M9 1.5v9" stroke="currentColor" strokeWidth="1.6"></path>
                  </svg>
                </>) : null}
                {v.paused ? (<>
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M3 1.5l7 4.5-7 4.5z" fill="currentColor"></path>
                  </svg>
                </>) : null}
              </button>
              <div className="ls-chips" style={css("flex: 1; display: flex; gap: 10px")}>
                {(v.chips || []).map((s, $index) => (
                  <React.Fragment key={$index}>
                    <button type="button" className="ls-chip" data-k={s.k} aria-current={s.cur} onClick={s.pick}>
                      <span className="fill"></span>
                      <span className="m" style={css("display: block; font-size: 10.5px; color: #C3D9A5")}>{s.n}</span>
                      <span style={css("display: block; margin-top: 4px; font-size: 15px")}>{s.t}</span>
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div className="ls-mob" aria-live="polite">
              {(v.chips || []).filter((s) => s.cur).map((s) => (s.mob || []).map((x, k) => (
                <div key={k} className="ls-mob-i">
                  <div className="m" style={css("font-size: 10.5px; color: #C3D9A5")}>{x.tag}</div>
                  <div style={css("margin-top: 4px; font-family: var(--f-archivo), sans-serif; font-stretch: 112%; font-size: 18px; line-height: 1.2")}>{x.t}</div>
                  <div style={css("margin-top: 4px; font-size: 14px; line-height: 1.5; color: rgba(236,234,224,0.78)")}>{x.b}</div>
                </div>
              )))}
            </div>
          </div>
        </>) : null}
        {v.isTerrain ? (<>
          <div style={css("margin: 20px auto 0; max-width: 1360px; padding: 0 clamp(8px, 2vw, 40px)")}>
            <div ref={v.sceneRef} role="img" aria-label="Animation: a tropical forest seen from orbit. Satellites scan the canopy, radar sees a new logging road through monsoon cloud, a thermal pass catches a fire early, the damaged patch is replanted and regrowth is verified." style={css("position: relative; width: 100%; aspect-ratio: 1280 / 720")}>
              <div style={css("position: absolute; left: 6.25%; top: 29.17%; width: 87.5%; height: 50%; -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 5%, #000 95%, transparent 100%); mask-image: linear-gradient(90deg, transparent 0, #000 5%, #000 95%, transparent 100%)")}>
                <div style={css("position: absolute; inset: 0; overflow: hidden; -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 9%, #000 91%, transparent 100%); mask-image: linear-gradient(180deg, transparent 0, #000 9%, #000 91%, transparent 100%)")}>
                  <div style={css("position: absolute; inset: 0")}>
                    <div className="tz" style={css("--bg: url(/images/forest/forest.webp); --bg-sm: url(/images/forest/sm/forest.webp); opacity: 1")}></div>
                    <div className="tz-road g-road" style={css("--bg: url(/images/forest/cleared.webp); --bg-sm: url(/images/forest/sm/cleared.webp)")}></div>
                    <div className="tz g-clear" style={css("--bg: url(/images/forest/cleared.webp); --bg-sm: url(/images/forest/sm/cleared.webp)")}></div>
                    <div className="tz g-burn" style={css("--bg: url(/images/forest/burnt.webp); --bg-sm: url(/images/forest/sm/burnt.webp)")}></div>
                    <div className="tz g-sap" style={css("--bg: url(/images/forest/saplings.webp); --bg-sm: url(/images/forest/sm/saplings.webp)")}></div>
                    <div className="tz g-sapb" style={css("--bg: url(/images/forest/saplings.webp); --bg-sm: url(/images/forest/sm/saplings.webp)")}></div>
                    <div className="tz g-reg" style={css("--bg: url(/images/forest/forest.webp); --bg-sm: url(/images/forest/sm/forest.webp)")}></div>
                    <div className="tz g-regb" style={css("--bg: url(/images/forest/forest.webp); --bg-sm: url(/images/forest/sm/forest.webp)")}></div>
                  </div>
                  <div data-k="ov-ndvi" style={css("position: absolute; inset: 0; opacity: 0; filter: url(#ys-ndvi)")}>
                    <div className="tz" style={css("--bg: url(/images/forest/forest.webp); --bg-sm: url(/images/forest/sm/forest.webp); opacity: 1")}></div>
                  </div>
                  <div data-k="before" style={css("position: absolute; inset: 0; opacity: 0")}>
                    <div className="tz" style={css("--bg: url(/images/forest/forest.webp); --bg-sm: url(/images/forest/sm/forest.webp); opacity: 1")}></div>
                    <div className="tz-road" style={css("--bg: url(/images/forest/cleared.webp); --bg-sm: url(/images/forest/sm/cleared.webp); opacity: 1; transform: rotate(-27.3deg)")}></div>
                    <div className="tz" style={css("--bg: url(/images/forest/cleared.webp); --bg-sm: url(/images/forest/sm/cleared.webp); opacity: 1; -webkit-mask-image: radial-gradient(11% 30% at 62% 48%, #000 55%, transparent 100%), radial-gradient(7% 16% at 55% 62%, #000 50%, transparent 100%); mask-image: radial-gradient(11% 30% at 62% 48%, #000 55%, transparent 100%), radial-gradient(7% 16% at 55% 62%, #000 50%, transparent 100%)")}></div>
                    <div className="tz" style={css("--bg: url(/images/forest/burnt.webp); --bg-sm: url(/images/forest/sm/burnt.webp); opacity: 1; -webkit-mask-image: radial-gradient(6% 15% at 72% 32%, #000 50%, transparent 100%); mask-image: radial-gradient(6% 15% at 72% 32%, #000 50%, transparent 100%)")}></div>
                  </div>
                  <div data-k="gain" style={css("position: absolute; inset: 0; opacity: 0")}>
                    <div className="tz" style={css("opacity: 1; background: #1E6B3C; -webkit-mask-image: radial-gradient(11% 30% at 62% 48%, #000 55%, transparent 100%), radial-gradient(7% 16% at 55% 62%, #000 50%, transparent 100%), radial-gradient(6% 15% at 72% 32%, #000 50%, transparent 100%); mask-image: radial-gradient(11% 30% at 62% 48%, #000 55%, transparent 100%), radial-gradient(7% 16% at 55% 62%, #000 50%, transparent 100%), radial-gradient(6% 15% at 72% 32%, #000 50%, transparent 100%)")}></div>
                  </div>
                  <div className="bgi" data-k="clouds" style={css("position: absolute; top: -10%; left: -20%; width: 140%; height: 120%; opacity: 0; --bg: url(/images/forest/clouds.webp); --bg-sm: url(/images/forest/sm/clouds.webp)")}></div>
                  <div data-k="ov-sar" style={css("position: absolute; inset: 0; opacity: 0; filter: url(#ts-sar)")}>
                    <div className="tz" style={css("--bg: url(/images/forest/forest.webp); --bg-sm: url(/images/forest/sm/forest.webp); opacity: 1")}></div>
                    <div className="tz-road g-road" style={css("--bg: url(/images/forest/cleared.webp); --bg-sm: url(/images/forest/sm/cleared.webp)")}></div>
                    <div className="tz g-clear" style={css("--bg: url(/images/forest/cleared.webp); --bg-sm: url(/images/forest/sm/cleared.webp)")}></div>
                    <div className="tz g-burn" style={css("--bg: url(/images/forest/burnt.webp); --bg-sm: url(/images/forest/sm/burnt.webp)")}></div>
                    <div className="tz g-sap" style={css("--bg: url(/images/forest/saplings.webp); --bg-sm: url(/images/forest/sm/saplings.webp)")}></div>
                    <div className="tz g-sapb" style={css("--bg: url(/images/forest/saplings.webp); --bg-sm: url(/images/forest/sm/saplings.webp)")}></div>
                    <div className="tz g-reg" style={css("--bg: url(/images/forest/forest.webp); --bg-sm: url(/images/forest/sm/forest.webp)")}></div>
                    <div className="tz g-regb" style={css("--bg: url(/images/forest/forest.webp); --bg-sm: url(/images/forest/sm/forest.webp)")}></div>
                  </div>
                  <div data-k="ov-heat" style={css("position: absolute; inset: 0; opacity: 0")}>
                    <div style={css("position: absolute; inset: 0; filter: url(#ts-heat)")}>
                      <div className="tz" style={css("--bg: url(/images/forest/forest.webp); --bg-sm: url(/images/forest/sm/forest.webp); opacity: 1")}></div>
                      <div className="tz-road g-road" style={css("--bg: url(/images/forest/cleared.webp); --bg-sm: url(/images/forest/sm/cleared.webp)")}></div>
                      <div className="tz g-clear" style={css("--bg: url(/images/forest/cleared.webp); --bg-sm: url(/images/forest/sm/cleared.webp)")}></div>
                      <div className="tz g-burn" style={css("--bg: url(/images/forest/burnt.webp); --bg-sm: url(/images/forest/sm/burnt.webp)")}></div>
                      <div className="tz g-sap" style={css("--bg: url(/images/forest/saplings.webp); --bg-sm: url(/images/forest/sm/saplings.webp)")}></div>
                      <div className="tz g-sapb" style={css("--bg: url(/images/forest/saplings.webp); --bg-sm: url(/images/forest/sm/saplings.webp)")}></div>
                      <div className="tz g-reg" style={css("--bg: url(/images/forest/forest.webp); --bg-sm: url(/images/forest/sm/forest.webp)")}></div>
                      <div className="tz g-regb" style={css("--bg: url(/images/forest/forest.webp); --bg-sm: url(/images/forest/sm/forest.webp)")}></div>
                    </div>
                    <div data-k="hot" style={css("position: absolute; left: 72%; top: 32%; width: 9%; height: 26%; transform: translate(-50%, -50%); border-radius: 50%; opacity: 0; background: radial-gradient(closest-side, rgba(255,250,215,1), rgba(255,170,70,0.9) 35%, rgba(230,80,40,0.55) 65%, rgba(230,80,40,0) 100%)")}></div>
                  </div>
                  <img data-k="smoke" src="/images/forest/smoke.webp" width="1200" height="800" alt="" style={css("position: absolute; left: 69.5%; top: -27%; width: 30%; opacity: 0; transform-origin: 5% 90%; pointer-events: none")} />
                  <div data-k="alert-clear" style={css("position: absolute; left: 48%; top: 13%; width: 28%; height: 74%; border: 1.5px dashed #E07A4F; border-radius: 50%; opacity: 0")}></div>
                  <div data-k="alert-fire" style={css("position: absolute; left: 64.5%; top: 12%; width: 15%; height: 40%; border: 1.5px dashed #F2B84B; border-radius: 50%; opacity: 0")}></div>
                  <div data-k="gainlbl" className="m" style={css("position: absolute; left: 62%; top: 48%; transform: translate(-50%, -50%); padding: 5px 8px; background: rgba(11,17,14,0.82); color: #C3D9A5; font-size: 10px; opacity: 0; white-space: nowrap")}>{c.header.forestGain}</div>
                  <div data-k="swath" style={css("position: absolute; top: 0; bottom: 0; left: 0; width: 1px; background: rgba(236,234,224,0.9); opacity: 0")}></div>
                  <div data-k="swipe" style={css("position: absolute; top: 0; bottom: 0; left: 50%; width: 2px; margin-left: -1px; background: #ECEAE0; opacity: 0")}>
                    <span className="m" style={css("position: absolute; right: 10px; top: 14%; padding: 4px 7px; background: rgba(11,17,14,0.82); font-size: 10px; color: #ECEAE0; white-space: nowrap")}>{c.header.before}</span>
                    <span className="m" style={css("position: absolute; left: 10px; top: 14%; padding: 4px 7px; background: rgba(11,17,14,0.82); font-size: 10px; color: #C3D9A5; white-space: nowrap")}>{c.header.now}</span>
                    <span style={css("position: absolute; top: 50%; left: 50%; width: 30px; height: 30px; margin: -15px 0 0 -15px; border-radius: 50%; background: #ECEAE0")}></span>
                  </div>
                  <div className="m" style={css("position: absolute; left: 7%; bottom: 12%; font-size: 10.5px; color: rgba(250,248,241,0.92); text-shadow: 0 1px 3px rgba(0,0,0,0.85)")}>
                    {c.header.satelliteViewTropicalForest}{" "}
                    <span data-k="season">{c.header.clearSky}</span>
                  </div>
                  <div className="m ls-cap-r" style={css("position: absolute; right: 7%; bottom: 12%; font-size: 10.5px; color: rgba(250,248,241,0.8); text-shadow: 0 1px 3px rgba(0,0,0,0.85)")}>{c.header.illustrativeImagery}</div>
                </div>
              </div>
              <div data-k="beam" style={css("position: absolute; top: 11%; height: 68.2%; width: 6%; left: 0; opacity: 0; clip-path: polygon(47% 0, 53% 0, 100% 100%, 0 100%); pointer-events: none")}></div>
              <img data-k="sat-opt" src="/images/forest/sat-optical.webp" width="760" height="289" alt="" style={css("position: absolute; top: 2.5%; left: 0; width: 13%; opacity: 0; pointer-events: none")} />
              <img data-k="sat-rad" src="/images/forest/sat-radar.webp" width="760" height="167" alt="" style={css("position: absolute; top: 4%; left: 0; width: 18%; opacity: 0; pointer-events: none")} />
              <span data-k="satlbl" className="m" style={css("position: absolute; top: 14.5%; left: 0; font-size: 10px; color: #C3D9A5; opacity: 0; white-space: nowrap; transform: translateX(-50%)")}></span>
              <svg viewBox="0 0 1280 720" aria-hidden="true" style={css("position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none")}>
                {(v.callouts || []).map((c, $index) => (
                  <React.Fragment key={$index}>
                    <g data-k={c.k} style={css("--d: 0; opacity: var(--d)")}>
                      <circle className="ls-ping" cx={c.ax} cy={c.ay} r="10" fill="none" stroke="#C3D9A5" strokeWidth="1"></circle>
                      <circle cx={c.ax} cy={c.ay} r="4" fill="#C3D9A5"></circle>
                      <path className="ls-l" pathLength="1" d={c.d}></path>
                      <circle cx={c.ax} cy={c.ey} r="2.5" fill="#ECEAE0"></circle>
                    </g>
                  </React.Fragment>
                ))}
              </svg>
              {(v.callouts || []).map((c, $index) => (
                <React.Fragment key={$index}>
                  <div className="ls-txt" data-k={c.kt} style={css(`--d: 0; position: absolute; ${c.pos}; width: 26%; pointer-events: none`)}>
                    <div className="ls-t" style={css(`text-align: ${c.align}`)}>
                      <div className="m" style={css("font-size: 10.5px; color: #C3D9A5")}>{c.tag}</div>
                      <div style={css("margin-top: 6px; font-family: var(--f-archivo), sans-serif; font-stretch: 112%; font-size: clamp(15px, 1.5vw, 21px); font-weight: 400; line-height: 1.15")}>{c.t}</div>
                      <div style={css("margin-top: 6px; font-size: clamp(11.5px, 1vw, 13.5px); line-height: 1.5; color: rgba(236,234,224,0.72)")}>{c.b}</div>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
            <div className="ls-wrap" style={css("margin-top: 8px; display: flex; align-items: flex-start; gap: 20px")}>
              <button type="button" onClick={v.togglePlay} aria-label={v.playLabel} style={css("flex: none; width: 44px; height: 44px; margin-top: 2px; border-radius: 50%; border: 1px solid rgba(236,234,224,0.3); background: none; color: #ECEAE0; cursor: pointer; display: flex; align-items: center; justify-content: center")}>
                {v.playing ? (<>
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M3 1.5v9M9 1.5v9" stroke="currentColor" strokeWidth="1.6"></path>
                  </svg>
                </>) : null}
                {v.paused ? (<>
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M3 1.5l7 4.5-7 4.5z" fill="currentColor"></path>
                  </svg>
                </>) : null}
              </button>
              <div className="ls-chips" style={css("flex: 1; display: flex; gap: 10px")}>
                {(v.chips || []).map((s, $index) => (
                  <React.Fragment key={$index}>
                    <button type="button" className="ls-chip" data-k={s.k} aria-current={s.cur} onClick={s.pick}>
                      <span className="fill"></span>
                      <span className="m" style={css("display: block; font-size: 10.5px; color: #C3D9A5")}>{s.n}</span>
                      <span style={css("display: block; margin-top: 4px; font-size: 15px")}>{s.t}</span>
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div className="ls-mob" aria-live="polite">
              {(v.chips || []).filter((s) => s.cur).map((s) => (s.mob || []).map((x, k) => (
                <div key={k} className="ls-mob-i">
                  <div className="m" style={css("font-size: 10.5px; color: #C3D9A5")}>{x.tag}</div>
                  <div style={css("margin-top: 4px; font-family: var(--f-archivo), sans-serif; font-stretch: 112%; font-size: 18px; line-height: 1.2")}>{x.t}</div>
                  <div style={css("margin-top: 4px; font-size: 14px; line-height: 1.5; color: rgba(236,234,224,0.78)")}>{x.b}</div>
                </div>
              )))}
            </div>
          </div>
        </>) : null}
      </div>
    );
  }
}

export default Component;
