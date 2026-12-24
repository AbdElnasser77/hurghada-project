import { ArrowRight, MapPin } from 'lucide-react';
import { DESTINATIONS } from '../data/catalog';
import Reveal from './Reveal';
import { useLanguage } from '../context/LanguageContext';

export default function DestinationsSection({ navigate, showAll = false }) {
  const { t, localize } = useLanguage();
  const list = showAll ? DESTINATIONS : DESTINATIONS.slice(0, 8);

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="border-b border-border/80 bg-surface py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[58ch]">
            <div className="mb-2.5 inline-flex items-center gap-2.5">
              <span className="h-[2px] w-7 rounded-full bg-accent" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                {t.destinationsSection.eyebrow}
              </span>
            </div>
            <h2
              id="destinations-heading"
              className="font-display text-[clamp(1.7rem,3vw,2.35rem)] font-bold leading-[1.15] text-navy"
            >
              {t.destinationsSection.title}
            </h2>
            <p className="mt-2 text-[15px] leading-[1.65] text-ink-muted">
              {t.destinationsSection.subtitle}
            </p>
          </div>

          {!showAll && (
            <button
              type="button"
              onClick={() => navigate('/destinations')}
              className="inline-flex shrink-0 items-center gap-2 rounded-control border border-border bg-canvas px-4 py-2.5 text-sm font-semibold text-navy shadow-soft transition-colors hover:border-navy/30"
            >
              <span>{t.destinationsSection.viewAll}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          )}
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((dest, idx) => (
            <Reveal key={dest.id} delay={Math.min(idx * 45, 220)}>
              <button
                type="button"
                onClick={() => navigate(`/categories/${dest.linkSlug}`)}
                className="card-lift group relative flex h-[220px] w-full flex-col justify-end overflow-hidden rounded-[1.125rem] border border-border bg-navy text-start shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <img
                  src={dest.image}
                  alt={localize(dest.name)}
                  loading="lazy"
                  decoding="async"
                  className="img-zoom absolute inset-0 h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0A222D]/90 via-[#0A222D]/30 to-transparent"
                />

                <div className="relative p-4">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-accent">
                    <MapPin className="h-3 w-3 text-coral" strokeWidth={2.2} />
                    <span>{t.destinationsSection.transfersTag}</span>
                  </div>
                  <h3 className="mt-1 font-display text-[19px] font-bold text-white">
                    {localize(dest.name)}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-[12.5px] text-white/80">
                    {localize(dest.subtitle)}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
