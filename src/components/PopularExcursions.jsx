import { useMemo, useState } from 'react';
import { CATEGORIES, EXCURSIONS } from '../data/catalog';
import ExcursionCard from './ExcursionCard';
import Reveal from './Reveal';
import { useLanguage } from '../context/LanguageContext';

export default function PopularExcursions({ navigate }) {
  const { t, localize } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');

  const popularItems = useMemo(() => EXCURSIONS.filter((e) => e.popular), []);

  const filterCategories = useMemo(() => {
    const ids = new Set(popularItems.map((e) => e.categoryId));
    return CATEGORIES.filter((c) => ids.has(c.id));
  }, [popularItems]);

  const visibleItems = useMemo(() => {
    if (activeFilter === 'all') return popularItems.slice(0, 8);
    return popularItems.filter((e) => e.categoryId === activeFilter);
  }, [activeFilter, popularItems]);

  const getCat = (id) => CATEGORIES.find((c) => c.id === id);

  return (
    <section
      id="popular"
      aria-labelledby="popular-heading"
      className="border-b border-border/80 bg-surface py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[56ch]">
            <div className="mb-2.5 inline-flex items-center gap-2.5">
              <span className="h-[2px] w-7 rounded-full bg-accent" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                {t.popularSection.eyebrow}
              </span>
            </div>
            <h2
              id="popular-heading"
              className="font-display text-[clamp(1.7rem,3vw,2.35rem)] font-bold leading-[1.15] text-navy"
            >
              {t.popularSection.title}
            </h2>
            <p className="mt-2 text-[15px] leading-[1.65] text-ink-muted">
              {t.popularSection.subtitle}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter popular excursions">
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
                activeFilter === 'all'
                  ? 'border-navy bg-navy text-white shadow-soft'
                  : 'border-border bg-canvas text-navy hover:border-navy/30'
              }`}
            >
              {t.popularSection.allTab}
            </button>
            {filterCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
                  activeFilter === cat.id
                    ? 'border-navy bg-navy text-white shadow-soft'
                    : 'border-border bg-canvas text-navy hover:border-navy/30'
                }`}
              >
                {localize(cat.shortTitle)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item, idx) => {
            const cat = getCat(item.categoryId);
            return (
              <Reveal key={item.id} delay={Math.min(idx * 50, 250)}>
                <ExcursionCard
                  item={item}
                  categoryLabel={cat ? localize(cat.shortTitle) : null}
                  onViewCategory={
                    cat ? () => navigate(`/categories/${cat.slug}`) : null
                  }
                />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
