import React, { useCallback, useEffect, useState } from 'react';
import { ApertureThesisSection } from './components/ApertureThesisSection';
import { CaseStudiesRoad } from './components/CaseStudiesRoad';
import { ContactPage } from './components/ContactPage';
import { FaqAndBookingSection } from './components/FaqAndBookingSection';
import { Footer } from './components/Footer';
import { CustomCursor, FloatingWhatsApp, PageLoader } from './components/GlobalOverlays';
import { HeroSection } from './components/HeroSection';
import { ActiveModal, InteractiveModals } from './components/InteractiveModals';
import { ServicesSection } from './components/ServicesSection';
import { SocialReelsSection } from './components/SocialReelsSection';
import { TeamSection } from './components/TeamSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WorkAndWalkthrough } from './components/WorkAndWalkthrough';

type PageRoute = 'home' | 'contact';

function resolveRoute(): PageRoute {
  const path = window.location.pathname.replace(/\/+$/, '');
  return path === '/contact' ? 'contact' : 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => resolveRoute());
  const [modal, setModal] = useState<ActiveModal>(null);

  useEffect(() => {
    const onPopState = () => setRoute(resolveRoute());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToContact = useCallback(() => {
    if (window.location.pathname !== '/contact') {
      window.history.pushState({}, '', '/contact');
    }
    setRoute('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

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
        {route === 'contact' ? (
          <ContactPage onNavigateHome={navigateToHome} onBookClick={openBooking} />
        ) : (
          <>
            <HeroSection onBookClick={openBooking} onNavigateContact={navigateToContact} />

            <ApertureThesisSection />

            <SocialReelsSection onSelectReel={(item) => setModal({ type: 'reel', item })} />

            <WorkAndWalkthrough onOpenPortfolio={(selected) => setModal({ type: 'portfolio', selected })} />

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
        onOpenPortfolio={() => setModal({ type: 'portfolio' })}
        onNavigateHome={navigateToHome}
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
