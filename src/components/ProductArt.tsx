/**
 * Product stills, rendered from the same three.js model, light rig and camera
 * as the interactive viewer on the product page (see src/three/parts.ts).
 */
export type ArtKind = 'rect' | 'spiral' | 'longitudinal' | 'black' | 'stainless' | 'taper' | 'vcd' | 'flexible' | 'kitchen';

export function ProductArt({ kind, className = '' }: { kind: ArtKind; className?: string; stage?: boolean }) {
  return (
    <img
      src={`/art/${kind}.webp`}
      alt=""
      aria-hidden="true"
      loading="eager"
      decoding="async"
      className={`${className} object-contain`}
      style={{ background: 'transparent' }}
    />
  );
}
