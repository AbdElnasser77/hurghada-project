import DestinationsSection from '../components/DestinationsSection';
import ContactSection from '../components/ContactSection';
import { useLanguage } from '../context/LanguageContext';

export default function DestinationsPage({ navigate }) {
  const { t } = useLanguage();

  return (
    <div className="bg-canvas">
      <div className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10">
          <div className="mb-2.5 inline-flex items-center gap-2.5">
            <span className="h-[2px] w-7 rounded-full bg-accent" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy/80">
              {t.destinationsPage.eyebrow}
            </span>
          </div>
          <h1 className="font-display text-[clamp(2rem,4vw,2.85rem)] font-bold leading-tight text-navy">
            {t.destinationsPage.title}
          </h1>
          <p className="mt-2.5 max-w-[60ch] text-[15.5px] leading-relaxed text-ink-muted">
            {t.destinationsPage.subtitle}
          </p>
        </div>
      </div>

      <DestinationsSection navigate={navigate} showAll />
      <ContactSection />
    </div>
  );
}
