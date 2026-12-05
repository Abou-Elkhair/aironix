import { useState } from 'react';
import type { Language } from './Header';

interface ProductVisualProps {
  productId: string;
  code: string;
  photo: string | null;
  isCutout?: boolean;
  photoSlot: string;
  altText: string;
  slotLabel: string;
  lang: Language;
}

function ProductSchematicSvg({ productId }: { productId: string }) {
  switch (productId) {
    case 'galvanized-rectangular':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <g stroke="#0E777F" strokeWidth="1.6" fill="none" strokeLinejoin="round">
            <polygon points="35,62 135,24 205,52 105,90" fill="#DAEEF3" fillOpacity="0.7" />
            <polygon points="35,62 105,90 105,134 35,106" fill="#BCE0E8" fillOpacity="0.65" />
            <polygon points="105,90 205,52 205,96 105,134" fill="#F4FAFB" />
            <polygon points="29,58 110,91 110,139 29,106" stroke="#F0583C" strokeWidth="1.9" />
          </g>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <rect x="44" y="34" width="152" height="92" rx="4" fill="#F4FAFB" stroke="#0E777F" strokeWidth="1.6" />
        </svg>
      );
  }
}

export function ProductVisual({
  productId,
  code,
  photo,
  isCutout = false,
  photoSlot,
  altText,
  slotLabel,
}: ProductVisualProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const showPhoto = Boolean(photo) && !imageFailed;

  return (
    <div
      className={`relative aspect-[4/3] w-full border-b border-[#0E777F]/18 overflow-hidden group ${
        isCutout ? 'blueprint-grid' : 'bg-[#042327]'
      }`}
    >
      {showPhoto ? (
        <img
          src={photo as string}
          alt={altText}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
            isCutout ? 'object-contain p-4' : 'object-cover'
          }`}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col justify-between p-4"
          role="img"
          aria-label={altText}
        >
          <div className="flex items-center justify-between gap-2 text-xs text-[#2E3D40]">
            <span className="font-mono font-semibold text-[#0A5C63]">{code}</span>
            <span className="text-[11px] text-[#31849B] font-medium">{slotLabel}</span>
          </div>

          <div className="flex-1 min-h-0 py-1">
            <ProductSchematicSvg productId={productId} />
          </div>

          <div
            dir="ltr"
            className="text-[11px] font-mono text-[#2E3D40] truncate text-left"
            title={photoSlot}
          >
            {photoSlot}
          </div>
        </div>
      )}
    </div>
  );
}
