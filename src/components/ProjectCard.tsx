import { COZY } from '../site/cozy.js';
import { Link, T, type Lang } from './ui';
import type { ProjectCardData } from '../site/projectCards';

const CHIP = { ar: 'مستند اعتماد', en: 'Approval document' };

export function ProjectCard({ card, lang }: { card: ProjectCardData; lang: Lang }) {
  const ar = lang === 'ar';
  const c = COZY.projects;

  return (
    <article className="h-full">
      <Link
        href="/projects"
        className="group flex h-full flex-col overflow-hidden rounded-[20px] bg-white ring-1 ring-line transition-shadow duration-300 hover:shadow-[0_18px_40px_-30px_rgba(12,59,58,.55)]"
      >
        <div className="relative overflow-hidden bg-paper">
          <img
            src={`/site/projects/${card.photo}-1200.webp`}
            srcSet={`/site/projects/${card.photo}-600.webp 600w, /site/projects/${card.photo}-1200.webp 1200w`}
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 320px"
            alt={T(card.alt, lang)}
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            className="photo-warm aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {card.documented && (
            <span className="pill absolute top-3 end-3 inline-flex items-center gap-1.5 bg-white/95 text-[11px] font-medium text-ink shadow-sm backdrop-blur">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
              {T(CHIP, lang)}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-4">
          {card.place && (
            <p className="text-[11px] font-medium tracking-wide text-muted">{T(card.place, lang)}</p>
          )}
          <h3 className={`min-h-[56px] text-[16px] font-semibold leading-7 text-ink ${card.place ? 'mt-1' : ''}`}>
            {T(card.name, lang)}
          </h3>
          <dl className="mt-3 border-t border-line">
            <div className="flex items-baseline justify-between gap-3 border-b border-line py-2">
              <dt className="shrink-0 text-[12px] text-muted">{T(c.contractor, lang)}</dt>
              <dd className="text-end text-[12px] font-medium leading-5 text-ink">
                {card.contractors.length ? <span dir="ltr">{card.contractors.join(' · ')}</span> : T(c.notStated, lang)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-3 border-b border-line py-2">
              <dt className="shrink-0 text-[12px] text-muted">{T(c.consultant, lang)}</dt>
              <dd className="text-end text-[12px] font-medium leading-5 text-ink">
                {card.consultants.length ? <span dir="ltr">{card.consultants.join(' · ')}</span> : T(c.notStated, lang)}
              </dd>
            </div>
          </dl>
        </div>
      </Link>
    </article>
  );
}
