// Background scenes for the Solutions story: a "problem" layer and a "solution" layer
// that cross-fade as the visitor scrolls (see .sv-* rules in Solutions.css).
import React from 'react';

// Small deterministic random generator, so server and browser draw the same picture.
const rng = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

function City({ fixed }) {
  const r = rng(11), blocks = [], heat = [], trees = [], roofs = [];
  const cols = 12, rows = 7, bw = 1600 / cols, bh = 900 / rows, road = 18;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const x = i * bw + road / 2, y = j * bh + road / 2, w = bw - road, h = bh - road;
    const park = r() < 0.06;
    const parts = park ? [] : (r() < 0.5 ? [[x, y, w / 2 - 3, h], [x + w / 2 + 3, y, w / 2 - 3, h]] : [[x, y, w, h / 2 - 3], [x, y + h / 2 + 3, w, h / 2 - 3]]);
    blocks.push({ x, y, w, h, park, parts });
    parts.forEach((p) => { if (r() < 0.45) roofs.push(p); });
    if (!park && r() < 0.35) heat.push([x + w / 2, y + h / 2, 90 + r() * 120]);
    for (let t = 0; t < 3; t++) trees.push([i * bw + r() * bw, j * bh + (r() < 0.5 ? 4 : bh - 4) + (r() - 0.5) * 6, 5 + r() * 5]);
  }
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="sv-svg" aria-hidden="true">
      <defs>
        <radialGradient id="sv-heat"><stop offset="0" stopColor="#E24B2A" stopOpacity="0.75" /><stop offset="0.55" stopColor="#F0A13A" stopOpacity="0.35" /><stop offset="1" stopColor="#F0A13A" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="1600" height="900" fill={fixed ? '#2C3B36' : '#3A3C3A'} />
      {blocks.map((b, k) => b.park
        ? <rect key={k} x={b.x} y={b.y} width={b.w} height={b.h} rx="3" fill={fixed ? '#3F6B45' : '#5B6250'} />
        : b.parts.map((p, q) => <rect key={k + '-' + q} x={p[0]} y={p[1]} width={p[2]} height={p[3]} rx="2" fill={fixed ? '#55605B' : '#6E6F69'} stroke="rgba(0,0,0,0.25)" />))}
      {fixed
        ? <>
            {roofs.map((p, k) => <rect key={'g' + k} x={p[0] + 6} y={p[1] + 6} width={p[2] - 12} height={p[3] - 12} rx="2" fill="#5E8F4E" opacity="0.9" />)}
            {trees.map((t, k) => <circle key={'t' + k} cx={t[0]} cy={t[1]} r={t[2]} fill="#4F8A47" stroke="#2F5A2E" strokeWidth="1" />)}
            <rect width="1600" height="900" fill="#1B6B5A" opacity="0.12" />
          </>
        : heat.map((h, k) => <circle key={'h' + k} cx={h[0]} cy={h[1]} r={h[2]} fill="url(#sv-heat)" />)}
    </svg>
  );
}

function Sites({ fixed }) {
  const r = rng(29), lines = [], sites = [];
  for (let k = 0; k < 9; k++) {
    const y0 = 60 + k * 95 + r() * 30, a = 20 + r() * 40, f = 0.002 + r() * 0.003, ph = r() * 6;
    let d = `M0 ${y0}`;
    for (let x = 0; x <= 1600; x += 40) d += ` L${x} ${(y0 + Math.sin(x * f + ph) * a).toFixed(1)}`;
    lines.push(d);
  }
  for (let k = 0; k < 8; k++) sites.push([180 + (k % 4) * 380 + r() * 120, 210 + Math.floor(k / 4) * 420 + r() * 120]);
  const hub = [800, 450];
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="sv-svg" aria-hidden="true">
      <rect width="1600" height="900" fill="#13302A" />
      {lines.map((d, k) => <path key={k} d={d} fill="none" stroke="rgba(195,217,165,0.16)" strokeWidth="1.5" />)}
      {fixed && sites.map((s, k) => <path key={'l' + k} d={`M${hub[0]} ${hub[1]} L${s[0]} ${s[1]}`} stroke="rgba(195,217,165,0.5)" strokeWidth="1.5" strokeDasharray="6 6" />)}
      {fixed && <g><circle cx={hub[0]} cy={hub[1]} r="34" fill="#C3D9A5" /><circle cx={hub[0]} cy={hub[1]} r="52" fill="none" stroke="#C3D9A5" strokeOpacity="0.4" /></g>}
      {sites.map((s, k) => (
        <g key={'s' + k} transform={`translate(${s[0]} ${s[1]})`}>
          <rect x="-26" y="-20" width="52" height="40" rx="4" fill={fixed ? '#2E5A45' : '#3B4A44'} stroke={fixed ? '#C3D9A5' : 'rgba(250,248,241,0.3)'} />
          {fixed
            ? <path d="M-9 1 L-2 8 L11 -7" fill="none" stroke="#C3D9A5" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            : <><circle r={k % 3 === 0 ? 46 : 38} fill="none" stroke="#E2734A" strokeWidth="2.5" strokeOpacity="0.8" /><text y="8" textAnchor="middle" fontSize="24" fontWeight="700" fill="#F0A13A">!</text></>}
        </g>
      ))}
    </svg>
  );
}

// Prescription zones drawn over the healthy field (YieldSync's answer: inputs by zone)
function Zones() {
  const z = [[700, 120, 330, 250, 'A'], [1030, 120, 420, 250, 'B'], [700, 370, 250, 300, 'C'], [950, 370, 500, 300, 'D'], [700, 670, 750, 160, 'E']];
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="sv-svg" aria-hidden="true">
      {z.map(([x, y, w, h, n], k) => (
        <g key={k}>
          <rect x={x} y={y} width={w} height={h} fill={k % 2 ? 'rgba(195,217,165,0.10)' : 'rgba(16,45,39,0.12)'} stroke="rgba(250,248,241,0.75)" strokeWidth="1.5" strokeDasharray="8 6" />
          <rect x={x + 14} y={y + 14} width="96" height="30" rx="3" fill="rgba(10,26,22,0.72)" />
          <text x={x + 62} y={y + 35} textAnchor="middle" fontSize="16" fontWeight="600" letterSpacing="2" fill="#C3D9A5">ZONE {n}</text>
        </g>
      ))}
    </svg>
  );
}

const IMG = {
  yieldsync: ['/images/solutions/farm-problem.webp', '/images/solutions/farm-solution.webp'],
  terrainsync: ['/images/solutions/land-problem.webp', '/images/solutions/land-solution.webp'],
};

export default function SolutionScene({ kind, fixed }) {
  if (IMG[kind]) return (
    <>
      <div className="sv-img" style={{ backgroundImage: `url(${IMG[kind][fixed ? 1 : 0]})` }} />
      {fixed && kind === 'yieldsync' ? <Zones /> : null}
    </>
  );
  if (kind === 'urbansync') return <City fixed={fixed} />;
  return <Sites fixed={fixed} />;
}

// Small line icons for capabilities, picked by keywords in the capability's name.
const ICONS = [
  [/growth|crop|vegetation|green cover/i, 'M12 21v-8m0 0c0-4 3-7 7-7 0 4-3 7-7 7zm0 2c0-3-2-6-6-6 0 3 2 6 6 6z'],
  [/salinity|soil|erosion|bare/i, 'M3 18h18M5 14h14M8 10h8M12 3v4'],
  [/fertili|input|intervention|prescri/i, 'M9 3h6M10 3v5l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3'],
  [/flood|water|drainage/i, 'M3 15c2 0 2-2 4.5-2S10 15 12 15s2.5-2 4.5-2S19 15 21 15M3 20c2 0 2-2 4.5-2S10 20 12 20s2.5-2 4.5-2S19 20 21 20M12 3l3 5a3 3 0 1 1-6 0z'],
  [/carbon|air/i, 'M4 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M5 17h6'],
  [/heat/i, 'M12 3v10m0 0a3 3 0 1 0 .01 0zM12 7h2m-2 3h2'],
  [/indoor|building|campus/i, 'M4 21V7l8-4 8 4v14M9 21v-6h6v6'],
  [/gap|analysis/i, 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm9 16l-4.5-4.5'],
  [/roi|return/i, 'M4 20V10m6 10V4m6 16v-8m6 8H2'],
  [/dashboard|multi-site/i, 'M3 3h8v8H3zm10 0h8v5h-8zM13 11h8v10h-8zM3 13h8v8H3z'],
  [/report|api/i, 'M8 8l-4 4 4 4m8-8l4 4-4 4M14 5l-4 14'],
  [/ai|agronomist/i, 'M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z'],
];
export function CapIcon({ name }) {
  const hit = ICONS.find(([re]) => re.test(name)) || ICONS[ICONS.length - 1];
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={hit[1]} />
    </svg>
  );
}
