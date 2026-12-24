import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, MessageCircle, X } from 'lucide-react';
import BrandMark from './BrandMark';
import { CategoryIcon } from './IconMap';
import { BRAND } from '../config/brand';
import { CATEGORIES } from '../data/catalog';
import { useLanguage } from '../context/LanguageContext';
import { useWhatsApp } from '../context/WhatsAppContext';

export default function Navbar({ route, navigate }) {
  const { t, localize, toggleLang } = useLanguage();
  const { openWhatsApp } = useWhatsApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCatOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const goTo = (path) => {
    setMenuOpen(false);
    setCatOpen(false);
    navigate(path);
  };

  const isActive = (target) => {
    if (target === '/') return route === '/';
    return route.startsWith(target);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-border bg-canvas/95 shadow-nav backdrop-blur-md'
          : 'border-b border-border/80 bg-canvas/92 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[76px] w-full max-w-container items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Compact Brand Logo */}
        <button
          type="button"
          onClick={() => goTo('/')}
          aria-label={BRAND.logoAlt}
          className="inline-flex shrink-0 items-center rounded-control transition-transform duration-200 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          <BrandMark size="nav" />
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          <button
            type="button"
            onClick={() => goTo('/')}
            className={`group relative py-1 text-sm font-medium transition-colors duration-200 ${
              isActive('/') ? 'text-navy' : 'text-ink-muted hover:text-navy'
            }`}
          >
            {t.nav.home}
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-start rounded-full bg-coral transition-transform duration-200 ${
                isActive('/') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
              }`}
            />
          </button>

          {/* Categories Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setCatOpen((prev) => !prev)}
              aria-expanded={catOpen}
              className={`group inline-flex items-center gap-1 py-1 text-sm font-medium transition-colors duration-200 ${
                route.startsWith('/categories/') && !route.includes('private-transfers')
                  ? 'text-navy'
                  : 'text-ink-muted hover:text-navy'
              }`}
            >
              <span>{t.nav.experiences}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  catOpen ? 'rotate-180 text-coral' : ''
                }`}
              />
            </button>

            {catOpen && (
              <div className="animate-modal-in absolute start-0 top-full mt-3 w-[320px] overflow-hidden rounded-[1rem] border border-border bg-surface p-2 shadow-elevated">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => goTo(`/categories/${cat.slug}`)}
                    className={`flex w-full items-center gap-3 rounded-control px-3 py-2.5 text-start transition-colors ${
                      route === `/categories/${cat.slug}`
                        ? 'bg-accent-soft text-navy'
                        : 'text-ink-muted hover:bg-canvas hover:text-navy'
                    }`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent-soft text-accent-hover">
                      <CategoryIcon name={cat.icon} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13.5px] font-semibold text-navy">
                        {localize(cat.title)}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => goTo('/destinations')}
            className={`group relative py-1 text-sm font-medium transition-colors duration-200 ${
              isActive('/destinations') ? 'text-navy' : 'text-ink-muted hover:text-navy'
            }`}
          >
            {t.nav.destinations}
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-start rounded-full bg-coral transition-transform duration-200 ${
                isActive('/destinations') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => goTo('/categories/private-transfers')}
            className={`group relative py-1 text-sm font-medium transition-colors duration-200 ${
              route === '/categories/private-transfers'
                ? 'text-navy'
                : 'text-ink-muted hover:text-navy'
            }`}
          >
            {t.nav.transfers}
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-start rounded-full bg-coral transition-transform duration-200 ${
                route === '/categories/private-transfers'
                  ? 'scale-x-100'
                  : 'scale-x-0 group-hover:scale-x-100'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => goTo('/contact')}
            className={`group relative py-1 text-sm font-medium transition-colors duration-200 ${
              isActive('/contact') ? 'text-navy' : 'text-ink-muted hover:text-navy'
            }`}
          >
            {t.nav.contact}
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-start rounded-full bg-coral transition-transform duration-200 ${
                isActive('/contact') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
              }`}
            />
          </button>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.switchAria}
            className="inline-flex items-center gap-1.5 rounded-control border border-border bg-surface px-3 py-2 text-[13px] font-semibold text-navy shadow-soft transition-colors hover:border-navy/30 hover:bg-surface-muted/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Globe className="h-3.5 w-3.5 text-accent-hover" />
            <span>{t.switchLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => openWhatsApp('', { forcePicker: true })}
            className="group inline-flex items-center gap-2 rounded-control bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:-translate-y-[1px] hover:bg-navy-deep hover:shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            <span className="status-pulse h-2 w-2" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-coral" />
            </span>
            <MessageCircle className="h-4 w-4 text-accent" strokeWidth={2} />
            <span>{t.nav.bookNow}</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.switchAria}
            className="inline-flex h-10 items-center gap-1.5 rounded-control border border-border bg-surface px-3 text-[12.5px] font-semibold text-navy shadow-soft"
          >
            <Globe className="h-3.5 w-3.5 text-accent-hover" />
            <span>{t.switchLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-border bg-surface text-navy transition-colors hover:border-border-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-border bg-surface transition-[max-height,opacity] duration-300 ease-out lg:hidden ${
          menuOpen ? 'max-h-[82vh] overflow-y-auto opacity-100' : 'max-h-0 border-t-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile navigation" className="mx-auto max-w-container px-5 pb-6 pt-3 sm:px-8">
          <div className="divide-y divide-border/70">
            <button
              type="button"
              onClick={() => goTo('/')}
              className="block w-full py-3 text-start text-[15px] font-semibold text-navy"
            >
              {t.nav.home}
            </button>
            <button
              type="button"
              onClick={() => goTo('/destinations')}
              className="block w-full py-3 text-start text-[15px] font-semibold text-navy"
            >
              {t.nav.destinations}
            </button>
            <button
              type="button"
              onClick={() => goTo('/contact')}
              className="block w-full py-3 text-start text-[15px] font-semibold text-navy"
            >
              {t.nav.contact}
            </button>
          </div>

          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
            {t.nav.allCategories}
          </p>
          <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => goTo(`/categories/${cat.slug}`)}
                className="flex items-center gap-2.5 rounded-control border border-border/80 bg-canvas/70 px-3 py-2.5 text-start text-[13.5px] font-medium text-navy"
              >
                <CategoryIcon name={cat.icon} className="h-4 w-4 text-accent-hover" />
                <span>{localize(cat.title)}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openWhatsApp('', { forcePicker: true });
            }}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-control bg-navy px-4 py-3 text-sm font-semibold text-white shadow-soft"
          >
            <MessageCircle className="h-4 w-4 text-accent" />
            <span>{t.nav.bookNow} — WhatsApp</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
