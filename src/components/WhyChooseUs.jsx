import {
  Compass,
  Globe,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Users,
} from 'lucide-react';
import Reveal from './Reveal';
import { useLanguage } from '../context/LanguageContext';

const ICONS = {
  direct: MessageCircle,
  selection: Compass,
  private: Users,
  transparent: ShieldCheck,
  local: MapPin,
  language: Globe,
};

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="border-b border-border/80 bg-canvas py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10">
        <div className="max-w-[58ch]">
          <div className="mb-2.5 inline-flex items-center gap-2.5">
            <span className="h-[2px] w-7 rounded-full bg-accent" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy/80">
              {t.whyUs.eyebrow}
            </span>
          </div>
          <h2
            id="why-us-heading"
            className="font-display text-[clamp(1.7rem,3vw,2.35rem)] font-bold leading-[1.15] text-navy"
          >
            {t.whyUs.title}
          </h2>
          <p className="mt-2 text-[15px] leading-[1.65] text-ink-muted">{t.whyUs.subtitle}</p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.whyUs.items.map((item, idx) => {
            const Icon = ICONS[item.id] || Compass;
            return (
              <Reveal key={item.id} delay={Math.min(idx * 55, 250)}>
                <div className="card-lift flex h-full flex-col rounded-[1.125rem] border border-border bg-surface p-6 shadow-soft">
                  <span className="flex h-11 w-11 items-center justify-center rounded-control border border-accent/25 bg-accent-soft text-accent-hover">
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <h3 className="mt-4 font-display text-[17px] font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.65] text-ink-muted">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
