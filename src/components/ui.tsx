import { useEffect, useRef, useState, type ReactNode } from 'react';
import { navigateTo } from '../router';

export type Bi = { ar: string; en: string };
export type Lang = 'ar' | 'en';

// Arabic keeps a right-to-left context, so a range like "8–13" would render as "13–8".
// Isolating numeric ranges keeps them left-to-right inside Arabic sentences.
const LRI = '\u2066';
const PDI = '\u2069';
const isoNums = (s: string) => s.replace(/(\d+(?:[–—\-]\d+)+)/g, `${LRI}$1${PDI}`);
export const T = (b: any, lang: Lang): string => isoNums(b ? b[lang] || b.ar || '' : '');

export function Link({
  href,
  className,
  children,
  ariaLabel,
  onClickCapture,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  onClickCapture?: () => void;
}) {
  return (
    <a
      href={href}
      className={className}
      aria-label={ariaLabel}
      onClickCapture={onClickCapture}
      onClick={(e) => {
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigateTo(href);
      }}
    >
      {children}
    </a>
  );
}

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${shown ? 'is-in' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export function SectionHead({
  kicker,
  title,
  sub,
  lang,
  aside,
}: {
  kicker: Bi;
  title: Bi;
  sub?: Bi;
  lang: Lang;
  aside?: ReactNode;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-[1.15fr_1fr] md:items-end md:gap-16">
      <div>
        <p className="t-kicker">{T(kicker, lang)}</p>
        <h2 className="t-h2 mt-4 max-w-[26ch]">{T(title, lang)}</h2>
      </div>
      <div className="md:pb-1">
        {sub && <p className="t-body text-muted max-w-[46ch]">{T(sub, lang)}</p>}
        {aside}
      </div>
    </div>
  );
}

export function SpecTable({
  columns,
  rows,
  note,
}: {
  columns: string[];
  rows: string[][];
  note?: string;
}) {
  return (
    <div className="mt-8">
      <table className="hidden w-full md:table border-collapse text-start text-[15px]">
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th
                key={i}
                scope="col"
                className="border-b border-line py-3 pe-4 text-start align-bottom font-semibold text-ink"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri}>
              {r.map((cell, ci) => (
                <td
                  key={ci}
                  className={`border-b border-line py-3 pe-4 align-top ${
                    ci === 0 ? 'font-medium text-ink tnum' : 'text-muted'
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="space-y-4 md:hidden">
        {rows.map((row, i) => (
          <dl key={i} className="grid gap-3 rounded-2xl bg-paper p-4">
            {row.map((value, j) => (
              <div key={j}><dt className="t-cap">{columns[j]}</dt><dd className="tnum">{value}</dd></div>
            ))}
          </dl>
        ))}
      </div>
      {note && <p className="t-cap mt-4 max-w-[62ch]">{note}</p>}
    </div>
  );
}

export function FactList({ items }: { items: { k: string; v: string }[] }) {
  return (
    <dl className="divide-y divide-line border-t border-line">
      {items.map((f, i) => (
        <div key={i} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[160px_1fr] sm:gap-6">
          <dt className="t-cap">{f.k}</dt>
          <dd className="text-[15px] leading-7 text-ink">{f.v}</dd>
        </div>
      ))}
    </dl>
  );
}
