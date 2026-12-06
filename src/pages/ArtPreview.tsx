import { ProductArt, type ArtKind } from '../components/ProductArt';
const kinds: ArtKind[] = ['rect', 'spiral', 'longitudinal', 'black', 'stainless', 'taper', 'vcd', 'flexible', 'kitchen'];
export function ArtPreview() {
  return (
    <div className="bg-white p-4">
      <div className="grid grid-cols-3 gap-4">
        {kinds.map((k) => (
          <div key={k} className="border border-line p-2">
            <ProductArt kind={k} className="w-full" />
            <p className="t-cap text-center">{k}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
