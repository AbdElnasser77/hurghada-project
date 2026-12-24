import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DiscoverExperiences from './components/DiscoverExperiences';
import CategoriesShowcase from './components/CategoriesShowcase';
import PopularExcursions from './components/PopularExcursions';
import TransfersHighlight from './components/TransfersHighlight';
import DestinationsSection from './components/DestinationsSection';
import WhyChooseUs from './components/WhyChooseUs';
import AboutPreview from './components/AboutPreview';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import WhatsAppModal from './components/WhatsAppModal';
import CategoryPage from './pages/CategoryPage';
import DestinationsPage from './pages/DestinationsPage';
import useHashRoute from './hooks/useHashRoute';
import { getCategoryBySlug } from './data/catalog';
import { useLanguage } from './context/LanguageContext';

function AppShell() {
  const { route, navigate } = useHashRoute();
  const { t, localize } = useLanguage();

  const categorySlug = route.startsWith('/categories/')
    ? route.replace('/categories/', '').split('?')[0]
    : null;

  // Dynamic SEO page title & meta description
  useEffect(() => {
    let title = t.meta.homeTitle;
    let desc = t.meta.homeDesc;

    if (categorySlug) {
      const cat = getCategoryBySlug(categorySlug);
      if (cat) {
        title = `${localize(cat.title)} | Hurghada Calling`;
        desc = localize(cat.description);
      }
    } else if (route === '/destinations') {
      title = `${t.destinationsPage.title} | Hurghada Calling`;
      desc = t.destinationsPage.subtitle;
    } else if (route === '/contact') {
      title = `${t.contactSection.eyebrow} | Hurghada Calling`;
      desc = t.contactSection.subtitle;
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);
  }, [route, categorySlug, t, localize]);

  let content = null;

  if (categorySlug) {
    content = <CategoryPage slug={categorySlug} navigate={navigate} />;
  } else if (route === '/destinations') {
    content = <DestinationsPage navigate={navigate} />;
  } else if (route === '/contact') {
    content = <ContactSection standalone />;
  } else {
    content = (
      <>
        <Hero navigate={navigate} />
        <DiscoverExperiences />
        <CategoriesShowcase navigate={navigate} />
        <PopularExcursions navigate={navigate} />
        <TransfersHighlight navigate={navigate} />
        <DestinationsSection navigate={navigate} />
        <WhyChooseUs />
        <AboutPreview />
        <ContactSection />
      </>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-navy">
      <Navbar route={route} navigate={navigate} />
      <main className="flex-1">{content}</main>
      <Footer navigate={navigate} />
      <FloatingWhatsApp />
      <WhatsAppModal />
    </div>
  );
}

export default AppShell;
