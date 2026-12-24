import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, MapPin, MessageCircle, Search } from 'lucide-react';
import {
  CATEGORIES,
  getCategoryBySlug,
  getExcursionsByCategory,
  TRANSFER_DESTINATIONS,
  TRANSFER_VEHICLES,
} from '../data/catalog';
import ExcursionCard from '../components/ExcursionCard';
import { CategoryIcon } from '../components/IconMap';
import Reveal from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';
import { useWhatsApp } from '../context/WhatsAppContext';

export default function CategoryPage({ slug, navigate }) {
  const { t, localize } = useLanguage();
  const { openWhatsApp } = useWhatsApp();
  const [query, setQuery] = useState('');

  const category = getCategoryBySlug(slug);
  const isTransfers = slug === 'private-transfers';

  const items = useMemo(
    () => (category ? getExcursionsByCategory(category.id) : []),
    [category]
  );

  // Quick Transfer Builder state
  const [selectedService, setSelectedService] = useState(
    () => (items[0] ? items[0].id : '')
  );
  const [selectedVehicle, setSelectedVehicle] = useState(TRANSFER_VEHICLES[0].id);
  const [selectedDest, setSelectedDest] = useState(TRANSFER_DESTINATIONS[0].id);

  useEffect(() => {
    setQuery('');
    if (items[0]) setSelectedService(items[0].id);
  }, [slug, items]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (e) =>
        localize(e.title).toLowerCase().includes(q) ||
        localize(e.description).toLowerCase().includes(q)
    );
  }, [items, query, localize]);

  if (!category) {
    return (
      <section className="mx-auto max-w-container px-5 py-20 text-center sm:px-8">
        <h1 className="font-display text-2xl font-bold text-navy">{t.nav.allCategories}</h1>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-6 inline-flex items-center gap-2 rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
          <span>{t.categoryPage.backHome}</span>
        </button>
      </section>
    );
  }

  const handleBuilderSubmit = (e) => {
    e.preventDefault();
    const svc = items.find((i) => i.id === selectedService) || items[0];
    const veh = TRANSFER_VEHICLES.find((v) => v.id === selectedVehicle) || TRANSFER_VEHICLES[0];
    const dest =
      TRANSFER_DESTINATIONS.find((d) => d.id === selectedDest) || TRANSFER_DESTINATIONS[0];

    const label = `${localize(svc.title)} — ${localize(dest.name)} (${localize(veh.title)})`;
    openWhatsApp(label);
  };

  const otherCategories = CATEGORIES.filter((c) => c.slug !== slug);

  return (
    <div className="bg-canvas">
      {/* Category Hero Banner */}
      <section className="relative overflow-hidden border-b border-border bg-navy">
        <img
          src={category.image}
          alt={localize(category.alt)}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy/70 to-navy/55"
        />
        <div className="relative mx-auto w-full max-w-container px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs font-medium text-white/80">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="hover:text-accent"
            >
              {t.categoryPage.home}
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-accent">{localize(category.title)}</span>
          </nav>

          <div className="flex items-start gap-4">
            <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-card border border-white/25 bg-white/10 text-accent backdrop-blur-sm sm:flex">
              <CategoryIcon name={category.icon} className="h-6 w-6" />
            </span>
            <div className="max-w-[62ch]">
              <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-tight text-white">
                {localize(category.title)}
              </h1>
              <p className="mt-3 text-[15.5px] leading-[1.7] text-white/85 sm:text-[16.5px]">
                {localize(category.description)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Private Transfers Interactive Builder + Vehicles + 12 Destinations */}
      {isTransfers && (
        <section className="border-b border-border/80 bg-surface py-12 sm:py-16">
          <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10">
            {/* Quick Transfer Inquiry Builder */}
            <div className="rounded-[1.25rem] border border-border bg-canvas p-6 shadow-soft sm:p-8">
              <h2 className="font-display text-xl font-bold text-navy sm:text-2xl">
                {t.transfersPage.builderTitle}
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                {t.transfersPage.builderSubtitle}
              </p>

              <form
                onSubmit={handleBuilderSubmit}
                className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4 md:items-end"
              >
                <div>
                  <label
                    htmlFor="transfer-service"
                    className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink-subtle"
                  >
                    {t.transfersPage.serviceField}
                  </label>
                  <select
                    id="transfer-service"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="mt-1.5 w-full rounded-control border border-border bg-surface px-3.5 py-2.5 text-sm font-medium text-navy focus:border-navy focus:outline-none focus:ring-2 focus:ring-accent/35"
                  >
                    {items.map((svc) => (
                      <option key={svc.id} value={svc.id}>
                        {localize(svc.title)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="transfer-vehicle"
                    className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink-subtle"
                  >
                    {t.transfersPage.vehicleField}
                  </label>
                  <select
                    id="transfer-vehicle"
                    value={selectedVehicle}
                    onChange={(e) => setSelectedVehicle(e.target.value)}
                    className="mt-1.5 w-full rounded-control border border-border bg-surface px-3.5 py-2.5 text-sm font-medium text-navy focus:border-navy focus:outline-none focus:ring-2 focus:ring-accent/35"
                  >
                    {TRANSFER_VEHICLES.map((v) => (
                      <option key={v.id} value={v.id}>
                        {localize(v.title)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="transfer-destination"
                    className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink-subtle"
                  >
                    {t.transfersPage.destinationField}
                  </label>
                  <select
                    id="transfer-destination"
                    value={selectedDest}
                    onChange={(e) => setSelectedDest(e.target.value)}
                    className="mt-1.5 w-full rounded-control border border-border bg-surface px-3.5 py-2.5 text-sm font-medium text-navy focus:border-navy focus:outline-none focus:ring-2 focus:ring-accent/35"
                  >
                    {TRANSFER_DESTINATIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {localize(d.name)}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="inline-flex h-[42px] items-center justify-center gap-2 rounded-control bg-navy px-4 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-navy-deep"
                >
                  <MessageCircle className="h-4 w-4 text-accent" />
                  <span>{t.transfersPage.requestBtn}</span>
                </button>
              </form>
            </div>

            {/* 3 Vehicle Types */}
            <div className="mt-12">
              <h2 className="font-display text-2xl font-bold text-navy">
                {t.transfersPage.vehiclesTitle}
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">{t.transfersPage.vehiclesSubtitle}</p>
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                {TRANSFER_VEHICLES.map((v) => (
                  <div
                    key={v.id}
                    className="card-lift overflow-hidden rounded-[1.125rem] border border-border bg-surface shadow-soft"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-navy/10">
                      <img
                        src={v.image}
                        alt={localize(v.title)}
                        loading="lazy"
                        className="img-zoom h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-lg font-bold text-navy">
                        {localize(v.title)}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">
                        {localize(v.description)}
                      </p>
                      <button
                        type="button"
                        onClick={() => openWhatsApp(localize(v.title))}
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-coral"
                      >
                        <MessageCircle className="h-4 w-4 text-accent" />
                        <span>{t.categoryPage.bookNow}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* All 12 Transfer Destinations */}
            <div className="mt-12">
              <h2 className="font-display text-2xl font-bold text-navy">
                {t.transfersPage.destinationsTitle}
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                {t.transfersPage.destinationsSubtitle}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {TRANSFER_DESTINATIONS.map((dest) => (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() =>
                      openWhatsApp(
                        `${localize(category.title)} — ${localize(dest.name)}`
                      )
                    }
                    className="card-lift flex items-center gap-2.5 rounded-card border border-border bg-canvas px-4 py-3 text-start text-sm font-semibold text-navy shadow-soft hover:border-coral/40"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-coral" />
                    <span>{localize(dest.name)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Excursions / Services Grid */}
      <section className="mx-auto w-full max-w-container px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        {items.length > 5 && (
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-display text-2xl font-bold text-navy">
              {isTransfers ? t.transfersPage.servicesTitle : localize(category.title)}
            </h2>

            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.categoryPage.searchPlaceholder}
                className="w-full rounded-control border border-border bg-surface py-2.5 pe-4 ps-10 text-sm text-navy placeholder:text-ink-subtle focus:border-navy focus:outline-none focus:ring-2 focus:ring-accent/35"
              />
            </div>
          </div>
        )}

        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item, idx) => (
              <Reveal key={item.id} delay={Math.min(idx * 35, 220)}>
                <ExcursionCard item={item} priority={idx < 4} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="rounded-card border border-border bg-surface p-10 text-center">
            <p className="text-sm text-ink-muted">{t.categoryPage.noResults}</p>
            <button
              type="button"
              onClick={() => openWhatsApp(localize(category.title))}
              className="mt-4 inline-flex items-center gap-2 rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4 text-accent" />
              <span>{t.categoryPage.inquireBtn}</span>
            </button>
          </div>
        )}

        {/* Custom Inquiry Callout */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[1.25rem] border border-border bg-surface p-6 shadow-soft sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-[56ch]">
            <h3 className="font-display text-xl font-bold text-navy">
              {t.categoryPage.inquireCustom}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
              {t.categoryPage.inquireCustomDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => openWhatsApp(localize(category.title))}
            className="inline-flex shrink-0 items-center gap-2 rounded-control bg-navy px-5 py-3 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-navy-deep"
          >
            <MessageCircle className="h-4 w-4 text-accent" />
            <span>{t.categoryPage.inquireBtn}</span>
          </button>
        </div>

        {/* Other Categories */}
        <div className="mt-14 border-t border-border pt-10">
          <h3 className="font-display text-xl font-bold text-navy">
            {t.categoryPage.otherCategories}
          </h3>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {otherCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setQuery('');
                  navigate(`/categories/${c.slug}`);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-navy shadow-soft transition-colors hover:border-coral/45 hover:text-coral"
              >
                <CategoryIcon name={c.icon} className="h-4 w-4 text-accent-hover" />
                <span>{localize(c.title)}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
