import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './Icons';

export type PageRoute = 'home' | 'works' | 'about' | 'contact';

interface NavbarProps {
  currentRoute: PageRoute;
  animateEnter?: boolean;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateWorks: () => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
  onBookClick: () => void;
}

export function Navbar({
  currentRoute,
  animateEnter = false,
  onNavigateHome,
  onNavigateWorks,
  onNavigateAbout,
  onNavigateContact,
  onBookClick,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navStyle = animateEnter
    ? undefined
    : { opacity: 1, transform: 'none', animation: 'none' };

  return (
    <>
      <header className="fd-header" style={navStyle}>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigateHome('top');
          }}
          className="fd-brand-logo"
          aria-label="Vision Forge Labs Home"
        >
          <BrandLogo height={48} />
        </a>

        <nav className="fd-nav" aria-label="Main navigation">
          <a
            href="/works"
            onClick={(e) => {
              e.preventDefault();
              onNavigateWorks();
            }}
            className={currentRoute === 'works' ? 'fd-route-pill' : 'fd-nl'}
          >
            Works
          </a>
          <a
            href="/#cases"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('cases');
            }}
            className="fd-nl"
          >
            Case Study
          </a>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              onNavigateAbout();
            }}
            className={currentRoute === 'about' ? 'fd-route-pill' : 'fd-nl'}
          >
            About Us
          </a>
          <a
            href="/#what-we-do"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('what-we-do');
            }}
            className="fd-nl"
          >
            Tools
          </a>
        </nav>

        <div className="fd-header-right">
          {currentRoute === 'contact' ? (
            <span className="fd-contact-nav-pill fd-route-pill">Contact</span>
          ) : (
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigateContact();
              }}
              className="fd-nl"
              style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink-2)' }}
            >
              Contact
            </a>
          )}

          <button
            type="button"
            onClick={onBookClick}
            className="fd-btn fd-btn-green fd-header-cta"
          >
            Book a call
          </button>

          <button
            type="button"
            className="fd-mobile-toggle"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fd-mobile-drawer">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onNavigateHome('top');
            }}
          >
            Home
          </a>
          <a
            href="/works"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onNavigateWorks();
            }}
            style={currentRoute === 'works' ? { color: 'var(--green-ink)' } : undefined}
          >
            Works
          </a>
          <a
            href="/#cases"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onNavigateHome('cases');
            }}
          >
            Case Study
          </a>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onNavigateAbout();
            }}
            style={currentRoute === 'about' ? { color: 'var(--green-ink)' } : undefined}
          >
            About Us
          </a>
          <a
            href="/#what-we-do"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onNavigateHome('what-we-do');
            }}
          >
            Tools
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onNavigateContact();
            }}
            style={currentRoute === 'contact' ? { color: 'var(--green-ink)' } : undefined}
          >
            Contact
          </a>
        </div>
      )}
    </>
  );
}
