import { COZY } from '../site/cozy.js';
import { PARTNERS } from '../site/partners';
import { Link, T, type Lang } from './ui';
import type { Party, ProjectCardData } from '../site/projectCards';

const CHIP = { ar: 'مستند اعتماد', en: 'Approval document' };

const STOP = new Set(['for', 'and', 'of', 'the', '&', 'ltd', 'ltd.', 'co', 'co.', 's.a.', 'llc', 'inc', 'inc.']);
const TONES = ['var(--color-brand)', 'var(--color-brand-dark)', 'var(--color-accent)'];

/** Stable initials for a company with no scanned logo: first letters of the two significant words. */
function initials(name: string): string {
  const words = name
    .replace(/[()]/g, ' ')
    .split(/[\s-]+/)
    .filter((w) => w && !STOP.has(w.toLowerCase()));
  const pick = (words.length > 1 ? words.slice(0, 2) : words).map((w) => w[0]).join('');
  return (pick || name.slice(0, 2)).toUpperCase();
}

/** Stable tone per company, so the same name always gets the same colour. */
function tone(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i += 1) h = (h * 31 + name.charCodeAt(i)) % 9973;
  return TONES[h % TONES.length];
}

function Avatar({ party }: { party: Party }) {
  const logo = party.logo ? PARTNERS.find((p) => p.id === party.logo) : undefined;
  if (logo) {
    const wide = logo.w / logo.h > 1.15;
    return (
      <span
        className={`flex h-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-line ${
          wide ? 'w-auto px-2' : 'w-9'
        }`}
      >
        <img
          src={`/partners/${logo.file}`}
          alt=""
          width={logo.w}
          height={logo.h}
          loading="lazy"
          decoding="async"
          className={wide ? 'h-6 w-auto max-w-[54px] object-contain' : 'h-full w-full object-cover'}
        />
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
      style={{ background: tone(party.name) }}
    >
      {initials(party.name)}
    </span>
  );
}

function PartyRow({ label, parties, empty }: { label: string; parties: Party[]; empty: string }) {
  return (
    <div className="border-b border-line py-2">
      <dt className="text-[12px] text-muted">{label}</dt>
      <dd className="mt-1.5 space-y-1.5">
        {parties.length ? (
          parties.map((p) => (
            <span key={p.name} className="flex items-center gap-2">
              <Avatar party={p} />
              <span dir="ltr" className="text-[12px] font-medium leading-5 text-ink">
                {p.name}
              </span>
            </span>
          ))
        ) : (
          <span className="text-[12px] leading-5 text-muted">{empty}</span>
        )}
      </dd>
    </div>
  );
}

export function ProjectCard({ card, lang }: { card: ProjectCardData; lang: Lang }) {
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
            <PartyRow label={T(c.contractor, lang)} parties={card.contractors} empty={T(c.notStated, lang)} />
            <PartyRow label={T(c.consultant, lang)} parties={card.consultants} empty={T(c.notStated, lang)} />
          </dl>
        </div>
      </Link>
    </article>
  );
}
