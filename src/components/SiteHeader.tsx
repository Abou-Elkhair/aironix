import { useState } from 'react';
import { CONTACT, NAV } from '../content.js';
import { Link, T, type Lang } from './ui';

export function SiteHeader({ lang, onToggleLang }: { lang: Lang; onToggleLang: () => void }) {
  const [open, setOpen] = useState(false);
  const ar = lang === 'ar';
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex shrink-0 items-baseline gap-2" ariaLabel="AIRONIX">
          <span className="text-[19px] font-bold tracking-[0.2em] text-ink">AIRONIX</span>
          <span className="t-cap hidden text-[12px] sm:inline">{ar ? 'لتكنولوجيا الهواء' : 'for Air Technology'}</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label={ar ? 'التنقل الرئيسي' : 'Main navigation'}>
          {NAV.map((n: any) => (
            <Link key={n.href} href={n.href} className="text-[15px] text-ink transition-colors hover:text-brand">
              {T(n.label, lang)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={CONTACT.phoneHref}
            className="t-cap tnum hidden text-[13px] text-ink hover:text-brand md:inline-block" dir="ltr"
          >
            {CONTACT.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={onToggleLang}
            className="rounded border border-line px-2 py-1 text-[13px] font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            aria-label={ar ? 'Switch to English' : 'التبديل إلى العربية'}
          >
            {ar ? 'EN' : 'ع'}
          </button>
          <Link href="/#rfq" className="btn btn-primary btn-sm hidden sm:inline-flex">
            {ar ? 'اطلب عرض سعر' : 'Request a quote'}
          </Link>
          <button
            type="button"
            className="lg:hidden"
            aria-expanded={open}
            aria-label={ar ? 'القائمة' : 'Menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <>
                  <path d="M3 7h18" />
                  <path d="M3 12h18" />
                  <path d="M3 17h18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-white lg:hidden">
          <nav className="container-x flex flex-col py-2">
            {NAV.map((n: any) => (
              <Link
                key={n.href}
                href={n.href}
                className="border-b border-line py-3 text-[16px] last:border-b-0"
                onClickCapture={() => setOpen(false)}
              >
                {T(n.label, lang)}
              </Link>
            ))}
            <Link href="/#rfq" className="btn btn-primary my-3" onClickCapture={() => setOpen(false)}>
              {ar ? 'اطلب عرض سعر' : 'Request a quote'}
            </Link>
            <a href={CONTACT.phoneHref} className="t-cap tnum pb-3 inline-block" dir="ltr" dir="ltr">
              {CONTACT.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
