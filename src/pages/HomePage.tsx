import { useEffect, useState } from 'react';
import { CONTACT, HOME } from '../content.js';
import { COZY } from '../site/cozy.js';
import { PROJECTS } from '../site/projects';
import { CONSULTANTS, CLIENTS, logoUrl } from '../site/partners';
import { ProductArt } from '../components/ProductArt';
import { ProductCard } from '../components/ProductCard';
import { FAMILIES as ALL_FAMILIES } from '../site/products';
import { CountUp, Marquee } from '../components/motion';
import { Link, Reveal, T, type Lang } from '../components/ui';

const FEATURED = ['rectangular-duct', 'spiral-duct', 'black-steel-welded', 'volume-control-damper']
  .map((s) => ALL_FAMILIES.find((f) => f.slug === s))
  .filter((f): f is NonNullable<typeof f> => Boolean(f));

export function HomePage({ lang }: { lang: Lang }) {
  const ar = lang === 'ar';
  const [still, setStill] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const conn = (navigator as any).connection;
    const slow = Boolean(conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '')));
    if (mq.matches || slow) setStill(true);
    const on = () => setStill(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  const c = COZY;
  const featured = PROJECTS.filter((p) => p.contractors.length > 0 && p.consultants.length > 0).slice(0, 7);

  return (
    <>
      {/* Hero — full-bleed stock footage, scrim, text over it */}
      <section className="relative isolate flex min-h-[540px] items-end overflow-hidden bg-deep md:min-h-[680px]">
        {!still && (
          <video
            className="absolute inset-0 -z-10 h-full w-full object-cover object-[18%_32%] md:object-center"
            poster="/video/hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            onError={() => setStill(true)}
          >
            <source src="/video/hero-720.mp4" type="video/mp4" media="(max-width: 640px)" />
            <source src="/video/hero-1440.mp4" type="video/mp4" />
          </video>
        )}
        <img
          src="/video/hero-poster.jpg"
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 -z-10 h-full w-full object-cover object-[18%_32%] md:object-center ${still ? '' : 'hidden'}`}
        />
        <div aria-hidden="true" className="hero-scrim absolute inset-0 -z-10" />

        <div className="container-x relative w-full pb-12 pt-24 md:pb-16 md:pt-32">
          <p className="pill bg-white/12 text-white/85 ring-1 ring-white/20">{T(c.hero.kicker, lang)}</p>
          <h1 className="mt-5 max-w-[19ch] text-[34px] font-semibold leading-[1.24] text-white md:text-[54px] md:leading-[1.14]">
            {T(c.hero.title, lang)}
          </h1>
          <p className="mt-5 max-w-[46ch] text-[16px] leading-8 text-white/80 md:text-[17px]">{T(c.hero.sub, lang)}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/#rfq" className="btn bg-white text-deep hover:bg-white/90">
              {T(c.hero.cta1, lang)}
            </Link>
            <Link href="/#projects" className="btn border border-white/40 text-white hover:bg-white/10">
              {T(c.hero.cta2, lang)}
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="pill bg-white/10 text-[12px] text-white/80">{T(c.hero.badge, lang)}</span>
            <span className="text-[12px] leading-6 text-white/60">{T(c.hero.note, lang)}</span>
          </div>
        </div>

        <p className="absolute bottom-2 end-4 text-[10px] leading-4 text-white/45">
          {ar ? 'خلفية: فيديو مخزّن مرخّص من ' : 'Background: licensed stock footage from '}
          <a href="https://mixkit.co/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white/70">
            Mixkit
          </a>
          {ar ? ' — مش مصنعنا.' : ' — not our factory.'}
        </p>
      </section>

      {/* Proof of volume — deep block */}
      <section id="proof" className="bg-deep py-14 text-white md:py-20">
        <div className="container-x">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-end">
              <div>
                <p className="text-[13px] font-medium tracking-wide text-brand-soft">{T(c.proof.kicker, lang)}</p>
                <h2 className="t-h2 mt-3 max-w-[22ch] text-white">{T(c.proof.title, lang)}</h2>
              </div>
              <p className="max-w-[46ch] text-[14px] leading-7 text-white/70">{T(c.proof.sub, lang)}</p>
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
              {c.proof.stats.map((s: any) => (
                <div key={s.n} className="border-t border-white/20 pt-4">
                  <dt className="tnum text-[46px] font-semibold leading-none text-white md:text-[62px]">
                    <CountUp to={Number(s.n)} />
                  </dt>
                  <dd className="mt-3 text-[14px] leading-6 text-white/85">{T(s, lang)}</dd>
                  <dd className="mt-1 text-[12px] text-white/45">{T(s.src, lang)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-[12px] text-white/45">{T(c.proof.note, lang)}</p>
          </Reveal>
        </div>
      </section>

      {/* Projects — editorial list */}
      <section id="projects" className="py-16 md:py-24">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="t-kicker">{T(c.projects.kicker, lang)}</p>
                <h2 className="t-h2 mt-3 max-w-[26ch]">{T(c.projects.title, lang)}</h2>
              </div>
              <Link href="/projects" className="btn btn-ghost btn-sm">
                {T(c.projects.more, lang)}
              </Link>
            </div>
          </Reveal>

          <ul className="mt-8 border-t border-line">
            {featured.map((p) => (
              <li key={p.n} className="group border-b border-line">
                <Link href="/projects" className="grid grid-cols-[auto_1fr] items-baseline gap-4 py-5 md:grid-cols-[64px_1.4fr_1fr_1fr] md:gap-8 md:py-6">
                  <span className="tnum text-[13px] font-semibold text-muted transition-colors group-hover:text-accent">
                    {String(p.n).padStart(2, '0')}
                  </span>
                  <span className="text-[17px] font-semibold leading-8 text-ink transition-transform duration-300 group-hover:-translate-x-1 md:text-[19px]">
                    {T(p.name, lang)}
                  </span>
                  <span className="col-span-2 flex flex-wrap gap-x-2 text-[13px] leading-6 text-muted md:col-span-1 md:block">
                    <span className="text-[11px] uppercase tracking-wide text-muted/70">{T(c.projects.contractor, lang)}: </span>
                    <span dir="ltr">{p.contractors.join(' · ')}</span>
                  </span>
                  <span className="col-span-2 flex flex-wrap gap-x-2 text-[13px] leading-6 text-muted md:col-span-1 md:block">
                    <span className="text-[11px] uppercase tracking-wide text-muted/70">{T(c.projects.consultant, lang)}: </span>
                    <span dir="ltr">{p.consultants.join(' · ')}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Logo marquee */}
      <section className="bg-paper py-12 md:py-16">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="t-kicker">{T(c.logos.kicker, lang)}</p>
              <h2 className="t-h3 mt-2 max-w-[32ch]">{T(c.logos.title, lang)}</h2>
            </div>
            <p className="t-cap max-w-[36ch] text-[12px]">{T(c.logos.sub, lang)}</p>
          </div>
        </div>
        <div className="mt-6">
          <Marquee speed={52}>
            {CONSULTANTS.map((p) => (
              <span key={p.id} className="grayscale-logos flex h-16 w-[132px] shrink-0 items-center justify-center rounded-xl bg-white px-3">
                <img src={logoUrl(p)} alt={p.name} className="max-h-9 w-auto max-w-full object-contain" loading="lazy" />
              </span>
            ))}
          </Marquee>
          <div className="mt-3">
            <Marquee speed={60} reverse>
              {CLIENTS.map((p) => (
                <span key={p.id} className="grayscale-logos flex h-16 w-[132px] shrink-0 items-center justify-center rounded-xl bg-white px-3">
                  <img src={logoUrl(p)} alt={p.name} className="max-h-9 w-auto max-w-full object-contain" loading="lazy" />
                </span>
              ))}
            </Marquee>
          </div>
        </div>
      </section>

      {/* Products — bento */}
      <section id="products" className="py-16 md:py-24">
        <div className="container-x">
          <Reveal>
            <p className="t-kicker">{T(c.products.kicker, lang)}</p>
            <h2 className="t-h2 mt-3 max-w-[26ch]">{T(c.products.title, lang)}</h2>
            <p className="t-body mt-4 max-w-[54ch] text-muted">{T(c.products.sub, lang)}</p>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED.map((f) => (
              <Reveal key={f.slug}>
                <ProductCard family={f} lang={lang} />
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/products" className="btn btn-ghost">{ar ? 'كل العائلات' : 'All families'}</Link>
            <Link href="/specifications" className="link-underline text-[15px] font-medium">
              {ar ? 'الجداول الفنية كاملة' : 'The full technical tables'}
            </Link>
          </div>
        </div>
      </section>

      {/* Photos — blush block */}
      <section className="bg-blush/70 py-16 md:py-24">
        <div className="container-x">
          <Reveal>
            <p className="t-kicker text-accent">{T(c.photos.kicker, lang)}</p>
            <h2 className="t-h2 mt-3 max-w-[26ch]">{T(c.photos.title, lang)}</h2>
            <p className="t-body mt-4 max-w-[58ch] text-muted">{T(c.photos.sub, lang)}</p>
          </Reveal>
          <div className="mt-9 grid gap-4">
            <Reveal>
              <figure className="overflow-hidden rounded-2xl bg-white p-2 shadow-[0_18px_40px_-28px_rgba(23,33,31,.5)]">
                <img
                  src="/site/photo_03_rectangular_duct_plant_room.webp"
                  alt={ar ? 'دكتات مستطيلة مركَّبة في غرفة ماكينات' : 'Rectangular ductwork in a plant room'}
                  className="photo-warm w-full rounded-xl object-cover"
                  style={{ aspectRatio: '1686 / 460' }}
                  loading="lazy"
                />
                <figcaption className="px-2 pb-1 pt-3 text-[12px] text-muted">
                  {ar ? 'دكتات مستطيلة مركَّبة في غرفة ماكينات — من ملف الشركة' : 'Rectangular ductwork in a plant room — from the company profile'}
                </figcaption>
              </figure>
            </Reveal>
            <div className="grid items-start gap-4 md:grid-cols-2">
              <Reveal>
                <figure className="overflow-hidden rounded-2xl bg-white p-2 shadow-[0_18px_40px_-28px_rgba(23,33,31,.5)] md:-rotate-[0.6deg]">
                  <img
                    src="/site/photo_01_installed_spiral_duct_run.webp"
                    alt={ar ? 'مسار دكتات حلزونية على سقف غرفة الماكينات' : 'Spiral duct run on a plant-room ceiling'}
                    className="photo-warm w-full rounded-xl object-cover"
                    style={{ aspectRatio: '820 / 292' }}
                    loading="lazy"
                  />
                  <figcaption className="px-2 pb-1 pt-3 text-[12px] text-muted">
                    {ar ? 'مسار حلزوني على سقف غرفة الماكينات' : 'Spiral run on a plant-room ceiling'}
                  </figcaption>
                </figure>
              </Reveal>
              <Reveal>
                <figure className="overflow-hidden rounded-2xl bg-white p-2 shadow-[0_18px_40px_-28px_rgba(23,33,31,.5)] md:rotate-[0.6deg]">
                  <img
                    src="/site/photo_02_installed_spiral_duct_plant_room.webp"
                    alt={ar ? 'دكتات حلزونية مركَّبة في غرفة ماكينات' : 'Installed spiral duct run in a plant room'}
                    className="photo-warm w-full rounded-xl object-cover"
                    style={{ aspectRatio: '820 / 292' }}
                    loading="lazy"
                  />
                  <figcaption className="px-2 pb-1 pt-3 text-[12px] text-muted">
                    {ar ? 'دكتات حلزونية مركَّبة — مروحة ووصلة' : 'Installed spiral run — fan and connector'}
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Process — sage block */}
      <section className="bg-paper py-16 md:py-24">
        <div className="container-x">
          <Reveal>
            <p className="t-kicker">{T(c.process.kicker, lang)}</p>
            <h2 className="t-h2 mt-3 max-w-[28ch]">{T(c.process.title, lang)}</h2>
            <p className="t-body mt-4 max-w-[56ch] text-muted">{T(c.process.sub, lang)}</p>
          </Reveal>
          <ol className="mt-10 grid gap-6 md:grid-cols-4 md:gap-4">
            {HOME.process.steps.map((s: any, i: number) => (
              <Reveal key={s.no}>
                <li className={`h-full ${i % 2 ? 'md:pt-10' : ''}`}>
                  <span className="tnum text-[34px] font-semibold leading-none text-accent/80">{s.no}</span>
                  <h3 className="mt-3 text-[16px] font-semibold text-ink">{T(s.name, lang)}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-muted">{T(s.body, lang)}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Quote — deep block */}
      <section id="rfq" className="bg-deep py-16 text-white md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="text-[13px] font-medium text-brand-soft">{T(HOME.quote.kicker, lang)}</p>
            <h2 className="t-h2 mt-3 max-w-[22ch] text-white">{T(c.closing.title, lang)}</h2>
            <p className="mt-4 max-w-[42ch] text-[15px] leading-7 text-white/70">{T(c.closing.sub, lang)}</p>
            <dl className="mt-8">
              <div className="flex items-baseline justify-between gap-6 border-b border-white/20 py-4">
                <dt className="text-[13px] text-white/60">{ar ? 'الهاتف' : 'Phone'}</dt>
                <dd>
                  <a href={CONTACT.phoneHref} className="tnum text-[16px] text-white" dir="ltr">
                    {CONTACT.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 border-b border-white/20 py-4">
                <dt className="text-[13px] text-white/60">{ar ? 'الإيميل' : 'Email'}</dt>
                <dd>
                  <a href={`mailto:${CONTACT.email}`} className="text-[16px] text-white" dir="ltr">
                    {CONTACT.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 border-b border-white/20 py-4">
                <dt className="text-[13px] text-white/60">{ar ? 'العنوان' : 'Address'}</dt>
                <dd className="max-w-[32ch] text-end text-[13px] leading-6 text-white/80">{T(CONTACT.address, lang)}</dd>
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
    'w-full rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-[15px] text-white placeholder:text-white/40 outline-none transition-colors focus:border-white/70 focus:bg-white/15';

  return (
    <form onSubmit={onSubmit} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/15 md:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[12px] text-white/60">{T(f.name, lang)}</span>
          <input className={field} value={form.name} onChange={set('name')} required autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-2 block text-[12px] text-white/60">{T(f.company, lang)}</span>
          <input className={field} value={form.company} onChange={set('company')} autoComplete="organization" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-[12px] text-white/60">{T(f.phone, lang)}</span>
          <input className={field} value={form.phone} onChange={set('phone')} required inputMode="tel" autoComplete="tel" dir="ltr" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-[12px] text-white/60">{T(f.note, lang)}</span>
          <textarea className={`${field} min-h-[104px] resize-y`} value={form.note} onChange={set('note')} />
        </label>
      </div>
      <button type="submit" className="btn mt-6 w-full bg-accent text-white hover:bg-[#b9502a] sm:w-auto">
        {T(HOME.quote.submit, lang)}
      </button>
      <p className="mt-3 text-[12px] text-white/60" role="status">
        {sent ? T(HOME.quote.thanks, lang) : ''}
      </p>
      <p className="mt-2 text-[12px] text-white/60">
        {ar ? 'أو ' : 'Or '}
        <a href={`mailto:${CONTACT.email}`} className="text-white underline underline-offset-4">
          {T(HOME.quote.mailAlt, lang)}
        </a>
      </p>
    </form>
  );
}
