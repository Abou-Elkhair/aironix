import { useMemo, useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Search, X } from 'lucide-react';
import { CONSULTANTS_LOGOS, PROJECTS, PROJECT_SECTORS } from '../data.js';
import type { Language } from './Header';

export interface ProjectRecord {
  id: number;
  sectorGroup: string;
  sectorLabel: { ar: string; en: string };
  name: { ar: string; en: string };
  contractor: { ar: string; en: string };
  consultant: { ar: string; en: string };
}

interface ProjectsSectionProps {
  lang: Language;
  activeSector: string;
  onSelectSector: (sector: string) => void;
  onRequestSimilarProject: (project: ProjectRecord) => void;
  copy: {
    kicker: string;
    title: string;
    subtitle: string;
    kpis: Array<{ value: string; label: string }>;
    featuredIds: number[];
    featuredTitle: string;
    featuredBadge: string;
    searchPlaceholder: string;
    clearSearch: string;
    showAllBtn: (total: number) => string;
    showLessBtn: string;
    emptyTitle: string;
    emptyDesc: string;
    resetFilters: string;
    requestSimilarBtn: string;
    contractorLabel: string;
    consultantLabel: string;
    showingCount: (shown: number, total: number) => string;
    partnersTitle: string;
    partnersSubtitle: string;
    consultantsTitle: string;
    consultantsSubtitle: string;
  };
}

export function ProjectsSection({
  lang,
  activeSector,
  onSelectSector,
  onRequestSimilarProject,
  copy,
}: ProjectsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const sectorCounts = useMemo(() => {
    const counts: Record<string, number> = { all: PROJECTS.length };
    for (const project of PROJECTS) {
      counts[project.sectorGroup] = (counts[project.sectorGroup] || 0) + 1;
    }
    return counts;
  }, []);

  const featuredProjects = useMemo(
    () =>
      copy.featuredIds
        .map((id) => PROJECTS.find((p) => p.id === id))
        .filter((p): p is ProjectRecord => Boolean(p)),
    [copy.featuredIds]
  );

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (activeSector !== 'all' && p.sectorGroup !== activeSector) {
        return false;
      }
      if (!query) return true;
      const haystack = [
        p.name.ar,
        p.name.en,
        p.contractor.ar,
        p.contractor.en,
        p.consultant.ar,
        p.consultant.en,
        p.sectorLabel.ar,
        p.sectorLabel.en,
        String(p.id),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [activeSector, searchQuery]);

  const isCappedDefault =
    activeSector === 'all' && !searchQuery.trim() && !showAll && filteredProjects.length > 9;
  const visibleProjects = isCappedDefault
    ? filteredProjects.slice(0, 9)
    : filteredProjects;

  const showSpotlight = activeSector === 'all' && !searchQuery.trim();

  const handleSectorChange = (sectorId: string) => {
    onSelectSector(sectorId);
    setShowAll(false);
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden scroll-mt-16 py-14 md:py-24 bg-[#042327] bg-gradient-to-b from-[#042327] via-[#063338] to-[#042327] text-white border-b border-[#0E777F]/35"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blueprint-grid-dark"
      />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header & KPIs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 md:mb-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#FFB4A6] mb-2">{copy.kicker}</p>
            <h2
              className="text-2xl sm:text-3xl font-bold text-white mb-3"
              style={{ textWrap: 'balance' }}
            >
              {copy.title}
            </h2>
            <p className="text-[#CBE3E7] text-base leading-relaxed max-w-2xl">
              {copy.subtitle}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
            {copy.kpis.map((kpi, idx) => (
              <div
                key={idx}
                className="bg-white/[0.07] border border-white/15 rounded-xl px-4 py-3"
              >
                <div className="text-xl sm:text-2xl font-bold text-white tabular-nums">
                  {kpi.value}
                </div>
                <div className="text-xs text-[#CBE3E7] mt-0.5 leading-snug">{kpi.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Flagship National Highlights */}
        {showSpotlight && featuredProjects.length > 0 && (
          <div className="mb-10 md:mb-12">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-base sm:text-lg font-bold text-[#FFB4A6]">
                {copy.featuredTitle}
              </h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
              {featuredProjects.map((project) => (
                <article
                  key={`featured-${project.id}`}
                  className="bg-gradient-to-br from-[#08464D]/90 to-[#042327]/95 border border-white/20 border-t-2 border-t-[#F0583C] rounded-xl p-5 flex flex-col justify-between shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#CBE3E7] mb-2.5 tabular-nums">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-[#FFB4A6]">
                          #{String(project.id).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.sectorLabel[lang]}</span>
                      </div>
                      <span className="text-[11px] font-bold text-[#FFB4A6]">
                        {copy.featuredBadge}
                      </span>
                    </div>

                    <h4 className="text-base sm:text-lg font-bold text-white leading-snug mb-4">
                      {project.name[lang]}
                    </h4>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-white/12">
                    <dl className="space-y-2 text-xs sm:text-sm">
                      <div className="flex flex-col gap-0.5">
                        <dt className="text-xs text-[#9CC5CB]">{copy.contractorLabel}</dt>
                        <dd className="font-semibold text-white">{project.contractor[lang]}</dd>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <dt className="text-xs text-[#9CC5CB]">{copy.consultantLabel}</dt>
                        <dd className="font-medium text-[#DAEEF3]">{project.consultant[lang]}</dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={() => onRequestSimilarProject(project)}
                      className="w-full min-h-[44px] px-3.5 py-2 inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-white bg-[#DC4429] hover:bg-[#BF351D] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>{copy.requestSimilarBtn}</span>
                      <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Search & Interactive Sector Filter Bar */}
        <div className="bg-white/[0.05] border border-white/14 rounded-2xl p-4 sm:p-5 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#9CC5CB] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowAll(false);
                }}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchPlaceholder}
                className="w-full min-h-[44px] ps-10 pe-11 py-2 text-sm sm:text-base text-white placeholder:text-[#9CC5CB] bg-[#031B1E]/90 border border-white/20 rounded-lg focus:outline-none focus:border-[#F0583C] focus:ring-2 focus:ring-[#F0583C]/25"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={copy.clearSearch}
                  className="absolute top-1/2 -translate-y-1/2 end-1 min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#CBE3E7] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <p className="text-xs sm:text-sm font-medium text-[#DAEEF3] tabular-nums shrink-0 md:px-2">
              {copy.showingCount(visibleProjects.length, filteredProjects.length)}
            </p>
          </div>

          <div
            role="group"
            aria-label={lang === 'ar' ? 'تصفية المشاريع حسب القطاع' : 'Filter projects by sector'}
            className="flex flex-wrap items-center gap-1.5"
          >
            {PROJECT_SECTORS.map((sector) => {
              const isSelected = activeSector === sector.id;
              const count = sectorCounts[sector.id] || 0;
              return (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => handleSectorChange(sector.id)}
                  aria-pressed={isSelected}
                  className={`min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isSelected
                      ? 'bg-[#DC4429] text-white border-[#DC4429]'
                      : 'bg-[#042327]/75 text-[#DAEEF3] border-white/15 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span>{sector.label[lang]}</span>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isSelected ? 'text-white' : 'text-[#9CC5CB]'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid or Empty State */}
        {visibleProjects.length > 0 ? (
          <>
            <div
              data-testid="projects-grid"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
            >
              {visibleProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-white/[0.06] border border-white/14 rounded-xl p-5 flex flex-col justify-between hover:border-[#F0583C]/65 hover:bg-white/[0.09] transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#CBE3E7] mb-2 tabular-nums">
                      <span className="font-mono font-bold text-[#FFB4A6]">
                        #{String(project.id).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.sectorLabel[lang]}</span>
                    </div>

                    <h3 className="text-base font-bold text-white leading-snug mb-4">
                      {project.name[lang]}
                    </h3>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-white/12">
                    <dl className="space-y-2 text-xs sm:text-sm">
                      <div className="flex flex-col gap-0.5">
                        <dt className="text-xs font-medium text-[#9CC5CB]">
                          {copy.contractorLabel}
                        </dt>
                        <dd className="font-semibold text-white">
                          {project.contractor[lang]}
                        </dd>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <dt className="text-xs font-medium text-[#9CC5CB]">
                          {copy.consultantLabel}
                        </dt>
                        <dd className="font-medium text-[#DAEEF3]">
                          {project.consultant[lang]}
                        </dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={() => onRequestSimilarProject(project)}
                      className="w-full min-h-[44px] px-3 py-2 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#DAEEF3] bg-white/[0.07] hover:bg-[#DC4429] hover:text-white border border-white/15 hover:border-[#DC4429] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>{copy.requestSimilarBtn}</span>
                      <ArrowIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {activeSector === 'all' && !searchQuery.trim() && PROJECTS.length > 9 && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="min-h-[48px] px-6 py-3 inline-flex items-center justify-center gap-2 text-sm font-bold text-[#042327] bg-white hover:bg-[#E8F1F3] rounded-lg transition-colors cursor-pointer shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0583C]"
                >
                  {showAll ? copy.showLessBtn : copy.showAllBtn(PROJECTS.length)}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white/[0.06] border border-white/15 rounded-xl p-8 text-center space-y-3">
            <h3 className="text-lg font-bold text-white">{copy.emptyTitle}</h3>
            <p className="text-sm text-[#CBE3E7]">{copy.emptyDesc}</p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  onSelectSector('all');
                }}
                className="min-h-[44px] px-5 py-2.5 text-sm font-bold text-white bg-[#DC4429] hover:bg-[#BF351D] rounded-lg transition-colors cursor-pointer"
              >
                {copy.resetFilters}
              </button>
            </div>
          </div>
        )}

        {/* Accredited Engineering Consultants (Extracted from Company Profile) */}
        <div className="mt-14 pt-12 border-t border-white/15">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
            <div className="max-w-3xl">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
                {copy.consultantsTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#CBE3E7]">{copy.consultantsSubtitle}</p>
            </div>
            <span className="text-xs font-mono font-bold text-[#FFB4A6] tabular-nums shrink-0">
              {CONSULTANTS_LOGOS.length} {lang === 'ar' ? 'مكتب استشاري' : 'Engineering Offices'}
            </span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2.5 sm:gap-3.5">
            {CONSULTANTS_LOGOS.map((consultant) => (
              <div
                key={consultant.id}
                className="bg-white/95 border border-white/25 rounded-lg p-2.5 h-16 sm:h-20 flex items-center justify-center hover:border-[#F0583C] transition-colors"
              >
                <img
                  src={consultant.imagePath}
                  alt={consultant.name[lang]}
                  title={consultant.name[lang]}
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
