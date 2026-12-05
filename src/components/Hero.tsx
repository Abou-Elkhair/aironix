import { useEffect, useRef } from 'react';
import { Calculator, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { FACTORY_VIDEO } from '../data.js';
import type { Language } from './Header';

interface HeroProps {
  lang: Language;
  heroCopy: {
    kicker: string;
    headline: string;
    subline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    metrics: Array<{ value: string; label: string }>;
  };
  trustBar: string[];
}

export function Hero({ lang, heroCopy, trustBar }: HeroProps) {
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      videoEl.pause();
    } else {
      videoEl.play().catch(() => {});
    }
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#062E33] text-white border-b border-[#0E777F]/25 min-h-[540px] md:min-h-[620px] flex flex-col justify-between"
    >
      {/* Full-Bleed Live Factory Walkthrough Video */}
      <video
        ref={videoRef}
        poster={FACTORY_VIDEO.posterPath}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      >
        <source src={FACTORY_VIDEO.webmPath} type="video/webm" />
        <source src={FACTORY_VIDEO.mp4Path} type="video/mp4" />
      </video>

      {/* Light Directional Scrim: Preserves Vivid Video Clarity While Keeping Text Crisp */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none ${
          lang === 'ar'
            ? 'bg-gradient-to-l from-[#042327]/78 via-[#042327]/36 to-[#042327]/8'
            : 'bg-gradient-to-r from-[#042327]/78 via-[#042327]/36 to-[#042327]/8'
        }`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#042327]/62 via-transparent to-[#042327]/20 pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-14 pb-10 md:pt-24 md:pb-14 flex-1 flex flex-col justify-between">
        {/* Primary Value Proposition Over Live Factory Footage */}
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold text-[#FFB4A6] tracking-wide mb-3 drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
            {heroCopy.kicker}
          </p>
          <h1
            className="text-white font-bold leading-tight mb-5 drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)]"
            style={{
              fontSize:
                lang === 'en'
                  ? 'clamp(2rem, 3.6vw, 3.25rem)'
                  : 'clamp(2.1rem, 4vw, 3.5rem)',
              textWrap: 'balance',
            }}
          >
            {heroCopy.headline}
          </h1>
          <p className="text-[#F0FAFC] text-base sm:text-lg leading-relaxed max-w-xl mb-8 drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)]">
            {heroCopy.subline}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href="#rfq"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-base font-bold text-white bg-[#DC4429] hover:bg-[#BF351D] rounded-lg transition-colors text-center leading-snug shadow-lg shadow-black/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{heroCopy.ctaPrimary}</span>
              <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#calculator"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-base font-semibold text-[#063A3F] bg-white hover:bg-[#EBF6F8] rounded-lg transition-colors text-center leading-snug shadow-lg shadow-black/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0583C]"
            >
              <Calculator className="w-4 h-4 text-[#0E777F] shrink-0" aria-hidden="true" />
              <span>{heroCopy.ctaSecondary}</span>
            </a>
          </div>
        </div>

        {/* Full-Width Trust Bar (4-Column Proof Strip Over Video Bottom Edge) */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {heroCopy.metrics.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/94 backdrop-blur-sm border border-white/30 border-t-2 border-t-[#F0583C] rounded-lg px-4 py-3.5 flex flex-col justify-between shadow-lg"
            >
              <div className="text-lg sm:text-xl font-bold text-[#0A5C63] tabular-nums">
                {item.value}
              </div>
              <div className="text-sm text-[#2E3D40] mt-1 font-medium">
                {trustBar[idx] || item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
