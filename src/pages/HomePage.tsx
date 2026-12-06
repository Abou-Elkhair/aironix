import { useState } from 'react';
import { CONTACT, HOME } from '../content.js';
import { COZY } from '../site/cozy.js';
import { PROJECTS } from '../site/projects';
import { CONSULTANTS, CLIENTS, logoUrl } from '../site/partners';
import { ProductArt, type ArtKind } from '../components/ProductArt';
import { Link, Reveal, T, type Lang } from '../components/ui';

const FAMILIES: { slug: string; art: ArtKind; name: { ar: string; en: string }; spec: { ar: string; en: string } }[] = [
  { slug: '/products/rectangular-duct', art: 'rect', name: { ar: 'مجاري مستطيلة مجلفنة', en: 'Galvanized rectangular duct' }, spec: { ar: '0.7 حتى 1.2 مم · Pittsburgh · TDF', en: '0.7–1.2 mm · Pittsburgh · TDF' } },
  { slug: '/products/spiral-duct', art: 'spiral', name: { ar: 'مجاري دائرية حلزونية', en: 'Spiral round duct' }, spec: { ar: 'Spiro Tubeformer · 3000 مم', en: 'Spiro Tubeformer · 3000 mm' } },
  { slug: '/products/longitudinal-round', art: 'longitudinal', name: { ar: 'دائرية طولية', en: 'Longitudinal round duct' }, spec: { ar: 'تثبيت كل 152 مم · كريمب', en: 'Fastening at 152 mm · crimp' } },
  { slug: '/products/black-steel-welded', art: 'black', name: { ar: 'أسود ملحوم — حريق', en: 'Welded black steel — fire' }, spec: { ar: '14 ga · زاوية 50×50×5', en: '14 ga · 50×50×5 angle' } },
  { slug: '/products/kitchen-duct', art: 'kitchen', name: { ar: 'مطابخ NFPA 96', en: 'Kitchen duct, NFPA 96' }, spec: { ar: '16 ga كحد أدنى · لحام', en: '16 ga min · welded' } },
  { slug: '/products/stainless-duct', art: 'stainless', name: { ar: 'ستانلس ستيل', en: 'Stainless steel duct' }, spec: { ar: '304/316L · لحام أرجون', en: '304/316L · argon welded' } },
  { slug: '/products/fittings', art: 'taper', name: { ar: 'وصلات ومصنوعات', en: 'Fittings' }, spec: { ar: 'قص بلازما · جداول SMACNA', en: 'Plasma cut · SMACNA tables' } },
  { slug: '/products/volume-control-damper', art: 'vcd', name: { ar: 'دامبرز VCD1–VCD5', en: 'VCD1–VCD5 dampers' }, spec: { ar: 'AMCA 500-D · Class II', en: 'AMCA 500-D · Class II' } },
];

export function HomePage({ lang }: { lang: Lang }) {
  const ar = lang === 'ar';
  const c = COZY;
  const featured = PROJECTS.filter((p) => p.contractors.length > 0 && p.consultants.length > 0).slice(0, 8);
  const consultants = CONSULTANTS.slice(0, 12);
  const clients = CLIENTS.slice(0, 12);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
          style={{ background: 'radial-gradient(60% 100% at 50% 0%, #F6E7CE 0%, rgba(251,246,236,0) 70%)' }}
        />
        <div className="container-x relative grid gap-10 pb-12 pt-12 md:pb-16 md:pt-16 lg:grid-cols-[1.02fr_1fr] lg:items-center lg:gap-14">
          <div>
            <p className="pill bg-brand-soft text-brand-dark">{T(c.hero.kicker, lang)}</p>
            <h1 className="t-display mt-5 max-w-[24ch]">{T(c.hero.title, lang)}</h1>
            <p className="t-body mt-6 max-w-[50ch] text-muted">{T(c.hero.sub, lang)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#rfq" className="btn btn-primary">
                {T(c.hero.cta1, lang)}
              </Link>
              <Link href="/#projects" className="btn btn-ghost">
                {T(c.hero.cta2, lang)}
              </Link>
            </div>
            <p className="t-cap mt-7 max-w-[46ch]">{T(c.hero.note, lang)}</p>
          </div>

          <div className="relative">
            <div className="card-soft overflow-hidden p-3 md:p-4">
              <div
                className="relative overflow-hidden rounded-2xl"
                style={{ background: 'linear-gradient(160deg,#F8EDD9 0%,#EFE1C8 100%)' }}
              >
                <ProductArt kind="rect" className="aspect-[3/2] w-full" />
              </div>
              <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-3">
                <span className="pill bg-accent-soft text-accent">{T(c.hero.badge, lang)}</span>
                <span className="t-cap text-[12px]">{ar ? 'تصنيع في التجمع الخامس' : 'Fabricated in Fifth Settlement'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proof of volume */}
      <section id="proof" className="pb-4">
        <div className="container-x">
          <Reveal>
            <div className="card-soft px-6 py-8 md:px-10 md:py-10">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="t-kicker">{T(c.proof.kicker, lang)}</p>
                  <h2 className="t-h2 mt-3 max-w-[30ch] text-[24px] md:text-[30px]">{T(c.proof.title, lang)}</h2>
                </div>
                <p className="t-cap max-w-[34ch] text-[13px]">{T(c.proof.sub, lang)}</p>
              </div>
              <dl className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
                {c.proof.stats.map((s: any) => (
                  <div key={s.n} className="rounded-2xl bg-cream p-5">
                    <dt className="tnum text-[40px] font-semibold leading-none text-brand md:text-[52px]">{s.n}</dt>
                    <dd className="mt-2 text-[14px] leading-6 text-ink">{T(s, lang)}</dd>
                    <dd className="t-cap mt-1 text-[12px]" dir={ar ? 'rtl' : 'ltr'}>{T(s.src, lang)}</dd>
                  </div>
                ))}
              </dl>
              <p className="t-cap mt-6 text-[12px]">{T(c.proof.note, lang)}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Project wall */}
      <section id="projects" className="section">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="t-kicker">{T(c.projects.kicker, lang)}</p>
                <h2 className="t-h2 mt-3 max-w-[26ch]">{T(c.projects.title, lang)}</h2>
                <p className="t-body mt-4 max-w-[54ch] text-muted">{T(c.projects.sub, lang)}</p>
              </div>
              <Link href="/projects" className="btn btn-ghost btn-sm">
                {T(c.projects.more, lang)}
              </Link>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <Reveal key={p.n}>
                <article className="card-soft card-soft-hover flex h-full flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[16px] font-semibold leading-7 text-ink">{T(p.name, lang)}</h3>
                    <span className="tnum pill shrink-0 bg-cream text-[12px] text-muted">{String(p.n).padStart(2, '0')}</span>
                  </div>
                  {p.place && <p className="t-cap mt-2 text-[13px]">{T(p.place, lang)}</p>}
                  <dl className="mt-auto space-y-1 pt-4">
                    <div>
                      <dt className="t-cap text-[11px] uppercase tracking-wide">{T(c.projects.contractor, lang)}</dt>
                      <dd className="text-[13px] leading-6 text-ink" dir="ltr">{p.contractors.join(' · ')}</dd>
                    </div>
                    <div>
                      <dt className="t-cap text-[11px] uppercase tracking-wide">{T(c.projects.consultant, lang)}</dt>
                      <dd className="text-[13px] leading-6 text-ink" dir="ltr">{p.consultants.join(' · ')}</dd>
                    </div>
                  </dl>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Logo strip */}
      <section className="pb-4">
        <div className="container-x">
          <Reveal>
            <div className="rounded-[24px] bg-paper px-5 py-8 md:px-10">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="t-kicker">{T(c.logos.kicker, lang)}</p>
                  <h2 className="t-h3 mt-2 max-w-[30ch]">{T(c.logos.title, lang)}</h2>
                </div>
                <p className="t-cap max-w-[38ch] text-[12px]">{T(c.logos.sub, lang)}</p>
              </div>
              <p className="t-cap mt-6 text-[12px] font-semibold text-ink">{T(c.logos.consultants, lang)}</p>
              <ul className="grayscale-logos mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
                {consultants.map((p) => (
                  <li key={p.id} className="flex h-[68px] items-center justify-center rounded-xl bg-white p-2">
                    <img src={logoUrl(p)} alt={p.name} className="max-h-10 w-auto max-w-full object-contain" loading="lazy" />
                  </li>
                ))}
              </ul>
              <p className="t-cap mt-6 text-[12px] font-semibold text-ink">{T(c.logos.clients, lang)}</p>
              <ul className="grayscale-logos mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
                {clients.map((p) => (
                  <li key={p.id} className="flex h-[68px] items-center justify-center rounded-xl bg-white p-2">
                    <img src={logoUrl(p)} alt={p.name} className="max-h-10 w-auto max-w-full object-contain" loading="lazy" />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="section">
        <div className="container-x">
          <Reveal>
            <p className="t-kicker">{T(c.products.kicker, lang)}</p>
            <h2 className="t-h2 mt-3 max-w-[26ch]">{T(c.products.title, lang)}</h2>
            <p className="t-body mt-4 max-w-[54ch] text-muted">{T(c.products.sub, lang)}</p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {FAMILIES.map((f) => (
              <Reveal key={f.slug}>
                <Link href={f.slug} className="card-soft card-soft-hover flex h-full flex-col p-3">
                  <ProductArt kind={f.art} className="h-32 w-full rounded-xl md:h-40" />
                  <p className="mt-3 px-1 text-[15px] font-semibold leading-6 text-ink">{T(f.name, lang)}</p>
                  <p className="t-cap px-1 pb-1 pt-1 text-[12px]">{T(f.spec, lang)}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Real photos */}
      <section className="pb-4">
        <div className="container-x">
          <Reveal>
            <p className="t-kicker">{T(c.photos.kicker, lang)}</p>
            <h2 className="t-h2 mt-3 max-w-[26ch]">{T(c.photos.title, lang)}</h2>
            <p className="t-body mt-4 max-w-[58ch] text-muted">{T(c.photos.sub, lang)}</p>
          </Reveal>
          <div className="mt-8 grid gap-4">
            <Reveal>
              <figure className="card-soft overflow-hidden p-2">
                <img
                  src="/site/photo_03_rectangular_duct_plant_room.webp"
                  alt={ar ? 'مجاري مستطيلة مركَّبة في غرفة ماكينات' : 'Rectangular ductwork in a plant room'}
                  className="photo-warm w-full rounded-xl object-cover"
                  style={{ aspectRatio: '1686 / 460' }}
                  loading="lazy"
                />
                <figcaption className="t-cap px-2 pb-1 pt-3 text-[12px]">
                  {ar ? 'مجاري مستطيلة مركَّبة في غرفة ماكينات' : 'Rectangular ductwork in a plant room'}
                </figcaption>
              </figure>
            </Reveal>
            <div className="grid items-start gap-4 md:grid-cols-2">
              <Reveal>
                <figure className="card-soft overflow-hidden p-2">
                  <img
                    src="/site/photo_01_installed_spiral_duct_run.webp"
                    alt={ar ? 'مسار مجاري حلزونية على سقف غرفة الماكينات' : 'Spiral duct run on a plant-room ceiling'}
                    className="photo-warm w-full rounded-xl object-cover"
                    style={{ aspectRatio: '820 / 292' }}
                    loading="lazy"
                  />
                  <figcaption className="t-cap px-2 pb-1 pt-3 text-[12px]">
                    {ar ? 'مسار مجاري حلزونية على سقف غرفة الماكينات' : 'Spiral duct run on a plant-room ceiling'}
                  </figcaption>
                </figure>
              </Reveal>
              <Reveal>
                <figure className="card-soft overflow-hidden p-2">
                  <img
                    src="/site/photo_02_installed_spiral_duct_plant_room.webp"
                    alt={ar ? 'مجاري حلزونية مركَّبة في غرفة ماكينات' : 'Installed spiral duct run in a plant room'}
                    className="photo-warm w-full rounded-xl object-cover"
                    style={{ aspectRatio: '820 / 292' }}
                    loading="lazy"
                  />
                  <figcaption className="t-cap px-2 pb-1 pt-3 text-[12px]">
                    {ar ? 'مجاري حلزونية مركَّبة في غرفة ماكينات — مروحة ووصلة' : 'Installed spiral duct run in a plant room'}
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <p className="t-kicker">{T(c.process.kicker, lang)}</p>
            <h2 className="t-h2 mt-3 max-w-[28ch]">{T(c.process.title, lang)}</h2>
            <p className="t-body mt-4 max-w-[56ch] text-muted">{T(c.process.sub, lang)}</p>
          </Reveal>
          <ol className="mt-10 grid gap-4 md:grid-cols-4">
            {HOME.process.steps.map((s: any) => (
              <Reveal key={s.no}>
                <li className="card-soft flex h-full flex-col p-5">
                  <span className="tnum pill w-fit bg-accent-soft text-[12px] font-semibold text-accent">{s.no}</span>
                  <h3 className="mt-3 text-[16px] font-semibold text-ink">{T(s.name, lang)}</h3>
                  <p className="t-cap mt-2 text-[13px] leading-6">{T(s.body, lang)}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Quote */}
      <section id="rfq" className="pb-16 md:pb-24">
        <div className="container-x">
          <div className="card-soft grid gap-10 p-6 md:p-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <p className="t-kicker">{T(HOME.quote.kicker, lang)}</p>
              <h2 className="t-h2 mt-3 max-w-[22ch]">{T(c.closing.title, lang)}</h2>
              <p className="t-body mt-4 max-w-[42ch] text-muted">{T(c.closing.sub, lang)}</p>
              <dl className="mt-8">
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
    'w-full rounded-xl border border-line bg-cream px-4 py-3 text-[15px] outline-none transition-colors focus:border-brand focus:bg-white';

  return (
    <form onSubmit={onSubmit} className="rounded-2xl bg-cream p-5 md:p-7">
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
