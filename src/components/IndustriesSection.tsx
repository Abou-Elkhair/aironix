import {
  ArrowUpLeft,
  ArrowUpRight,
  Building,
  Building2,
  Factory,
  GraduationCap,
  Hotel,
  ShoppingBag,
  Stethoscope,
} from 'lucide-react';
import { INDUSTRIES } from '../data.js';
import type { Language } from './Header';

interface IndustriesSectionProps {
  lang: Language;
  onSelectIndustrySector: (sectorId: string) => void;
  copy: {
    kicker: string;
    title: string;
    subtitle: string;
    exploreSector: string;
  };
}

const INDUSTRY_ICONS = [
  Building2,
  Factory,
  Building,
  Stethoscope,
  GraduationCap,
  ShoppingBag,
  Hotel,
];

export function IndustriesSection({
  lang,
  onSelectIndustrySector,
  copy,
}: IndustriesSectionProps) {
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      id="industries"
      className="scroll-mt-16 py-14 md:py-24 bg-[#EAF2F4] border-b border-[#0E777F]/20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10 md:mb-12">
          <p className="text-sm font-semibold text-[#C4371F] mb-2">{copy.kicker}</p>
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#063A3F] mb-3"
            style={{ textWrap: 'balance' }}
          >
            {copy.title}
          </h2>
          <p className="text-[#2E3D40] text-base leading-relaxed">{copy.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {INDUSTRIES.map((industry, idx) => {
            // Asymmetric bento sizing on desktop for visual rhythm
            const spanClass =
              idx === 0 || idx === 6 ? 'lg:col-span-6' : 'lg:col-span-4';
            const Icon = INDUSTRY_ICONS[idx] || Building2;

            return (
              <button
                key={industry.id}
                type="button"
                onClick={() => onSelectIndustrySector(industry.sectorFilter)}
                className={`${spanClass} group text-start bg-white border border-[#0E777F]/22 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-xs hover:border-[#0E777F]/65 hover:shadow-md transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5C63]`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#E8F1F3] border border-[#0E777F]/18 text-[#063A3F] group-hover:bg-[#063A3F] group-hover:text-white flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-mono font-bold text-[#C4371F] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#063A3F] mb-2 leading-snug">
                    {industry.title[lang]}
                  </h3>
                  <p className="text-sm text-[#2E3D40] leading-relaxed">
                    {industry.desc[lang]}
                  </p>
                </div>

                <span className="pt-3 border-t border-[#0E777F]/12 w-full inline-flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-[#0E777F] group-hover:text-[#DC4429] transition-colors">
                  <span>{copy.exploreSector}</span>
                  <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
