import { CONTACT, HOME } from '../content.js';
import { COZY } from '../site/cozy.js';
import { Link, Reveal, T, type Lang } from '../components/ui';

const CAPS = [
  {
    t: { ar: 'رسومات تصنيع', en: 'Shop drawings' },
    d: { ar: 'رسم لكل قطعة بأبعادها ووصلة كل جزء، على جداول SMACNA.', en: 'A drawing for every piece, with its dimensions and joint, to the SMACNA tables.' },
    li: [
      { ar: 'تفصيل الوصلات والفلانشات', en: 'Joint and flange detail' },
      { ar: 'أبعاد حسب الرسم المعتمد', en: 'Dimensions to the approved drawing' },
      { ar: 'تسمية كل قطعة قبل الشحن', en: 'Every piece tagged before dispatch' },
    ],
    src: { ar: 'ص 128 · 151 · 167', en: 'pp. 128 · 151 · 167' },
  },
  {
    t: { ar: 'جداول تصنيع الدكتات', en: 'Duct construction sheets' },
    d: { ar: 'Duct Construction Data Sheets للمستطيل المجلفن والدائري والأسود.', en: 'Duct construction data sheets for galvanized rectangular, round and black steel.' },
    li: [
      { ar: 'سماكة ووصلة لكل فئة ضغط', en: 'Gauge and joint for each pressure class' },
      { ar: 'تقوية حسب أطول ضلع', en: 'Reinforcement by longest side' },
      { ar: 'رقم الصفحة على كل جدول', en: 'Page reference on every table' },
    ],
    src: { ar: 'ص 99 · 114 · 119', en: 'pp. 99 · 114 · 119' },
  },
  {
    t: { ar: 'اعتماد الخامات', en: 'Material approvals' },
    d: { ar: 'شهادات ميل وشهادات منشأ من موردي الصاج، وقياس جلفنة من معمل مستقل.', en: 'Mill test certificates and certificates of origin from the steel suppliers, plus zinc-coating measurements from an independent lab.' },
    li: [
      { ar: 'Galva Metal · KAMA Coating', en: 'Galva Metal · KAMA Coating' },
      { ar: 'قياس سماكة الجلفنة — جامعة القاهرة', en: 'Zinc thickness — Cairo University' },
      { ar: 'شهادة منشأ لكل توريدة', en: 'Certificate of origin per delivery' },
    ],
    src: { ar: 'ص 59 · 62 · 63', en: 'pp. 59 · 62 · 63' },
  },
  {
    t: { ar: 'متابعة الاعتماد', en: 'Approval follow-up' },
    d: { ar: 'بنمشي ورا الاعتماد مع الاستشاري لحد ما يرجع موافق عليه.', en: 'We follow the approval with the consultant until it comes back approved.' },
    li: [
      { ar: 'قائمة موردين معتمدة — EHAF', en: 'Approved vendor list — EHAF' },
      { ar: 'خطاب اعتماد — ACE', en: 'Approval letter — ACE' },
      { ar: 'مراجعات عبر المشاريع', en: 'Submittal returns across projects' },
    ],
    src: { ar: 'ص 18 · 19 · 20–57', en: 'pp. 18 · 19 · 20–57' },
  },
];

const FILES = [
  { t: { ar: 'البروفايل الكامل — 196 صفحة', en: 'Company profile — 196 pages' }, m: 'PDF', src: { ar: 'الملف', en: 'Profile' } },
  { t: { ar: 'جدول تصنيع الدكتات المجلفن', en: 'Galvanized duct construction sheet' }, m: 'PDF', src: { ar: 'ص 100 و102', en: 'pp. 100, 102' } },
  { t: { ar: 'جدول الدكتات الدائرية', en: 'Round duct construction sheet' }, m: 'PDF', src: { ar: 'ص 115', en: 'p. 115' } },
  { t: { ar: 'جدول الأسود الملحوم', en: 'Welded black steel sheet' }, m: 'PDF', src: { ar: 'ص 120', en: 'p. 120' } },
  { t: { ar: 'نماذج اعتماد ومراجعات استشاريين', en: 'Approvals and consultant returns' }, m: 'PDF', src: { ar: 'ص 20–57', en: 'pp. 20–57' } },
  { t: { ar: 'شهادات الميل والمنشأ', en: 'Mill test and origin certificates' }, m: 'PDF', src: { ar: 'ص 59–62', en: 'pp. 59–62' } },
];

const STANDARDS = ['SMACNA', 'ASHRAE', 'NFPA 90A', 'NFPA 96', 'AMCA 500-D'];

export function TechnicalOfficePage({ lang }: { lang: Lang }) {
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
            <span>{ar ? 'المكتب الفني' : 'Technical office'}</span>
          </nav>
          <h1 className="t-display max-w-[22ch]">
            {ar ? 'المكتب الفني بيحوّل الرسم لدكتات معتمدة' : 'The technical office turns a drawing into approved ductwork'}
          </h1>
          <p className="t-body mt-5 max-w-[54ch] text-muted">
            {ar
              ? 'قبل أي قص: بنقرا الرسومات والجداول، بنعمل رسم تصنيع لكل قطعة، وبنطلّع ملف الاعتماد للاستشاري. تفاصيل الشغل في بروفايلنا ص 128 و151 و167.'
              : 'Before anything is cut, we read the drawings and schedules, make a shop drawing for every piece, and send the submittal file to the consultant. The profile describes this on pp. 128, 151 and 167.'}
          </p>
        </div>
      </section>

      <section className="pb-12 md:pb-16">
        <div className="container-x grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {CAPS.map((c, i) => (
            <div key={i} className="border-t border-line pt-5">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="t-h3">{T(c.t, lang)}</h2>
                <span className="tnum t-cap text-[11px]">{T(c.src, lang)}</span>
              </div>
              <p className="t-body mt-2 max-w-[46ch] text-muted">{T(c.d, lang)}</p>
              <ul className="mt-3 space-y-1">
                {c.li.map((l, j) => (
                  <li key={j} className="flex items-baseline gap-2 text-[14px] leading-7 text-ink">
                    <span aria-hidden className="text-accent">·</span>
                    <span>{T(l, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container-x">
          <h2 className="t-h2">{ar ? 'الملفات' : 'Files'}</h2>
          <p className="t-body mt-3 max-w-[56ch] text-muted">
            {ar
              ? 'الملفات اللي بنبعت منها للاستشاري. اطلب اللي محتاجه على واتساب وبنبعته مع العرض.'
              : 'These documents exist in the printed profile. The digital copies go here once they are ready. We will not post a file that is not ours.'}
          </p>
          <ul className="mt-7 border-t border-line">
            {FILES.map((f, i) => (
              <li key={i} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 border-b border-line py-4 md:grid-cols-[1.8fr_1fr_auto_auto] md:gap-8">
                <span className="text-[15px] font-medium leading-7 text-ink">{T(f.t, lang)}</span>
                <span className="t-cap text-[12px]">{T(f.src, lang)}</span>
                <span className="tnum t-cap hidden text-[12px] md:block">{f.m}</span>
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(`${T(f.t, lang)} — ${T(f.src, lang)}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-blush px-3 py-1 text-[11px] font-semibold text-accent hover:bg-accent hover:text-white"
                >
                  {T({ ar: 'اطلبه على واتساب', en: 'Request it on WhatsApp' }, lang)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="container-x">
          <p className="t-kicker">{ar ? 'المعايير اللي بنشتغل بيها' : 'Standards named in the profile'}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {STANDARDS.map((s) => (
              <li key={s} className="tnum rounded-full border border-line bg-white px-4 py-2 text-[13px] font-medium text-ink" dir="ltr">
                {s}
              </li>
            ))}
          </ul>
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
