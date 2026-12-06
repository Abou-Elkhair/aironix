import { CONTACT, HOME } from '../content.js';
import { COZY } from '../site/cozy.js';
import { Accordion } from '../components/Accordion';
import { Link, Reveal, T, type Lang } from '../components/ui';

const MACHINES = [
  {
    n: 'Coil Line',
    t: { ar: 'المجاري المستطيلة', en: 'Rectangular duct' },
    d: { ar: 'بتفرد اللفة وتشكّل المستطيل بعرض قياسي 1220 مم.', en: 'Uncoils and forms the rectangle at a 1220 mm standard width.' },
    src: 'p-128',
  },
  {
    n: 'Plasma',
    t: { ar: 'الوصلات والمصنوعات', en: 'Fittings' },
    d: { ar: 'قص بلازما للأكواع والمخاريط والصناديق.', en: 'Plasma cutting for elbows, tapers and plenum boxes.' },
    src: 'p-131',
  },
  {
    n: 'Welding',
    t: { ar: 'الأسود والستانلس', en: 'Black steel and stainless' },
    d: { ar: 'لحام المجاري المقاومة للحريق وسحب الدخان.', en: 'Welding fire-rated and smoke-extract duct.' },
    src: 'p-120',
  },
  {
    n: 'Spiro Tubeformer',
    t: { ar: 'الدائري الحلزوني', en: 'Spiral round' },
    d: { ar: 'بتلف الصاج لماسورة حلزونية بطول 3000 مم.', en: 'Rolls the strip into a spiral tube at a 3000 mm length.' },
    src: 'p-115',
  },
];

const STEPS = [
  { t: { ar: 'استلام الرسومات', en: 'Drawings received' }, d: { ar: 'بنستلم الرسومات والجداول والكميات من الاستشاري أو المقاول.', en: 'The drawings, schedules and quantities arrive from the consultant or the contractor.' } },
  { t: { ar: 'مراجعة فنية', en: 'Technical review' }, d: { ar: 'بنراجع المقاسات والضغوط والسماكات، وبنحدد الوصلة والتقوية.', en: 'We check sizes, pressures and gauges, and fix the joint and reinforcement.' } },
  { t: { ar: 'اعتماد', en: 'Approval' }, d: { ar: 'الرسومات والخامات بتروح للاستشاري للاعتماد قبل أي قص.', en: 'Drawings and materials go to the consultant for approval before anything is cut.' } },
  { t: { ar: 'تصنيع', en: 'Fabrication' }, d: { ar: 'قص وتشكيل وتجميع على الماكينات المذكورة فوق.', en: 'Cut, formed and assembled on the machines above.' } },
  { t: { ar: 'فحص وتسليم', en: 'Inspection and delivery' }, d: { ar: 'فحص الأبعاد والوصلات، تسمية كل قطعة، وتسليم بملف وشهادات.', en: 'Dimensions and joints checked, every piece tagged, delivered with the file and certificates.' } },
];

const FAQ = [
  {
    q: { ar: 'إيه أنواع المجاري اللي بتصنّعوها؟', en: 'What duct types do you make?' },
    a: {
      ar: 'تمان عائلات: مستطيل مجلفن، حلزوني دائري، دائري طولي، أسود ملحوم للحريق، مطابخ NFPA 96، ستانلس 304 و316L، وصلات ومصنوعات، ودامبرز VCD1–VCD5.',
      en: 'Eight families: galvanized rectangular, spiral round, longitudinal round, welded black steel for fire and smoke, NFPA 96 kitchen extract, 304 and 316L stainless, fittings and sheet-metal work, and VCD1–VCD5 dampers.',
    },
  },
  {
    q: { ar: 'بتصنّعوا على مواصفة المشروع؟', en: 'Do you build to the project specification?' },
    a: {
      ar: 'أيوه. المعايير المذكورة في الملف: SMACNA وASHRAE وNFPA 90A وNFPA 96 وAMCA 500-D. الجداول الفنية في صفحة المواصفات فيها رقم الصفحة لكل جدول.',
      en: 'Yes. The standards named in the profile are SMACNA, ASHRAE, NFPA 90A, NFPA 96 and AMCA 500-D. Every table on the specifications page carries its profile page number.',
    },
  },
  {
    q: { ar: 'بتدوا شهادات خامات مع التوريدة؟', en: 'Do you supply material certificates with a delivery?' },
    a: {
      ar: 'شهادات ميل وشهادات منشأ من مورد الصاج، وقياسات جلفنة من معمل مستقل. الشهادات دي بتاعة الموردين، مش شهادات ISO للمصنع.',
      en: 'Mill test certificates and certificates of origin from the steel supplier, plus zinc-coating measurements from an independent lab. Those are the suppliers’ certificates, not ISO certificates for the factory.',
    },
  },
  {
    q: { ar: 'مدة التوريد كام؟', en: 'What is the lead time?' },
    a: {
      ar: 'مش معلنة في ملف الشركة، ومش هنجيب رقم من عندنا. المدة بتتحدد في العرض حسب المقاس والكمية، وبنكتبها في العرض نفسه.',
      en: 'Not stated in the company profile, and we will not make a number up. It is set in the quotation by size and quantity, and written into the quotation itself.',
    },
  },
  {
    q: { ar: 'في حد أدنى للطلب؟', en: 'Is there a minimum order?' },
    a: {
      ar: 'مش مذكور في الملف. اسأل على واتساب واكتب المقاسات، وهنرد بالتفاصيل.',
      en: 'Not stated in the profile. Ask on WhatsApp with the sizes and we will answer with the details.',
    },
  },
  {
    q: { ar: 'بتوصلوا فين؟', en: 'Where do you deliver?' },
    a: {
      ar: 'كل المشاريع اللي في قائمة المراجع في مصر. التوريد برّه مصر مش مذكور في الملف، فمش هنأكده من غير ما نسأل.',
      en: 'Every project in the reference list is in Egypt. Delivery outside Egypt is not stated in the profile, so we will not confirm it without asking.',
    },
  },
  {
    q: { ar: 'أبعت المقاسات إزاي؟', en: 'How do I send sizes?' },
    a: {
      ar: 'على واتساب على الرقم اللي في الموقع. اكتب نوع المجاري والمقاسات والسماكة، وأي رسومات أو جداول تبعتها في نفس المحادثة.',
      en: 'On WhatsApp, to the number on the site. Write the duct type, sizes and gauge, and send any drawings or schedules in the same conversation.',
    },
  },
];

export function ProcessPage({ lang }: { lang: Lang }) {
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
            <span>{ar ? 'التصنيع' : 'Fabrication'}</span>
          </nav>
          <h1 className="t-display max-w-[18ch]">{ar ? 'من اللفة للاعتماد' : 'From coil to approval'}</h1>
          <p className="t-body mt-5 max-w-[54ch] text-muted">
            {ar
              ? 'أربع ماكينات بأسمائها في ملف الشركة، وكل قطعة بتعدّي على فحص قبل ما تتسلّم.'
              : 'Four machines named in the company profile, and every piece is inspected before it is delivered.'}
          </p>
        </div>
      </section>

      <section className="pb-12 md:pb-16">
        <div className="container-x">
          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {MACHINES.map((m, i) => (
              <div key={i} className="border-t border-line pt-4">
                <p className="ltr-label tnum text-[12px] font-semibold uppercase tracking-wide text-brand" dir="ltr">{m.n}</p>
                <h2 className="t-h3 mt-1">{T(m.t, lang)}</h2>
                <p className="mt-2 max-w-[34ch] text-[14px] leading-7 text-muted">{T(m.d, lang)}</p>
                <p className="tnum t-cap mt-2 text-[11px]">{m.src}</p>
              </div>
            ))}
          </div>
          <p className="t-cap mt-7 max-w-[62ch] text-[13px]">
            {ar
              ? 'وفيه برضه برامج MEP للـnesting وتسمية القطع (ص 128 و151 و167). مفيش أرقام طاقة إنتاجية في الملف، فمفيش أرقام هنا.'
              : 'MEP software handles nesting and tagging (pp. 128, 151 and 167). The profile gives no capacity figures, so none appear here.'}
          </p>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container-x">
          <h2 className="t-h2">{ar ? 'خمس خطوات' : 'Five steps'}</h2>
          <ol className="mt-8 grid gap-x-8 gap-y-8 md:grid-cols-5">
            {STEPS.map((s, i) => (
              <li key={i} className="border-t-2 border-brand pt-4">
                <span className="tnum text-[13px] font-semibold text-accent">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="t-h3 mt-1">{T(s.t, lang)}</h3>
                <p className="mt-2 text-[14px] leading-7 text-muted">{T(s.d, lang)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-16">
          <div>
            <p className="t-kicker">{ar ? 'أسئلة بتتكرر' : 'Asked often'}</p>
            <h2 className="t-h2 mt-3">{ar ? 'اللي بيسأل عنه المقاول' : 'What contractors ask'}</h2>
            <p className="t-cap mt-3 max-w-[34ch] text-[13px]">
              {ar
                ? 'الإجابات من الملف. اللي الملف ساكت عنه، مكتوب إنه مش معلن.'
                : 'Answers from the profile. Where the profile is silent, the answer says so.'}
            </p>
          </div>
          <Accordion items={FAQ.map((f) => ({ q: T(f.q, lang), a: T(f.a, lang) }))} />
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
