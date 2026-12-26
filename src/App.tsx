import React, { useCallback, useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { ApertureThesisSection } from './components/ApertureThesisSection';
import { CaseStudiesRoad } from './components/CaseStudiesRoad';
import { ContactPage } from './components/ContactPage';
import { FaqAndBookingSection } from './components/FaqAndBookingSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp, PageLoader } from './components/GlobalOverlays';
import { HeroSection } from './components/HeroSection';
import { ActiveModal, InteractiveModals } from './components/InteractiveModals';
import { LegalPage } from './components/LegalPage';
import { PageRoute } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { SocialReelsSection } from './components/SocialReelsSection';
import { TeamSection } from './components/TeamSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WorkAndWalkthrough } from './components/WorkAndWalkthrough';
import { WorksPage } from './components/WorksPage';
import { usePageMeta } from './hooks/usePageMeta';

export function resolveRoute(pathname?: string): PageRoute {
  const raw =
    pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const path = raw.replace(/\/+$/, '') || '/';
  if (path === '/works') return 'works';
  if (path === '/about') return 'about';
  if (path === '/contact') return 'contact';
  if (path === '/privacy-policy') return 'privacy';
  if (path === '/terms-of-service') return 'terms';
  if (path === '/ip-protection') return 'ip';
  return 'home';
}

export default function App({ initialPath }: { initialPath?: string }) {
  const [route, setRoute] = useState<PageRoute>(() => resolveRoute(initialPath));
  const [modal, setModal] = useState<ActiveModal>(null);

  usePageMeta(route);

  useEffect(() => {
    const onPopState = () => setRoute(resolveRoute());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateRoute = useCallback((nextRoute: Exclude<PageRoute, 'home'>, urlPath: string) => {
    if (window.location.pathname !== urlPath) {
      window.history.pushState({}, '', urlPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToWorks = useCallback(() => navigateRoute('works', '/works'), [navigateRoute]);
  const navigateToAbout = useCallback(() => navigateRoute('about', '/about'), [navigateRoute]);
  const navigateToContact = useCallback(() => navigateRoute('contact', '/contact'), [navigateRoute]);
  const navigateToLegal = useCallback(
    (kind: 'privacy' | 'terms' | 'ip') => {
      const map = {
        privacy: '/privacy-policy',
        terms: '/terms-of-service',
        ip: '/ip-protection',
      } as const;
      navigateRoute(kind, map[kind]);
    },
    [navigateRoute]
  );

  const navigateToHome = useCallback((sectionId?: string) => {
    const targetUrl = sectionId && sectionId !== 'top' ? `/#${sectionId}` : '/';
    window.history.pushState({}, '', targetUrl);
    setRoute('home');

    window.requestAnimationFrame(() => {
      if (sectionId && sectionId !== 'top') {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  const openBooking = () => setModal({ type: 'booking' });

  return (
    <>
      <PageLoader />
      <FloatingWhatsApp />

      <main>
        {route === 'works' ? (
          <WorksPage
            onNavigateHome={navigateToHome}
            onNavigateWorks={navigateToWorks}
            onNavigateAbout={navigateToAbout}
            onNavigateContact={navigateToContact}
            onBookClick={openBooking}
            onSelectPortfolio={(selected) => setModal({ type: 'portfolio', selected })}
            onSelectCase={(item) => setModal({ type: 'case', item })}
          />
        ) : route === 'about' ? (
          <AboutPage
            onNavigateHome={navigateToHome}
            onNavigateWorks={navigateToWorks}
            onNavigateAbout={navigateToAbout}
            onNavigateContact={navigateToContact}
            onBookClick={openBooking}
            onOpenGallery={() => setModal({ type: 'gallery' })}
          />
        ) : route === 'contact' ? (
          <ContactPage
            onNavigateHome={navigateToHome}
            onNavigateWorks={navigateToWorks}
            onNavigateAbout={navigateToAbout}
            onNavigateContact={navigateToContact}
            onBookClick={openBooking}
          />
        ) : route === 'privacy' || route === 'terms' || route === 'ip' ? (
          <LegalPage
            kind={route}
            onNavigateHome={navigateToHome}
            onNavigateWorks={navigateToWorks}
            onNavigateAbout={navigateToAbout}
            onNavigateContact={navigateToContact}
            onBookClick={openBooking}
          />
        ) : (
          <>
            <HeroSection
              onBookClick={openBooking}
              onNavigateHome={navigateToHome}
              onNavigateWorks={navigateToWorks}
              onNavigateAbout={navigateToAbout}
              onNavigateContact={navigateToContact}
            />

            <ApertureThesisSection />

            <SocialReelsSection onSelectReel={(item) => setModal({ type: 'reel', item })} />

            <WorkAndWalkthrough
              onOpenPortfolio={(selected) => setModal({ type: 'portfolio', selected })}
              onExploreAllWorks={navigateToWorks}
            />

            <CaseStudiesRoad
              onBookClick={openBooking}
              onExploreWorks={navigateToWorks}
            />

            <ServicesSection onSelectService={(item) => setModal({ type: 'service', item })} />

            <TeamSection />

            <TestimonialsSection />

            <FaqAndBookingSection onBookClick={openBooking} />
          </>
        )}
      </main>

      <Footer
        onBookClick={openBooking}
        onNavigateHome={navigateToHome}
        onNavigateWorks={navigateToWorks}
        onNavigateAbout={navigateToAbout}
        onNavigateContact={navigateToContact}
        onNavigateLegal={navigateToLegal}
      />

      <InteractiveModals
        modal={modal}
        onClose={() => setModal(null)}
        onOpenBooking={openBooking}
      />
    </>
  );
}
