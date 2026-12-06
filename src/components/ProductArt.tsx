/**
 * Isometric product illustrations.
 * One camera for every part: X up-right, Y down-right, Z up.
 * Galvanized steel in three tones, thin dark edges, one orange accent (damper actuator).
 */

const UX = 0.866;
const UY = 0.5;
const O = { x: 118, y: 208 };

type Pt = [number, number];

function p(x: number, y: number, z: number): Pt {
  return [O.x + (x * UX + y * UX), O.y + (-x * UY + y * UY - z)];
}
const f = (v: number) => v.toFixed(2);
const fmt = (pt: Pt) => `${f(pt[0])} ${f(pt[1])}`;
const poly = (pts: Pt[]) => `M ${pts.map(fmt).join(' L ')} Z`;
const seg = (a: Pt, b: Pt) => ({ x1: a[0], y1: a[1], x2: b[0], y2: b[1] });

const EDGE = '#2A3236';
const T = {
  galv: { top: '#E7ECEE', front: '#B9C4C9', side: '#8E9AA0', edge: EDGE },
  black: { top: '#8A9498', front: '#687277', side: '#4E575C', edge: '#1E2529' },
  steel: { top: '#F1F4F5', front: '#D2DBDE', side: '#B2BEC3', edge: EDGE },
};
const FLANGE: Record<string, string> = { galv: '#8F9CA2', black: '#4A5358', steel: '#A9B6BC' };
type Tone = keyof typeof T;

function Box({
  x, y, z, w, d, h, tone = 'galv' as Tone, sw = 1,
}: { x: number; y: number; z: number; w: number; d: number; h: number; tone?: Tone; sw?: number }) {
  const t = T[tone];
  const A = p(x, y, z + h), B = p(x + w, y, z + h), C = p(x + w, y + d, z + h), D = p(x, y + d, z + h);
  const E = p(x, y, z), F = p(x + w, y, z), G = p(x + w, y + d, z), H = p(x, y + d, z);
  return (
    <g stroke={t.edge} strokeWidth={sw} strokeLinejoin="round">
      <path d={poly([E, F, B, A])} fill={t.front} />
      <path d={poly([F, G, C, B])} fill={t.side} />
      <path d={poly([A, B, C, D])} fill={t.top} />
    </g>
  );
}

/** Flanged joint: a collar wrapping the duct, with bolt heads on its face. */
function Collar({ x, y, z, d, h, tone = 'galv' as Tone }: { x: number; y: number; z: number; d: number; h: number; tone?: Tone }) {
  const w = 8;
  const o = 3;
  return (
    <g>
      <Box x={x - w / 2} y={y - o} z={z - o} w={w} d={d + 2 * o} h={h + 2 * o} tone={tone} sw={1} />
      {/* flange face as a ring: four bars, bore stays open */}
      <g fill={FLANGE[tone]} stroke={T[tone].edge} strokeWidth="0.9">
        <path d={poly([p(x - w / 2, y - o, z + h), p(x - w / 2, y + d + o, z + h), p(x - w / 2, y + d + o, z + h + o), p(x - w / 2, y - o, z + h + o)])} />
        <path d={poly([p(x - w / 2, y - o, z - o), p(x - w / 2, y + d + o, z - o), p(x - w / 2, y + d + o, z), p(x - w / 2, y - o, z)])} />
        <path d={poly([p(x - w / 2, y + d, z), p(x - w / 2, y + d + o, z), p(x - w / 2, y + d + o, z + h), p(x - w / 2, y + d, z + h)])} />
        <path d={poly([p(x - w / 2, y - o, z), p(x - w / 2, y, z), p(x - w / 2, y, z + h), p(x - w / 2, y - o, z + h)])} />
      </g>
      <g fill="#5A656A" opacity="0.95">
        {[
          [z - o + 2.6, y - o + 2.6],
          [z + h + o - 2.6, y - o + 2.6],
          [z - o + 2.6, y + d + o - 2.6],
        ].map(([zz, yy], i) => {
          const pt = p(x - w / 2, yy, zz);
          return <circle key={i} cx={pt[0]} cy={pt[1]} r={1.35} />;
        })}
      </g>
    </g>
  );
}

function Grid() {
  const lines = [];
  for (let i = -5; i <= 14; i++) {
    lines.push(<line key={`a${i}`} {...seg(p(i * 24, -110, 0), p(i * 24, 110, 0))} />);
    lines.push(<line key={`b${i}`} {...seg(p(-70, i * 24, 0), p(190, i * 24, 0))} />);
  }
  return (
    <g stroke="#E2E4E2" strokeWidth="0.6">
      {lines}
    </g>
  );
}

function Shadow({ x, y, w, d }: { x: number; y: number; w: number; d: number }) {
  const a = p(x, y, 0), b = p(x + w, y + d, 0);
  return (
    <ellipse
      cx={(a[0] + b[0]) / 2}
      cy={(a[1] + b[1]) / 2 + 3}
      rx={Math.abs(b[0] - a[0]) / 2 + 10}
      ry={Math.abs(b[1] - a[1]) / 2 + 6}
      fill="#AEB6B9"
      opacity="0.22"
    />
  );
}

function Run({
  tone = 'galv' as Tone,
  L = 102,
  d = 54,
  h = 46,
  collars = [0, 51, 102],
  weld = false,
}: { tone?: Tone; L?: number; d?: number; h?: number; collars?: number[]; weld?: boolean }) {
  return (
    <>
      <Shadow x={-6} y={-8} w={L + 14} d={d + 16} />
      <g stroke={T[tone].edge} strokeWidth="1" strokeLinejoin="round">
        <path d={poly([p(0, 0, 0), p(L, 0, 0), p(L, 0, h), p(0, 0, h)])} fill={T[tone].front} />
        <path d={poly([p(L, 0, 0), p(L, d, 0), p(L, d, h), p(L, 0, h)])} fill={T[tone].side} />
        <path d={poly([p(0, 0, h), p(L, 0, h), p(L, d, h), p(0, d, h)])} fill={T[tone].top} />
      </g>
      {/* open end: you can see into the duct */}
      <path d={poly([p(0, 4, 4), p(0, d - 4, 4), p(0, d - 4, h - 4), p(0, 4, h - 4)])} fill="#6B767B" stroke={T[tone].edge} strokeWidth="1" />
      <path d={poly([p(0, 4, h - 4), p(0, d - 4, h - 4), p(0, d - 4, h), p(0, 4, h)])} fill={T[tone].side} stroke={T[tone].edge} strokeWidth="0.8" />
      <path d={poly([p(0, 4, 4), p(0, d - 4, 4), p(0, d - 4, 7), p(0, 4, 7)])} fill={T[tone].side} stroke={T[tone].edge} strokeWidth="0.8" />
      <line {...seg(p(4, d * 0.42, h), p(L - 4, d * 0.42, h))} stroke="#8F9BA0" strokeWidth="0.8" opacity="0.7" />
      {weld && (
        <path
          d={Array.from({ length: 26 })
            .map((_, i) => {
              const x = 3 + (i * (L - 6)) / 25;
              const pt = p(x, 0, h);
              return `${i === 0 ? 'M' : 'L'} ${fmt(pt)}`;
            })
            .join(' ')}
          fill="none"
          stroke="#3A4247"
          strokeWidth="1.5"
          strokeDasharray="2 3"
          opacity="0.65"
        />
      )}
      {collars.map((cx) => (
        <Collar key={cx} x={cx} y={0} z={0} d={d} h={h} tone={tone} />
      ))}
    </>
  );
}

function Tube({ L = 104, r = 30, tone = 'galv' as Tone, ribs = 3 }: { L?: number; r?: number; tone?: Tone; ribs?: number }) {
  const t = T[tone];
  const perp: Pt = [UY, UX];
  const c0 = p(0, r, r);
  const c1 = p(L, r, r);
  const ang = 60;
  const R = r;
  const Ry = r * 0.5;
  const up = (c: Pt) => [c[0] + R * perp[0], c[1] + R * perp[1]] as Pt;
  const dn = (c: Pt) => [c[0] - R * perp[0], c[1] - R * perp[1]] as Pt;
  const body = `M ${fmt(up(c0))} L ${fmt(up(c1))} A ${R} ${Ry} ${ang} 0 0 ${fmt(dn(c1))} L ${fmt(dn(c0))} A ${R} ${Ry} ${ang} 0 0 ${fmt(up(c0))} Z`;
  return (
    <>
      <Shadow x={-2} y={0} w={L + 4} d={r * 2} />
      <path d={body} fill={t.front} stroke={t.edge} strokeWidth="1" />
      <ellipse cx={c1[0]} cy={c1[1]} rx={R} ry={Ry} transform={`rotate(${-ang} ${c1[0]} ${c1[1]})`} fill={t.side} stroke={t.edge} strokeWidth="0.9" />
      <ellipse cx={c1[0]} cy={c1[1]} rx={R * 0.72} ry={Ry * 0.72} transform={`rotate(${-ang} ${c1[0]} ${c1[1]})`} fill="#8E999E" stroke={t.edge} strokeWidth="0.7" opacity="0.5" />
      {Array.from({ length: ribs }).map((_, i) => {
        const c = p(16 + (i * (L - 28)) / ribs, r, r);
        return (
          <ellipse key={i} cx={c[0]} cy={c[1]} rx={R} ry={Ry} transform={`rotate(${-ang} ${c[0]} ${c[1]})`} fill="none" stroke={t.edge} strokeWidth="0.7" opacity="0.35" />
        );
      })}
    </>
  );
}

function Taper({ tone = 'galv' as Tone }: { tone?: Tone }) {
  const t = T[tone];
  const L = 96, d1 = 46, h1 = 40, d2 = 30, h2 = 26;
  const f1 = p(0, 0, 0), f2 = p(L, 0, 0), f3 = p(L, 0, h2), f4 = p(0, 0, h1);
  const t1 = p(0, 0, h1), t2 = p(L, 0, h2), t3 = p(L, d2, h2), t4 = p(0, d1, h1);
  const s1 = p(0, d1, 0), s2 = p(L, d2, 0), s3 = p(L, d2, h2), s4 = p(0, d1, h1);
  return (
    <>
      <Shadow x={-8} y={-6} w={L + 22} d={d1 + 10} />
      <g stroke={t.edge} strokeWidth="0.9" strokeLinejoin="round">
        <path d={poly([f1, f2, f3, f4])} fill={t.front} />
        <path d={poly([t1, t2, t3, t4])} fill={t.top} />
        <path d={poly([s1, s2, s3, s4])} fill={t.side} />
        <path d={poly([f2, s2, s3, f3])} fill="#9AA5AA" />
      </g>
      <Box x={-3.5} y={-2.6} z={-2.6} w={7} d={d1 + 5.2} h={h1 + 5.2} tone={tone} sw={0.85} />
      <Box x={L - 3.5} y={-2.6} z={-2.6} w={7} d={d2 + 5.2} h={h2 + 5.2} tone={tone} sw={0.85} />
    </>
  );
}

function Damper({ tone = 'galv' as Tone }: { tone?: Tone }) {
  const t = T[tone];
  const w = 74, d = 30, h = 78, fw = 6;
  return (
    <>
      <Shadow x={-4} y={-4} w={w + 34} d={d + 10} />
      <Box x={0} y={0} z={0} w={w} d={d} h={fw} tone={tone} />
      <Box x={0} y={0} z={h - fw} w={w} d={d} h={fw} tone={tone} />
      <Box x={0} y={0} z={fw} w={fw} d={d} h={h - 2 * fw} tone={tone} />
      <Box x={w - fw} y={0} z={fw} w={fw} d={d} h={h - 2 * fw} tone={tone} />
      <path d={poly([p(fw, d, fw), p(w - fw, d, fw), p(w - fw, d, h - fw), p(fw, d, h - fw)])} fill="#7C868B" stroke={t.edge} strokeWidth="0.8" />
      {[0, 1, 2, 3].map((i) => {
        const z0 = fw + 3 + i * ((h - 2 * fw - 6) / 4);
        const z1 = z0 + (h - 2 * fw - 6) / 4 - 3;
        return (
          <path
            key={i}
            d={poly([p(fw + 1, 2, z0), p(w - fw - 1, 2, z0), p(w - fw - 1, d - 2, z1), p(fw + 1, d - 2, z1)])}
            fill="#D9E0E3"
            stroke={t.edge}
            strokeWidth="0.8"
          />
        );
      })}
      <line {...seg(p(w - fw, d / 2, h / 2), p(w + 4, d / 2, h / 2))} stroke="#4A5358" strokeWidth="2" />
      <Box x={w + 2} y={d / 2 - 9} z={h / 2 - 2} w={16} d={18} h={20} tone="galv" />
      <path d={poly([p(w + 18, d / 2 - 9, h / 2 - 2), p(w + 18, d / 2 + 9, h / 2 - 2), p(w + 18, d / 2 + 9, h / 2 + 18), p(w + 18, d / 2 - 9, h / 2 + 18)])} fill="#E36A1E" stroke="#A8430F" strokeWidth="0.9" />
      <path d={poly([p(w + 18, d / 2 - 9, h / 2 + 18), p(w + 18, d / 2 + 9, h / 2 + 18), p(w + 22, d / 2 + 9, h / 2 + 18), p(w + 22, d / 2 - 9, h / 2 + 18)])} fill="#F2802F" stroke="#A8430F" strokeWidth="0.9" />
    </>
  );
}

function Flexible({ tone = 'galv' as Tone }: { tone?: Tone }) {
  const t = T[tone];
  const d = 34, h = 32;
  return (
    <>
      <Shadow x={-6} y={-6} w={120} d={d + 12} />
      <Box x={0} y={0} z={0} w={30} d={d} h={h} tone={tone} />
      <Collar x={30} y={0} z={0} d={d} h={h} tone={tone} />
      <Collar x={86} y={0} z={0} d={d} h={h} tone={tone} />
      <Box x={86} y={0} z={0} w={30} d={d} h={h} tone={tone} />
      <path d={poly([p(33, 0, 1), p(83, 0, 1), p(83, 0, h - 1), p(33, 0, h - 1)])} fill="#CFC5AE" stroke="#7B6F56" strokeWidth="0.9" />
      <path d={poly([p(33, 0, h - 1), p(83, 0, h - 1), p(83, d, h - 1), p(33, d, h - 1)])} fill="#E2D9C4" stroke="#7B6F56" strokeWidth="0.8" />
      <path d={poly([p(33, d, 1), p(83, d, 1), p(83, d, h - 1), p(33, d, h - 1)])} fill="#B5AA91" stroke="#7B6F56" strokeWidth="0.8" />
      {[40, 47, 54, 61, 68, 75].map((x) => (
        <line key={x} {...seg(p(x, 0, 1), p(x, 0, h - 1))} stroke="#8A7E64" strokeWidth="0.6" opacity="0.75" />
      ))}
      <line {...seg(p(0, 0, 0), p(0, 0, h))} stroke={t.edge} strokeWidth="0.9" />
      <line {...seg(p(0, 0, 0), p(0, d, 0))} stroke={t.edge} strokeWidth="0.9" />
    </>
  );
}

export type ArtKind = 'rect' | 'spiral' | 'longitudinal' | 'black' | 'stainless' | 'taper' | 'vcd' | 'flexible' | 'kitchen';

export function ProductArt({ kind, className = '', stage = true }: { kind: ArtKind; className?: string; stage?: boolean }) {
  return (
    <svg viewBox="86 78 214 156" className={className} role="img" aria-hidden="true">
      {stage && <Grid />}
      {kind === 'rect' && <Run />}
      {kind === 'stainless' && <Run tone="steel" />}
      {kind === 'black' && <Run tone="black" L={96} d={48} h={40} collars={[0, 48, 96]} weld />}
      {kind === 'kitchen' && <Run tone="black" L={84} d={40} h={34} collars={[0, 42, 84]} weld />}
      {kind === 'spiral' && <Tube ribs={3} />}
      {kind === 'longitudinal' && <Tube tone="steel" ribs={1} L={96} r={27} />}
      {kind === 'taper' && <Taper />}
      {kind === 'vcd' && <Damper />}
      {kind === 'flexible' && <Flexible />}
    </svg>
  );
}
