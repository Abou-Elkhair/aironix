import { CONTACT, SPECS } from '../content.js';
import { COZY } from '../site/cozy.js';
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
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[300px]"
          style={{ background: 'radial-gradient(55% 100% at 60% 0%, #DCEDE8 0%, rgba(245,245,243,0) 72%)' }}
        />
        <div className="container-x relative pb-10 pt-8 md:pb-14 md:pt-12">
          <nav className="t-cap mb-5 flex items-center gap-2 text-[13px]">
            <Link href="/" className="link-line">{ar ? 'الرئيسية' : 'Home'}</Link>
            <span className="text-line">/</span>
            <span>{T(s.kicker, lang)}</span>
          </nav>
          <h1 className="t-display max-w-[20ch]">{T(s.title, lang)}</h1>
          <p className="t-body mt-5 max-w-[54ch] text-muted">{T(s.intro, lang)}</p>

          <ul className="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
            {s.blocks.map((b: any) => (
              <li key={b.id}>
                <a href={`#${b.id}`} className="pill border border-line bg-white text-[12px] text-ink hover:border-brand hover:text-brand">
                  {T(b.title, lang)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container-x space-y-12 md:space-y-16">
          {s.blocks.map((b: any) => (
            <div key={b.id} id={b.id}>
              <Reveal>
                <div className="flex items-start gap-4 border-b border-line pb-4">
                  <ProductArt kind={ART[b.id] || 'rect'} className="hidden h-16 w-24 shrink-0 sm:block" />
                  <div>
                    <h2 className="t-h2 max-w-[32ch]">{T(b.title, lang)}</h2>
                    <p className="t-cap tnum mt-1 text-[12px]">{T(b.source, lang)}</p>
                  </div>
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

      <section id="standards" className="py-12 md:py-16">
        <div className="container-x">
          <h2 className="t-h2">{T(s.standards.title, lang)}</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {s.standards.list.map((std: string) => (
              <li key={std} className="tnum rounded-full border border-line bg-white px-4 py-2 text-[13px] font-medium text-ink" dir="ltr">
                {std}
              </li>
            ))}
          </ul>
          <p className="t-cap mt-5 max-w-[62ch] text-[13px]">
            {ar
              ? 'المعايير دي بأسماء ملف الشركة. مفيش معيار أو شهادة مكتوبة هنا من غير مرجع صفحة.'
              : 'These are the standards as the profile names them. No standard or certificate appears here without a page reference.'}
          </p>
        </div>
      </section>

      <section className="bg-deep py-12 text-white md:py-16">
        <div className="container-x flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="t-h2 max-w-[24ch] text-white">{T(COZY.closing.title, lang)}</h2>
            <p className="mt-3 max-w-[42ch] text-[14px] leading-7 text-white/70">{T(COZY.closing.sub, lang)}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/#rfq" className="btn btn-primary bg-accent hover:bg-accent/90">{T(COZY.closing.title, lang)}</Link>
            <a href={CONTACT.phoneHref} className="tnum text-[15px] text-white/80 hover:text-white" dir="ltr">{CONTACT.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </>
  );
}
