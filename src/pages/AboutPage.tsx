import { CONTACT, HOME } from '../content.js';
import { COZY } from '../site/cozy.js';
import { Link, Reveal, T, type Lang } from '../components/ui';

const SECTORS = [
  { ar: 'مباني إدارية ومكاتب', en: 'Offices and commercial buildings' },
  { ar: 'مصانع ومنشآت صناعية', en: 'Factories and industrial plants' },
  { ar: 'أبراج سكنية ومجمعات', en: 'Residential towers and compounds' },
  { ar: 'مستشفيات ورعاية صحية', en: 'Hospitals and healthcare' },
  { ar: 'مدارس وجامعات', en: 'Schools and universities' },
  { ar: 'مولات وتجزئة', en: 'Malls and retail' },
  { ar: 'فنادق', en: 'Hotels' },
];

export function AboutPage({ lang }: { lang: Lang }) {
  const ar = lang === 'ar';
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
            <span>{ar ? 'الشركة' : 'Company'}</span>
          </nav>
          <h1 className="t-display max-w-[20ch]">{ar ? 'إيرونيكس، من 2021' : 'Aironix, since 2021'}</h1>
          <p className="t-body mt-5 max-w-[54ch] text-muted">
            {ar
              ? 'مصنع دكتات هواء في التجمع الخامس. بنشتغل مع مكاتب استشارية وشركات مقاولات، من الرسم للاعتماد للتسليم.'
              : 'A sheet-metal duct factory in Fifth Settlement. We work with consultants and contractors, from drawing to approval to delivery.'}
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="container-x grid grid-cols-2 gap-x-6 gap-y-7 py-8 md:grid-cols-4 md:py-10">
          {[
            { k: { ar: 'التأسيس', en: 'Established' }, v: { ar: '2021', en: '2021' } },
            { k: { ar: 'الموقع', en: 'Location' }, v: { ar: 'التجمع الخامس، القاهرة الجديدة', en: 'Fifth Settlement, New Cairo' } },
            { k: { ar: 'القطاعات', en: 'Sectors' }, v: { ar: '7 قطاعات', en: '7 sectors' } },
            { k: { ar: 'الشعار', en: 'Slogan' }, v: { ar: 'كل نفس بيمر فينا', en: 'Every breath flows through us' } },
          ].map((f, i) => (
            <div key={i} className="border-t border-line pt-3">
              <dt className="t-cap text-[12px]">{T(f.k, lang)}</dt>
              <dd className="mt-1 text-[15px] font-medium leading-7 text-ink">{T(f.v, lang)}</dd>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-16">
          <h2 className="t-h2">{ar ? 'بنشتغل في إيه' : 'What we build for'}</h2>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {SECTORS.map((s, i) => (
              <li key={i} className="border-b border-line pb-3 text-[15px] leading-7 text-ink">
                {T(s, lang)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-16">
          <div>
            <h2 className="t-h2">{ar ? 'المهمة والرؤية' : 'Mission and vision'}</h2>
            <p className="t-cap mt-2 text-[12px]">{ar ? 'ملف الشركة ص 2 و5' : 'Profile pp. 2, 5'}</p>
          </div>
          <div className="border border-dashed border-line bg-cream p-6">
            <p className="t-body max-w-[54ch] text-muted">
              {ar
                ? 'نص المهمة والرؤية والقيم موجود في ملف الشركة، ومكتوب بصيغة عامة. مش هننقله ولا هنكتب نسخة من عندنا: لما تبعت الصيغة اللي عايزها، هتتحط هنا زي ما هي.'
                : 'The mission, vision and values are in the profile, written in general terms. We will not rewrite them: send the wording you want and it goes here as written.'}
            </p>
            <p className="t-cap mt-4 text-[12px]">{ar ? 'مكان محجوز — محتاج النص من صاحب الشركة' : 'Placeholder — the text is needed from the owner'}</p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-16">
          <h2 className="t-h2">{ar ? 'الصور' : 'Photographs'}</h2>
          <div>
            <p className="t-body max-w-[54ch] text-muted">
              {ar
                ? 'ملف الشركة مفيهوش صور للمصنع ولا للماكينات ولا للفريق. الصور اللي في الموقع هي الصور الحقيقية الوحيدة اللي في الملف، ومصوّرة أبيض وأسود بجودة محدودة.'
                : 'The profile has no photographs of the factory, the machines or the team. The photos on this site are the only real ones in the profile, black and white and low resolution.'}
            </p>
            <p className="t-cap mt-4 max-w-[54ch] text-[13px]">
              {ar
                ? 'لو عندك صور للمصنع أو لخط التصنيع، ابعتها وهنستبدل الأماكن الفاضية بيها.'
                : 'If you have photos of the factory or the line, send them and they replace the empty spaces.'}
            </p>
            <Link href="/#rfq" className="link-underline mt-6 inline-block text-[15px] font-medium">
              {ar ? 'كلّمنا على واتساب' : 'Message us on WhatsApp'}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-deep py-12 text-white md:py-16">
        <div className="container-x flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="t-h2 max-w-[24ch] text-white">{T(COZY.closing.title, lang)}</h2>
            <p className="mt-3 max-w-[42ch] text-[14px] leading-7 text-white/70">{T(COZY.closing.sub, lang)}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/#rfq" className="btn btn-primary bg-accent hover:bg-accent/90">{T(HOME.hero.cta1, lang)}</Link>
            <a href={CONTACT.phoneHref} className="tnum text-[15px] text-white/80 hover:text-white" dir="ltr">{CONTACT.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </>
  );
}
