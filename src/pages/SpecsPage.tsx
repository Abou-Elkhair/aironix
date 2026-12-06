import { PRODUCT, SPECS } from '../content.js';
import { Link, Reveal, SpecTable, T, type Lang } from '../components/ui';
import { ProductArt, type ArtKind } from '../components/ProductArt';

const ART: Record<string, ArtKind> = {
  'rectangular-gi': 'rect',
  'rectangular-low': 'rect',
  round: 'spiral',
  'black-steel': 'black',
  welded: 'kitchen',
  vcd: 'vcd',
  flexible: 'flexible',
};

export function SpecsPage({ lang }: { lang: Lang }) {
  const ar = lang === 'ar';
  const s = SPECS;

  return (
    <>
      <section className="border-b border-line">
        <div className="container-x py-16 md:py-24">
          <nav className="t-cap mb-8 text-[13px]">
            <Link href="/" className="link-line">
              {ar ? 'الرئيسية' : 'Home'}
            </Link>
            <span className="mx-2 text-line">/</span>
            <span>{T(s.kicker, lang)}</span>
          </nav>
          <p className="t-kicker">{T(s.kicker, lang)}</p>
          <h1 className="t-display mt-4 max-w-[24ch]">{T(s.title, lang)}</h1>
          <p className="t-body mt-6 max-w-[58ch] text-muted">{T(s.intro, lang)}</p>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6">
            {s.blocks.map((b: any) => (
              <li key={b.id}>
                <a href={`#${b.id}`} className="link-line text-[14px]">
                  {T(b.title, lang)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {s.blocks.map((b: any) => (
        <section key={b.id} id={b.id} className="section-tight border-b border-line">
          <div className="container-x">
            <Reveal>
              <div className="grid gap-4 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-8">
                <ProductArt kind={ART[b.id] || 'rect'} className="h-20 w-32 shrink-0" />
                <h2 className="t-h2 max-w-[34ch] text-[24px] md:text-[28px]">{T(b.title, lang)}</h2>
                <p className="t-cap text-[13px]">{T(b.source, lang)}</p>
              </div>
            </Reveal>

            {b.kind === 'table' && (
              <SpecTable
                columns={b.columns.map((c: any) => T(c, lang))}
                rows={ar ? b.rows : b.rowsEn}
                note={T(b.note, lang)}
              />
            )}

            {b.kind === 'list' && (
              <dl className="mt-8 grid gap-x-10 gap-y-5 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-3">
                {(ar ? b.items : b.itemsEn).map((row: string[], i: number) => (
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

      <section id="standards" className="section-tight border-b border-line bg-paper">
        <div className="container-x">
          <h2 className="t-h2 text-[24px] md:text-[28px]">{T(s.standards.title, lang)}</h2>
          <ul className="mt-8 grid gap-x-10 gap-y-3 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-3">
            {s.standards.list.map((std: string) => (
              <li key={std} className="tnum text-[15px] text-ink" dir="ltr">
                {std}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight">
        <div className="container-x flex flex-wrap items-center gap-4">
          <Link href="/#rfq" className="btn btn-primary">
            {T(s.request, lang)}
          </Link>
          <Link href="/products/rectangular-duct" className="link-line text-[15px]">
            {T(PRODUCT.title, lang)}
          </Link>
        </div>
      </section>
    </>
  );
}
