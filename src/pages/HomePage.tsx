import { useState } from 'react';
import { CONTACT, HOME } from '../content.js';
import { DuctElevation } from '../components/Drawings';
import { ProductArt } from '../components/ProductArt';
import { Link, Reveal, SectionHead, SpecTable, T, type Lang } from '../components/ui';

export function HomePage({ lang }: { lang: Lang }) {
  const ar = lang === 'ar';
  const h = HOME;

  return (
    <>
      {/* 1. Hero */}
      <section className="border-b border-line">
        <div className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-[1.02fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="t-kicker">{T(h.hero.kicker, lang)}</p>
            <h1 className="t-display mt-5 max-w-[20ch]">{T(h.hero.title, lang)}</h1>
            <p className="t-body mt-6 max-w-[48ch] text-muted">{T(h.hero.sub, lang)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#rfq" className="btn btn-primary">
                {T(h.hero.cta1, lang)}
              </Link>
              <Link href="/specifications" className="btn btn-ghost">
                {T(h.hero.cta2, lang)}
              </Link>
            </div>
            <p className="t-cap mt-8 max-w-[46ch]">{T(h.hero.note, lang)}</p>
          </div>
          <div className="order-first lg:order-none">
            <DuctElevation />
          </div>
        </div>

        <div className="container-x pb-10">
          <dl className="grid gap-6 border-t border-line pt-6 sm:grid-cols-3 sm:gap-8">
            {h.stats.map((s: any, i: number) => (
              <div key={i}>
                <dt className="tnum text-[17px] font-semibold text-ink">
                  {T(s.value, lang)}
                </dt>
                <dd className="t-cap mt-1">{T(s.label, lang)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. Product rail */}
      <section id="products" className="section-tight">
        <div className="container-x">
          <Reveal>
            <SectionHead kicker={h.products.kicker} title={h.products.title} sub={h.products.sub} lang={lang} />
          </Reveal>
          <div className="mt-10 grid border-t border-line bg-[#FAF7F0] md:grid-cols-5">
            {h.products.items.map((p: any) => (
              <Link
                key={p.id}
                href={p.href}
                className="group border-b border-line p-6 transition-colors hover:bg-paper md:border-b-0 md:border-e md:last:border-e-0"
              >
                <ProductArt kind={p.glyph} className="h-40 w-full" />
                <p className="mt-5 text-[16px] font-semibold leading-6 text-ink group-hover:text-brand">
                  {T(p.name, lang)}
                </p>
                <p className="t-cap mt-2 text-[13px] leading-6">{T(p.spec, lang)}</p>
                <span className="mt-4 inline-block text-[13px] font-medium text-brand">
                  {ar ? 'التفاصيل' : 'Details'}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Fabrication */}
      <section id="factory" className="section border-t border-line bg-paper">
        <div className="container-x">
          <Reveal>
            <SectionHead kicker={h.process.kicker} title={h.process.title} sub={h.process.sub} lang={lang} />
          </Reveal>
          <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {h.process.steps.map((s: any) => (
              <li key={s.no} className="border-t border-line pt-5">
                <span className="tnum text-[13px] font-semibold text-brand">{s.no}</span>
                <h3 className="t-h3 mt-3 text-[19px]">{T(s.name, lang)}</h3>
                <p className="t-cap mt-2 text-[14px] leading-7">{T(s.body, lang)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Specification strip */}
      <section className="section-tight border-t border-line">
        <div className="container-x">
          <Reveal>
            <SectionHead kicker={h.specs.kicker} title={h.specs.title} sub={h.specs.sub} lang={lang} />
          </Reveal>
          <SpecTable
            columns={h.specs.columns.map((c: any) => T(c, lang))}
            rows={ar ? h.specs.rows : h.specs.rowsEn}
            note={T(h.specs.note, lang)}
          />
          <div className="mt-8">
            <Link href="/specifications" className="btn btn-ghost">
              {T(h.specs.cta, lang)}
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Projects */}
      <section id="projects" className="section border-t border-line">
        <div className="container-x">
          <Reveal>
            <SectionHead kicker={h.projects.kicker} title={h.projects.title} sub={h.projects.sub} lang={lang} />
          </Reveal>
          <div className="mt-12 border-t border-line">
            {h.projects.items.map((p: any, i: number) => (
              <div key={i} className="grid gap-6 border-b border-line py-8 md:grid-cols-[1fr_1.5fr] md:gap-16">
                <div>
                  <h3 className="t-h3 text-[20px] leading-8 text-ink">{T(p.name, lang)}</h3>
                  <p className="t-cap mt-2">{T(p.location, lang)}</p>
                </div>
                <dl className="grid gap-2 sm:grid-cols-3 sm:gap-6">
                  {p.facts.map((f: any, fi: number) => (
                    <div key={fi}>
                      <dt className="t-cap text-[13px]">{T(f.k, lang)}</dt>
                      <dd className="mt-1 text-[15px] leading-7 text-ink">{T(f.v, lang)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="t-cap mt-6">
            {ar
              ? 'القائمة المرجعية في ملف الشركة تضم 32 مشروعًا؛ نعرض هنا ثلاثة فقط.'
              : 'The profile reference list holds 32 projects; three are shown here.'}
          </p>
        </div>
      </section>

      {/* 6. Approvals */}
      <section id="proof" className="section border-t border-line bg-paper">
        <div className="container-x">
          <Reveal>
            <SectionHead kicker={h.proof.kicker} title={h.proof.title} sub={h.proof.sub} lang={lang} />
          </Reveal>
          <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {h.proof.items.map((p: any, i: number) => (
              <div key={i} className="border-t border-line pt-5">
                <p className="t-cap text-[13px]">{T(p.label, lang)}</p>
                <p className="mt-2 text-[16px] font-semibold leading-7 text-ink">{T(p.value, lang)}</p>
                <p className="t-cap mt-2 text-[13px] leading-6">{T(p.ref, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. One logo strip */}
      <section className="section-tight border-t border-line">
        <div className="container-x">
          <p className="t-cap">{T(h.logos.title, lang)}</p>
          <div className="grayscale-logos mt-8 grid grid-cols-3 items-center gap-x-8 gap-y-10 sm:grid-cols-6">
            {h.logos.items.map((l: any) => (
              <img
                key={l.src}
                src={l.src}
                alt={T(l.alt, lang)}
                className="mx-auto h-10 w-auto max-w-[150px] object-contain"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Quote */}
      <section id="rfq" className="section border-t border-line bg-paper">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <p className="t-kicker">{T(h.quote.kicker, lang)}</p>
            <h2 className="t-h2 mt-4 max-w-[22ch]">{T(h.quote.title, lang)}</h2>
            <p className="t-body mt-5 max-w-[42ch] text-muted">{T(h.quote.sub, lang)}</p>
            <dl className="mt-10 border-t border-line">
              <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                <dt className="t-cap">{ar ? 'الهاتف' : 'Phone'}</dt>
                <dd>
                  <a href={CONTACT.phoneHref} className="link-line tnum inline-block text-[16px] text-ink" dir="ltr">
                    {CONTACT.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                <dt className="t-cap">{ar ? 'الإيميل' : 'Email'}</dt>
                <dd>
                  <a href={`mailto:${CONTACT.email}`} className="link-line text-[16px] text-ink" dir="ltr">
                    {CONTACT.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                <dt className="t-cap">{ar ? 'العنوان' : 'Address'}</dt>
                <dd className="max-w-[32ch] text-end text-[14px] leading-6 text-muted">{T(CONTACT.address, lang)}</dd>
              </div>
            </dl>
          </div>
          <QuoteForm lang={lang} />
        </div>
      </section>
    </>
  );
}

function QuoteForm({ lang }: { lang: Lang }) {
  const ar = lang === 'ar';
  const f = HOME.quote.fields;
  const [form, setForm] = useState({ name: '', company: '', phone: '', note: '' });
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      ar ? 'طلب عرض سعر — إيرونيكس' : 'Quote request — AIRONIX',
      `${T(f.name, lang)}: ${form.name}`,
      `${T(f.company, lang)}: ${form.company}`,
      `${T(f.phone, lang)}: ${form.phone}`,
      `${T(f.note, lang)}: ${form.note}`,
    ];
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    setSent(true);
  };

  const field =
    'w-full rounded border border-line bg-white px-3 py-3 text-[15px] outline-none transition-colors focus:border-brand';

  return (
    <form onSubmit={onSubmit} className="border border-line bg-white p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="t-cap mb-2 block text-[13px]">{T(f.name, lang)}</span>
          <input className={field} value={form.name} onChange={set('name')} required autoComplete="name" />
        </label>
        <label className="block">
          <span className="t-cap mb-2 block text-[13px]">{T(f.company, lang)}</span>
          <input className={field} value={form.company} onChange={set('company')} autoComplete="organization" />
        </label>
        <label className="block sm:col-span-2">
          <span className="t-cap mb-2 block text-[13px]">{T(f.phone, lang)}</span>
          <input className={field} value={form.phone} onChange={set('phone')} required inputMode="tel" autoComplete="tel" dir="ltr" />
        </label>
        <label className="block sm:col-span-2">
          <span className="t-cap mb-2 block text-[13px]">{T(f.note, lang)}</span>
          <textarea className={`${field} min-h-[112px] resize-y`} value={form.note} onChange={set('note')} />
        </label>
      </div>
      <button type="submit" className="btn btn-primary mt-6 w-full sm:w-auto">
        {T(HOME.quote.submit, lang)}
      </button>
      <p className="t-cap mt-3 text-[13px]" role="status">
        {sent ? T(HOME.quote.thanks, lang) : ''}
      </p>
      <p className="t-cap mt-2 text-[13px]">
        {ar ? 'أو ' : 'Or '}
        <a href={`mailto:${CONTACT.email}`} className="link-line">
          {T(HOME.quote.mailAlt, lang)}
        </a>
      </p>
    </form>
  );
}
