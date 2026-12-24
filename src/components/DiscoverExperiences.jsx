import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Waves } from 'lucide-react';
import { DISCOVER_EXPERIENCES } from '../data/catalog';
import { useLanguage } from '../context/LanguageContext';
import { useWhatsApp } from '../context/WhatsAppContext';

function ExperienceCard({ item, priority = false }) {
  const { localize } = useLanguage();
  const { openWhatsApp } = useWhatsApp();
  const [imgFailed, setImgFailed] = useState(false);

  const title = localize(item.title);
  const subtitle = localize(item.subtitle);
  const category = localize(item.category);
  const alt = localize(item.alt);

  return (
    <button
      type="button"
      onClick={() => openWhatsApp(title)}
      className="card-lift group relative flex w-[76vw] max-w-[292px] shrink-0 snap-start flex-col overflow-hidden rounded-[1.25rem] border border-border bg-navy text-start shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-[276px] sm:max-w-none md:w-[calc((100%-2*1.25rem)/3)] lg:w-[calc((100%-3*1.25rem)/4)]"
      aria-label={`${title} — ${subtitle}`}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-navy">
        {!imgFailed ? (
          <img
            src={item.image}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setImgFailed(true)}
            className="img-zoom h-full w-full object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-navy-soft to-navy-deep px-6 text-center text-white/85">
            <Waves className="h-9 w-9 text-accent" strokeWidth={1.6} />
            <p className="mt-3 font-display text-base font-semibold text-white">{title}</p>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A222D]/90 via-[#0A222D]/25 to-transparent"
        />

        <span className="absolute start-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-navy/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
          {category}
        </span>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
          <div className="min-w-0">
            <p className="text-[12px] font-medium leading-snug text-white/85">{subtitle}</p>
            <h3 className="mt-1 font-display text-[19.5px] font-bold leading-tight text-white sm:text-[21px]">
              {title}
            </h3>
          </div>

          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-navy-deep"
          >
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
          </span>
        </div>
      </div>
    </button>
  );
}

export default function DiscoverExperiences() {
  const { t, isRtl } = useLanguage();
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [progress, setProgress] = useState(0);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const current = Math.abs(el.scrollLeft);
    setCanPrev(current > 4);
    setCanNext(current < maxScroll - 4);
    setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, current / maxScroll)) : 0);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = trackRef.current;
    if (!el) return undefined;
    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState, isRtl]);

  const scrollByCards = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(280, Math.round(el.clientWidth * 0.78));
    const delta = isRtl ? -direction * distance : direction * distance;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <section
      id="experiences"
      aria-labelledby="discover-experiences-heading"
      className="relative border-b border-border/80 bg-surface py-12 sm:py-16"
    >
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[54ch]">
            <div className="mb-2.5 inline-flex items-center gap-2.5">
              <span className="h-[2px] w-7 rounded-full bg-accent" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                {t.discover.eyebrow}
              </span>
            </div>
            <h2
              id="discover-experiences-heading"
              className="font-display text-[clamp(1.65rem,3vw,2.25rem)] font-bold leading-[1.15] text-navy"
            >
              {t.discover.title}
            </h2>
            <p className="mt-1.5 text-[14.5px] leading-[1.6] text-ink-muted sm:text-[15.5px]">
              {t.discover.subtitle}
            </p>
          </div>

          <div className="hidden shrink-0 items-center gap-2.5 sm:flex">
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              disabled={!canPrev}
              aria-label={t.discover.prev}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-canvas text-navy shadow-soft transition-all duration-200 hover:border-coral/50 hover:text-coral disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5 rtl:rotate-180" strokeWidth={1.9} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              disabled={!canNext}
              aria-label={t.discover.next}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-canvas text-navy shadow-soft transition-all duration-200 hover:border-coral/50 hover:text-coral disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5 rtl:rotate-180" strokeWidth={1.9} />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar -mx-5 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-ps-5 px-5 pb-3 pt-1 sm:-mx-0 sm:gap-5 sm:scroll-ps-0 sm:px-0"
          role="region"
          aria-roledescription="carousel"
          aria-label={t.discover.title}
        >
          {DISCOVER_EXPERIENCES.map((item, idx) => (
            <ExperienceCard key={item.id} item={item} priority={idx < 4} />
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <div
            aria-hidden="true"
            className="h-[3px] w-36 overflow-hidden rounded-full bg-border/90 sm:w-48"
          >
            <div
              className="h-full rounded-full bg-accent transition-transform duration-200 ease-out"
              style={{
                width: '38%',
                transform: `translateX(${(isRtl ? -1 : 1) * progress * 163}%)`,
              }}
            />
          </div>

          <p className="text-[12px] font-medium text-ink-subtle sm:hidden">
            {t.discover.swipeHint} ({DISCOVER_EXPERIENCES.length})
          </p>
          <p className="hidden text-[12.5px] font-medium text-ink-subtle sm:block">
            <span className="tabular text-navy">{DISCOVER_EXPERIENCES.length}</span>{' '}
            {t.discover.countLabel}
          </p>
        </div>
      </div>
    </section>
  );
}
