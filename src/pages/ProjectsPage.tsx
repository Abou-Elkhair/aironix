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
          style={{ background: 'radial-gradient(60% 100% at 50% 0%, #F6E7CE 0%, rgba(251,246,236,0) 70%)' }}
        />
        <div className="container-x relative pb-10 pt-10 md:pb-14 md:pt-14">
          <nav className="t-cap mb-5 flex items-center gap-2 text-[13px]">
            <Link href="/" className="link-line">
              {ar ? 'الرئيسية' : 'Home'}
            </Link>
            <span className="text-line">/</span>
            <span>{T(c.kicker, lang)}</span>
          </nav>
          <p className="pill bg-brand-soft text-brand-dark">{T(c.kicker, lang)}</p>
          <h1 className="t-display mt-4 max-w-[24ch]">
            {ar ? '٣٢ مشروع مرجعي و١٤ باعتماد مستندي' : '32 reference projects and 14 with approval documents'}
          </h1>
          <p className="t-body mt-5 max-w-[60ch] text-muted">
            {ar
              ? 'كل مشروع هنا مأخوذ من ملف الشركة، باسم المقاول والاستشاري كما هما مكتوبان فيه. المشاريع الأربعتاشر الأخيرة عندها مستند اعتماد أو ورقة مراجعة في الملف، وهي الوحيدة اللي ليها تواريخ.'
              : 'Every project here comes from the company profile, with the contractor and consultant exactly as printed. The last fourteen have an approval document or review sheet in the profile, and they are the only ones with dates.'}
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {COZY.proof.stats.map((s: any) => (
              <div key={s.n} className="card-soft p-4">
                <dt className="tnum text-[30px] font-semibold leading-none text-brand">{s.n}</dt>
                <dd className="mt-2 text-[13px] leading-6 text-ink">{T(s, lang)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="pb-12">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="t-h2 text-[24px] md:text-[28px]">
              {ar ? 'القائمة المرجعية' : 'The reference list'}
            </h2>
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

          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {list.map((p) => (
              <li key={p.n}>
                <article className="card-soft flex h-full flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[16px] font-semibold leading-7 text-ink">{T(p.name, lang)}</h3>
                    <span className="tnum pill shrink-0 bg-cream text-[12px] text-muted">{String(p.n).padStart(2, '0')}</span>
                  </div>
                  <p className="t-cap mt-1 text-[12px]">
                    {p.place ? T(p.place, lang) : T(c.notStated, lang)}
                    {p.scope ? ` · ${T(p.scope, lang)}` : ''}
                  </p>
                  <dl className="mt-3 grid gap-1">
                    <div className="flex gap-2">
                      <dt className="t-cap shrink-0 text-[11px] uppercase tracking-wide">{T(c.contractor, lang)}</dt>
                      <dd className="text-[13px] leading-6 text-ink" dir="ltr">
                        {p.contractors.length ? p.contractors.join(' · ') : T(c.notStated, lang)}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="t-cap shrink-0 text-[11px] uppercase tracking-wide">{T(c.consultant, lang)}</dt>
                      <dd className="text-[13px] leading-6 text-ink" dir="ltr">
                        {p.consultants.length ? p.consultants.join(' · ') : T(c.notStated, lang)}
                      </dd>
                    </div>
                  </dl>
                </article>
              </li>
            ))}
          </ul>
          {list.length === 0 && (
            <p className="t-cap mt-6">{ar ? 'مفيش مشروع بالاسم ده.' : 'No project matches that.'}</p>
          )}
        </div>
      </section>

      <section className="pb-12">
        <div className="container-x">
          <div className="rounded-[24px] bg-paper p-5 md:p-8">
            <h2 className="t-h2 text-[24px] md:text-[28px]">
              {ar ? 'مشاريع باعتماد مستندي' : 'Projects with an approval document'}
            </h2>
            <p className="t-body mt-3 max-w-[64ch] text-muted">
              {ar
                ? 'دي المشاريع اللي في الملف لها مستند: خطاب اعتماد، أو ورقة مراجعة مستشار، أو قائمة موردين معتمدة. التواريخ المكتوبة هي تواريخ المستند نفسه.'
                : 'These are the projects the profile carries a document for: an approval letter, a consultant review sheet or an approved vendor list. The dates shown are the document dates.'}
            </p>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {DOCUMENTED.map((d, i) => (
                <li key={i} className="rounded-2xl bg-white p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[15px] font-semibold leading-7 text-ink">{T(d.name, lang)}</h3>
                    {d.date && (
                      <span className="tnum shrink-0 rounded-full bg-accent-soft px-3 py-1 text-[11px] font-semibold text-accent" dir="ltr">
                        {d.date}
                      </span>
                    )}
                  </div>
                  <p className="t-cap mt-2 text-[13px]">{T(d.doc, lang)}</p>
                  {(d.contractor || d.consultant) && (
                    <p className="t-cap mt-2 text-[12px]" dir="ltr">
                      {[d.contractor, d.consultant].filter(Boolean).join(' · ')}
                    </p>
                  )}
                  <p className="t-cap mt-1 text-[11px]">{d.page}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="container-x">
          <Reveal>
            <div className="rounded-[24px] bg-paper px-5 py-8 md:px-10">
              <h2 className="t-h2 text-[24px] md:text-[28px]">
                {ar ? 'المكاتب الاستشارية المعتمدة' : 'Accredited consultant offices'}
              </h2>
              <p className="t-cap mt-2 max-w-[60ch] text-[12px]">
                {ar
                  ? '٢١ مكتبًا من صفحة ١٥ في ملف الشركة. اللوجوهات زي ما هي في الملف، بأقصى جودة متاحة فيه.'
                  : '21 offices from page 15 of the company profile, at the best resolution the profile carries.'}
              </p>
              <ul className="grayscale-logos mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-7">
                {CONSULTANTS.map((p) => (
                  <li key={p.id} className="flex h-[72px] items-center justify-center rounded-xl bg-white p-2">
                    <img src={logoUrl(p)} alt={p.name} className="max-h-11 w-auto max-w-full object-contain" loading="lazy" />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-x">
          <Reveal>
            <div className="rounded-[24px] bg-paper px-5 py-8 md:px-10">
              <h2 className="t-h2 text-[24px] md:text-[28px]">
                {ar ? 'شركات المقاولات والمطوّرون' : 'Contractors and developers'}
              </h2>
              <p className="t-cap mt-2 max-w-[60ch] text-[12px]">
                {ar
                  ? '٢٤ شركة من صفحة ١٤. اللوجو الذهبي هو الهيئة الهندسية للقوات المسلحة، زي ما أكّدت.'
                  : '24 companies from page 14. The gold emblem is the Armed Forces Engineering Authority, as confirmed.'}
              </p>
              <ul className="grayscale-logos mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
                {CLIENTS.map((p) => (
                  <li key={p.id} className="flex h-[72px] items-center justify-center rounded-xl bg-white p-2">
                    <img src={logoUrl(p)} alt={p.name} className="max-h-11 w-auto max-w-full object-contain" loading="lazy" />
                  </li>
                ))}
              </ul>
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
