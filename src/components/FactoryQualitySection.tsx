import { useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { FACTORY_PHOTOS, FACTORY_STEPS, SMACNA_TABLES } from '../data.js';
import { pickSmacnaGauge } from '../utils/calculator';
import type { Language } from './Header';

interface FactoryQualitySectionProps {
  lang: Language;
  copy: {
    kicker: string;
    title: string;
    subtitle: string;
    galleryTitle: string;
    gallerySubtitle: string;
    tableFilterAll: string;
    tableFilterUpTo500: string;
    tableFilterOver500: string;
    finderLabel: string;
    finderPlaceholder: string;
    finderClear: string;
    finderResultLabel: string;
    colDim: string;
    colThickness: string;
    colTransverse: string;
    colReinforcement: string;
  };
}

type TableViewMode = 'all' | 'upTo500Pa' | 'over500Pa';

export function FactoryQualitySection({ lang, copy }: FactoryQualitySectionProps) {
  const [tableView, setTableView] = useState<TableViewMode>('all');
  const [finderMm, setFinderMm] = useState<string>('');

  const parsedFinder = useMemo(() => {
    const trimmed = finderMm.trim();
    if (!trimmed) return null;
    const val = Number(trimmed);
    if (!Number.isFinite(val) || val <= 0 || val > 20000) return null;
    return val;
  }, [finderMm]);

  const matchedGauges = useMemo(() => {
    if (parsedFinder === null) return null;
    return {
      upTo500Pa: pickSmacnaGauge(parsedFinder, 'upTo500Pa'),
      over500Pa: pickSmacnaGauge(parsedFinder, 'over500Pa'),
    };
  }, [parsedFinder]);

  const visibleTables = useMemo(() => {
    if (tableView === 'upTo500Pa') return [SMACNA_TABLES.upTo500Pa];
    if (tableView === 'over500Pa') return [SMACNA_TABLES.over500Pa];
    return [SMACNA_TABLES.upTo500Pa, SMACNA_TABLES.over500Pa];
  }, [tableView]);

  return (
    <section
      id="quality"
      className="scroll-mt-16 py-14 md:py-24 bg-white border-b border-[#0E777F]/18"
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

        {/* Real Factory & Workshop Photo Gallery */}
        <div className="mb-12 md:mb-14">
          <div className="mb-4">
            <h3 className="text-lg sm:text-xl font-bold text-[#063A3F]">
              {copy.galleryTitle}
            </h3>
            <p className="text-sm text-[#2E3D40] mt-1">{copy.gallerySubtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FACTORY_PHOTOS.map((photo) => (
              <figure
                key={photo.id}
                className="bg-[#F4FAFB] border border-[#0E777F]/20 rounded-xl overflow-hidden flex flex-col shadow-xs"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#042327]">
                  <img
                    src={photo.imagePath}
                    alt={photo.caption[lang]}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-3.5 text-xs sm:text-sm font-semibold text-[#063A3F] leading-snug">
                  {photo.caption[lang]}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* 4-Step CNC & QC Workflow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12 md:mb-16">
          {FACTORY_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-[#EAF2F4] border border-[#0E777F]/20 border-t-2 border-t-[#0E777F] rounded-xl p-5 flex flex-col"
            >
              <span className="text-sm font-mono font-bold text-[#C4371F] mb-2 tabular-nums">
                {item.step}
              </span>
              <h3 className="text-base font-bold text-[#063A3F] mb-2 leading-snug">
                {item.title[lang]}
              </h3>
              <p className="text-sm text-[#2E3D40] leading-relaxed">{item.desc[lang]}</p>
            </div>
          ))}
        </div>

        {/* SMACNA Table Controls: Switcher & Longest-Side Gauge Finder */}
        <div className="bg-[#EAF2F4] border border-[#0E777F]/22 rounded-2xl p-4 sm:p-5 mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div
              role="group"
              aria-label={lang === 'ar' ? 'عرض جداول السماكات' : 'SMACNA table view'}
              className="flex flex-wrap items-center gap-1.5"
            >
              {(
                [
                  { id: 'all', label: copy.tableFilterAll },
                  { id: 'upTo500Pa', label: copy.tableFilterUpTo500 },
                  { id: 'over500Pa', label: copy.tableFilterOver500 },
                ] as const
              ).map((tab) => {
                const active = tableView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTableView(tab.id)}
                    aria-pressed={active}
                    className={`min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5C63] ${
                      active
                        ? 'bg-[#063A3F] text-white'
                        : 'bg-white text-[#2E3D40] border border-[#0E777F]/20 hover:border-[#0E777F]/50'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <label
                htmlFor="smacna-finder"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#063A3F]"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#0E777F] shrink-0" aria-hidden="true" />
                <span>{copy.finderLabel}</span>
              </label>
              <div className="relative flex items-center">
                <input
                  id="smacna-finder"
                  type="text"
                  inputMode="numeric"
                  dir="ltr"
                  value={finderMm}
                  onChange={(e) => setFinderMm(e.target.value)}
                  placeholder={copy.finderPlaceholder}
                  className="w-full sm:w-36 min-h-[44px] ps-3.5 pe-10 py-2 text-sm font-semibold text-[#063A3F] tabular-nums bg-white border border-[#0E777F]/30 rounded-lg focus:outline-none focus:border-[#0E777F] focus:ring-2 focus:ring-[#0E777F]/15"
                />
                {finderMm && (
                  <button
                    type="button"
                    onClick={() => setFinderMm('')}
                    aria-label={copy.finderClear}
                    className="absolute end-0.5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#2E3D40] hover:text-[#063A3F] cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {matchedGauges && (
            <div
              role="status"
              className="bg-[#063A3F] text-white rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm"
            >
              <span className="font-bold text-[#FFB4A6]">{copy.finderResultLabel}</span>
              <div className="flex flex-wrap items-center gap-4 tabular-nums">
                <span>
                  {copy.tableFilterUpTo500}:{' '}
                  <strong>
                    {matchedGauges.upTo500Pa.thicknessMm} mm ({matchedGauges.upTo500Pa.gauge})
                  </strong>
                </span>
                <span aria-hidden="true" className="text-white/35">
                  |
                </span>
                <span>
                  {copy.tableFilterOver500}:{' '}
                  <strong>
                    {matchedGauges.over500Pa.thicknessMm} mm ({matchedGauges.over500Pa.gauge})
                  </strong>
                </span>
              </div>
            </div>
          )}
        </div>

        {/* SMACNA Thickness Tables */}
        <div className="space-y-10">
          {visibleTables.map((table) => {
            const matchedForThisTable =
              parsedFinder !== null
                ? pickSmacnaGauge(
                    parsedFinder,
                    table.id === 'over500Pa' ? 'over500Pa' : 'upTo500Pa'
                  )
                : null;

            const matchedRowIndex =
              matchedForThisTable !== null
                ? table.rows.findIndex(
                    (row, idx) =>
                      parsedFinder !== null &&
                      parsedFinder <= row.maxDimMm &&
                      (idx === 0 || parsedFinder > table.rows[idx - 1].maxDimMm)
                  )
                : -1;

            return (
              <div
                key={table.id}
                className="bg-white border border-[#0E777F]/22 rounded-xl overflow-hidden shadow-xs"
              >
                <div className="px-5 py-4 bg-gradient-to-r from-[#042327] via-[#063A3F] to-[#0A5C63] text-white">
                  <h3 className="text-base sm:text-lg font-bold">{table.title[lang]}</h3>
                  <p className="text-xs sm:text-sm text-[#DAEEF3] mt-1">
                    {table.subtitle[lang]}
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-[#E8F1F3] text-[#063A3F] border-b border-[#0E777F]/20">
                        <th className="py-3 px-4 text-start font-bold whitespace-nowrap">
                          {copy.colDim}
                        </th>
                        <th className="py-3 px-4 text-start font-bold whitespace-nowrap">
                          {copy.colThickness}
                        </th>
                        <th className="py-3 px-4 text-start font-bold whitespace-nowrap">
                          {copy.colTransverse}
                        </th>
                        <th className="py-3 px-4 text-start font-bold whitespace-nowrap">
                          {copy.colReinforcement}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0E777F]/12">
                      {table.rows.map((row, rIdx) => {
                        const isMatched = rIdx === matchedRowIndex;
                        return (
                          <tr
                            key={rIdx}
                            className={
                              isMatched
                                ? 'bg-[#FFF1EE] ring-2 ring-inset ring-[#DC4429]'
                                : rIdx % 2 === 1
                                  ? 'bg-[#F6FAFB]'
                                  : 'bg-white'
                            }
                          >
                            <td className="py-3 px-4 font-semibold text-[#063A3F] tabular-nums whitespace-nowrap">
                              {row.rangeLabel[lang]}{' '}
                              <span className="text-xs font-normal text-[#2E3D40]">
                                ({row.imperial})
                              </span>
                            </td>
                            <td className="py-3 px-4 font-bold text-[#063A3F] tabular-nums whitespace-nowrap">
                              {row.thicknessMm.toFixed(1)} {lang === 'ar' ? 'مم' : 'mm'}{' '}
                              <span className="font-mono text-xs font-medium text-[#0E777F]">
                                ({row.gauge})
                              </span>
                            </td>
                            <td className="py-3 px-4 text-[#2E3D40] whitespace-nowrap">
                              {row.transverse}
                            </td>
                            <td className="py-3 px-4 text-[#2E3D40]">
                              {row.reinforcement[lang]}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
