import { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import { PRODUCTS } from '../data.js';
import type { Language } from './Header';
import { ProductVisual } from './ProductVisual';

interface ProductsSectionProps {
  lang: Language;
  copy: {
    kicker: string;
    title: string;
    subtitle: string;
    cta: string;
    calcCta: string;
    photoSlotLabel: string;
    categories: Array<{ id: string; label: string }>;
  };
  onRequestQuoteForProduct: (productId: string) => void;
}

export function ProductsSection({
  lang,
  copy,
  onRequestQuoteForProduct,
}: ProductsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const countForCategory = (catId: string) =>
    catId === 'all'
      ? PRODUCTS.length
      : PRODUCTS.filter((p) => p.category === catId).length;

  return (
    <section
      id="products"
      className="scroll-mt-16 py-14 md:py-24 bg-[#F8FBFC] border-b border-[#0E777F]/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#C4371F] mb-2">{copy.kicker}</p>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#063A3F] mb-3"
              style={{ textWrap: 'balance' }}
            >
              {copy.title}
            </h2>
            <p className="text-[#2E3D40] text-base leading-relaxed">{copy.subtitle}</p>
          </div>

          {/* Interactive Product Category Tabs */}
          <div
            role="group"
            aria-label={lang === 'ar' ? 'تصنيف خطوط الإنتاج' : 'Filter product lines'}
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#E3EFF2] border border-[#0E777F]/18 rounded-xl self-start"
          >
            {copy.categories.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={selected}
                  className={`min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5C63] ${
                    selected
                      ? 'bg-[#063A3F] text-white shadow-xs'
                      : 'text-[#2E3D40] hover:text-[#063A3F] hover:bg-white/75'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      selected ? 'text-[#FFB4A6]' : 'text-[#0E777F]'
                    }`}
                  >
                    ({countForCategory(cat.id)})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="products-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProducts.map((product) => {
            const globalIndex = PRODUCTS.findIndex((p) => p.id === product.id);
            return (
              <article
                key={product.id}
                className="bg-white border border-[#0E777F]/20 rounded-xl overflow-hidden flex flex-col justify-between shadow-xs hover:border-[#0E777F]/55 hover:shadow-md transition-all"
              >
                <div>
                  <ProductVisual
                    productId={product.id}
                    code={product.code}
                    photo={product.photo}
                    isCutout={Boolean(product.isCutout)}
                    photoSlot={product.photoSlot}
                    altText={product.name[lang]}
                    slotLabel={copy.photoSlotLabel}
                    lang={lang}
                  />

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-xs text-[#2E3D40] mb-2 tabular-nums">
                      <span className="font-semibold">
                        {String(globalIndex + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[#0E777F] font-bold">{product.code}</span>
                    </div>

                    <h3 className="text-lg font-bold text-[#063A3F] leading-snug mb-2">
                      {product.name[lang]}
                    </h3>

                    <p className="text-sm text-[#2E3D40] leading-relaxed mb-4">
                      {product.shortDesc[lang]}
                    </p>

                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#2E3D40] border-t border-[#0E777F]/12 pt-3">
                      {product.specs[lang].map((spec, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2">
                          <span className="text-[#DC4429] font-bold shrink-0" aria-hidden="true">
                            —
                          </span>
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onRequestQuoteForProduct(product.id)}
                    className="flex-1 min-w-[130px] min-h-[44px] px-3.5 py-2 text-sm font-bold text-white bg-[#DC4429] hover:bg-[#BF351D] rounded-lg transition-colors cursor-pointer text-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5C63]"
                  >
                    {product.calculable ? copy.cta : `${copy.cta} — ${product.code}`}
                  </button>

                  {product.calculable && (
                    <a
                      href="#calculator"
                      className="min-h-[44px] px-3.5 py-2 inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-[#063A3F] bg-[#E8F1F3] hover:bg-[#D5E6EA] border border-[#0E777F]/25 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5C63]"
                    >
                      <Calculator className="w-4 h-4 text-[#0E777F] shrink-0" aria-hidden="true" />
                      <span>{copy.calcCta}</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
