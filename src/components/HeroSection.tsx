import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLIENT_BRANDS } from '../data/agencyData';
import { BrandLogo, ClientBrandWordmark, SparkleIcon } from './Icons';

interface HeroSectionProps {
  onBookClick: () => void;
  onNavigateContact: () => void;
}

export function HeroSection({ onBookClick, onNavigateContact }: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const line1Words = [
    { text: 'BUILD', delay: '1.60s', green: false },
    { text: 'YOUR', delay: '1.68s', green: false },
    { text: 'STARTUP', delay: '1.76s', green: true },
  ];

  const line2Words = [
    { text: 'WITH', delay: '1.84s', green: false },
    { text: 'VISION', delay: '1.90s', green: false },
    { text: 'FORGE', delay: '1.96s', green: false },
    { text: 'LABS', delay: '2.02s', green: false },
  ];

  return (
    <section id="top" className="fd-hero-sec">
      {/* Navbar */}
      <header className="fd-header">
        <a href="#top" className="fd-brand-logo" aria-label="Vision Forge Labs Home">
          <BrandLogo height={48} />
        </a>

        <nav className="fd-nav" aria-label="Main navigation">
          <a href="#work" className="fd-nl">Portfolio</a>
          <a href="#cases" className="fd-nl">Case Study</a>
          <a href="#team" className="fd-nl">Team</a>
          <a href="#what-we-do" className="fd-nl">Tools</a>
        </nav>

        <div className="fd-header-right">
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigateContact();
            }}
            className="fd-nl"
            style={{ fontSize: 15, fontWeight: 500, color: 'var(--ink-2)' }}
          >
            Contact
          </a>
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
        <div
          style={{
            maxWidth: 'var(--wrap)',
            margin: '0 auto 16px',
            padding: '16px 24px',
            background: '#FFFFFF',
            border: '1.5px solid #111111',
            borderRadius: 22,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 18,
            justifyContent: 'center',
            fontWeight: 600,
          }}
        >
          <a href="#work" onClick={() => setMobileMenuOpen(false)}>Portfolio</a>
          <a href="#cases" onClick={() => setMobileMenuOpen(false)}>Case Study</a>
          <a href="#team" onClick={() => setMobileMenuOpen(false)}>Team</a>
          <a href="#what-we-do" onClick={() => setMobileMenuOpen(false)}>Tools</a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onNavigateContact();
            }}
          >
            Contact
          </a>
        </div>
      )}

      {/* Hero Center Stack */}
      <div className="fd-hero-stack">
        <div className="fd-trust-pill fd-hs">
          <SparkleIcon size={18} />
          <span>Trusted by 1.7L+ founders on Instagram</span>
        </div>

        <h1 className="fd-hero-h1">
          <span className="fd-hero-line">
            {line1Words.map((w, idx) => (
              <React.Fragment key={w.text}>
                <span className="fd-w-mask">
                  <span
                    className={`fd-w ${w.green ? 'fd-green-ink' : ''}`}
                    style={{ animationDelay: w.delay }}
                  >
                    {w.text}
                  </span>
                </span>
                {idx < line1Words.length - 1 ? ' ' : ''}
              </React.Fragment>
            ))}
          </span>
          <span className="fd-hero-line">
            {line2Words.map((w, idx) => (
              <React.Fragment key={w.text}>
                <span className="fd-w-mask">
                  <span className="fd-w" style={{ animationDelay: w.delay }}>
                    {w.text}
                  </span>
                </span>
                {idx < line2Words.length - 1 ? ' ' : ''}
              </React.Fragment>
            ))}
          </span>
        </h1>

        <p className="fd-hero-sub">
          We design, engineer, and scale custom websites, mobile apps, and AI products
          for founders building category-defining startups.
        </p>

        {/* Arch Visual + Floating Founder Badges */}
        <div className="fd-arch-wrap">
          <SparkleIcon size={44} className="fd-twinkle fd-arch-sparkle" />

          <div className="fd-arch">
            <img
              src="/images/founders-hero.jpg"
              alt="Arvind Verma and Ananya Rao, Co-founders of Vision Forge Labs"
            />
          </div>

          <div className="fd-founder-tag left fd-float">
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: 'var(--green)',
                border: '1.5px solid #111111',
                flexShrink: 0,
              }}
            />
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.15 }}>Arvind Verma</div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>Co-founder · Product</div>
            </div>
          </div>

          <div className="fd-founder-tag right fd-float-delay">
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: 'var(--green)',
                border: '1.5px solid #111111',
                flexShrink: 0,
              }}
            />
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.15 }}>Ananya Rao</div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>Co-founder · Engineering</div>
            </div>
          </div>
        </div>

        {/* Primary Overlapping CTA */}
        <div className="fd-hero-cta-wrap">
          <span className="fd-wig">
            <button
              type="button"
              onClick={onBookClick}
              className="fd-btn fd-btn-green fd-ring fd-hero-cta"
            >
              <span>Book a discovery call</span>
              <span className="fd-cta-circle" aria-hidden="true">→</span>
            </button>
          </span>
        </div>

        <p className="fd-micro">Free 30-minute call on Google Meet · no commitment</p>
      </div>

      {/* Client Logo Marquee */}
      <div className="fd-marquee-sec">
        <div className="fd-marquee-cap">Brands that build with Vision Forge Labs</div>
        <div className="fd-fade fd-marq-wrap">
          <div className="fd-marq">
            {[...CLIENT_BRANDS, ...CLIENT_BRANDS, ...CLIENT_BRANDS].map((brand, idx) => (
              <div key={`${brand.name}-${idx}`} className="fd-marq-item">
                <ClientBrandWordmark name={brand.name} mark={brand.mark} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
