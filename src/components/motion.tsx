import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Counts up to the target once the element scrolls into view. Static under reduced motion. */
export function CountUp({ to, className = '', suffix = '', delay = 0 }: { to: number; className?: string; suffix?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [n, setN] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      setN(to);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || done.current) return;
        done.current = true;
        const startedAt = performance.now() + delay;
        const start = startedAt;
        const dur = 900;
        const tick = (t: number) => {
          const p = Math.max(0, Math.min(1, (t - start) / dur));
          const eased = 1 - Math.pow(1 - p, 3);
          setN(Math.round(to * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, delay]);

  return (
    <span ref={ref} className={className}>
      {n}
      {suffix}
    </span>
  );
}

/** One horizontal marquee row. Duplicates its children so the loop is seamless. Pure CSS. */
export function Marquee({ children, speed = 46, reverse = false }: { children: ReactNode; speed?: number; reverse?: boolean }) {
  return (
    <div className="marquee">
      <div className={`marquee-track ${reverse ? 'is-reverse' : ''}`} style={{ animationDuration: `${speed}s` }}>
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
