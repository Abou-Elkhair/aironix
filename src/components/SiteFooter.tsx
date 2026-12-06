import { CONTACT, FOOTER, HOME, NAV } from '../content.js';
import { Link, T, type Lang } from './ui';

export function SiteFooter({ lang }: { lang: Lang }) {
  const ar = lang === 'ar';
  return (
    <footer className="border-t border-line bg-paper">
      <div className="container-x py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="text-[19px] font-bold tracking-[0.2em] text-ink">AIRONIX</p>
            <p className="t-cap mt-3 max-w-[34ch]">{T(CONTACT.brandArabic, lang)}</p>
            <p className="mt-6 text-[13px] uppercase tracking-[0.14em] text-brand">{CONTACT.slogan}</p>
          </div>

          <div>
            <p className="t-cap mb-4 text-ink">{T(FOOTER.cols.products, lang)}</p>
            <ul className="space-y-2 text-[15px]">
              {HOME.products.items.map((p: any) => (
                <li key={p.id}>
                  <Link href={p.href} className="link-line">
                    {T(p.name, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="t-cap mb-4 text-ink">{T(FOOTER.cols.company, lang)}</p>
            <ul className="space-y-2 text-[15px]">
              {FOOTER.companyLinks.map((l: any) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-line">
                    {T(l.label, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="t-cap mb-4 text-ink">{T(FOOTER.cols.contact, lang)}</p>
            <ul className="space-y-2 text-[15px]">
              <li>
                <a href={CONTACT.phoneHref} className="link-line tnum inline-block" dir="ltr" dir="ltr">
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="link-line">
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${CONTACT.whatsapp}`} className="link-line" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={CONTACT.mapsUrl} className="link-line" target="_blank" rel="noopener noreferrer">
                  {ar ? 'الموقع على الخريطة' : 'Find us on the map'}
                </a>
              </li>
            </ul>
            <p className="t-cap mt-6 max-w-[26ch]">{T(CONTACT.address, lang)}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{T(FOOTER.rights, lang)}</p>
          <p className="tnum">
            {CONTACT.website}
          </p>
        </div>
      </div>
    </footer>
  );
}
