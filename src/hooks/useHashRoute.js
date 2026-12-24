import { useCallback, useEffect, useState } from 'react';

function parseHash() {
  if (typeof window === 'undefined') return '/';
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '') return '/';
  return raw.startsWith('/') ? raw : `/${raw}`;
}

/**
 * Lightweight hash router supporting clean static-host URLs:
 *   #/                          -> homepage
 *   #/categories/:slug          -> category page
 *   #/destinations              -> all destinations
 *   #/about                     -> homepage scrolled or dedicated view
 *   #/contact                   -> contact & WhatsApp hub
 */
export default function useHashRoute() {
  const [route, setRoute] = useState(parseHash);

  useEffect(() => {
    const handleChange = () => setRoute(parseHash());
    window.addEventListener('hashchange', handleChange);
    return () => window.removeEventListener('hashchange', handleChange);
  }, []);

  const navigate = useCallback((path, options = {}) => {
    const target = path.startsWith('/') ? path : `/${path}`;
    const nextHash = `#${target}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else if (options.scrollToTop !== false) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setRoute(target);
    if (options.scrollToTop !== false) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return { route, navigate };
}
