import logoImage from '../assets/logo.jpg';

/**
 * Centralized WhatsApp & Contact Configuration
 * Strictly factual — only verified company WhatsApp/phone lines are included.
 * Do not add invented emails, addresses, or social accounts here.
 */
export const WHATSAPP_CONTACTS = [
  {
    id: 'primary',
    number: '201099335766',
    display: '+20 109 933 5766',
    tel: '+201099335766',
    label: {
      en: 'WhatsApp Line 1',
      ar: 'واتساب — خط 1',
    },
  },
  {
    id: 'secondary',
    number: '201108430966',
    display: '+20 110 843 0966',
    tel: '+201108430966',
    label: {
      en: 'WhatsApp Line 2',
      ar: 'واتساب — خط 2',
    },
  },
];

export const BRAND = {
  name: 'Hurghada Calling',
  serviceLine: {
    en: 'Tours & Transfer Service',
    ar: 'خدمات الرحلات والتوصيلات',
  },
  tagline: {
    en: 'Excursions, Tours & Private Transfers',
    ar: 'رحلات سياحية، جولات وتوصيلات خاصة',
  },
  logoUrl: logoImage,
  logoAlt: 'Hurghada Calling — Tours & Transfer Service',
  contacts: WHATSAPP_CONTACTS,
  whatsappNumber: WHATSAPP_CONTACTS[0].number,
  whatsappUrl: `https://wa.me/${WHATSAPP_CONTACTS[0].number}`,
};

export function buildBookingMessage(serviceName, lang = 'en') {
  const cleanName = (serviceName || '').trim();

  if (lang === 'ar') {
    if (cleanName) {
      return `مرحباً Hurghada Calling، أرغب في الاستفسار عن حجز ${cleanName}. هل يمكنكم إرسال التفاصيل والأسعار؟`;
    }
    return 'مرحباً Hurghada Calling، أرغب في الاستفسار عن الرحلات أو التوصيلات الخاصة المتاحة. هل يمكنكم مساعدتي؟';
  }

  if (cleanName) {
    return `Hello Hurghada Calling, I am interested in booking ${cleanName}. Could you please provide more details and the price?`;
  }
  return 'Hello Hurghada Calling, I would like to inquire about your excursions and private transfers. Could you please share more details?';
}

export function buildWhatsAppUrl(number, message) {
  const digits = String(number).replace(/[^\d]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
