import React, { useCallback, useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { ApertureThesisSection } from './components/ApertureThesisSection';
import { CaseStudiesRoad } from './components/CaseStudiesRoad';
import { ContactPage } from './components/ContactPage';
import { FaqAndBookingSection } from './components/FaqAndBookingSection';
import { Footer } from './components/Footer';
import { CustomCursor, FloatingWhatsApp, PageLoader } from './components/GlobalOverlays';
import { HeroSection } from './components/HeroSection';
import { ActiveModal, InteractiveModals } from './components/InteractiveModals';
import { PageRoute } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { SocialReelsSection } from './components/SocialReelsSection';
import { TeamSection } from './components/TeamSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WorkAndWalkthrough } from './components/WorkAndWalkthrough';
import { WorksPage } from './components/WorksPage';

function resolveRoute(): PageRoute {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/works') return 'works';
  if (path === '/about') return 'about';
  if (path === '/contact') return 'contact';
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => resolveRoute());
  const [modal, setModal] = useState<ActiveModal>(null);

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
      <CustomCursor />
      <FloatingWhatsApp onBookClick={openBooking} />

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
              onSelectCase={(item) => setModal({ type: 'case', item })}
              onMoreCases={() => setModal({ type: 'cases-all' })}
            />

            <ServicesSection onSelectService={(item) => setModal({ type: 'service', item })} />

            <TeamSection onOpenGallery={() => setModal({ type: 'gallery' })} />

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
      />

      <InteractiveModals
        modal={modal}
        onClose={() => setModal(null)}
        onOpenBooking={openBooking}
      />
    </>
  );
}
