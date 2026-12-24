import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { buildBookingMessage, buildWhatsAppUrl, WHATSAPP_CONTACTS } from '../config/brand';
import { useLanguage } from './LanguageContext';

const WhatsAppContext = createContext(null);
const PREFERRED_KEY = 'hc_preferred_whatsapp';

function readPreferred() {
  if (typeof window === 'undefined') return null;
  try {
    const saved = window.localStorage.getItem(PREFERRED_KEY);
    if (WHATSAPP_CONTACTS.some((c) => c.number === saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return null;
}

export function WhatsAppProvider({ children }) {
  const { lang } = useLanguage();
  const [modalState, setModalState] = useState({
    open: false,
    serviceName: '',
    customMessage: null,
  });
  const [preferredNumber, setPreferredNumberState] = useState(readPreferred);

  const setPreferredNumber = useCallback((num) => {
    setPreferredNumberState(num);
    try {
      if (num) {
        window.localStorage.setItem(PREFERRED_KEY, num);
      } else {
        window.localStorage.removeItem(PREFERRED_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const openWhatsApp = useCallback(
    (serviceName = '', options = {}) => {
      const { customMessage = null, forcePicker = false } = options;
      const message = customMessage || buildBookingMessage(serviceName, lang);

      // If user explicitly remembered a preferred WhatsApp line, open directly unless forced
      if (preferredNumber && !forcePicker) {
        const url = buildWhatsAppUrl(preferredNumber, message);
        window.open(url, '_blank', 'noopener,noreferrer');
        return;
      }

      setModalState({
        open: true,
        serviceName,
        customMessage: message,
      });
    },
    [lang, preferredNumber]
  );

  const closeWhatsApp = useCallback(() => {
    setModalState((prev) => ({ ...prev, open: false }));
  }, []);

  const value = useMemo(
    () => ({
      modalState,
      preferredNumber,
      setPreferredNumber,
      openWhatsApp,
      closeWhatsApp,
    }),
    [modalState, preferredNumber, setPreferredNumber, openWhatsApp, closeWhatsApp]
  );

  return <WhatsAppContext.Provider value={value}>{children}</WhatsAppContext.Provider>;
}

export function useWhatsApp() {
  const ctx = useContext(WhatsAppContext);
  if (!ctx) throw new Error('useWhatsApp must be used within WhatsAppProvider');
  return ctx;
}
