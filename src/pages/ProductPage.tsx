import { lazy, Suspense, useEffect, useState } from 'react';
import { HOME, PRODUCT } from '../content.js';
import { DuctSection } from '../components/Drawings';
import { ProductArt } from '../components/ProductArt';

const Duct3D = lazy(() => import('../components/Duct3D'));
import { Link, Reveal, SpecTable, T, type Lang } from '../components/ui';

export function ProductPage({ lang }: { lang: Lang }) {
  const ar = lang === 'ar';
  const p = PRODUCT;
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  return (
    <>
      <section className="border-b border-line">
        <div className="container-x py-10 md:py-16">
          <nav className="t-cap mb-8 text-[13px]">
            <Link href="/" className="link-line">
              {ar ? 'الرئيسية' : 'Home'}
            </Link>
            <span className="mx-2 text-line">/</span>
            <span>{T(p.kicker, lang)}</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-16">
            <div>
              <p className="t-kicker">{T(p.kicker, lang)}</p>
              <h1 className="t-display mt-4 max-w-[22ch]">{T(p.title, lang)}</h1>
              <p className="t-body mt-6 max-w-[52ch] text-muted">{T(p.intro, lang)}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/#rfq" className="btn btn-primary">
                  {T(p.rfq, lang)}
                </Link>
                <Link href="/specifications" className="btn btn-ghost">
                  {T(HOME.specs.cta, lang)}
                </Link>
              </div>
            </div>
            <div className="rounded border border-line bg-[#FAF7F0] p-2">
              {wide ? (
                <Suspense fallback={<ProductArt kind="rect" className="w-full" />}>
                  <Duct3D lang={lang} />
                </Suspense>
              ) : (
                <ProductArt kind="rect" className="w-full" />
              )}
            </div>
          </div>

          <dl className="mt-12 grid gap-x-10 gap-y-6 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {p.facts.map((f: any, i: number) => (
              <div key={i}>
                <dt className="t-cap text-[13px]">{T(f.k, lang)}</dt>
                <dd className="mt-1 text-[15px] leading-7 text-ink">{T(f.v, lang)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {p.sections.map((s: any) => (
        <section key={s.id} id={s.id} className="section-tight border-b border-line">
          <div className="container-x">
            <Reveal>
              <div className="grid gap-6 md:grid-cols-[1fr_1.2fr] md:gap-16">
                <h2 className="t-h2 max-w-[24ch] text-[24px] md:text-[28px]">{T(s.title, lang)}</h2>
                <p className="t-body text-muted">{T(s.body, lang)}</p>
              </div>
            </Reveal>

            {s.id === 'schedule' && (
              <div className="mt-8 rounded border border-line bg-paper p-6">
                <DuctSection />
              </div>
            )}

            {s.kind === 'table' && (
              <SpecTable
                columns={HOME.specs.columns.map((c: any) => T(c, lang))}
                rows={ar ? HOME.specs.rows : HOME.specs.rowsEn}
                note={T(HOME.specs.note, lang)}
              />
            )}

            {s.kind === 'list' && (
              <dl className="mt-8 grid gap-x-10 gap-y-5 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-3">
                {(ar ? s.items : s.itemsEn).map((row: string[], i: number) => (
                  <div key={i}>
                    <dt className="t-cap text-[13px]">{row[0]}</dt>
                    <dd className="mt-1 text-[15px] leading-7 text-ink">{row[1]}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>
      ))}

      <section className="section-tight">
        <div className="container-x flex flex-wrap items-center gap-4">
          <Link href="/#rfq" className="btn btn-primary">
            {T(p.rfq, lang)}
          </Link>
          <Link href="/#products" className="link-line text-[15px]">
            {T(p.back, lang)}
          </Link>
        </div>
      </section>
    </>
  );
}
