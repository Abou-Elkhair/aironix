const INK = '#0B1F24';
const DIM = '#0E777F';
const LABEL = 'Inter, sans-serif';

export function DuctElevation() {
  return (
    <svg
      viewBox="0 0 720 440"
      className="h-auto w-full"
      direction="ltr"
      role="img"
      aria-label="Dimensioned elevation of a rectangular duct: 1150 mm length, 36 mm flange, Pittsburgh seam and TDF joint"
    >
      <g stroke={INK} strokeWidth="1.3" fill="none" strokeLinejoin="round">
        <rect x="72" y="160" width="576" height="150" />
        <line x1="352" y1="150" x2="352" y2="320" />
        <line x1="368" y1="150" x2="368" y2="320" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i} fill={INK} stroke="none">
            <circle cx="352" cy={174 + i * 25} r="1.7" />
            <circle cx="368" cy={174 + i * 25} r="1.7" />
          </g>
        ))}
        <line x1="120" y1="235" x2="330" y2="235" strokeDasharray="2 7" strokeOpacity="0.5" />
        <line x1="392" y1="235" x2="600" y2="235" strokeDasharray="2 7" strokeOpacity="0.5" />
      </g>

      <line x1="36" y1="235" x2="690" y2="235" stroke={INK} strokeOpacity="0.28" strokeWidth="1" strokeDasharray="18 4 3 4" />

      <g stroke={DIM} strokeWidth="1">
        <line x1="72" y1="112" x2="648" y2="112" />
        <line x1="72" y1="104" x2="72" y2="120" />
        <line x1="648" y1="104" x2="648" y2="120" />
        <line x1="46" y1="160" x2="46" y2="310" />
        <line x1="38" y1="160" x2="54" y2="160" />
        <line x1="38" y1="310" x2="54" y2="310" />
        <line x1="352" y1="320" x2="352" y2="352" />
        <line x1="368" y1="320" x2="368" y2="352" />
        <line x1="352" y1="352" x2="368" y2="352" />
      </g>

      <g fontFamily={LABEL} fill={DIM} className="tnum">
        <text x="360" y="100" textAnchor="middle" fontSize="13">1150 mm</text>
        <text x="38" y="240" textAnchor="end" fontSize="13">H</text>
        <text x="380" y="356" fontSize="12">36 mm</text>
      </g>

      <g fontFamily={LABEL} fontSize="12" fill={INK} fillOpacity="0.72">
        <text x="72" y="400">Pittsburgh seam</text>
        <text x="330" y="400">TDF / roll-on joint</text>
        <text x="648" y="400" textAnchor="end">SMACNA &gt; 500 Pa</text>
      </g>
    </svg>
  );
}

export function DuctSection() {
  return (
    <svg
      viewBox="0 0 520 380"
      className="h-auto w-full"
      direction="ltr"
      role="img"
      aria-label="Section through a rectangular duct with 40 by 40 by 4 mm angle reinforcement and 0.7 to 1.2 mm gauge"
    >
      <g stroke={INK} strokeWidth="1.3" fill="none">
        <rect x="120" y="96" width="280" height="190" />
        <rect x="130" y="106" width="260" height="170" strokeDasharray="5 5" strokeOpacity="0.55" />
        {[
          [130, 106, 1, 1],
          [390, 106, -1, 1],
          [130, 276, 1, -1],
          [390, 276, -1, -1],
        ].map(([x, y, dx, dy], i) => (
          <path key={i} d={`M${x} ${y + 20 * dy} L${x} ${y} L${x + 20 * dx} ${y}`} stroke={DIM} strokeWidth="1.4" />
        ))}
      </g>

      <g stroke={DIM} strokeWidth="1">
        <line x1="120" y1="60" x2="400" y2="60" />
        <line x1="120" y1="52" x2="120" y2="68" />
        <line x1="400" y1="52" x2="400" y2="68" />
        <line x1="78" y1="96" x2="78" y2="286" />
        <line x1="70" y1="96" x2="86" y2="96" />
        <line x1="70" y1="286" x2="86" y2="286" />
      </g>
      <g fontFamily={LABEL} fill={DIM}>
        <text x="260" y="48" textAnchor="middle" fontSize="13">a</text>
        <text x="70" y="196" textAnchor="end" fontSize="13">b</text>
      </g>

      <g fontFamily={LABEL} fontSize="12" fill={INK} fillOpacity="0.72">
        <text x="120" y="320">40 x 40 x 4 mm angle</text>
        <text x="120" y="340">gauge 0.7 - 1.2 mm</text>
      </g>
    </svg>
  );
}

export function ProductGlyph({ kind }: { kind: string }) {
  const s = { stroke: INK, strokeWidth: 1.4, fill: 'none' as const };
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
      {kind === 'rect' && (
        <g {...s}>
          <rect x="7" y="14" width="34" height="20" />
          <line x1="22" y1="12" x2="22" y2="36" />
          <line x1="25" y1="12" x2="25" y2="36" />
        </g>
      )}
      {kind === 'spiral' && (
        <g {...s}>
          <circle cx="24" cy="24" r="15" />
          <path d="M24 24 m-11 0 a11 11 0 1 1 22 0 a7 7 0 1 1 -14 0 a3 3 0 1 1 6 0" />
        </g>
      )}
      {kind === 'round' && (
        <g {...s}>
          <circle cx="24" cy="24" r="15" />
          <line x1="9" y1="24" x2="39" y2="24" />
        </g>
      )}
      {kind === 'weld' && (
        <g {...s}>
          <rect x="7" y="14" width="34" height="20" />
          <path d="M7 34 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4" stroke={DIM} />
        </g>
      )}
      {kind === 'steel' && (
        <g {...s}>
          <circle cx="24" cy="24" r="15" />
          <circle cx="24" cy="24" r="11" strokeDasharray="3 3" stroke={DIM} />
        </g>
      )}
    </svg>
  );
}
