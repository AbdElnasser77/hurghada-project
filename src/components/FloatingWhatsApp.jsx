import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useWhatsApp } from '../context/WhatsAppContext';

export default function FloatingWhatsApp() {
  const { t } = useLanguage();
  const { openWhatsApp } = useWhatsApp();

  return (
    <button
      type="button"
      onClick={() => openWhatsApp('', { forcePicker: true })}
      aria-label={t.whatsappModal.floatingAria}
      className="group fixed bottom-5 end-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-navy px-4 py-3 text-sm font-semibold text-white shadow-elevated transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:bottom-6 sm:end-6"
    >
      <span className="status-pulse h-2 w-2" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-coral" />
      </span>
      <MessageCircle className="h-5 w-5 text-accent" strokeWidth={2} />
      <span className="hidden sm:inline">{t.nav.dispatch}</span>
    </button>
  );
}
