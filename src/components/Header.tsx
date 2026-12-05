import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY } from '../data.js';

export type Language = 'ar' | 'en';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  navCopy: {
    products: string;
    calculator: string;
    projects: string;
    quality: string;
    rfq: string;
  };
  langToggleLabel: string;
  langToggleAria: string;
}

export function Header({
  lang,
  onToggleLang,
  navCopy,
  langToggleLabel,
  langToggleAria,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#products', label: navCopy.products },
    { href: '#calculator', label: navCopy.calculator },
    { href: '#projects', label: navCopy.projects },
    { href: '#quality', label: navCopy.quality },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-[#0E777F]/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Official AIRONIX Brand Logo */}
        <a
          href="#top"
          className="inline-flex items-center shrink-0 min-h-[44px] py-1 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0583C]"
        >
          <img
            src={COMPANY.logoPath}
            alt={`${COMPANY.brandName} — ${COMPANY.slogan}`}
            className="h-9 md:h-11 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#2E3D40]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="min-h-[44px] inline-flex items-center py-2 hover:text-[#0A5C63] hover:underline underline-offset-8 decoration-2 decoration-[#F0583C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0583C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switch + Primary Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={langToggleAria}
            className="min-h-[44px] min-w-[44px] px-3 py-2 text-sm font-semibold text-[#0A5C63] border border-[#0E777F]/30 rounded-lg hover:bg-[#F2F9FA] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0583C]"
          >
            {langToggleLabel}
          </button>

          <a
            href="#rfq"
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-sm font-bold text-white bg-[#DC4429] hover:bg-[#BF351D] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5C63]"
          >
            {navCopy.rfq}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen
                ? lang === 'ar'
                  ? 'إغلاق القائمة'
                  : 'Close menu'
                : lang === 'ar'
                  ? 'فتح القائمة'
                  : 'Open menu'
            }
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#0A5C63] border border-[#0E777F]/30 rounded-lg hover:bg-[#F2F9FA] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0583C]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile Navigation'}
          className="md:hidden border-t border-[#0E777F]/15 bg-white px-4 py-3 flex flex-col gap-1"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] flex items-center px-2 text-base font-medium text-[#0A5C63] hover:bg-[#F2F9FA] rounded-md"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#rfq"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-1 min-h-[44px] flex items-center justify-center text-base font-bold text-white bg-[#DC4429] hover:bg-[#BF351D] rounded-lg"
          >
            {navCopy.rfq}
          </a>
        </nav>
      )}
    </header>
  );
}
