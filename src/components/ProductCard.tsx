import { CONTACT } from '../content.js';
import { ProductArt } from './ProductArt';
import { Link, T, type Lang } from './ui';
import type { Family } from '../site/products';

const CHIP: Record<string, { ar: string; en: string }> = {
  'rectangular-duct': { ar: 'دكتات هواء', en: 'HVAC duct' },
  'spiral-duct': { ar: 'دكتات هواء', en: 'HVAC duct' },
  'longitudinal-round': { ar: 'دكتات هواء', en: 'HVAC duct' },
  'black-steel-welded': { ar: 'حريق ودخان', en: 'Fire and smoke' },
  'kitchen-duct': { ar: 'مطابخ', en: 'Kitchen extract' },
  'stainless-duct': { ar: 'ستانلس', en: 'Stainless' },
  fittings: { ar: 'وصلات', en: 'Fittings' },
  'volume-control-damper': { ar: 'دامبرز', en: 'Dampers' },
};

export function ProductCard({ family, lang }: { family: Family; lang: Lang }) {
  const ar = lang === 'ar';
  const href = `/products/${family.slug}`;
  const waText = ar
    ? `عايز عرض سعر: ${family.name.ar}. المقاسات: `
    : `Quote request: ${family.name.en}. Sizes: `;
  const wa = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(waText)}`;
  const chip = CHIP[family.slug] || { ar: 'منتجات', en: 'Products' };

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[20px] bg-white ring-1 ring-line transition-shadow duration-300 hover:shadow-[0_18px_40px_-30px_rgba(12,59,58,.55)]">
      <div className="relative bg-paper p-3">
        <ProductArt kind={family.art} className="aspect-[4/3] w-full" />
        <span className="pill absolute bottom-3 end-3 bg-white/95 text-[11px] font-medium text-ink shadow-sm">
          {T(chip, lang)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="tnum text-[11px] font-semibold uppercase tracking-wide text-muted">{T(family.kicker, lang)}</p>
        <h3 className="mt-1 min-h-[56px] text-[16px] font-semibold leading-7 text-ink">
          <Link href={href}>{T(family.name, lang)}</Link>
        </h3>
        <dl className="mt-3 border-t border-line">
          {family.facts.slice(0, 3).map((f, i) => (
            <div key={i} className="flex items-baseline justify-between gap-3 border-b border-line py-2">
              <dt className="shrink-0 text-[12px] text-muted">{T(f.k, lang)}</dt>
              <dd className="text-end text-[12px] font-medium leading-5 text-ink">{T(f.v, lang)}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
          <Link href={href} className="group inline-flex items-center gap-1 text-[13px] font-medium text-ink hover:text-brand">
            {ar ? 'المواصفات الفنية' : 'Technical specs'}
            <span aria-hidden className="transition-transform duration-200 group-hover:-translate-x-0.5">{ar ? '←' : '→'}</span>
          </Link>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm bg-ink text-white hover:bg-brand"
          >
            <span aria-hidden className="text-[15px] leading-none">+</span>
            {ar ? 'أطلب عرض' : 'Request a quote'}
          </a>
        </div>
      </div>
    </article>
  );
}
