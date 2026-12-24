import { useEffect, useState } from 'react';
import { Check, MessageCircle, Phone, X } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_CONTACTS } from '../config/brand';
import { useLanguage } from '../context/LanguageContext';
import { useWhatsApp } from '../context/WhatsAppContext';

export default function WhatsAppModal() {
  const { t, localize } = useLanguage();
  const { modalState, preferredNumber, setPreferredNumber, closeWhatsApp } = useWhatsApp();
  const [remember, setRemember] = useState(Boolean(preferredNumber));

  useEffect(() => {
    setRemember(Boolean(preferredNumber));
  }, [modalState.open, preferredNumber]);

  useEffect(() => {
    if (!modalState.open) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeWhatsApp();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [modalState.open, closeWhatsApp]);

  if (!modalState.open) return null;

  const message = modalState.customMessage || '';

  const handleSelectContact = (contact) => {
    if (remember) {
      setPreferredNumber(contact.number);
    } else if (preferredNumber === contact.number) {
      setPreferredNumber(null);
    }
    const url = buildWhatsAppUrl(contact.number, message);
    window.open(url, '_blank', 'noopener,noreferrer');
    closeWhatsApp();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-navy-deep/60 backdrop-blur-[2px]"
        onClick={closeWhatsApp}
        aria-hidden="true"
      />

      {/* Modal Panel */}
      <div className="animate-modal-in relative w-full max-w-md overflow-hidden rounded-[1.25rem] border border-border bg-surface shadow-elevated">
        <div className="flex items-start justify-between gap-4 border-b border-border bg-canvas/70 px-6 py-5">
          <div>
            <div className="inline-flex items-center gap-2">
              <span className="status-pulse h-2 w-2" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-coral" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-navy/75">
                WhatsApp
              </span>
            </div>
            <h2
              id="whatsapp-modal-title"
              className="mt-1.5 font-display text-xl font-bold text-navy"
            >
              {t.whatsappModal.title}
            </h2>
            <p className="mt-1 text-[13.5px] leading-relaxed text-ink-muted">
              {t.whatsappModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={closeWhatsApp}
            aria-label={t.whatsappModal.close}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-ink-muted transition-colors hover:border-border-strong hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 px-6 py-5">
          {modalState.serviceName && (
            <div className="rounded-control border border-accent/25 bg-accent-soft px-4 py-2.5 text-[13px]">
              <span className="font-medium text-ink-muted">{t.whatsappModal.inquiryFor} </span>
              <span className="font-semibold text-navy">{modalState.serviceName}</span>
            </div>
          )}

          {/* Two Verified Company Numbers */}
          <div className="space-y-2.5">
            {WHATSAPP_CONTACTS.map((contact) => (
              <div
                key={contact.id}
                className="flex items-center justify-between gap-3 rounded-card border border-border bg-canvas/55 p-3.5 transition-colors hover:border-navy/30 hover:bg-canvas"
              >
                <button
                  type="button"
                  onClick={() => handleSelectContact(contact)}
                  className="group flex flex-1 items-center gap-3 text-start focus:outline-none"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-navy text-accent shadow-soft transition-transform duration-200 group-hover:scale-105">
                    <MessageCircle className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12px] font-medium text-ink-subtle">
                      {localize(contact.label)}
                    </span>
                    <span className="tabular mt-0.5 block font-display text-[15.5px] font-bold text-navy" dir="ltr">
                      {contact.display}
                    </span>
                  </span>
                </button>

                <a
                  href={`tel:${contact.tel}`}
                  aria-label={`${t.whatsappModal.callOption} ${contact.display}`}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-border bg-surface text-navy transition-colors hover:border-accent hover:text-accent-hover"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>

          {/* Pre-filled Message Preview */}
          <div className="rounded-control border border-border bg-canvas/60 px-3.5 py-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-subtle">
              {t.whatsappModal.messagePreview}
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">{message}</p>
          </div>

          {/* Remember Preference */}
          <label className="flex cursor-pointer items-center gap-2.5 text-[12.5px] text-ink-muted select-none">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => {
                const checked = e.target.checked;
                setRemember(checked);
                if (!checked) setPreferredNumber(null);
              }}
              className="sr-only"
            />
            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                remember
                  ? 'border-navy bg-navy text-white'
                  : 'border-border-strong bg-surface'
              }`}
              aria-hidden="true"
            >
              {remember && <Check className="h-3 w-3" strokeWidth={2.5} />}
            </span>
            <span>{t.whatsappModal.rememberChoice}</span>
          </label>
        </div>
      </div>
    </div>
  );
}
