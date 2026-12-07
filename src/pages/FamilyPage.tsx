import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { HOME, SPECS, CONTACT } from '../content.js';
import { COZY } from '../site/cozy.js';
import { FAMILIES, type Family } from '../site/products';
import { ProductArt } from '../components/ProductArt';
import { Link, Reveal, SpecTable, T, type Lang } from '../components/ui';

const Duct3D = lazy(() => import('../components/Duct3D'));

export function FamilyPage({ family, lang }: { family: Family; lang: Lang }) {
  const ar = lang === 'ar';
  const viewer = useRef<HTMLDivElement>(null);
  const [interactive, setInteractive] = useState(false);
  useEffect(() => {
    const host = viewer.current;
    if (!host) return;
    const display = matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    const connection = (navigator as Navigator & {
      connection?: EventTarget & { saveData?: boolean; effectiveType?: string }
    }).connection;
    let nearby = false;
    const update = () => setInteractive(nearby && display.matches && !connection?.saveData &&
      !/2g/.test(connection?.effectiveType ?? ''));
    const observer = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      update();
    }, { rootMargin: '180px' });
    observer.observe(host);
    display.addEventListener('change', update);
    connection?.addEventListener('change', update);
    return () => {
      observer.disconnect();
      display.removeEventListener('change', update);
      connection?.removeEventListener('change', update);
    };
  }, [family.slug]);
  const blocks = SPECS.blocks.filter((b: any) => family.blocks.includes(b.id));
  const others = FAMILIES.filter((f) => f.slug !== family.slug).slice(0, 4);

  return (
    <>
      {/* Head */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[320px]"
          style={{ background: 'radial-gradient(55% 100% at 60% 0%, #DCEDE8 0%, rgba(245,245,243,0) 72%)' }}
        />
        <div className="container-x relative grid gap-10 pb-10 pt-8 md:pb-14 md:pt-12 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14">
          <div>
            <nav className="t-cap mb-5 flex items-center gap-2 text-[13px]">
              <Link href="/" className="link-line">
                {ar ? 'الرئيسية' : 'Home'}
              </Link>
              <span className="text-line">/</span>
              <Link href="/#products" className="link-line">
                {ar ? 'المنتجات' : 'Products'}
              </Link>
            </nav>
            <p className="pill bg-brand-soft text-brand-dark">{T(family.kicker, lang)}</p>
            <h1 className="t-display mt-4 max-w-[20ch]">{T(family.name, lang)}</h1>
            <p className="t-body mt-5 max-w-[48ch] text-muted">{T(family.intro, lang)}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/#rfq" className="btn btn-primary">
                {ar ? 'اطلب عرض سعر' : 'Request a quote'}
              </Link>
              <Link href="/specifications" className="link-underline text-[15px] font-medium text-ink">
                {ar ? 'كل الجداول الفنية' : 'All technical tables'}
              </Link>
            </div>
          </div>
          <div>
            <div
              className="relative overflow-hidden rounded-[24px]"
              style={{ background: 'radial-gradient(70% 80% at 50% 40%, #E9F0EC 0%, rgba(245,245,243,0) 75%)' }}
            >
              <ProductArt kind={family.art} className="aspect-[3/2] w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Facts — plain strip, no cards */}
      <section className="border-y border-line bg-white">
        <div className="container-x grid grid-cols-2 gap-x-6 gap-y-7 py-8 md:grid-cols-4 md:py-10">
          {family.facts.map((f, i) => (
            <div key={i} className="border-t border-line pt-3">
              <dt className="t-cap text-[12px]">{T(f.k, lang)}</dt>
              <dd className="mt-1 text-[15px] font-medium leading-7 text-ink">{T(f.v, lang)}</dd>
            </div>
          ))}
        </div>
      </section>

      {family.slug === 'rectangular-duct' && (
        <section className="pt-10 md:pt-14">
          <div className="container-x">
            <div ref={viewer} className="overflow-hidden rounded-[24px] bg-paper">
              <Suspense fallback={<ProductArt kind="rect" className="aspect-[3/2] w-full" />}>
                {interactive ? <Duct3D key={lang} lang={lang} /> : <ProductArt kind="rect" className="aspect-[3/2] w-full" />}
              </Suspense>
            </div>
          </div>
        </section>
      )}

      {/* Spec tables — one white band, hairline between blocks */}
      {blocks.length > 0 && (
        <section className="mt-10 bg-white py-12 md:mt-14 md:py-16">
          <div className="container-x space-y-12 md:space-y-16">
            {family.tableLead && (
              <p className="max-w-[62ch] text-[15px] leading-8 text-muted">{T(family.tableLead, lang)}</p>
            )}
            {blocks.map((b: any) => (
              <div key={b.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-line pb-4">
                  <h2 className="t-h2 max-w-[30ch]">{T(b.title, lang)}</h2>
                </div>
                {b.kind === 'table' && (
                  <SpecTable
                    columns={b.columns.map((c: any) => T(c, lang))}
                    rows={ar ? b.rows : b.rowsEn}
                    note={T(b.note, lang)}
                  />
                )}
                {b.kind === 'list' && (
                  <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                    {(ar ? b.items : b.itemsEn).map((row: string[], i: number) => (
                      <div key={i}>
                        <dt className="t-cap text-[12px]">{row[0]}</dt>
                        <dd className="mt-1 text-[15px] leading-7 text-ink">{row[1]}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {family.uses && (
        <section className="py-10 md:py-14">
          <div className="container-x">
            <div className="grid gap-3 md:grid-cols-[200px_1fr] md:gap-10">
              <p className="t-kicker pt-1">{ar ? 'بيتطلب في' : 'Specified for'}</p>
              <p className="t-h3 max-w-[46ch] font-medium">{T(family.uses, lang)}</p>
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-line py-12 md:py-16">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="t-h2">{ar ? 'عائلات تانية' : 'Other families'}</h2>
              <Link href="/#products" className="link-underline text-[14px] font-medium">
                {ar ? 'كل العائلات' : 'All eight'}
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
              {others.map((f) => (
                <Link key={f.slug} href={`/products/${f.slug}`} className="group block">
                  <div className="overflow-hidden rounded-2xl bg-paper transition-transform duration-300 group-hover:-translate-y-1">
                    <ProductArt kind={f.art} className="aspect-[4/3] w-full" />
                  </div>
                  <p className="mt-3 text-[15px] font-semibold leading-7 text-ink group-hover:text-brand">
                    {T(f.name, lang)}
                  </p>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-deep py-12 text-white md:py-16">
        <div className="container-x flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="t-h2 max-w-[24ch] text-white">{T(COZY.closing.title, lang)}</h2>
            <p className="mt-3 max-w-[46ch] text-[14px] leading-7 text-white/70">{T(family.closing ?? COZY.closing.sub, lang)}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/#rfq" className="btn btn-primary bg-accent hover:bg-accent/90">
              {T(HOME.hero.cta1, lang)}
            </Link>
            <a href={CONTACT.phoneHref} className="tnum text-[15px] text-white/80 hover:text-white" dir="ltr">
              {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
