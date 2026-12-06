import { useState } from 'react';
import { CONTACT, HOME } from '../content.js';
import { COZY } from '../site/cozy.js';
import { PROJECTS, DOCUMENTED } from '../site/projects';
import { CONSULTANTS, CLIENTS, logoUrl } from '../site/partners';
import { Link, Reveal, T, type Lang } from '../components/ui';

export function ProjectsPage({ lang }: { lang: Lang }) {
  const ar = lang === 'ar';
  const c = COZY.projects;
  const [q, setQ] = useState('');

  const needle = q.trim().toLowerCase();
  const list = needle
    ? PROJECTS.filter((p) =>
        [T(p.name, lang), p.place ? T(p.place, lang) : '', ...p.contractors, ...p.consultants]
          .join(' ')
          .toLowerCase()
          .includes(needle)
      )
    : PROJECTS;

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
            <Link href="/" className="link-line">
              {ar ? 'الرئيسية' : 'Home'}
            </Link>
            <span className="text-line">/</span>
            <span>{T(c.kicker, lang)}</span>
          </nav>
          <h1 className="t-display max-w-[22ch]">
            {ar ? '32 مشروع، و14 بمستند اعتماد' : '32 projects, 14 with approval papers'}
          </h1>
          <p className="t-body mt-5 max-w-[54ch] text-muted">
            {ar
              ? 'كل مشروع هنا من ملف الشركة، بالمقاول والاستشاري زي ما هما مكتوبين فيه. الـ14 الأخيرة ليها ورقة اعتماد أو مراجعة، وهي الوحيدة اللي ليها تواريخ.'
              : 'Every project comes from the company profile, contractor and consultant as printed. The last fourteen carry an approval letter or review sheet, and they are the only ones with dates.'}
          </p>
          <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 md:grid-cols-4">
            {COZY.proof.stats.map((s: any) => (
              <div key={s.n}>
                <dt className="tnum text-[34px] font-semibold leading-none text-brand md:text-[42px]">{s.n}</dt>
                <dd className="mt-2 text-[13px] leading-6 text-ink">{T(s, lang)}</dd>
                <dd className="tnum mt-1 text-[11px] text-muted">{T(s.src, lang)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="pb-14">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="t-h2">{ar ? 'القائمة المرجعية' : 'The reference list'}</h2>
            <label className="w-full max-w-[320px]">
              <span className="sr-only">{ar ? 'دوّر على مشروع' : 'Search projects'}</span>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={ar ? 'دوّر باسم المشروع أو المقاول' : 'Search by project or contractor'}
                className="w-full rounded-full border border-line bg-white px-5 py-3 text-[14px] outline-none transition-colors focus:border-brand"
              />
            </label>
          </div>

          <ul className="mt-6 border-t border-line">
            {list.map((p) => (
              <li key={p.n} className="group border-b border-line">
                <div className="grid grid-cols-[32px_1fr] gap-x-4 py-5 md:grid-cols-[48px_1.5fr_1fr_1fr] md:items-baseline md:gap-8">
                  <span className="tnum text-[13px] font-semibold text-muted transition-colors group-hover:text-accent">
                    {String(p.n).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold leading-7 text-ink md:text-[17px]">{T(p.name, lang)}</h3>
                    <p className="t-cap mt-0.5 text-[12px]">
                      {p.place ? T(p.place, lang) : T(c.notStated, lang)}
                      {p.scope ? ` · ${T(p.scope, lang)}` : ''}
                    </p>
                  </div>
                  <div className="col-span-2 mt-1 flex flex-wrap items-baseline gap-x-2 md:col-span-1 md:mt-0 md:block">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-muted/70">
                      {T(c.contractor, lang)}
                    </p>
                    <p className={`text-[13px] leading-6 text-ink md:mt-0.5 ${ar ? 'text-right' : 'text-left'}`} dir="ltr">
                      {p.contractors.length ? p.contractors.join(' · ') : T(c.notStated, lang)}
                    </p>
                  </div>
                  <div className="col-span-2 flex flex-wrap items-baseline gap-x-2 md:col-span-1 md:block">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-muted/70">
                      {T(c.consultant, lang)}
                    </p>
                    <p className={`text-[13px] leading-6 text-ink md:mt-0.5 ${ar ? 'text-right' : 'text-left'}`} dir="ltr">
                      {p.consultants.length ? p.consultants.join(' · ') : T(c.notStated, lang)}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          {list.length === 0 && (
            <p className="t-cap mt-6">{ar ? 'مفيش مشروع بالاسم ده.' : 'No project matches that.'}</p>
          )}
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container-x">
          <h2 className="t-h2">{ar ? 'بمستند اعتماد' : 'With an approval document'}</h2>
          <p className="t-body mt-3 max-w-[56ch] text-muted">
            {ar
              ? 'الـ14 مشروع اللي في الملف لها ورقة: خطاب اعتماد، أو مراجعة مستشار، أو قائمة موردين معتمدة. التواريخ هي تواريخ المستندات نفسها.'
              : 'The fourteen projects the profile has a paper for: an approval letter, a consultant review or an approved vendor list. The dates are the documents’ own.'}
          </p>
          <ul className="mt-8 border-t border-line">
            {DOCUMENTED.map((d, i) => (
              <li key={i} className="border-b border-line py-4">
                <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 md:grid-cols-[1.6fr_1fr_auto] md:gap-8">
                  <h3 className="text-[15px] font-semibold leading-7 text-ink">{T(d.name, lang)}</h3>
                  <p className="t-cap col-span-2 order-3 mt-1 text-[12px] md:order-none md:col-span-1 md:mt-0" dir="ltr">
                    {[d.contractor, d.consultant].filter(Boolean).join(' · ')}
                  </p>
                  {d.date && (
                    <span className="tnum shrink-0 text-[12px] font-semibold text-accent" dir="ltr">
                      {d.date}
                    </span>
                  )}
                  <p className="t-cap col-span-2 order-4 text-[12px] md:col-span-3">
                    {T(d.doc, lang)} · <span className="tnum">{d.page}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="t-h2">{ar ? 'المكاتب الاستشارية' : 'Consultant offices'}</h2>
              <p className="tnum t-cap text-[12px]">
                {ar ? '21 مكتبًا · ملف الشركة ص 15' : '21 offices · profile p. 15'}
              </p>
            </div>
            <ul className="grayscale-logos mt-6 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-7">
              {CONSULTANTS.map((p) => (
                <li key={p.id} className="flex h-[72px] items-center justify-center rounded-xl bg-white p-2">
                  <img src={logoUrl(p)} alt={p.name} className="max-h-11 w-auto max-w-full object-contain" loading="lazy" />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line py-12 md:py-16">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="t-h2">{ar ? 'المقاولون والمطوّرون' : 'Contractors and developers'}</h2>
              <p className="tnum t-cap text-[12px]">
                {ar ? '24 شركة · ملف الشركة ص 14' : '24 companies · profile p. 14'}
              </p>
            </div>
            <ul className="grayscale-logos mt-6 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
              {CLIENTS.map((p) => (
                <li key={p.id} className="flex h-[72px] items-center justify-center rounded-xl bg-white p-2">
                  <img src={logoUrl(p)} alt={p.name} className="max-h-11 w-auto max-w-full object-contain" loading="lazy" />
                </li>
              ))}
            </ul>
            <p className="t-cap mt-4 max-w-[60ch] text-[12px]">
              {ar
                ? 'اللوجو الذهبي هو الهيئة الهندسية للقوات المسلحة، زي ما أكّدت.'
                : 'The gold emblem is the Armed Forces Engineering Authority, as confirmed.'}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-deep py-12 text-white md:py-16">
        <div className="container-x flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="t-h2 max-w-[24ch] text-white">{T(COZY.closing.title, lang)}</h2>
            <p className="mt-3 max-w-[42ch] text-[14px] leading-7 text-white/70">{T(COZY.closing.sub, lang)}</p>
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
