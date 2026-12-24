import { useState } from 'react';
import { ArrowRight, Compass, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useWhatsApp } from '../context/WhatsAppContext';

export default function ExcursionCard({
  item,
  categoryLabel = null,
  onViewCategory = null,
  priority = false,
}) {
  const { t, localize } = useLanguage();
  const { openWhatsApp } = useWhatsApp();
  const [imgFailed, setImgFailed] = useState(false);

  const title = localize(item.title);
  const description = localize(item.description);
  const alt = localize(item.alt) || title;

  return (
    <article className="card-lift group flex h-full flex-col overflow-hidden rounded-[1.125rem] border border-border bg-surface shadow-soft">
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy/10">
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
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-navy-soft to-navy-deep p-6 text-center text-white/85">
            <Compass className="h-8 w-8 text-accent" strokeWidth={1.7} />
            <span className="mt-2 font-display text-sm font-semibold">{title}</span>
          </div>
        )}

        {categoryLabel && (
          <span className="absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-navy/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
            {categoryLabel}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[17.5px] font-bold leading-snug text-navy">
          {title}
        </h3>
        <p className="mt-2 flex-1 text-[13.5px] leading-[1.6] text-ink-muted">
          {description}
        </p>

        {/* Actions */}
        <div className="mt-5 flex items-center gap-2.5 border-t border-border/75 pt-4">
          <button
            type="button"
            onClick={() => openWhatsApp(title)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-control bg-navy px-3.5 py-2.5 text-[13.5px] font-semibold text-white shadow-soft transition-all duration-200 hover:bg-navy-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4 text-accent" strokeWidth={2} />
            <span>{t.categoryPage.bookNow}</span>
          </button>

          {onViewCategory && (
            <button
              type="button"
              onClick={onViewCategory}
              aria-label={`${t.popularSection.viewDetails}: ${categoryLabel || title}`}
              className="inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-control border border-border bg-canvas text-navy transition-colors hover:border-coral/50 hover:text-coral focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
