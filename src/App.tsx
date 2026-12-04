import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header } from '@/components/Header';
import { SiteFooter, StickyMobileCall } from '@/components/Chrome';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import ServicesPage from '@/pages/ServicesPage';
import ServiceAreasPage from '@/pages/ServiceAreasPage';
import ContactPage from '@/pages/ContactPage';
import ServicePage from '@/pages/ServicePage';
import LocationPage from '@/pages/LocationPage';
import { PrivacyPolicyPage, TermsPage } from '@/pages/LegalPages';
import NotFoundPage from '@/pages/NotFoundPage';
import { services } from '@/data/services';
import { AREA_CITIES } from '@/data/locations';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1 pb-20 md:pb-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/service-areas" element={<ServiceAreasPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          {services.map((s) => (
            <Route key={s.path} path={s.path} element={<ServicePage path={s.path} />} />
          ))}
          {AREA_CITIES.map((c) => (
            <Route
              key={c.slug}
              path={`/electrical-services-${c.slug}`}
              element={<LocationPage city={c} />}
            />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
      <StickyMobileCall />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
