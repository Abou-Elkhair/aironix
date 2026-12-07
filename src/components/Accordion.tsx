import { useState } from 'react';

export type QA = { q: string; a: string };

export function Accordion({ items }: { items: QA[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-t border-line">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="border-b border-line">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-start justify-between gap-6 py-5 text-start"
            >
              <span className="text-[16px] font-semibold leading-7 text-ink md:text-[17px]">{it.q}</span>
              <span
                aria-hidden
                className={`mt-1 shrink-0 text-[20px] leading-none text-brand transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
              >
                +
              </span>
            </button>
            <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
              <div className="overflow-hidden">
                <p className="t-body max-w-[62ch] text-muted">{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
