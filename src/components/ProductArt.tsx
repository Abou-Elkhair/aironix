import { useId } from 'react';

/**
 * Isometric product illustrations.
 * One camera for every part: X runs up-right, Y runs down-right, Z is up.
 * Visible faces: the open end (x = 0), the near side (y = d) and the top.
 */

const UX = 0.866;
const UY = 0.5;
const O = { x: 62, y: 152 };

type Pt = [number, number];
type Tone = 'galv' | 'black' | 'steel' | 'fabric' | 'orange';

function p(x: number, y: number, z: number): Pt {
  return [O.x + (x + y) * UX, O.y + (-x + y) * UY - z];
}
const f = (v: number) => v.toFixed(2);
const fmt = (pt: Pt) => `${f(pt[0])} ${f(pt[1])}`;
const poly = (pts: Pt[]) => `M ${pts.map(fmt).join(' L ')} Z`;
const seg = (a: Pt, b: Pt) => ({ x1: a[0], y1: a[1], x2: b[0], y2: b[1] });

const PAL: Record<Tone, { top: [string, string]; side: [string, string]; end: [string, string]; flange: string; edge: string; spangle: boolean }> = {
  galv: { top: ['#E2E9EC', '#B4C1C7'], side: ['#AAB9C0', '#76868E'], end: ['#94A3AA', '#66767E'], flange: '#A3B0B6', edge: '#2E373C', spangle: true },
  steel: { top: ['#EEF3F5', '#C6D1D5'], side: ['#BFCBD0', '#8E9DA4'], end: ['#A9B7BD', '#7E8E96'], flange: '#B9C5CA', edge: '#2E373C', spangle: true },
  black: { top: ['#8D979D', '#666F75'], side: ['#67727A', '#454F55'], end: ['#58626A', '#3A4349'], flange: '#4C565C', edge: '#161B1F', spangle: false },
  fabric: { top: ['#F1EAD8', '#D6CCB1'], side: ['#CBC1A5', '#A89E83'], end: ['#B9AF94', '#9A9076'], flange: '#B9AF94', edge: '#6A604B', spangle: false },
  orange: { top: ['#F9984E', '#F07E30'], side: ['#EA7222', '#CE5B13'], end: ['#D05C15', '#B04B0E'], flange: '#E36A1E', edge: '#6A2A08', spangle: false },
};
const TONES = Object.keys(PAL) as Tone[];

function Defs({ id }: { id: string }) {
  return (
    <defs>
      {TONES.map((t) =>
        (['top', 'side', 'end'] as const).map((k) => (
          <linearGradient key={t + k} id={`${id}-${k}-${t}`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor={PAL[t][k][0]} />
            <stop offset="1" stopColor={PAL[t][k][1]} />
          </linearGradient>
        ))
      )}
      <linearGradient id={`${id}-in-wall`} x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#86949B" />
        <stop offset="0.55" stopColor="#3F4B51" />
        <stop offset="1" stopColor="#1B2327" />
      </linearGradient>
      <linearGradient id={`${id}-in-floor`} x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#69777E" />
        <stop offset="0.6" stopColor="#2B363B" />
        <stop offset="1" stopColor="#151C20" />
      </linearGradient>
      <pattern id={`${id}-sp`} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
        <polygon points="0.6,1 3,0.6 3.4,3 1,3.4" fill="#fff" opacity="0.2" />
        <polygon points="5,4.5 7.6,4 8,6.6 5.4,7" fill="#1B2428" opacity="0.07" />
        <polygon points="5.5,0.5 7,0.8 6.6,2.2 5.2,2" fill="#fff" opacity="0.14" />
      </pattern>
      <radialGradient id={`${id}-fade`} cx="150" cy="105" r="150" gradientUnits="userSpaceOnUse">
        <stop offset="0.45" stopColor="#fff" />
        <stop offset="1" stopColor="#000" />
      </radialGradient>
      <mask id={`${id}-gm`} maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="210">
        <rect width="300" height="210" fill={`url(#${id}-fade)`} />
      </mask>
      <filter id={`${id}-blur`} x="-20%" y="-40%" width="140%" height="180%">
        <feGaussianBlur stdDeviation="3.2" />
      </filter>
    </defs>
  );
}

function Grid({ id }: { id: string }) {
  const lines = [];
  for (let i = -10; i <= 12; i++) {
    lines.push(<line key={`a${i}`} {...seg(p(i * 26, -200, 0), p(i * 26, 260, 0))} />);
    lines.push(<line key={`b${i}`} {...seg(p(-160, i * 26, 0), p(300, i * 26, 0))} />);
  }
  return (
    <g mask={`url(#${id}-gm)`} stroke="#DDD7CA" strokeWidth="0.55" fill="none">
      {lines}
    </g>
  );
}

function Shadow({ id, x, y, w, d, dx = 10, dy = 12 }: { id: string; x: number; y: number; w: number; d: number; dx?: number; dy?: number }) {
  const pts: Pt[] = [p(x + dx, y + dy, 0), p(x + w + dx, y + dy, 0), p(x + w + dx, y + d + dy, 0), p(x + dx, y + d + dy, 0), p(x + 8, y + d, 0), p(x + 8, y, 0)];
  return <path d={poly(pts)} fill="#3C3A35" opacity="0.26" filter={`url(#${id}-blur)`} />;
}

/** Box with the three camera-facing faces. */
function Box({ id, x, y, z, w, d, h, tone = 'galv', sw = 1.05 }: { id: string; x: number; y: number; z: number; w: number; d: number; h: number; tone?: Tone; sw?: number }) {
  const t = PAL[tone];
  const top = [p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)];
  const side = [p(x, y + d, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x, y + d, z + h)];
  const end = [p(x, y, z), p(x, y + d, z), p(x, y + d, z + h), p(x, y, z + h)];
  return (
    <g stroke={t.edge} strokeWidth={sw} strokeLinejoin="round">
      <path d={poly(end)} fill={`url(#${id}-end-${tone})`} />
      <path d={poly(side)} fill={`url(#${id}-side-${tone})`} />
      <path d={poly(top)} fill={`url(#${id}-top-${tone})`} />
      {t.spangle && (
        <g stroke="none">
          <path d={poly(side)} fill={`url(#${id}-sp)`} />
          <path d={poly(top)} fill={`url(#${id}-sp)`} />
        </g>
      )}
    </g>
  );
}

/** The inside of an open rectangular mouth at x = 0: darker faces fading into the box. */
function Mouth({ id, d, h, t, depth }: { id: string; d: number; h: number; t: number; depth: number }) {
  const cid = `${id}-mc`;
  const opening = [p(0, t, t), p(0, d - t, t), p(0, d - t, h - t), p(0, t, h - t)];
  return (
    <g>
      <clipPath id={cid}>
        <path d={poly(opening)} />
      </clipPath>
      <g clipPath={`url(#${cid})`}>
        <path d={poly(opening)} fill="#10171A" />
        <path d={poly([p(0, t, t), p(depth, t, t), p(depth, t, h - t), p(0, t, h - t)])} fill={`url(#${id}-in-wall)`} />
        <path d={poly([p(0, t, t), p(depth, t, t), p(depth, d - t, t), p(0, d - t, t)])} fill={`url(#${id}-in-floor)`} />
        <line {...seg(p(0, t, t), p(depth, t, t))} stroke="#0C1114" strokeWidth="0.8" opacity="0.8" />
      </g>
      <path d={poly(opening)} fill="none" stroke="#161D21" strokeWidth="0.9" />
    </g>
  );
}

/** Thin flange frame with bolt heads. hole = ring around an open mouth, else a collar around a through duct. */
function Flange({ id, x, d, h, tone, hole = false, o = 3.6, t = 2.2 }: { id: string; x: number; d: number; h: number; tone: Tone; hole?: boolean; o?: number; t?: number }) {
  const pal = PAL[tone];
  const xf = x - 1.6, xb = x + 1.6;
  const inset = hole ? t : 0;
  const outer = [p(xf, -o, -o), p(xf, d + o, -o), p(xf, d + o, h + o), p(xf, -o, h + o)];
  const inner = [p(xf, inset, inset), p(xf, d - inset, inset), p(xf, d - inset, h - inset), p(xf, inset, h - inset)];
  const topStrip = [p(xf, -o, h + o), p(xb, -o, h + o), p(xb, d + o, h + o), p(xf, d + o, h + o)];
  const sideStrip = [p(xf, d + o, -o), p(xb, d + o, -o), p(xb, d + o, h + o), p(xf, d + o, h + o)];
  const g = (o - inset) / 2 - (hole ? 0 : 0) + (hole ? 0 : 0);
  const c = hole ? (o - t) / 2 + 0 : o / 2; // center of the ring strip, measured outward from the duct outline
  const ring = hole ? t + (o - t) / 2 : o / 2;
  void g;
  void ring;
  const off = c; // outward from outline
  const bolts: Pt[] = [];
  const nY = Math.max(3, Math.round(d / 11));
  const nZ = Math.max(3, Math.round(h / 11));
  const mid = hole ? (o - t) / 2 - 0 : off;
  const k = hole ? mid - 0 : mid;
  void k;
  const oy = hole ? (o + 0) / 2 : o / 2; // center line outward distance from outline: (o + inner)/2 where inner = -inset
  const cc = (o - inset) / 2 - inset * 0 + 0; // ring width/2
  const dist = hole ? (o - t) / 2 - 0 + 0 : o / 2; // placeholder, replaced below
  void oy; void cc; void dist;
  const lineOut = hole ? (o - t) / 2 : o / 2; // distance outward from the duct outline
  const shift = hole ? -(t) + (o + t) / 2 : o / 2; // centerline relative to outline: between -t (inner) and +o (outer)
  void lineOut;
  const e = shift;
  for (let i = 0; i <= nY; i++) {
    const y = -e + ((d + 2 * e) * i) / nY;
    bolts.push(p(xf, y, h + e), p(xf, y, -e));
  }
  for (let i = 1; i < nZ; i++) {
    const z = -e + ((h + 2 * e) * i) / nZ;
    bolts.push(p(xf, -e, z), p(xf, d + e, z));
  }
  return (
    <g stroke={pal.edge} strokeWidth="0.8" strokeLinejoin="round">
      <path d={poly(topStrip)} fill={pal.flange} />
      <path d={poly(sideStrip)} fill={pal.flange} opacity="0.85" />
      <path d={`${poly(outer)} ${poly(inner)}`} fillRule="evenodd" fill={pal.flange} />
      <path d={`${poly(outer)} ${poly(inner)}`} fillRule="evenodd" fill={`url(#${id}-top-${tone})`} opacity="0.35" stroke="none" />
      <g stroke={pal.edge} strokeWidth="0.45">
        {bolts.map((b, i) => (
          <g key={i}>
            <circle cx={b[0]} cy={b[1]} r={1.15} fill="#56636A" />
            <circle cx={b[0] - 0.3} cy={b[1] - 0.35} r={0.38} fill="#E8EEF0" stroke="none" />
          </g>
        ))}
      </g>
    </g>
  );
}

function Run({
  id, tone = 'galv', L = 150, d = 46, h = 42, joints = [0, 50, 100, 150], weld = false, fabric,
}: { id: string; tone?: Tone; L?: number; d?: number; h?: number; joints?: number[]; weld?: boolean; fabric?: [number, number] }) {
  const pal = PAL[tone];
  const seams: React.ReactNode[] = [];
  // sheet seams: one longitudinal seam on the top, one near the lower edge of the side
  seams.push(<line key="s1" {...seg(p(3, d * 0.5, h), p(L - 3, d * 0.5, h))} stroke="#5D6A70" strokeWidth="0.6" opacity="0.65" />);
  seams.push(<line key="s1b" {...seg(p(3, d * 0.5 + 0.9, h), p(L - 3, d * 0.5 + 0.9, h))} stroke="#fff" strokeWidth="0.45" opacity="0.5" />);
  seams.push(<line key="s2" {...seg(p(3, d, h * 0.22), p(L - 3, d, h * 0.22))} stroke="#4E5A60" strokeWidth="0.55" opacity="0.55" />);
  return (
    <>
      <Shadow id={id} x={0} y={0} w={L} d={d} />
      <Box id={id} x={0} y={0} z={0} w={L} d={d} h={h} tone={tone} />
      {fabric && (
        <>
          <Box id={id} x={fabric[0]} y={0} z={0} w={fabric[1] - fabric[0]} d={d} h={h} tone="fabric" />
          {Array.from({ length: 9 }).map((_, i) => {
            const x = fabric[0] + 4 + (i * (fabric[1] - fabric[0] - 8)) / 8;
            return (
              <g key={i} stroke="#7B7157" strokeWidth="0.7" opacity="0.8">
                <line {...seg(p(x, d, 1), p(x, d, h - 1))} />
                <line {...seg(p(x, 0, h), p(x, d, h))} />
              </g>
            );
          })}
        </>
      )}
      {!fabric && seams}
      {weld && (
        <path
          d={Array.from({ length: 28 }).map((_, i) => `${i === 0 ? 'M' : 'L'} ${fmt(p(3 + (i * (L - 6)) / 27, d, h))}`).join(' ')}
          fill="none" stroke="#C7D0D4" strokeWidth="1.1" strokeDasharray="1.4 1.8" opacity="0.7"
        />
      )}
      <Mouth id={id} d={d} h={h} t={2.2} depth={L * 0.8} />
      {[...joints].sort((a, b) => b - a).map((x) => (
        <Flange key={x} id={id} x={x} d={d} h={h} tone={tone} hole={x === 0} />
      ))}
      <path d={poly([p(0, 0, 0), p(0, d, 0), p(0, d, h), p(0, 0, h)])} fill="none" stroke={pal.edge} strokeWidth="0.0" />
    </>
  );
}

function circle(x: number, cy: number, cz: number, r: number, n = 48, a0 = 0, a1 = Math.PI * 2): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    out.push(p(x, cy + r * Math.cos(a), cz + r * Math.sin(a)));
  }
  return out;
}
function hull(pts: Pt[]): Pt[] {
  const s = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Pt[] = [];
  for (const q of s) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  const up: Pt[] = [];
  for (const q of [...s].reverse()) { while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
}
const path = (pts: Pt[]) => `M ${pts.map(fmt).join(' L ')}`;

function Tube({ id, L = 170, r = 25, tone = 'galv', crimp = 'spiral' }: { id: string; L?: number; r?: number; tone?: Tone; crimp?: 'spiral' | 'line' }) {
  const pal = PAL[tone];
  const gid = `${id}-tg-${tone}-${crimp}`;
  const mid = p(L / 2, r, r);
  // screen perpendicular to the axis (0.5, 0.866)
  const px = 0.5, py = 0.866;
  const R = r * 1.02;
  const ellipse = [...circle(0, r, r, r), ...circle(L, r, r, r)];
  const bodyPts = hull(ellipse);
  const rim = circle(0, r, r, r);
  const rimIn = circle(0, r, r, r - 2.2);
  const deep = circle(0, r, r, r - 2.2).map(([x, y]) => [x + 7, y - 4] as Pt);
  const cid = `${id}-tc`;
  const seams: React.ReactNode[] = [];
  const nS = crimp === 'spiral' ? 12 : 1;
  for (let i = 0; i < nS; i++) {
    const x0 = crimp === 'spiral' ? 12 + (i * (L - 24)) / nS : L * 0.5;
    const pts: Pt[] = [];
    const steps = 24;
    for (let s = 0; s <= steps; s++) {
      const a = -Math.PI / 4 + (Math.PI * s) / steps;
      const xx = x0 + (crimp === 'spiral' ? (s / steps) * 7 : 0);
      pts.push(p(xx, r + r * Math.cos(a), r + r * Math.sin(a)));
    }
    seams.push(<path key={i} d={path(pts)} fill="none" stroke="#46535A" strokeWidth="0.7" opacity="0.75" />);
    seams.push(<path key={`h${i}`} d={path(pts.map(([x, y]) => [x + 0.8, y + 0.2] as Pt))} fill="none" stroke="#fff" strokeWidth="0.55" opacity="0.55" />);
  }
  return (
    <>
      <defs>
        <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={mid[0] - px * R} y1={mid[1] - py * R} x2={mid[0] + px * R} y2={mid[1] + py * R}>
          <stop offset="0" stopColor={tone === 'steel' ? '#F4F8F9' : '#E9EEF0'} />
          <stop offset="0.45" stopColor={tone === 'steel' ? '#D2DCDF' : '#B5C1C6'} />
          <stop offset="1" stopColor={tone === 'steel' ? '#8FA0A7' : '#6E7C84'} />
        </linearGradient>
        <clipPath id={cid}><path d={`${path(rimIn)} Z`} /></clipPath>
      </defs>
      <Shadow id={id} x={0} y={0} w={L} d={2 * r} />
      <path d={`${path(bodyPts)} Z`} fill={`url(#${gid})`} stroke={pal.edge} strokeWidth="0.9" strokeLinejoin="round" />
      <path d={`${path(bodyPts)} Z`} fill={`url(#${id}-sp)`} />
      {seams}
      <path d={`${path(rim)} Z`} fill="#C3CED2" stroke={pal.edge} strokeWidth="0.9" />
      <path d={`${path(rimIn)} Z`} fill="#0F1619" />
      <g clipPath={`url(#${cid})`}>
        <path d={`${path(circle(0, r, r, r - 2.2, 48, -Math.PI / 4 - 0.4, Math.PI * 0.75 + 0.4))} L ${fmt(p(0, r, r))} Z`} fill="none" />
        <path d={`${path([...rimIn, ...deep.reverse()])} Z`} fill="#27333A" />
        <path d={`${path(deep)} Z`} fill="#0C1215" />
        <path d={`${path(rimIn.filter((_, i) => i < 24))} L ${fmt(p(0, r, r))} Z`} fill="#6B7A82" opacity="0.55" />
      </g>
      <path d={`${path(rimIn)} Z`} fill="none" stroke="#161D21" strokeWidth="0.8" />
    </>
  );
}

/** Rectangular mouth transitioning to a round collar. */
function Transition({ id, tone = 'galv' }: { id: string; tone?: Tone }) {
  const pal = PAL[tone];
  const L = 110, d = 50, h = 44, r = 17;
  const cy = d / 2, cz = h / 2;
  const rectEnd: Pt[] = [p(0, 0, 0), p(0, d, 0), p(0, d, h), p(0, 0, h)];
  const roundEnd = circle(L, cy, cz, r);
  const bodyPts = hull([...rectEnd, ...roundEnd]);
  const gid = `${id}-trg`;
  const c0 = p(L * 0.4, cy, cz);
  return (
    <>
      <defs>
        <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={c0[0] - 25} y1={c0[1] - 20} x2={c0[0] + 25} y2={c0[1] + 25}>
          <stop offset="0" stopColor="#E6ECEE" />
          <stop offset="0.5" stopColor="#B4C0C5" />
          <stop offset="1" stopColor="#7E8C94" />
        </linearGradient>
      </defs>
      <Shadow id={id} x={0} y={0} w={L + 6} d={d} />
      <path d={`${path(bodyPts)} Z`} fill={`url(#${gid})`} stroke={pal.edge} strokeWidth="0.9" strokeLinejoin="round" />
      <path d={`${path(bodyPts)} Z`} fill={`url(#${id}-sp)`} />
      {[0, 1, 2, 3].map((i) => {
        const a = (i * Math.PI) / 2 + Math.PI / 4;
        const cpt = p(L, cy + r * Math.cos(a), cz + r * Math.sin(a));
        return <line key={i} {...seg(rectEnd[i], cpt)} stroke="#46535A" strokeWidth="0.7" opacity="0.7" />;
      })}
      <path d={`${path(circle(L + 4, cy, cz, r + 3.2))} Z`} fill="#A3B0B6" stroke={pal.edge} strokeWidth="0.8" />
      <path d={`${path(circle(L, cy, cz, r + 3.2))} Z`} fill="#BFCACE" stroke={pal.edge} strokeWidth="0.8" />
      <Mouth id={id} d={d} h={h} t={2.2} depth={L * 0.6} />
      <Flange id={id} x={0} d={d} h={h} tone={tone} hole />
    </>
  );
}

function Damper({ id }: { id: string }) {
  const L = 40, d = 70, h = 58, t = 2.2;
  const blades = 5;
  const xs = 12;
  const gap = (h - 2 * t - 4) / blades;
  const orange = PAL.orange;
  return (
    <>
      <Shadow id={id} x={0} y={0} w={L + 16} d={d} />
      <Box id={id} x={0} y={0} z={0} w={L} d={d} h={h} tone="galv" />
      <line {...seg(p(3, d * 0.5, h), p(L - 3, d * 0.5, h))} stroke="#5D6A70" strokeWidth="0.6" opacity="0.6" />
      <Mouth id={id} d={d} h={h} t={t} depth={L * 0.9} />
      {/* blades sit behind the frame */}
      <clipPath id={`${id}-dc`}>
        <path d={poly([p(0, t, t), p(0, d - t, t), p(0, d - t, h - t), p(0, t, h - t)])} />
      </clipPath>
      <g clipPath={`url(#${id}-dc)`}>
        {Array.from({ length: blades }).map((_, i) => {
          const z0 = t + 2 + i * gap;
          return (
            <g key={i} stroke="#1E272B" strokeWidth="0.7" strokeLinejoin="round">
              <path d={poly([p(xs, t, z0), p(xs, d - t, z0), p(xs + 7, d - t, z0 + gap * 0.62), p(xs + 7, t, z0 + gap * 0.62)])} fill="#DCE4E7" />
              <path d={poly([p(xs, t, z0), p(xs, d - t, z0), p(xs, d - t, z0 + 1.4), p(xs, t, z0 + 1.4)])} fill="#7E8B92" />
            </g>
          );
        })}
      </g>
      <Flange id={id} x={0} d={d} h={h} tone="galv" hole />
      <Flange id={id} x={L} d={d} h={h} tone="galv" />
      {/* actuator on the outside of the frame: the only accent colour */}
      <g>
        <line {...seg(p(L * 0.62, d + 4.6, h * 0.42), p(L * 0.62, d + 11, h * 0.42))} stroke="#3C464B" strokeWidth="2.2" />
        <Box id={id} x={L * 0.62 - 9} y={d + 4.6} z={h * 0.42 - 2} w={18} d={15} h={20} tone="orange" sw={0.9} />
        <path d={poly([p(L * 0.62 - 9, d + 19.6, h * 0.42 + 6), p(L * 0.62 + 9, d + 19.6, h * 0.42 + 6), p(L * 0.62 + 9, d + 19.6, h * 0.42 + 16), p(L * 0.62 - 9, d + 19.6, h * 0.42 + 16)])} fill="none" stroke={orange.edge} strokeWidth="0.0" />
        <line {...seg(p(L * 0.62 - 3, d + 19.6, h * 0.42 + 4), p(L * 0.62 - 3, d + 26, h * 0.42 - 10))} stroke="#3C464B" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx={p(L * 0.62 - 3, d + 19.6, h * 0.42 + 4)[0]} cy={p(L * 0.62 - 3, d + 19.6, h * 0.42 + 4)[1]} r="2.3" fill="#A9B5BA" stroke="#2E373C" strokeWidth="0.6" />
      </g>
    </>
  );
}

export type ArtKind = 'rect' | 'spiral' | 'longitudinal' | 'black' | 'stainless' | 'taper' | 'vcd' | 'flexible' | 'kitchen';

const VIEW: Record<ArtKind, string> = {
  rect: '8 20 270 190',
  stainless: '8 20 270 190',
  black: '8 20 270 190',
  kitchen: '20 28 250 175',
  spiral: '16 20 270 190',
  longitudinal: '16 20 270 190',
  taper: '22 24 250 175',
  vcd: '20 26 220 175',
  flexible: '8 20 270 190',
};

export function ProductArt({ kind, className = '', stage = true }: { kind: ArtKind; className?: string; stage?: boolean }) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, '');
  const id = `pa${raw}`;
  return (
    <svg viewBox={VIEW[kind]} className={className} role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <Defs id={id} />
      {stage && <Grid id={id} />}
      {kind === 'rect' && <Run id={id} />}
      {kind === 'stainless' && <Run id={id} tone="steel" />}
      {kind === 'black' && <Run id={id} tone="black" L={140} d={44} h={40} joints={[0, 70, 140]} weld />}
      {kind === 'kitchen' && <Run id={id} tone="black" L={110} d={50} h={36} joints={[0, 55, 110]} weld />}
      {kind === 'spiral' && <Tube id={id} />}
      {kind === 'longitudinal' && <Tube id={id} tone="steel" crimp="line" L={150} r={23} />}
      {kind === 'taper' && <Transition id={id} />}
      {kind === 'vcd' && <Damper id={id} />}
      {kind === 'flexible' && <Run id={id} L={130} d={44} h={40} joints={[0, 30, 100, 130]} fabric={[30, 100]} />}
    </svg>
  );
}
