import { ArrowRight } from 'lucide-react';
import { CATEGORIES, getExcursionsByCategory } from '../data/catalog';
import { CategoryIcon } from './IconMap';
import Reveal from './Reveal';
import { useLanguage } from '../context/LanguageContext';

export default function CategoriesShowcase({ navigate }) {
  const { t, localize } = useLanguage();

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="border-b border-border/80 bg-canvas py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10">
        <div className="max-w-[60ch]">
          <div className="mb-2.5 inline-flex items-center gap-2.5">
            <span className="h-[2px] w-7 rounded-full bg-accent" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy/80">
              {t.categoriesSection.eyebrow}
            </span>
          </div>
          <h2
            id="categories-heading"
            className="font-display text-[clamp(1.7rem,3vw,2.35rem)] font-bold leading-[1.15] text-navy"
          >
            {t.categoriesSection.title}
          </h2>
          <p className="mt-2 text-[15px] leading-[1.65] text-ink-muted">
            {t.categoriesSection.subtitle}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CATEGORIES.map((cat, idx) => {
            const count = getExcursionsByCategory(cat.id).length;
            const isWideFeatured = idx === 0;
            return (
              <Reveal
                key={cat.id}
                delay={Math.min(idx * 55, 280)}
                className={isWideFeatured ? 'sm:col-span-2 lg:col-span-2' : ''}
              >
                <button
                  type="button"
                  onClick={() => navigate(`/categories/${cat.slug}`)}
                  className="card-lift group relative flex h-full min-h-[250px] w-full flex-col justify-end overflow-hidden rounded-[1.25rem] border border-border bg-navy text-start shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:min-h-[270px]"
                >
                  <img
                    src={cat.image}
                    alt={localize(cat.alt)}
                    loading="lazy"
                    decoding="async"
                    className="img-zoom absolute inset-0 h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A222D]/92 via-[#0A222D]/40 to-[#0A222D]/10"
                  />

                  <div className="absolute start-4 top-4 flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-control border border-white/25 bg-navy/65 text-accent backdrop-blur-sm">
                      <CategoryIcon name={cat.icon} className="h-[18px] w-[18px]" />
                    </span>
                    <span className="tabular rounded-full border border-white/20 bg-navy/60 px-2.5 py-1 text-[11px] font-medium text-white/95 backdrop-blur-sm">
                      {count} {t.categoriesSection.itemsWord}
                    </span>
                  </div>

                  <div className="relative p-5">
                    <h3 className="font-display text-[21px] font-bold leading-tight text-white">
                      {localize(cat.title)}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-[1.55] text-white/85">
                      {localize(cat.description)}
                    </p>
                    <span className="mt-3.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent transition-colors group-hover:text-white">
                      <span>{t.categoriesSection.viewAll}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
