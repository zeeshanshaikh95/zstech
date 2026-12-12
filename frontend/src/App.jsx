import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import siteData from '../../backend/data/siteData.js';
import { ToastProvider } from './context/ToastContext.jsx';
import {
  aboutPage,
  findService,
  locationPages,
  servicePages,
} from './data/pages.js';

import ScrollProgress from './components/ScrollProgress.jsx';
import SmoothScroll from './components/SmoothScroll.jsx';
import Navbar from './components/Navbar.jsx';
import MobileDrawer from './components/MobileDrawer.jsx';
import Footer from './components/Footer.jsx';
import ScrollHomePage from './pages/ScrollHomePage.jsx';
import ContentPage from './pages/ContentPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import SystemsPage from './pages/SystemsPage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import WorkPage from './pages/WorkPage.jsx';
import SocialPage from './pages/SocialPage.jsx';
import ProcessPage from './pages/ProcessPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import NotFound from './pages/NotFound.jsx';

const serviceLinks = (slugs) =>
  slugs
    .map(findService)
    .filter(Boolean)
    .map((page) => ({ href: `/services/${page.slug}/`, label: page.nav }));

const locationLinks = locationPages.map((page) => ({
  href: `/locations/${page.slug}/`,
  label: `${page.nav} web development`,
}));

function Site() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // lock page scroll while the mobile drawer is open
  useEffect(() => {
    document.body.classList.toggle('lock', menuOpen);
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  // scroll to the hash target on load, otherwise start new pages at the top
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ block: 'start' });
      }, 80);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    return undefined;
  }, [location.pathname, location.hash]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((open) => !open), []);

  const { contact } = siteData;

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SmoothScroll />
      <ScrollProgress />
      <Navbar menuOpen={menuOpen} onToggle={toggleMenu} onClose={closeMenu} />
      <MobileDrawer open={menuOpen} onClose={closeMenu} contact={contact} />

      <main id="main">
        <Routes>
          <Route path="/" element={<ScrollHomePage />} />

          <Route path="/services" element={<ServicesPage />} />
          <Route path="/systems" element={<SystemsPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/social" element={<SocialPage />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {servicePages.map((page) => (
            <Route
              key={page.slug}
              path={`/services/${page.slug}`}
              element={
                <ContentPage
                  page={page}
                  path={`/services/${page.slug}/`}
                  crumbs={[
                    { label: 'Services', href: '/services/' },
                    { label: page.nav },
                  ]}
                  related={[...serviceLinks(page.related), ...locationLinks]}
                />
              }
            />
          ))}

          {locationPages.map((page) => (
            <Route
              key={page.slug}
              path={`/locations/${page.slug}`}
              element={
                <ContentPage
                  page={page}
                  path={`/locations/${page.slug}/`}
                  crumbs={[
                    { label: 'Locations', href: '/about/' },
                    { label: page.nav },
                  ]}
                  related={[
                    ...serviceLinks(page.related),
                    ...locationLinks.filter((link) => !link.href.includes(`/${page.slug}/`)),
                  ]}
                />
              }
            />
          ))}

          <Route
            path="/about"
            element={
              <ContentPage
                page={aboutPage}
                path="/about/"
                crumbs={[{ label: 'About' }]}
                related={[
                  ...serviceLinks([
                    'custom-websites',
                    'business-apps',
                    'custom-systems',
                  ]),
                  ...locationLinks,
                ]}
              />
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer contact={contact} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Site />
      </ToastProvider>
    </BrowserRouter>
  );
}
