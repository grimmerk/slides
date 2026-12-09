// CARTA, 2016–2018: the June 2017 review at NRAO, retold in 2026 for readers who were not there.
// Sources: the Nov 2016 proposal deck and the June 2017 review deck (both first published on
// slides.com), Grimmer's CV, cartavis.org and github.com/CARTAvis (read Dec 2026).
import type { ReactNode } from 'react';
import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import viewerBefore from './assets/viewer-before-2017.png';
import viewerAfter from './assets/viewer-after-2017.png';
import newArch2017 from './assets/new-arch-2017-06.png';
import sharedSession2017 from './assets/shared-session-2017.png';
import pythonClient2017 from './assets/python-client-2017.png';
import vlaArray from './assets/vla-array-2017.jpg';
import vlaDish from './assets/vla-dish-2017.jpg';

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

const Point = ({ label, children, size = 34, gap = 22 }: { label?: string; children: ReactNode; size?: number; gap?: number }) => (
  <div style={{ display: 'flex', gap: 22, fontSize: size, lineHeight: 1.45, marginBottom: gap }}>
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
    {/* The VLA, photographed on the review trip; darkened on the left so the text stays readable. */}
    <img src={vlaArray} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 60%' }} />
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(11,20,36,0.97) 0%, rgba(11,20,36,0.9) 45%, rgba(11,20,36,0.35) 78%, rgba(11,20,36,0.15) 100%)' }} />
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,20,36,0.45) 0%, rgba(11,20,36,0) 30%, rgba(11,20,36,0) 70%, rgba(11,20,36,0.7) 100%)' }} />
    <div style={{ position: 'absolute', inset: '0 140px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div style={{ fontSize: 28, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--osd-accent)', fontWeight: 600 }}>
        NRAO, New Mexico · June 2017 review · revisited in 2026
      </div>
      <h1 style={{ fontFamily: 'var(--osd-font-display)', fontSize: 'var(--osd-size-hero)', fontWeight: 800, lineHeight: 1.08, margin: '28px 0 0', maxWidth: 1180 }}>
        CARTA: taking over a struggling open-source astronomy project
      </h1>
      <p style={{ fontSize: 36, lineHeight: 1.45, color: 'var(--osd-text)', margin: '36px 0 0', maxWidth: 1050 }}>
        Cube Analysis and Rendering Tool for Astronomy: image visualization and analysis for radio telescopes such as ALMA, the Very Large Array (VLA) and the SKA pathfinders.
      </p>
      <p style={{ fontSize: 28, lineHeight: 1.5, color: muted, margin: '48px 0 0', maxWidth: 1050 }}>
        Grimmer Kang · Software Engineer Lead, Academia Sinica Institute of Astronomy and Astrophysics (ASIAA), Taiwan · Nov 2016 – Feb 2018
      </p>
    </div>
    <div style={{ position: 'absolute', right: 40, bottom: 28, fontSize: 20, color: 'rgba(233, 238, 246, 0.75)' }}>Photo: Grimmer Kang · the VLA, New Mexico, 2017</div>
  </Sky>
);

// A link that keeps the surrounding text colour, so footers and cards stay calm; underlined so it reads as a link.
const L = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecorationLine: 'underline', textUnderlineOffset: 4 }}>{children}</a>
);

const Partner = ({ name, place, role, href }: { name: string; place: string; role: string; href: string }) => (
  <div style={{ background: panel, border: `1px solid ${line}`, borderRadius: 'var(--osd-radius)', padding: '28px 34px' }}>
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 24 }}>
      <span style={{ fontSize: 40, fontWeight: 800 }}><L href={href}>{name}</L></span>
      <span style={{ fontSize: 24, color: 'var(--osd-accent)', letterSpacing: 1 }}>{place}</span>
    </div>
    <div style={{ fontSize: 28, lineHeight: 1.45, color: muted, marginTop: 12 }}>{role}</div>
  </div>
);

const Partners: Page = () => (
  <Frame eyebrow="The project" title="One tool, four institutes, three continents">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
      <Partner name="ASIAA" href="https://www.asiaa.sinica.edu.tw/" place="Taiwan" role="Academia Sinica Institute of Astronomy and Astrophysics. My team led software development from Nov 2016 to Feb 2018." />
      <Partner name="NRAO" href="https://public.nrao.edu/" place="United States" role="National Radio Astronomy Observatory. Hosted the June 2017 review in New Mexico." />
      <Partner name="IDIA" href="https://www.idia.ac.za/" place="South Africa" role="Inter-University Institute for Data Intensive Astronomy. Led software development from 2018." />
      <Partner name="U. Alberta" href="https://www.ualberta.ca/en/physics/" place="Canada" role="University of Alberta, Department of Physics. A partner from before I joined; a professor came to the June 2017 review." />
    </div>
    <p style={{ fontSize: 30, lineHeight: 1.5, margin: '44px 0 0', maxWidth: 1600 }}>
      Throughout 2016–2018 we held regular calls with the partners, mostly to clarify features and plan the roadmap. My team drafted the milestones and aligned them with NRAO, IDIA and the University of Alberta.
    </p>
    <Source>CARTA is open source: <L href="https://github.com/CARTAvis">github.com/CARTAvis</L> · <L href="https://cartavis.org/">cartavis.org</L></Source>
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
    <Source>Architecture redrawn from my November 2016 and June 2017 decks.</Source>
  </Frame>
);

const WayOfWorking: Page = () => (
  <Frame eyebrow="2016 – 2017" title="First, we changed how we work">
    <Point size={31} gap={14} label="Team">I built a full-stack and algorithm team in Taipei; a front-end engineer joined in my last months</Point>
    <Point size={31} gap={14} label="Process">Scrum, with issues and boards on GitHub and ZenHub</Point>
    <Point size={31} gap={14} label="Review">I introduced pull requests and code review</Point>
    <Point size={31} gap={14} label="Builds">continuous integration on CircleCI (Linux, Docker) and Travis CI (macOS), plus a Homebrew tap</Point>
    <Point size={31} gap={14} label="Product">with ASIAA's astronomers, rebuilt the feature map, the feature list and the feature docs</Point>
    <Point size={31} gap={14} label="Users">questionnaires for astronomers, and a competitor analysis of radio-astronomy viewers</Point>
    <div style={{ marginTop: 28 }}>
      <ColumnTitle>By the June 2017 review</ColumnTitle>
      <div style={{ display: 'flex', gap: 28 }}>
        <Stat value="71" label="pull requests closed by the team by 13 June 2017" />
        <Stat value="Fixed" label="some performance problems, many broken features, the build and the Python interface" />
        <Stat value="80" label="open issues, 41 of them planned into two milestones" />
      </div>
    </div>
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
    <div style={{ display: 'flex', gap: 64, alignItems: 'flex-start' }}>
      <div style={{ flex: 1 }}>
        <ColumnTitle>In the room</ColumnTitle>
        <Point size={28} label="ASIAA">me, two engineers from my team, two of the institute's astronomers, and our manager (now ASIAA's deputy director)</Point>
        <Point size={28} label="NRAO">the project lead on NRAO's side, and an engineer from the earlier development</Point>
        <Point size={28} label="IDIA">a professor, from South Africa</Point>
        <Point size={28} label="U. Alberta">a professor, from Canada</Point>
        <div style={{ height: 20 }} />
        <ColumnTitle>On the agenda</ColumnTitle>
        <Point size={28}>What we had done, and how we built and shipped</Point>
        <Point size={28}>Performance and the open issues</Point>
        <Point size={28}>Where the architecture should go next</Point>
      </div>
      <figure style={{ margin: 0, width: 470 }}>
        <img src={vlaDish} alt="A VLA radio dish under storm clouds, New Mexico" style={{ display: 'block', width: 470, height: 'auto', borderRadius: 10 }} />
        <figcaption style={{ fontSize: 22, color: muted, marginTop: 10 }}>The VLA, on the review trip. Photo: Grimmer Kang.</figcaption>
      </figure>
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
    <Source>One fix you can see: grid lines are off by default. Screenshots from the June 2017 review deck.</Source>
  </Frame>
);

const Proposal: Page = () => (
  <Frame eyebrow="Proposed at NRAO, 21 June 2017" title="One web stack, with shared sessions">
    <div style={{ display: 'flex', gap: 64, alignItems: 'flex-start' }}>
      <div style={{ width: 740 }}>
        <Point size={30}>A React UI in the browser, and the same code in an Electron desktop app</Point>
        <Point size={30}>A Node.js server (Meteor, a real-time JavaScript framework, with MongoDB) in front of C++: user accounts, and sessions shared in real time</Point>
        <Point size={30}>Python becomes a real client of the same server</Point>
        <Point size={30}>C++ keeps the data and the algorithms, and no UI code</Point>
        <Point size={30}>Drop PureWeb, a commercial, closed-source product</Point>
        <div style={{ fontSize: 30, lineHeight: 1.45, marginTop: 8, borderLeft: '4px solid var(--osd-accent)', paddingLeft: 20 }}>
          Before the meeting I had already built a minimum viable product (MVP) of the browser – Meteor – C++ path. The public repository starts in July 2017.
        </div>
      </div>
      <figure style={{ margin: 0, width: 836 }}>
        <img src={newArch2017} alt="The new architecture diagram from the June 2017 meeting" style={{ display: 'block', width: 836, height: 'auto', borderRadius: 10, border: `1px solid ${line}` }} />
        <figcaption style={{ fontSize: 22, color: muted, marginTop: 10 }}>My diagram from the meeting.</figcaption>
        <div style={{ fontSize: 26, lineHeight: 1.45, marginTop: 22, color: 'var(--osd-text)' }}>
          Today's CARTA has a similar shape: a React UI talking to its own C++ server over WebSocket, with no PureWeb. Other engineers wrote that code after I left, without Meteor.
        </div>
      </figure>
    </div>
    <Source>From my 21 June 2017 meeting deck; compare with the 2016 architecture on page 3.</Source>
  </Frame>
);

const FirstVersion: Page = () => (
  <Frame eyebrow="Jul 2017 – Feb 2018" title="After the review: from MVP to a first version">
    <div style={{ display: 'flex', gap: 64, alignItems: 'flex-start' }}>
      <div style={{ width: 740 }}>
        <Point size={30}>React UI, a Meteor server (Node.js, MongoDB), and the C++ server behind it</Point>
        <Point size={30}>Shared sessions: a rectangle drawn in one browser appears in the other</Point>
        <Point size={30}>I designed and wrote a new Python client; it can join a running session from a Jupyter notebook</Point>
        <Point size={30}>I wrote most of the new version (171 commits) and started an Electron desktop prototype in Jan 2018</Point>
        <img src={pythonClient2017} alt="Jupyter notebook: the Python client joins another user's session" style={{ display: 'block', width: 740, height: 'auto', marginTop: 6, borderRadius: 8, border: `1px solid ${line}` }} />
        <div style={{ fontSize: 22, color: muted, marginTop: 10 }}>The new Python client in a Jupyter notebook, joining another user's session.</div>
      </div>
      <figure style={{ margin: 0, width: 836 }}>
        <img src={sharedSession2017} alt="Two browsers sharing one CARTA session" style={{ display: 'block', width: 836, height: 'auto', borderRadius: 10, border: `1px solid ${line}` }} />
        <figcaption style={{ fontSize: 22, color: muted, marginTop: 10 }}>Two browsers in one shared session, 2017.</figcaption>
      </figure>
    </div>
    <Source>Screenshots from my 2017 decks. Code: <L href="https://github.com/CARTAvis/newCARTAMeteorApp">github.com/CARTAvis/newCARTAMeteorApp</L> and two sibling repositories, read-only.</Source>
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
    <Milestone when="Dec 2018">CARTA v1.0: a new codebase, written after I left, with its UI in the browser. My Meteor version was not carried over.</Milestone>
    <Milestone when="Jul 2026">The international CARTA team won the inaugural Research Software Award at South Africa's National Science and Technology Forum (NSTF)‑South32 Awards.</Milestone>
    <Milestone when="Dec 2026">v6.0.1, the 18th stable release, from five institutes now that the Australian SKA Regional Centre (AusSRC) has joined. A React and WebAssembly frontend talks to a C++ backend over WebSocket.</Milestone>
    <Source>Sources: <L href="https://cartavis.org/">cartavis.org</L>, <L href="https://github.com/CARTAvis/carta/releases">CARTA releases</L> and <L href="https://www.idia.ac.za/2026/07/29/carta-wins-nstf-south32-award/">IDIA's news of 29 July 2026</L>; read December 2026.</Source>
  </Frame>
);

const Mine: Page = () => (
  <Frame eyebrow="Nov 2016 – Feb 2018" title="My part, in numbers">
    <div style={{ display: 'flex', gap: 32 }}>
      <Stat value="1,000+" label="commits across the CARTA repositories; the most of anyone on the original one" />
      <Stat value="40" label="teammates' pull requests I reviewed, plus 48 of my own" />
      <Stat value="15" label="months leading the CARTA team at ASIAA" />
    </div>
    <div style={{ marginTop: 48, borderLeft: '4px solid var(--osd-accent)', paddingLeft: 36 }}>
      <div style={{ fontSize: 26, letterSpacing: 2, textTransform: 'uppercase', color: muted }}>What the numbers do not show</div>
      <p style={{ fontSize: 34, lineHeight: 1.5, margin: '14px 0 0', maxWidth: 1500 }}>
        I rebuilt most of the build system myself, from scratch: C++, Python and JavaScript, on Linux and macOS. There were almost no build docs, and the old build scripts no longer worked.
      </p>
    </div>
    <Source>Counted on GitHub in December 2026, all branches, Nov 2016 – Feb 2018, duplicates removed. Repositories deleted since then are not included. Original repository: <L href="https://github.com/CARTAvis/carta-archived">github.com/CARTAvis/carta-archived</L>.</Source>
  </Frame>
);

const LookingBack: Page = () => (
  <Frame eyebrow="Looking back" title="Why CARTA still matters to me">
    <p style={{ fontFamily: 'var(--osd-font-display)', fontSize: 48, fontWeight: 700, lineHeight: 1.3, margin: 0, maxWidth: 1500 }}>
      One of the biggest challenges of my software career, and one of the most enjoyable projects I have worked on.
    </p>
    <p style={{ fontSize: 31, lineHeight: 1.5, color: 'var(--osd-text)', margin: '32px 0 0', maxWidth: 1500 }}>
      It brought together my physics training and my work as a software engineer. I studied physics at National Taiwan University (B.S. and M.S.); my master's thesis was on the optical system of a neutrino telescope. It was a stage of my life that mattered, and I learned a great deal from it.
    </p>
    <p style={{ fontSize: 28, lineHeight: 1.5, color: muted, margin: '24px 0 0', maxWidth: 1500 }}>
      Seen from 2026, a large language model (LLM) would have rebuilt the broken build scripts quickly and helped me read the old code faster. But much of the work was tied to features and astrophysics requirements, so it would still have been hard, just less so.
    </p>
    <div style={{ marginTop: 'auto', paddingTop: 28, fontSize: 26, lineHeight: 1.55, color: muted }}>
      <div style={{ color: 'var(--osd-text)', marginBottom: 14 }}>In memory of Prof. Rob Simmonds of IDIA, who joined our June 2017 review at NRAO and was CARTA's technical lead until his death in July 2026.</div>
      Thanks to the CARTA team at ASIAA and to our partners at NRAO, IDIA and the University of Alberta.
      <br />
      <L href="https://cartavis.org/">cartavis.org</L> · <L href="https://github.com/CARTAvis">github.com/CARTAvis</L>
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
