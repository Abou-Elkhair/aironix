import { CONTACT, HOME } from '../content.js';
import { COZY } from '../site/cozy.js';
import { Link, T, type Lang } from '../components/ui';

const CONSULTANTS = [
  {
    who: 'EHAF Consulting Engineers',
    t: { ar: 'قائمة موردين معتمدة', en: 'Approved vendor list' },
    d: {
      ar: 'القسم 23 — التكييف والتهوية. المنتج Metal Duct، المصنّع Aironix، المنشأ مصر. إصدار EHAF-QS-V.L، يوليو 2022، Rev C0، ورقة 10/19.',
      en: 'Division 23, heating, ventilating and air conditioning. Product: metal duct. Manufacturer: Aironix. Origin: Egypt. Document EHAF-QS-V.L, July 2022, Rev C0, sheet 10/19.',
    },
    src: 'p-018',
  },
  {
    who: 'ACE Consulting Engineers',
    t: { ar: 'خطاب اعتماد', en: 'Approval letter' },
    d: {
      ar: 'بتاريخ 15 سبتمبر 2022: دكتات مجلفنة وسوداء، دامبرز ألومنيوم، وصلة مرنة كانفاس، فتحات هواء، وأبواب كشف على الدكتات.',
      en: 'Dated 15 September 2022: galvanized and black steel duct, aluminium volume dampers, canvas flexible connector, air outlets and duct access doors.',
    },
    src: 'p-019',
  },
];

const TESTS = [
  {
    lab: { ar: 'جامعة القاهرة — هندسة', en: 'Cairo University — Engineering' },
    t: { ar: 'قياس سماكة الجلفنة', en: 'Zinc coating thickness' },
    d: { ar: 'قياسات بالميكرون: 29 و25 و54 في تقرير، و20 و22.8 و42.8 في تقرير تاني.', en: 'Micron readings: 29, 25 and 54 on one report; 20, 22.8 and 42.8 on another.' },
    src: { ar: 'ص 63–64', en: 'pp. 63–64' },
  },
  {
    lab: { ar: 'مركز تطوير البحث — DRTPC', en: 'DRTPC, Cairo University' },
    t: { ar: 'اختبارات حريق', en: 'Fire tests' },
    d: { ar: 'BS 476 جزء 4 وجزء 24، وISO 5658-2:2006 لانتشار اللهب، واختبار على AMCA 500-D-2012.', en: 'BS 476 parts 4 and 24, ISO 5658-2:2006 for flame spread, and a test to AMCA 500-D-2012.' },
    src: { ar: 'ص 65–79', en: 'pp. 65–79' },
  },
  {
    lab: { ar: 'SGS', en: 'SGS' },
    t: { ar: 'UL 94 تصنيف V-0', en: 'UL 94, V-0' },
    d: { ar: 'تقرير GZIN1911059431PS بتاريخ 2 ديسمبر 2019، تصنيف V-0 على عينة 0.40–0.45 مم.', en: 'Report GZIN1911059431PS dated 2 December 2019, V-0 on a 0.40–0.45 mm specimen.' },
    src: { ar: 'ص 80–86', en: 'pp. 80–86' },
  },
  {
    lab: { ar: 'SGS', en: 'SGS' },
    t: { ar: 'مقاومة القطع والشد', en: 'Tear and tensile strength' },
    d: { ar: 'تقرير GZIN1911059435PS بتاريخ 12 نوفمبر 2019: ISO 6383-1:2015 وISO 527-2 و527-3 على عينة 0.42 مم.', en: 'Report GZIN1911059435PS dated 12 November 2019: ISO 6383-1:2015 and ISO 527-2 / 527-3 on a 0.42 mm specimen.' },
    src: { ar: 'ص 87–98', en: 'pp. 87–98' },
  },
];

const MILLS = [
  { n: 'Galva Metal', d: { ar: 'لفائف صاج مجلفن، EN 10143 وDX51D، اختبار ميكانيكي EN 10002-1 وكيميائي ASTM E415. تواريخ يوليو 2022.', en: 'Prime galvanized low carbon steel coils to EN 10143 and DX51D, mechanical test EN 10002-1, chemical ASTM E415, July 2022.' } },
  { n: 'KAMA Coating', d: { ar: 'نفس بند الصاج، بشهادة منشأ.', en: 'The same steel specification, with a certificate of origin.' } },
  { n: 'Elsie Manufacturing', d: { ar: 'شهادة مطابقة ومنشأ، بند مصنّع على UL 33.', en: 'Certificate of conformance and origin, items manufactured to UL 33.' } },
];

export function ApprovalsPage({ lang }: { lang: Lang }) {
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
            <span>{ar ? 'الاعتمادات' : 'Approvals'}</span>
          </nav>
          <h1 className="t-display max-w-[20ch]">{ar ? 'الاعتمادات والاختبارات' : 'Approvals and tests'}</h1>
          <p className="t-body mt-5 max-w-[56ch] text-muted">
            {ar
              ? 'كل حاجة هنا مكتوبة في ملف الشركة بالاسم والتاريخ والصفحة. ومفيش شهادة ISO باسم إيرونيكس نفسها: علامات الـISO اللي في الملف على خطابات موردين الصاج، مش علينا.'
              : 'Everything here is printed in the company profile with its name, date and page. There is no ISO certificate issued to Aironix itself: the ISO marks in the profile sit on the steel suppliers’ letterheads, not on ours.'}
          </p>
        </div>
      </section>

      <section className="pb-12">
        <div className="container-x">
          <h2 className="t-h2">{ar ? 'اعتمادات استشاريين' : 'Consultant approvals'}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {CONSULTANTS.map((c, i) => (
              <div key={i} className="border-t border-line pt-5">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="ltr-label tnum text-[12px] font-semibold uppercase tracking-wide text-brand" dir="ltr">{c.who}</p>
                  <span className="tnum t-cap text-[11px]">{c.src}</span>
                </div>
                <h3 className="t-h3 mt-1">{T(c.t, lang)}</h3>
                <p className="t-body mt-2 max-w-[46ch] text-muted">{T(c.d, lang)}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="container-x">
          <p className="t-cap mt-6 max-w-[70ch] text-[13px]">
            {ar
              ? 'وفي مراجعات واعتمادات على المشاريع من ص 20 لـ 57: EHAF، ECG، Khatib & Alami، Sabbour، Kafrawy، Diaa، Associated Consultant.'
              : 'Submittal returns and approvals across the projects fill pp. 20–57: EHAF, ECG, Khatib & Alami, Sabbour, Kafrawy, Diaa and Associated Consultant.'}
          </p>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container-x">
          <h2 className="t-h2">{ar ? 'شهادات الخامات' : 'Material certificates'}</h2>
          <p className="t-body mt-3 max-w-[56ch] text-muted">
            {ar
              ? 'دي شهادات موردين الصاج اللي بييجوا مع التوريدة، مش شهادات للمصنع.'
              : 'These are the steel suppliers’ certificates that come with a delivery, not certificates for the factory.'}
          </p>
          <ul className="mt-7 border-t border-line">
            {MILLS.map((m, i) => (
              <li key={i} className="grid gap-1 border-b border-line py-4 md:grid-cols-[220px_1fr] md:gap-8">
                <span className="ltr-label text-[15px] font-semibold text-ink" dir="ltr">{m.n}</span>
                <span className="text-[14px] leading-7 text-muted">{T(m.d, lang)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-x">
          <h2 className="t-h2">{ar ? 'اختبارات معامل مستقلة' : 'Independent laboratory tests'}</h2>
          <div className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {TESTS.map((t, i) => (
              <div key={i} className="border-t border-line pt-4">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="ltr-label tnum text-[12px] font-semibold uppercase tracking-wide text-brand" dir="ltr">{T(t.lab, lang)}</p>
                  <span className="tnum t-cap text-[11px]">{T(t.src, lang)}</span>
                </div>
                <h3 className="t-h3 mt-1">{T(t.t, lang)}</h3>
                <p className="mt-2 max-w-[44ch] text-[14px] leading-7 text-muted">{T(t.d, lang)}</p>
              </div>
            ))}
          </div>
          <p className="t-cap mt-8 max-w-[62ch] text-[13px]">
            {ar
              ? 'مفيش عضوية اتحاد أو جمعية باسم إيرونيكس في الملف. لو عندك شهادة أو عضوية مش موجودة هنا، ابعتها وهنحطها بنفس الشكل.'
              : 'No association or chamber membership is claimed anywhere in the profile. If you hold a certificate or membership that is not here, send it and we will add it in the same form.'}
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
            <Link href="/#rfq" className="btn btn-primary bg-accent hover:bg-accent/90">{T(HOME.hero.cta1, lang)}</Link>
            <a href={CONTACT.phoneHref} className="tnum text-[15px] text-white/80 hover:text-white" dir="ltr">{CONTACT.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </>
  );
}
