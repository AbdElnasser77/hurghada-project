import {
  ArrowRight,
  Compass,
  Globe,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { IMAGES } from '../data/images';
import Reveal from './Reveal';
import { useLanguage } from '../context/LanguageContext';
import { useWhatsApp } from '../context/WhatsAppContext';

const TRUST_ICONS = {
  whatsapp: MessageCircle,
  tailored: Compass,
  bilingual: Globe,
};

export default function Hero({ navigate }) {
  const { t } = useLanguage();
  const { openWhatsApp } = useWhatsApp();

  const scrollToExperiences = () => {
    const el = document.getElementById('experiences');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border/80 bg-canvas"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent/[0.06] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-container px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12 lg:px-10 lg:pb-16 lg:pt-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="animate-fade-up lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-accent" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                {t.hero.eyebrow}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.12] text-navy"
            >
              {t.hero.titleLine1}
              <br />
              <span className="text-navy/90">{t.hero.titleLine2}</span>
            </h1>

            <p className="mt-5 max-w-[56ch] text-[15.5px] leading-[1.7] text-ink-muted sm:text-[16.5px]">
              {t.hero.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={scrollToExperiences}
                className="group inline-flex items-center justify-center gap-2.5 rounded-control bg-navy px-6 py-3.5 text-[15px] font-semibold text-white shadow-card transition-all duration-200 hover:-translate-y-[2px] hover:bg-navy-deep hover:shadow-elevated focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center justify-center gap-2 rounded-control border border-border bg-surface px-6 py-3.5 text-[15px] font-semibold text-navy shadow-soft transition-all duration-200 hover:-translate-y-[1px] hover:border-navy/30 hover:bg-surface-muted/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <Phone className="h-4 w-4 text-accent-hover" strokeWidth={2} />
                <span>{t.hero.ctaSecondary}</span>
              </button>
            </div>
          </div>

          {/* Right Editorial Tourism Photo Card */}
          <div
            className="animate-fade-up lg:col-span-6"
            style={{ animationDelay: '90ms' }}
          >
            <div className="relative mx-auto max-w-[600px] lg:ms-auto lg:me-0">
              <div className="card-lift group overflow-hidden rounded-[1.25rem] border border-border bg-surface p-2 shadow-card sm:p-2.5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[0.9rem] bg-navy/10">
                  <img
                    src={IMAGES.orangeBay}
                    alt="Aerial view of turquoise Red Sea waters and tour boats at Orange Bay in Hurghada"
                    className="img-zoom h-full w-full object-cover object-center"
                    loading="eager"
                  />

                  <div className="absolute end-3.5 top-3.5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-navy/80 px-3 py-1.5 text-[11.5px] font-medium text-white backdrop-blur-md">
                    <span className="status-pulse h-1.5 w-1.5" aria-hidden="true">
                      <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                    </span>
                    <span className="tabular">{t.hero.badge}</span>
                  </div>
                </div>
              </div>

              {/* Compact Contact Confidence Card */}
              <Reveal
                delay={160}
                className="card-lift mt-3.5 flex cursor-pointer items-center justify-between gap-4 rounded-card border border-border bg-surface px-4 py-3.5 shadow-soft sm:absolute sm:-bottom-6 sm:-start-6 sm:mt-0 sm:min-w-[300px] sm:px-5 sm:py-4 sm:shadow-elevated"
                onClick={() => openWhatsApp('', { forcePicker: true })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') openWhatsApp('', { forcePicker: true });
                }}
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    {t.hero.quickRouteLabel}
                  </p>
                  <p className="mt-1 font-display text-[14.5px] font-bold text-navy">
                    {t.hero.quickRoute}
                  </p>
                </div>

                <div className="h-9 w-px shrink-0 bg-border" aria-hidden="true" />

                <div className="shrink-0 text-end">
                  <p className="inline-flex items-center gap-1.5 font-display text-[13.5px] font-bold leading-none text-navy">
                    <MessageCircle className="h-3.5 w-3.5 text-accent" strokeWidth={2.2} />
                    <span>{t.hero.quickAction}</span>
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-ink-subtle">
                    {t.hero.quickActionSub}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Trust Strip */}
        <div className="mt-14 border-t border-border pt-7 sm:mt-16 lg:mt-20">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {t.hero.trust.map((item) => {
              const Icon = TRUST_ICONS[item.id] || Compass;
              return (
                <div
                  key={item.id}
                  className="card-lift flex h-full items-start gap-4 rounded-card border border-border bg-surface px-5 py-4 shadow-soft"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-accent/25 bg-accent-soft text-accent-hover">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-display text-[15px] font-semibold text-navy">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-[13px] leading-[1.55] text-ink-muted">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
