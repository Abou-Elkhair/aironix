import { Award, CheckCircle2, FileCheck2, ShieldCheck } from 'lucide-react';
import {
  CERTIFICATION_BADGES,
  CLIENT_LOGOS,
  PARTNERS_LOGOS,
  TRUST_CREDENTIALS,
} from '../data.js';
import type { Language } from './Header';

interface TrustAndClientsSectionProps {
  lang: Language;
  copy: {
    kicker: string;
    title: string;
    subtitle: string;
    certsTitle: string;
    clientsTitle: string;
    clientsSubtitle: string;
    partnersTitle: string;
    partnersSubtitle: string;
  };
}

const CREDENTIAL_ICONS = [ShieldCheck, Award, FileCheck2];

export function TrustAndClientsSection({ lang, copy }: TrustAndClientsSectionProps) {
  return (
    <section
      id="clients"
      className="scroll-mt-16 py-14 md:py-20 bg-[#E8F1F3] border-b border-[#0E777F]/20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12 md:space-y-14">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#C4371F] mb-2">{copy.kicker}</p>
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#063A3F] mb-3"
            style={{ textWrap: 'balance' }}
          >
            {copy.title}
          </h2>
          <p className="text-[#2E3D40] text-base leading-relaxed">{copy.subtitle}</p>
        </div>

        {/* 1. Deep Petrol ISO Certifications, International Standards & 3rd-Party Lab Proof */}
        <div className="bg-gradient-to-br from-[#042327] via-[#063A3F] to-[#084D52] text-white border border-[#0E777F]/40 rounded-2xl p-5 sm:p-8 space-y-7 shadow-lg shadow-[#042327]/10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-6 border-b border-white/15">
            <div className="max-w-md">
              <h3 className="text-lg sm:text-xl font-bold text-white">{copy.certsTitle}</h3>
              <p className="text-sm text-[#CBE3E7] mt-1.5 leading-relaxed">
                {lang === 'ar'
                  ? 'أنظمة إدارة الجودة والسلامة المعتمدة والمطابقة للمواصفات القياسية العالمية.'
                  : 'Certified quality, environmental, and safety management systems aligned with global HVAC standards.'}
              </p>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3 flex-1">
              {CERTIFICATION_BADGES.map((badge) => {
                const shortCode = badge.id.toUpperCase().replace('-', ' ');
                return (
                  <div
                    key={badge.id}
                    className="bg-white/95 border border-white/30 rounded-lg p-2.5 h-22 flex flex-col items-center justify-between gap-1 hover:border-[#F0583C] transition-colors"
                  >
                    <img
                      src={badge.imagePath}
                      alt={badge.name[lang]}
                      title={badge.name[lang]}
                      loading="lazy"
                      decoding="async"
                      className="max-h-11 max-w-full object-contain my-auto"
                    />
                    <span
                      dir="ltr"
                      className="text-[11px] font-bold tracking-wide text-[#042327] tabular-nums"
                    >
                      {shortCode}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {TRUST_CREDENTIALS.map((cred, idx) => {
              const Icon = CREDENTIAL_ICONS[idx] || CheckCircle2;
              return (
                <div
                  key={cred.id}
                  className="bg-white/[0.08] border border-white/15 rounded-xl p-4 sm:p-5 flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F0583C]/20 border border-[#F0583C]/35 text-[#FFB4A6] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-white leading-snug mb-1.5">
                      {cred.title[lang]}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#CBE3E7] leading-relaxed">
                      {cred.desc[lang]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Major Clients, Banks & Real Estate Developers */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-5">
            <div className="max-w-3xl">
              <h3 className="text-xl sm:text-2xl font-bold text-[#063A3F] mb-1">
                {copy.clientsTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#2E3D40]">{copy.clientsSubtitle}</p>
            </div>
            <span className="text-xs font-mono font-bold text-[#0A5C63] tabular-nums shrink-0">
              {CLIENT_LOGOS.length} {lang === 'ar' ? 'جهة ومطور عقاري' : 'Developers & Authorities'}
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3.5">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={client.id}
                className="w-[calc(50%-0.325rem)] sm:w-[calc(25%-0.66rem)] md:w-[calc(16.666%-0.73rem)] bg-white border border-[#0E777F]/22 rounded-xl p-3 h-16 sm:h-20 flex items-center justify-center shadow-xs hover:border-[#0E777F]/60 transition-colors"
              >
                <img
                  src={client.imagePath}
                  alt={client.name[lang]}
                  title={client.name[lang]}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* 3. Success Partners & Tier-1 Main Contractors */}
        <div className="pt-2">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-5">
            <div className="max-w-3xl">
              <h3 className="text-xl sm:text-2xl font-bold text-[#063A3F] mb-1">
                {copy.partnersTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#2E3D40]">{copy.partnersSubtitle}</p>
            </div>
            <span className="text-xs font-mono font-bold text-[#0A5C63] tabular-nums shrink-0">
              {PARTNERS_LOGOS.length} {lang === 'ar' ? 'شريك مقاولات' : 'Contracting Partners'}
            </span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5 sm:gap-3">
            {PARTNERS_LOGOS.map((partner) => (
              <div
                key={partner.id}
                className="bg-white border border-[#0E777F]/20 rounded-xl p-2.5 h-16 sm:h-20 flex items-center justify-center shadow-xs hover:border-[#0E777F]/60 transition-colors"
              >
                <img
                  src={partner.imagePath}
                  alt={partner.name[lang]}
                  title={partner.name[lang]}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
