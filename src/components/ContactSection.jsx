import { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { buildBookingMessage, buildWhatsAppUrl, WHATSAPP_CONTACTS } from '../config/brand';
import Reveal from './Reveal';
import { useLanguage } from '../context/LanguageContext';

export default function ContactSection({ standalone = false }) {
  const { t, lang, localize } = useLanguage();
  const [topic, setTopic] = useState(t.contactSection.topics[0]);

  const activeTopic = t.contactSection.topics.includes(topic)
    ? topic
    : t.contactSection.topics[0];

  const message = buildBookingMessage(
    activeTopic === t.contactSection.topics[0] ? '' : activeTopic,
    lang
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={`bg-canvas ${standalone ? 'py-12 sm:py-16' : 'py-14 sm:py-20'}`}
    >
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10">
        <Reveal className="overflow-hidden rounded-[1.5rem] border border-border bg-surface p-6 shadow-card sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Copy & Topic Selector */}
            <div className="lg:col-span-6">
              <div className="mb-2.5 inline-flex items-center gap-2.5">
                <span className="h-[2px] w-7 rounded-full bg-accent" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                  {t.contactSection.eyebrow}
                </span>
              </div>
              <h2
                id="contact-heading"
                className="font-display text-[clamp(1.75rem,3.2vw,2.45rem)] font-bold leading-[1.15] text-navy"
              >
                {t.contactSection.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.68] text-ink-muted">
                {t.contactSection.subtitle}
              </p>

              <div className="mt-6">
                <label
                  htmlFor="inquiry-topic"
                  className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-subtle"
                >
                  {t.contactSection.topicLabel}
                </label>
                <select
                  id="inquiry-topic"
                  value={activeTopic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-2 w-full rounded-control border border-border bg-canvas px-4 py-3 text-sm font-medium text-navy focus:border-navy focus:outline-none focus:ring-2 focus:ring-accent/35"
                >
                  {t.contactSection.topics.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <p className="mt-4 text-[12.5px] leading-relaxed text-ink-subtle">
                {t.contactSection.note}
              </p>
            </div>

            {/* Right: Both Verified Company WhatsApp Numbers */}
            <div className="space-y-4 lg:col-span-6">
              {WHATSAPP_CONTACTS.map((contact) => (
                <div
                  key={contact.id}
                  className="card-lift rounded-[1.125rem] border border-border bg-canvas p-5 shadow-soft"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2">
                        <span className="status-pulse h-2 w-2" aria-hidden="true">
                          <span className="h-2 w-2 rounded-full bg-coral" />
                        </span>
                        <span className="text-[12px] font-semibold text-ink-muted">
                          {localize(contact.label)}
                        </span>
                      </div>
                      <p
                        className="tabular mt-1.5 font-display text-[20px] font-bold text-navy sm:text-[22px]"
                        dir="ltr"
                      >
                        {contact.display}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <a
                        href={buildWhatsAppUrl(contact.number, message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-control bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-navy-deep sm:flex-none"
                      >
                        <MessageCircle className="h-4 w-4 text-accent" />
                        <span>{t.contactSection.chatBtn}</span>
                      </a>

                      <a
                        href={`tel:${contact.tel}`}
                        aria-label={`${t.contactSection.callBtn} ${contact.display}`}
                        className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-control border border-border bg-surface text-navy transition-colors hover:border-accent hover:text-accent-hover"
                      >
                        <Phone className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
