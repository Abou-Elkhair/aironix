import { lazy, Suspense, useEffect, useState } from 'react';
import { HOME, SPECS, CONTACT } from '../content.js';
import { COZY } from '../site/cozy.js';
import { FAMILIES, type Family } from '../site/products';
import { ProductArt } from '../components/ProductArt';
import { Link, Reveal, SpecTable, T, type Lang } from '../components/ui';

const Duct3D = lazy(() => import('../components/Duct3D'));

export function FamilyPage({ family, lang }: { family: Family; lang: Lang }) {
  const ar = lang === 'ar';
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  const blocks = SPECS.blocks.filter((b: any) => family.blocks.includes(b.id));
  const others = FAMILIES.filter((f) => f.slug !== family.slug).slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[320px]"
          style={{ background: 'radial-gradient(55% 100% at 60% 0%, #DCEDE8 0%, rgba(245,245,243,0) 72%)' }}
        />
        <div className="container-x relative grid gap-10 pb-10 pt-10 md:pb-14 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14">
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
            <h1 className="t-display mt-4 max-w-[22ch]">{T(family.name, lang)}</h1>
            <p className="t-body mt-5 max-w-[52ch] text-muted">{T(family.intro, lang)}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/#rfq" className="btn btn-primary">
                {ar ? 'اطلب عرض لهذا النوع' : 'Request a quote for this type'}
              </Link>
              <Link href="/specifications" className="btn btn-ghost">
                {ar ? 'كل الجداول الفنية' : 'All technical tables'}
              </Link>
            </div>
          </div>
          <div className="card-soft overflow-hidden p-3 md:p-4">
            <div
              className="relative overflow-hidden rounded-2xl"
              style={{ background: 'radial-gradient(70% 80% at 50% 40%, #E9F0EC 0%, rgba(245,245,243,0) 75%)' }}
            >
              <ProductArt kind={family.art} className="aspect-[3/2] w-full" />
            </div>
            <p className="t-cap px-2 pb-1 pt-3 text-[12px]">{T(family.page, lang)}</p>
          </div>
        </div>
      </section>

      {family.slug === 'rectangular-duct' && wide && (
        <section className="pb-10">
          <div className="container-x">
            <div className="card-soft overflow-hidden p-3 md:p-4">
              <Suspense fallback={<ProductArt kind="rect" className="aspect-[3/2] w-full" />}>
                <Duct3D lang={lang} />
              </Suspense>
              <p className="t-cap px-2 pb-1 pt-3 text-[12px]">
                {ar ? 'نموذج تفاعلي للقطاع المستطيل — اسحب للدوران' : 'Interactive model of the rectangular section — drag to orbit'}
              </p>
            </div>
          </div>
        </section>
      )}

      <section className="pb-10">
        <div className="container-x">
          <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {family.facts.map((f, i) => (
              <div key={i} className="card-soft p-4">
                <dt className="t-cap text-[12px]">{T(f.k, lang)}</dt>
                <dd className="mt-1 text-[14px] leading-6 text-ink">{T(f.v, lang)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {blocks.map((b: any) => (
        <section key={b.id} className="pb-12">
          <div className="container-x">
            <div className="card-soft p-5 md:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="t-h2 text-[22px] md:text-[26px]">{T(b.title, lang)}</h2>
                <p className="t-cap text-[12px]">{T(b.source, lang)}</p>
              </div>
              {b.kind === 'table' && (
                <SpecTable
                  columns={b.columns.map((c: any) => T(c, lang))}
                  rows={ar ? b.rows : b.rowsEn}
                  note={T(b.note, lang)}
                />
              )}
              {b.kind === 'list' && (
                <dl className="mt-6 grid gap-x-8 gap-y-4 border-t border-line pt-5 sm:grid-cols-2 lg:grid-cols-3">
                  {(ar ? b.items : b.itemsEn).map((row: string[], i: number) => (
                    <div key={i}>
                      <dt className="t-cap text-[12px]">{row[0]}</dt>
                      <dd className="mt-1 text-[14px] leading-6 text-ink">{row[1]}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </section>
      ))}

      {family.uses && (
        <section className="pb-12">
          <div className="container-x">
            <div className="rounded-[24px] bg-paper p-6 md:p-8">
              <p className="t-kicker">{ar ? 'بيتطلب في' : 'Specified for'}</p>
              <p className="mt-2 text-[17px] leading-8 text-ink">{T(family.uses, lang)}</p>
            </div>
          </div>
        </section>
      )}

      <section className="pb-16">
        <div className="container-x">
          <Reveal>
            <p className="t-kicker">{ar ? 'عائلات تانية' : 'Other families'}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
              {others.map((f) => (
                <Link key={f.slug} href={`/products/${f.slug}`} className="card-soft card-soft-hover flex h-full flex-col p-3">
                  <ProductArt kind={f.art} className="h-28 w-full rounded-xl md:h-32" />
                  <p className="mt-2 px-1 pb-1 text-[14px] font-semibold leading-6 text-ink">{T(f.name, lang)}</p>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-x">
          <div className="card-soft flex flex-wrap items-center justify-between gap-4 p-6 md:p-8">
            <div>
              <h2 className="t-h3">{T(COZY.closing.title, lang)}</h2>
              <p className="t-cap mt-2">{T(COZY.closing.sub, lang)}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/#rfq" className="btn btn-primary">
                {T(HOME.hero.cta1, lang)}
              </Link>
              <a href={CONTACT.phoneHref} className="btn btn-ghost tnum" dir="ltr">
                {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
