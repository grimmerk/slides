// CARTA, 2016–2018: the June 2017 review at NRAO, retold in 2026 for readers who were not there.
// Sources: the Nov 2016 proposal deck and the June 2017 review deck (both first published on
// slides.com), Grimmer's CV, cartavis.org and github.com/CARTAvis (read Dec 2026).
import type { ReactNode } from 'react';
import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import viewerBefore from './assets/viewer-before-2017.png';
import viewerAfter from './assets/viewer-after-2017.png';

export const design: DesignSystem = {
  palette: { bg: '#0b1424', text: '#e9eef6', accent: '#f0a35e' },
  fonts: {
    display: '-apple-system, BlinkMacSystemFont, "Helvetica Neue", "Segoe UI", system-ui, sans-serif',
    body: '-apple-system, BlinkMacSystemFont, "Helvetica Neue", "Segoe UI", system-ui, sans-serif',
  },
  typeScale: { hero: 96, body: 34 },
  radius: 14,
};

const muted = '#93a3bd';
const line = 'rgba(233, 238, 246, 0.16)';
const panel = 'rgba(233, 238, 246, 0.05)';
const serverTone = '#5b8def';
const closedTone = '#d9686a';
const mono = 'ui-monospace, "SF Mono", Menlo, monospace';

// A few faint stars over a deep-blue sky; static, so it costs nothing on a projector.
const SKY = [
  'radial-gradient(1.6px 1.6px at 7% 12%, rgba(255,255,255,0.55) 50%, transparent 51%)',
  'radial-gradient(1.2px 1.2px at 18% 78%, rgba(255,255,255,0.45) 50%, transparent 51%)',
  'radial-gradient(1.8px 1.8px at 33% 32%, rgba(255,255,255,0.35) 50%, transparent 51%)',
  'radial-gradient(1.2px 1.2px at 46% 88%, rgba(255,255,255,0.4) 50%, transparent 51%)',
  'radial-gradient(1.6px 1.6px at 61% 9%, rgba(255,255,255,0.5) 50%, transparent 51%)',
  'radial-gradient(1.2px 1.2px at 74% 62%, rgba(255,255,255,0.35) 50%, transparent 51%)',
  'radial-gradient(1.8px 1.8px at 88% 24%, rgba(255,255,255,0.5) 50%, transparent 51%)',
  'radial-gradient(1.2px 1.2px at 94% 84%, rgba(255,255,255,0.4) 50%, transparent 51%)',
  'radial-gradient(ellipse at 78% 18%, rgba(91, 141, 239, 0.22) 0%, transparent 55%)',
].join(', ');

// Contour lines, as a radio-astronomy image shows them (CARTA draws these itself): a few lumpy
// closed curves around one peak, generated once so every page shares the same shape.
const contourPath = (k: number) => {
  const pts: string[] = [];
  for (let i = 0; i <= 72; i++) {
    const t = (i / 72) * Math.PI * 2;
    const r = (46 + k * 44) * (1 + 0.13 * Math.sin(3 * t + k * 0.7) + 0.07 * Math.cos(5 * t - k * 0.4));
    pts.push(`${(r * Math.cos(t) * 1.25).toFixed(1)},${(r * Math.sin(t)).toFixed(1)}`);
  }
  return `M${pts.join(' L')} Z`;
};
const CONTOURS = [1, 2, 3, 4, 5, 6, 7].map(contourPath);

const Contours = ({ x, y, scale = 1, opacity = 0.16 }: { x: number; y: number; scale?: number; opacity?: number }) => (
  <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="none" stroke={serverTone} strokeWidth={2 / scale} opacity={opacity}>
      {CONTOURS.map((d, i) => (
        <path key={i} d={d} strokeOpacity={1 - i * 0.11} />
      ))}
    </g>
  </svg>
);

// One radio dish in silhouette: bowl, feed legs, pedestal. (x, y) is where it stands.
const Dish = ({ x, y, s = 1, tilt = -28 }: { x: number; y: number; s?: number; tilt?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -14 0 L -6 -78 L 6 -78 L 14 0 Z" />
    <rect x={-26} y={-6} width={52} height={6} />
    <g transform={`translate(0 -86) rotate(${tilt})`}>
      <path d="M -72 -6 Q 0 46 72 -6 L 66 -2 Q 0 36 -66 -2 Z" />
      <path d="M -66 -4 Q 0 34 66 -4 Q 0 22 -66 -4 Z" opacity={0.55} />
      <line x1={-62} y1={-4} x2={0} y2={-58} stroke="currentColor" strokeWidth={3} />
      <line x1={62} y1={-4} x2={0} y2={-58} stroke="currentColor" strokeWidth={3} />
      <circle cx={0} cy={-60} r={6} />
    </g>
  </g>
);

// The VLA's dishes stand in a long row on the New Mexico plain; a few of them on the horizon.
// The horizon glow is a CSS gradient, not an SVG <linearGradient>: an SVG id would repeat in
// every thumbnail of this page.
const DishArray = () => (
  <>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 860, height: 220, background: 'linear-gradient(rgba(19, 32, 58, 0), #13203a)', pointerEvents: 'none' }} />
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', color: '#2d4473' }}>
      <g fill="currentColor">
        <Dish x={1180} y={1000} s={0.72} />
        <Dish x={1340} y={990} s={0.86} />
        <Dish x={1520} y={1010} s={1.05} />
        <Dish x={1730} y={1030} s={1.3} />
      </g>
      <rect x={0} y={1000} width={1920} height={80} fill="#0d182c" />
    </svg>
  </>
);

const Sky = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      background: 'var(--osd-bg)',
      backgroundImage: SKY,
      color: 'var(--osd-text)',
      fontFamily: 'var(--osd-font-body)',
      overflow: 'hidden',
    }}
  >
    {children}
  </div>
);

// Eyebrow + heading + body, inside the deck's 140px / 110px padding.
const Frame = ({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) => (
  <Sky>
    <Contours x={1880} y={1040} scale={0.9} opacity={0.13} />
    <div style={{ position: 'absolute', inset: '110px 140px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ fontSize: 26, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--osd-accent)', fontWeight: 600 }}>
        {eyebrow}
      </div>
      <h2 style={{ fontFamily: 'var(--osd-font-display)', fontSize: 64, fontWeight: 800, lineHeight: 1.15, margin: '14px 0 0' }}>
        {title}
      </h2>
      <div style={{ flex: 1, marginTop: 56, display: 'flex', flexDirection: 'column' }}>{children}</div>
    </div>
  </Sky>
);

const Point = ({ label, children, size = 34 }: { label?: string; children: ReactNode; size?: number }) => (
  <div style={{ display: 'flex', gap: 22, fontSize: size, lineHeight: 1.45, marginBottom: 22 }}>
    <span style={{ color: 'var(--osd-accent)', flexShrink: 0 }}>●</span>
    <span>
      {label ? <strong style={{ fontWeight: 700 }}>{label}: </strong> : null}
      {children}
    </span>
  </div>
);

const Source = ({ children }: { children: ReactNode }) => (
  <div style={{ marginTop: 'auto', fontSize: 24, color: muted }}>{children}</div>
);

// ---------- diagram pieces ----------

type Tone = 'client' | 'server' | 'closed';
const toneColor = (t: Tone) => (t === 'server' ? serverTone : t === 'closed' ? closedTone : 'var(--osd-accent)');

const Node = ({ x, y, w, h, tone, title, sub, dashed, children }: { x: number; y: number; w: number; h: number; tone: Tone; title: string; sub?: string; dashed?: boolean; children?: ReactNode }) => (
  <div
    style={{
      position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box',
      border: `2px ${dashed ? 'dashed' : 'solid'} ${toneColor(tone)}`, borderRadius: 'var(--osd-radius)', background: 'rgba(11, 20, 36, 0.92)',
      padding: '14px 20px', display: 'flex', flexDirection: 'column', justifyContent: children ? 'flex-start' : 'center',
    }}
  >
    <div style={{ fontSize: 28, fontWeight: 700 }}>{title}</div>
    {sub ? <div style={{ fontSize: 22, color: muted, marginTop: 4 }}>{sub}</div> : null}
    {children}
  </div>
);

const Group = ({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label: string }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', border: `2px dashed ${line}`, borderRadius: 'var(--osd-radius)' }}>
    <div style={{ position: 'absolute', top: -16, left: 24, padding: '0 10px', background: 'var(--osd-bg)', fontSize: 20, color: muted, letterSpacing: 1 }}>{label}</div>
  </div>
);

const Chip = ({ children }: { children: ReactNode }) => (
  <span style={{ fontSize: 20, padding: '4px 12px', borderRadius: 999, border: `1px solid ${line}`, color: muted }}>{children}</span>
);

// A straight arrow with a filled head, drawn without SVG markers (ids would repeat across thumbnails).
const Arrow = ({ x1, y1, x2, y2, both }: { x1: number; y1: number; x2: number; y2: number; both?: boolean }) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const head = (x: number, y: number, ang: number) => {
    const l = 16, s = 0.45;
    return `${x},${y} ${x - l * Math.cos(ang - s)},${y - l * Math.sin(ang - s)} ${x - l * Math.cos(ang + s)},${y - l * Math.sin(ang + s)}`;
  };
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={muted} strokeWidth={2.5} />
      <polygon points={head(x2, y2, a)} fill={muted} />
      {both ? <polygon points={head(x1, y1, a + Math.PI)} fill={muted} /> : null}
    </g>
  );
};

const Canvas = ({ w, h, arrows, children }: { w: number; h: number; arrows: ReactNode; children: ReactNode }) => (
  <div style={{ position: 'relative', width: w, height: h, flexShrink: 0 }}>
    <svg width={w} height={h} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{arrows}</svg>
    {children}
  </div>
);

// ---------- pages ----------

const Cover: Page = () => (
  <Sky>
    <Contours x={1560} y={300} scale={1.05} opacity={0.2} />
    <DishArray />
    <div style={{ position: 'absolute', inset: '0 140px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div style={{ fontSize: 28, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--osd-accent)', fontWeight: 600 }}>
        NRAO, New Mexico · June 2017 review · revisited in 2026
      </div>
      <h1 style={{ fontFamily: 'var(--osd-font-display)', fontSize: 'var(--osd-size-hero)', fontWeight: 800, lineHeight: 1.08, margin: '28px 0 0', maxWidth: 1500 }}>
        CARTA: taking over a struggling open-source astronomy project
      </h1>
      <p style={{ fontSize: 36, lineHeight: 1.45, color: 'var(--osd-text)', margin: '36px 0 0', maxWidth: 1400 }}>
        Cube Analysis and Rendering Tool for Astronomy: image visualization and analysis for radio telescopes such as ALMA, the VLA and the SKA pathfinders.
      </p>
      <p style={{ fontSize: 28, lineHeight: 1.5, color: muted, margin: '48px 0 0' }}>
        Grimmer Kang · Software Engineer Lead, Academia Sinica Institute of Astronomy and Astrophysics (ASIAA), Taiwan · Nov 2016 – Feb 2018
      </p>
    </div>
  </Sky>
);

const Partner = ({ name, place, role }: { name: string; place: string; role: string }) => (
  <div style={{ background: panel, border: `1px solid ${line}`, borderRadius: 'var(--osd-radius)', padding: '28px 34px' }}>
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 24 }}>
      <span style={{ fontSize: 40, fontWeight: 800 }}>{name}</span>
      <span style={{ fontSize: 24, color: 'var(--osd-accent)', letterSpacing: 1 }}>{place}</span>
    </div>
    <div style={{ fontSize: 28, lineHeight: 1.45, color: muted, marginTop: 12 }}>{role}</div>
  </div>
);

const Partners: Page = () => (
  <Frame eyebrow="The project" title="One tool, four institutes, three continents">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
      <Partner name="ASIAA" place="Taiwan" role="Academia Sinica Institute of Astronomy and Astrophysics. My team led software development from Nov 2016 to Feb 2018." />
      <Partner name="NRAO" place="United States" role="National Radio Astronomy Observatory. Hosted the June 2017 review in New Mexico." />
      <Partner name="IDIA" place="South Africa" role="Inter-University Institute for Data Intensive Astronomy. Led software development from 2018." />
      <Partner name="U. Alberta" place="Canada" role="University of Alberta, Department of Physics." />
    </div>
    <p style={{ fontSize: 30, lineHeight: 1.5, margin: '44px 0 0', maxWidth: 1600 }}>
      Throughout 2016–2018 we held regular calls with the partners, mostly to clarify features and plan the roadmap. My team drafted the milestones and aligned them with NRAO, IDIA and the University of Alberta.
    </p>
    <Source>CARTA is open source: github.com/CARTAvis · cartavis.org</Source>
  </Frame>
);

const Inherited: Page = () => (
  <Frame eyebrow="November 2016" title="What we took over">
    <div style={{ display: 'flex', gap: 80, alignItems: 'flex-start' }}>
      <div style={{ width: 760 }}>
        <Point>About 100K lines of C++11, JavaScript and Python</Point>
        <Point>No feature or engineering docs, few code comments, almost no build docs</Point>
        <Point>Build scripts that no longer worked</Point>
        <Point>Three clients: desktop, web and Python</Point>
        <Point>Qooxdoo, a UI framework few knew</Point>
        <Point>A Python interface that had been broken for over six months</Point>
      </div>
      <Canvas
        w={800}
        h={600}
        arrows={
          <>
            <Arrow x1={190} y1={130} x2={190} y2={340} />
            <Arrow x1={620} y1={130} x2={620} y2={195} />
            <Arrow x1={620} y1={285} x2={470} y2={340} />
            <Arrow x1={590} y1={470} x2={540} y2={470} />
          </>
        }
      >
        <Group x={0} y={0} w={800} h={150} label="JAVASCRIPT UI (QOOXDOO)" />
        <Node x={20} y={30} w={340} h={100} tone="client" title="Desktop client" sub="Qt app hosting the JS UI" />
        <Node x={450} y={30} w={330} h={100} tone="client" title="Web client" sub="in the browser" />
        <Node x={450} y={195} w={330} h={90} tone="closed" title="PureWeb" sub="commercial, closed source" />
        <Node x={0} y={340} w={540} h={250} tone="server" title="C++ server" sub="controller and state">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
            <Chip>image loader</Chip>
            <Chip>profiler</Chip>
            <Chip>histogram</Chip>
            <Chip>statistics</Chip>
            <Chip>colormap</Chip>
          </div>
          <div style={{ fontSize: 20, color: muted, marginTop: 12 }}>plugins</div>
        </Node>
        <Node x={590} y={420} w={210} h={100} tone="client" title="Python" sub="scripting client" />
      </Canvas>
    </div>
    <Source>Architecture redrawn from my November 2016 proposal deck.</Source>
  </Frame>
);

const WayOfWorking: Page = () => (
  <Frame eyebrow="2016 – 2017" title="First, we changed how we work">
    <Point label="Team">built a full-stack and algorithm team in Taipei</Point>
    <Point label="Process">Scrum, with issues and boards on GitHub and ZenHub</Point>
    <Point label="Review">I introduced pull requests and code review</Point>
    <Point label="Builds">continuous integration on CircleCI (Linux, Docker) and Travis CI (macOS), plus a Homebrew tap</Point>
    <Point label="Product">with ASIAA's astronomers, rebuilt the feature map, the feature list and the feature docs</Point>
    <Point label="Users">questionnaires for astronomers, and a competitor analysis of radio-astronomy viewers</Point>
    <Source>From the June 2017 review deck and my own account.</Source>
  </Frame>
);

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div style={{ flex: 1, background: panel, border: `1px solid ${line}`, borderRadius: 'var(--osd-radius)', padding: '24px 32px' }}>
    <div style={{ fontFamily: mono, fontSize: 72, fontWeight: 700, color: 'var(--osd-accent)', lineHeight: 1.1 }}>{value}</div>
    <div style={{ fontSize: 26, lineHeight: 1.4, color: muted, marginTop: 8 }}>{label}</div>
  </div>
);

const ColumnTitle = ({ children }: { children: ReactNode }) => (
  <div style={{ fontSize: 26, letterSpacing: 2, textTransform: 'uppercase', color: muted, marginBottom: 20 }}>{children}</div>
);

const Review: Page = () => (
  <Frame eyebrow="June 2017" title="A review week at NRAO, New Mexico">
    <div style={{ display: 'flex', gap: 80 }}>
      <div style={{ flex: 1 }}>
        <ColumnTitle>In the room</ColumnTitle>
        <Point size={30} label="ASIAA">me, an engineer I hired, two of the institute's astronomers, and our manager (now ASIAA's deputy director)</Point>
        <Point size={30} label="NRAO">the project lead on NRAO's side, and an engineer from the earlier development</Point>
        <Point size={30} label="IDIA">a professor, from South Africa</Point>
        <Point size={30} label="U. Alberta">a professor, from Canada</Point>
      </div>
      <div style={{ flex: 1 }}>
        <ColumnTitle>On the agenda</ColumnTitle>
        <Point size={30}>What we had done, and how we built and shipped</Point>
        <Point size={30}>Performance and the open issues</Point>
        <Point size={30}>Where the architecture should go next</Point>
      </div>
    </div>
    <div style={{ display: 'flex', gap: 28, marginTop: 'auto' }}>
      <Stat value="71" label="pull requests closed by 13 June 2017" />
      <Stat value="Fixed" label="performance problems, broken features, the build and the Python interface" />
      <Stat value="80" label="open issues, 41 of them planned into two milestones" />
    </div>
  </Frame>
);

const Shot = ({ src, label, w }: { src: string; label: string; w: number }) => (
  <figure style={{ margin: 0, width: w }}>
    <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 14 }}>{label}</div>
    <img src={src} alt={`CARTA desktop viewer, ${label.toLowerCase()}`} style={{ display: 'block', width: w, height: 'auto', borderRadius: 10, border: `1px solid ${line}` }} />
  </figure>
);

const BeforeAfter: Page = () => (
  <Frame eyebrow="2016 → 2017" title="The desktop viewer, before and after">
    <div style={{ display: 'flex', gap: 40, alignItems: 'flex-start' }}>
      <Shot src={viewerBefore} label="Before" w={719} />
      <Shot src={viewerAfter} label="After" w={817} />
    </div>
    <Source>Two of the fixes you can see: the app renamed from CartaVis to CARTA (title bars), and grid lines off by default. Screenshots from the June 2017 review deck.</Source>
  </Frame>
);

const Proposal: Page = () => (
  <Frame eyebrow="Proposed in June 2017" title="One web UI, and our own server">
    <div style={{ display: 'flex', gap: 80, alignItems: 'flex-start' }}>
      <div style={{ width: 700 }}>
        <Point>One React UI, in the browser</Point>
        <Point>It talks to our own server over WebSocket, local or remote</Point>
        <Point>UI state lives in JavaScript; C++ does the algorithms</Point>
        <Point>Drop PureWeb: a commercial, closed-source product, with license and maintenance risk</Point>
        <Point>A desktop app was an open question; if kept, Electron instead of Qt</Point>
      </div>
      <Canvas
        w={860}
        h={640}
        arrows={
          <>
            <Arrow x1={215} y1={140} x2={215} y2={320} both />
            <Arrow x1={645} y1={140} x2={645} y2={320} both />
          </>
        }
      >
        <Group x={0} y={0} w={860} h={150} label="REACT UI · STATE IN JAVASCRIPT" />
        <Node x={30} y={30} w={370} h={100} tone="client" title="Browser" sub="any modern browser" />
        <Node x={460} y={30} w={370} h={100} tone="client" dashed title="Desktop app?" sub="if kept: Electron, not Qt" />
        <div style={{ position: 'absolute', left: 300, top: 205, width: 260, textAlign: 'center', fontFamily: mono, fontSize: 26, color: 'var(--osd-accent)' }}>WebSocket</div>
        <Node x={0} y={320} w={860} h={130} tone="server" title="Rendering server (C++)" sub="local or remote · algorithms only · open source" />
        <div style={{ position: 'absolute', left: 0, top: 480, fontSize: 24, color: muted }}>
          <span style={{ color: closedTone, textDecorationLine: 'line-through' }}>PureWeb</span> removed: no closed-source middleware in the path
        </div>
        <div style={{ position: 'absolute', left: 0, top: 540, width: 860, fontSize: 27, lineHeight: 1.45, color: 'var(--osd-text)', borderLeft: '4px solid var(--osd-accent)', paddingLeft: 20 }}>
          I built a first version of this before I left (next page). CARTA has followed this direction since v1.0 (Dec 2018), written after I left.
        </div>
      </Canvas>
    </div>
    <Source>From the November 2016 and June 2017 decks; compare with the 2016 architecture on page 3.</Source>
  </Frame>
);

const FirstVersion: Page = () => (
  <Frame eyebrow="Jul 2017 – Feb 2018" title="After the review: the first version">
    <div style={{ display: 'flex', gap: 80, alignItems: 'flex-start' }}>
      <div style={{ width: 760 }}>
        <Point>React in the browser, a Meteor server (Node.js, MongoDB), and the C++ server behind it</Point>
        <Point>Designed so several users could share one session in real time</Point>
        <Point>I wrote most of it: 171 of its commits</Point>
        <Point>A newly designed Python client, and an Electron desktop prototype (Jan 2018)</Point>
      </div>
      <Canvas
        w={840}
        h={560}
        arrows={
          <>
            <Arrow x1={145} y1={130} x2={230} y2={230} both />
            <Arrow x1={420} y1={130} x2={420} y2={230} both />
            <Arrow x1={695} y1={130} x2={610} y2={230} both />
            <Arrow x1={420} y1={340} x2={420} y2={430} both />
          </>
        }
      >
        <Group x={0} y={0} w={840} h={150} label="CLIENTS" />
        <Node x={20} y={30} w={250} h={100} tone="client" title="Browser" sub="React, Redux" />
        <Node x={295} y={30} w={250} h={100} tone="client" title="Python client" sub="new design" />
        <Node x={570} y={30} w={250} h={100} tone="client" dashed title="Electron app" sub="prototype" />
        <Node x={120} y={230} w={600} h={110} tone="server" title="Meteor server (Node.js)" sub="MongoDB · sessions shared in real time" />
        <Node x={120} y={430} w={600} h={110} tone="server" title="CARTA C++ server" sub="image data and algorithms" />
      </Canvas>
    </div>
    <Source>github.com/CARTAvis: newCARTAMeteorApp, newCARTAPythonClient and newCARTADesktop, all read-only now. Counted December 2026.</Source>
  </Frame>
);

const Milestone = ({ when, children }: { when: string; children: ReactNode }) => (
  <div style={{ display: 'flex', gap: 40, padding: '22px 0', borderTop: `1px solid ${line}` }}>
    <div style={{ width: 230, flexShrink: 0, fontFamily: mono, fontSize: 30, color: 'var(--osd-accent)', paddingTop: 4 }}>{when}</div>
    <div style={{ fontSize: 32, lineHeight: 1.45 }}>{children}</div>
  </div>
);

const Today: Page = () => (
  <Frame eyebrow="From 2018" title="Where CARTA went next">
    <Milestone when="Feb 2018">I left ASIAA. IDIA, whose engineers joined in my last months, then led development. ASIAA has kept full-time engineers on CARTA ever since, including engineers from my team.</Milestone>
    <Milestone when="Dec 2018">CARTA v1.0: a new client–server version, built after I left, with its UI in the browser.</Milestone>
    <Milestone when="Jul 2026">The international CARTA team won the inaugural Research Software Award at South Africa's National Science and Technology Forum (NSTF)‑South32 Awards.</Milestone>
    <Milestone when="Dec 2026">v6.0.1, the 18th stable release, from five institutes now that the Australian SKA Regional Centre (AusSRC) has joined. A React and WebAssembly frontend talks to a C++ backend over WebSocket.</Milestone>
    <Source>Sources: cartavis.org, github.com/CARTAvis and IDIA's news of 29 July 2026; read December 2026.</Source>
  </Frame>
);

const Mine: Page = () => (
  <Frame eyebrow="Nov 2016 – Feb 2018" title="My part, in numbers">
    <div style={{ display: 'flex', gap: 32 }}>
      <Stat value="476" label="commits, the most of any contributor to the original repository" />
      <Stat value="43" label="pull requests opened, 38 of them merged" />
      <Stat value="15" label="months leading the CARTA team at ASIAA" />
    </div>
    <div style={{ marginTop: 48, borderLeft: '4px solid var(--osd-accent)', paddingLeft: 36 }}>
      <div style={{ fontSize: 26, letterSpacing: 2, textTransform: 'uppercase', color: muted }}>What the numbers do not show</div>
      <p style={{ fontSize: 34, lineHeight: 1.5, margin: '14px 0 0', maxWidth: 1500 }}>
        I rebuilt most of the build myself, from scratch: C++, Python and JavaScript, on Linux and macOS. There were almost no build docs, and the old build scripts no longer worked.
      </p>
    </div>
    <Source>Original repository, now read-only: github.com/CARTAvis/carta-archived. Counted on GitHub, December 2026.</Source>
  </Frame>
);

const LookingBack: Page = () => (
  <Frame eyebrow="Looking back" title="Why CARTA still matters to me">
    <p style={{ fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: 1.3, margin: 0, maxWidth: 1500 }}>
      One of the biggest challenges of my software career, and one of the most enjoyable projects I have worked on.
    </p>
    <p style={{ fontSize: 34, lineHeight: 1.5, color: 'var(--osd-text)', margin: '40px 0 0', maxWidth: 1450 }}>
      It brought together my physics training (B.S. and M.S. in Physics, National Taiwan University) and my work as a software engineer.
    </p>
    <p style={{ fontSize: 30, lineHeight: 1.5, color: muted, margin: '32px 0 0', maxWidth: 1500 }}>
      Seen from 2026, an LLM could have rebuilt those build scripts quickly and cut the time it took to understand the code. Much of the work was tangled with features and astrophysics specs, so it would still have been hard, only easier. It was a stage of my life that mattered, and I learned a great deal from it.
    </p>
    <div style={{ marginTop: 'auto', fontSize: 28, lineHeight: 1.6, color: muted }}>
      <div style={{ color: 'var(--osd-text)', marginBottom: 18 }}>In memory of Prof. Rob Simmonds of our South African partner, who joined our June 2017 review at NRAO. He was CARTA's technical lead when he died in July 2026.</div>
      Thanks to the CARTA team at ASIAA and to our partners at NRAO, IDIA and the University of Alberta.
      <br />
      cartavis.org · github.com/CARTAvis
    </div>
  </Frame>
);

export const meta: SlideMeta = {
  // Kept short for the home list, in the form the other migrated talks use (event year · topic).
  title: 'NRAO 2017 · CARTA',
  // The date the June 2017 review deck was first published on slides.com, so the list stays chronological.
  createdAt: '2017-06-12T13:57:40.183Z',
};

// My part comes before "Where CARTA went next", so the 2017 proposal is not read as what shipped.
export default [Cover, Partners, Inherited, WayOfWorking, Review, BeforeAfter, Proposal, FirstVersion, Mine, Today, LookingBack] satisfies Page[];
