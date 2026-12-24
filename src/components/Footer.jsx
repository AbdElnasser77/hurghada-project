import { MessageCircle, Phone } from 'lucide-react';
import BrandMark from './BrandMark';
import { BRAND, buildBookingMessage, buildWhatsAppUrl, WHATSAPP_CONTACTS } from '../config/brand';
import { CATEGORIES } from '../data/catalog';
import { useLanguage } from '../context/LanguageContext';

export default function Footer({ navigate }) {
  const { t, lang, localize } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto w-full max-w-container px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              aria-label={BRAND.logoAlt}
              className="rounded-control transition-transform duration-200 hover:scale-[1.02]"
            >
              <BrandMark size="footer" />
            </button>
            <p className="mt-4 max-w-[34ch] text-[13.5px] leading-[1.65] text-ink-muted">
              {t.footer.description}
            </p>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[13px] font-bold uppercase tracking-[0.12em] text-navy">
              {t.footer.categoriesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => navigate(`/categories/${cat.slug}`)}
                    className="text-start text-[13.5px] text-ink-muted transition-colors hover:text-coral"
                  >
                    {localize(cat.title)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-[13px] font-bold uppercase tracking-[0.12em] text-navy">
              {t.footer.companyTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="text-[13.5px] text-ink-muted transition-colors hover:text-coral"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/destinations')}
                  className="text-[13.5px] text-ink-muted transition-colors hover:text-coral"
                >
                  {t.nav.destinations}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/categories/private-transfers')}
                  className="text-[13.5px] text-ink-muted transition-colors hover:text-coral"
                >
                  {t.nav.transfers}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="text-[13.5px] text-ink-muted transition-colors hover:text-coral"
                >
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Direct WhatsApp Numbers Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[13px] font-bold uppercase tracking-[0.12em] text-navy">
              {t.footer.contactTitle}
            </h3>
            <div className="mt-4 space-y-3">
              {WHATSAPP_CONTACTS.map((contact) => (
                <div
                  key={contact.id}
                  className="rounded-control border border-border bg-canvas/75 px-3.5 py-2.5"
                >
                  <p className="text-[11px] font-medium text-ink-subtle">
                    {localize(contact.label)}
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <a
                      href={buildWhatsAppUrl(contact.number, buildBookingMessage('', lang))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tabular inline-flex items-center gap-1.5 font-display text-[14px] font-bold text-navy hover:text-coral"
                      dir="ltr"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-accent" />
                      <span>{contact.display}</span>
                    </a>
                    <a
                      href={`tel:${contact.tel}`}
                      aria-label={`${t.contactSection.callBtn} ${contact.display}`}
                      className="text-ink-muted transition-colors hover:text-navy"
                    >
                      <Phone className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border/80 pb-16 pt-5 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between sm:pb-6 sm:pe-44">
          <p>
            © <span className="tabular">{year}</span> {BRAND.name}. {t.footer.rights}
          </p>
          <p>{t.footer.location}</p>
        </div>
      </div>
    </footer>
  );
}
