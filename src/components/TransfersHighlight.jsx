import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { TRANSFER_DESTINATIONS, TRANSFER_VEHICLES } from '../data/catalog';
import { CategoryIcon } from './IconMap';
import Reveal from './Reveal';
import { useLanguage } from '../context/LanguageContext';
import { useWhatsApp } from '../context/WhatsAppContext';

export default function TransfersHighlight({ navigate }) {
  const { t, localize } = useLanguage();
  const { openWhatsApp } = useWhatsApp();

  return (
    <section
      id="transfers"
      aria-labelledby="transfers-heading"
      className="border-b border-border/80 bg-canvas py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Summary */}
          <div className="lg:col-span-5">
            <div className="mb-2.5 inline-flex items-center gap-2.5">
              <span className="h-[2px] w-7 rounded-full bg-accent" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                {t.transfersHighlight.eyebrow}
              </span>
            </div>
            <h2
              id="transfers-heading"
              className="font-display text-[clamp(1.7rem,3vw,2.35rem)] font-bold leading-[1.15] text-navy"
            >
              {t.transfersHighlight.title}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.68] text-ink-muted">
              {t.transfersHighlight.subtitle}
            </p>

            {/* Destinations Chips */}
            <p className="mt-6 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
              {t.transfersHighlight.destinationsTitle}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {TRANSFER_DESTINATIONS.map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() =>
                    openWhatsApp(
                      `${localize(t.nav.transfers)} — ${localize(dest.name)}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-[12.5px] font-medium text-navy shadow-soft transition-colors hover:border-coral/50 hover:bg-coral-soft/40"
                >
                  <MapPin className="h-3 w-3 text-coral" strokeWidth={2.2} />
                  <span>{localize(dest.name)}</span>
                </button>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => openWhatsApp(t.transfersHighlight.title)}
                className="inline-flex items-center justify-center gap-2 rounded-control bg-navy px-5 py-3 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-navy-deep"
              >
                <MessageCircle className="h-4 w-4 text-accent" />
                <span>{t.transfersHighlight.requestCta}</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/categories/private-transfers')}
                className="inline-flex items-center justify-center gap-2 rounded-control border border-border bg-surface px-5 py-3 text-sm font-semibold text-navy shadow-soft transition-colors hover:border-navy/30"
              >
                <span>{t.transfersHighlight.cta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>
          </div>

          {/* Right: 3 Vehicle Types */}
          <div className="lg:col-span-7">
            <p className="mb-4 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
              {t.transfersHighlight.vehiclesTitle}
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {TRANSFER_VEHICLES.map((veh, idx) => (
                <Reveal key={veh.id} delay={idx * 80}>
                  <button
                    type="button"
                    onClick={() => openWhatsApp(localize(veh.title))}
                    className="card-lift group flex h-full w-full flex-col overflow-hidden rounded-[1.125rem] border border-border bg-surface text-start shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-navy/10">
                      <img
                        src={veh.image}
                        alt={localize(veh.title)}
                        loading="lazy"
                        className="img-zoom h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/25 bg-accent-soft text-accent-hover">
                        <CategoryIcon name={veh.icon} className="h-4 w-4" />
                      </span>
                      <h3 className="mt-3 font-display text-[15.5px] font-bold leading-snug text-navy">
                        {localize(veh.title)}
                      </h3>
                      <p className="mt-1.5 flex-1 text-[13px] leading-[1.55] text-ink-muted">
                        {localize(veh.description)}
                      </p>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
