import { CheckCircle2, MessageCircle } from 'lucide-react';
import { IMAGES } from '../data/images';
import Reveal from './Reveal';
import { useLanguage } from '../context/LanguageContext';
import { useWhatsApp } from '../context/WhatsAppContext';

export default function AboutPreview() {
  const { t } = useLanguage();
  const { openWhatsApp } = useWhatsApp();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border/80 bg-surface py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Image Collage */}
          <Reveal className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-3.5 sm:gap-4">
              <div className="col-span-7 overflow-hidden rounded-[1.25rem] border border-border shadow-card">
                <img
                  src={IMAGES.luxuryYachtSunset}
                  alt="Luxury yacht cruising calmly across the Red Sea at sunset"
                  loading="lazy"
                  className="aspect-[4/5] h-full w-full object-cover"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-3.5 sm:gap-4">
                <div className="flex-1 overflow-hidden rounded-[1.125rem] border border-border shadow-soft">
                  <img
                    src={IMAGES.luxorBalloon}
                    alt="Hot air balloons floating over Luxor at sunrise"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1 overflow-hidden rounded-[1.125rem] border border-border shadow-soft">
                  <img
                    src={IMAGES.camelSunset}
                    alt="Camel caravan crossing desert ridges at sunset"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Story Copy */}
          <Reveal delay={100} className="lg:col-span-6">
            <div className="mb-2.5 inline-flex items-center gap-2.5">
              <span className="h-[2px] w-7 rounded-full bg-accent" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                {t.aboutSection.eyebrow}
              </span>
            </div>
            <h2
              id="about-heading"
              className="font-display text-[clamp(1.7rem,3vw,2.35rem)] font-bold leading-[1.16] text-navy"
            >
              {t.aboutSection.title}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.72] text-ink-muted">
              {t.aboutSection.body1}
            </p>
            <p className="mt-3 text-[15px] leading-[1.72] text-ink-muted">
              {t.aboutSection.body2}
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {t.aboutSection.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[13.5px] font-medium text-navy"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2.2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => openWhatsApp('', { forcePicker: true })}
              className="mt-8 inline-flex items-center gap-2 rounded-control bg-navy px-6 py-3 text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:-translate-y-[1px] hover:bg-navy-deep hover:shadow-card"
            >
              <MessageCircle className="h-4 w-4 text-accent" />
              <span>{t.aboutSection.cta}</span>
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
