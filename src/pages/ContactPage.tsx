import { CONTACT } from '../content.js';
import { Link, T, type Lang } from '../components/ui';

export function ContactPage({ lang }: { lang: Lang }) {
  const ar = lang === 'ar';
  const rows = [
    { k: { ar: 'واتساب', en: 'WhatsApp' }, v: CONTACT.phoneDisplay, href: `https://wa.me/${CONTACT.whatsapp}`, ext: true, ltr: true },
    { k: { ar: 'تليفون', en: 'Phone' }, v: CONTACT.phoneDisplay, href: CONTACT.phoneHref, ext: false, ltr: true },
    { k: { ar: 'إيميل', en: 'Email' }, v: CONTACT.email, href: `mailto:${CONTACT.email}`, ext: false, ltr: true },
    { k: { ar: 'الموقع', en: 'Website' }, v: CONTACT.website, href: `https://${CONTACT.website}`, ext: true, ltr: true },
  ];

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
            <span>{ar ? 'التواصل' : 'Contact'}</span>
          </nav>
          <h1 className="t-display max-w-[16ch]">{ar ? 'كلّمنا' : 'Talk to us'}</h1>
          <p className="t-body mt-5 max-w-[48ch] text-muted">
            {ar
              ? 'أسرع طريق للمصنع واتساب. اكتب نوع المجاري والمقاسات والسماكة، وأي رسومات في نفس المحادثة.'
              : 'The fastest route to the factory is WhatsApp. Write the duct type, sizes and gauge, and send any drawings in the same conversation.'}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              {ar ? 'افتح واتساب' : 'Open WhatsApp'}
            </a>
            <a href={CONTACT.phoneHref} className="btn btn-ghost tnum" dir="ltr">{CONTACT.phoneDisplay}</a>
          </div>
        </div>
      </section>

      <section className="pb-12 md:pb-16">
        <div className="container-x grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="t-h2">{ar ? 'العنوان' : 'Address'}</h2>
            <p className="t-body mt-3 max-w-[40ch] text-ink">{T(CONTACT.address, lang)}</p>
            <a
              href={CONTACT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mt-4 inline-block text-[15px] font-medium"
            >
              {ar ? 'افتح على الخريطة' : 'Open in Maps'}
            </a>
            <div className="mt-8 border-t border-line pt-4">
              <p className="t-cap text-[12px]">{ar ? 'ساعات العمل' : 'Opening hours'}</p>
              <p className="mt-1 text-[15px] text-muted">
                {ar ? 'تُضاف — مش مذكورة في ملف الشركة.' : 'To be added — not stated in the company profile.'}
              </p>
            </div>
          </div>
          <div>
            <h2 className="t-h2">{ar ? 'بيانات التواصل' : 'Contact details'}</h2>
            <dl className="mt-3 border-t border-line">
              {rows.map((r, i) => (
                <div key={i} className="grid grid-cols-[110px_1fr] items-baseline gap-4 border-b border-line py-3">
                  <dt className="t-cap text-[12px]">{T(r.k, lang)}</dt>
                  <dd>
                    <a
                      href={r.href}
                      className={`link-line text-[15px] text-ink ${ar ? 'text-right' : 'text-left'}`}
                      {...(r.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      dir={r.ltr ? 'ltr' : undefined}
                    >
                      {r.v}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="t-cap mt-5 max-w-[46ch] text-[12px]">
              {ar
                ? 'بنصنّع ونورّد للمشاريع. مفيش بيع قطاعي من المصنع.'
                : 'We fabricate and supply for projects. There is no retail sale from the factory.'}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-deep py-12 text-white md:py-16">
        <div className="container-x flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="t-h2 max-w-[24ch] text-white">
              {ar ? 'عندك رسومات جاهزة؟' : 'Have drawings ready?'}
            </h2>
            <p className="mt-3 max-w-[42ch] text-[14px] leading-7 text-white/70">
              {ar
                ? 'ابعت الملفات على واتساب وهنرد بالعرض. مفيش فورم ومفيش رفع ملفات على الموقع.'
                : 'Send the files on WhatsApp and we answer with a quotation. No form, no uploads on the site.'}
            </p>
          </div>
          <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary bg-accent hover:bg-accent/90">
            {ar ? 'ابعت على واتساب' : 'Send on WhatsApp'}
          </a>
        </div>
      </section>
    </>
  );
}
