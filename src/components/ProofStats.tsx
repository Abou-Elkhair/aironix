import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CountUp } from './motion';
import { T, type Lang } from './ui';

/* Line icons drawn for this block: 24px grid, 1.5 stroke, round caps, no fills.
   Same drawing weight as the duct cross-sections used across the site. */
const icons: ReactNode[] = [
  /* skyline — projects */
  <g key="i0">
    <path d="M2.5 21h19" />
    <path d="M4.8 21V10.6h4.8V21" />
    <path d="M9.6 21V3.4h5V21" />
    <path d="M14.6 21v-7.2h4.6V21" />
    <path d="M6.6 13.6h1.4M6.6 17h1.4M11.4 7h1.5M11.4 11h1.5M11.4 15h1.5" />
  </g>,
  /* sealed document — approvals */
  <g key="i1">
    <path d="M14.6 2.8H6.4a2 2 0 0 0-2 2v14.4a2 2 0 0 0 2 2h11.2a2 2 0 0 0 2-2V7.6Z" />
    <path d="M14.6 2.8v4.8h5" />
    <circle cx="12" cy="13.4" r="2.9" />
    <path d="m10.7 15.8 1.3 1.3 2.4-2.6" />
  </g>,
  /* set square — consultants */
  <g key="i2">
    <path d="M3.6 20.4 20.4 20.4 3.6 3.6Z" />
    <path d="M7.4 17.4h6.6l-6.6-6.6Z" />
  </g>,
  /* tower crane — contractors */
  <g key="i3">
    <path d="M6.6 21h5.2" />
    <path d="M9.2 21V4.2" />
    <path d="M3 4.2h18" />
    <path d="M3 4.2v2.4h2.6V4.2" />
    <path d="M16.6 4.2v3.6" />
    <path d="M15.6 7.8h2l-.5 2.2h-1Z" />
  </g>,
];

/** The proof-of-volume row: staggered arrival, one-shot count-up, live hairline per card. */
export function ProofStats({ stats, lang }: { stats: any[]; lang: Lang }) {
  const ref = useRef<HTMLDListElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <dl ref={ref} className="mt-10 grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-4 md:gap-x-8">
      {stats.map((s: any, i: number) => (
        <div
          key={s.n}
          className={`stat group relative border-t border-white/20 pt-5 ${inView ? 'stat-in' : 'stat-wait'}`}
          style={{ animationDelay: `${i * 110}ms` }}
        >
          <span className="stat-line" aria-hidden="true">
            <span className="stat-scan" style={{ animationDelay: `${600 + i * 900}ms` }} />
          </span>
          <span className="stat-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
              {icons[i % icons.length]}
            </svg>
          </span>
          <dt className="tnum mt-4 text-[46px] font-semibold leading-none text-white md:text-[62px]">
            <CountUp to={Number(s.n)} delay={i * 110} />
          </dt>
          <dd className="mt-3 text-[14px] leading-6 text-white/85">{T(s, lang)}</dd>
          <dd className="mt-1 text-[12px] text-white/45">{T(s.src, lang)}</dd>
        </div>
      ))}
    </dl>
  );
}
