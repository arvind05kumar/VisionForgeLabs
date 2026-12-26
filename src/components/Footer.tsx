import React from 'react';
import { CONTACT_INFO } from '../data/agencyData';
import { useScrollReveal } from '../hooks/useReveal';
import { BrandLogo, InstagramIcon, WhatsAppIcon } from './Icons';

interface FooterProps {
  onBookClick: () => void;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateWorks: () => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
  onNavigateLegal: (kind: 'privacy' | 'terms' | 'ip') => void;
}

export function Footer({
  onBookClick,
  onNavigateHome,
  onNavigateWorks,
  onNavigateAbout,
  onNavigateContact,
  onNavigateLegal,
}: FooterProps) {
  const { ref, shown } = useScrollReveal();

  const part1 = 'VISION FORGE '.split('');
  const part2 = 'LABS'.split('');

  return (
    <footer
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      className={`fd-footer fd-rv ${shown ? 'fd-on' : ''}`}
    >
      <div className="fd-wrap">
        <div className="fd-footer-top">
          {/* Left Column */}
          <div style={{ flex: '1 1 340px' }}>
            <div style={{ marginBottom: 18 }}>
              <BrandLogo height={48} />
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.15 }}>Have an idea?</div>
            <div className="fd-serif" style={{ fontSize: 36, color: 'var(--green-ink)', lineHeight: 1.15 }}>
              Let&apos;s build it.
            </div>

            <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 8, color: 'var(--ink-2)', fontSize: 15, fontWeight: 600 }}>
              <a href={`mailto:${CONTACT_INFO.email}`} className="fd-nl" style={{ width: 'fit-content' }}>
                {CONTACT_INFO.email}
              </a>
              <a href={CONTACT_INFO.phoneHref} className="fd-nl" style={{ width: 'fit-content' }}>
                {CONTACT_INFO.phoneDisplay}
              </a>
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Vision Forge Labs Instagram"
                className="fd-hs"
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: '#FFFFFF',
                  border: '1.5px solid #0B1930',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <InstagramIcon size={20} color="#0B1930" />
              </a>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vision Forge Labs WhatsApp"
                className="fd-hs"
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: '#FFFFFF',
                  border: '1.5px solid #0B1930',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <WhatsAppIcon size={20} color="#0B1930" />
              </a>
            </div>
          </div>

          {/* Right 4 Columns */}
          <div className="fd-footer-cols">
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-3)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 14 }}>
                Explore
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 15, fontWeight: 600 }}>
                <a
                  href="/works"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateWorks();
                  }}
                  className="fd-nl"
                  style={{ width: 'fit-content' }}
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
                  style={{ width: 'fit-content' }}
                >
                  Case Studies
                </a>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateAbout();
                  }}
                  className="fd-nl"
                  style={{ width: 'fit-content' }}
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
                  style={{ width: 'fit-content' }}
                >
                  Tools
                </a>
              </div>
            </div>

            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-3)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 14 }}>
                Services
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 15, fontWeight: 600 }}>
                {['Website Dev', 'App Dev', 'App Marketing', 'SEO + AEO', 'AI & LLM Dev'].map((svc) => (
                  <a
                    key={svc}
                    href="/#what-we-do"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('what-we-do');
                    }}
                    className="fd-nl"
                    style={{ width: 'fit-content' }}
                  >
                    {svc}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-3)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 14 }}>
                Get in touch
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 15, fontWeight: 600 }}>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateContact();
                  }}
                  className="fd-nl"
                  style={{ width: 'fit-content' }}
                >
                  Contact Page
                </a>
                <button
                  type="button"
                  onClick={onBookClick}
                  className="fd-nl"
                  style={{ background: 'transparent', border: 'none', padding: 0, textAlign: 'left', fontSize: 15, fontWeight: 600, width: 'fit-content' }}
                >
                  Book a call
                </button>
                <a href={`mailto:${CONTACT_INFO.email}`} className="fd-nl" style={{ width: 'fit-content' }}>
                  Email us
                </a>
                <a
                  href="/#book"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('book');
                  }}
                  className="fd-nl"
                  style={{ width: 'fit-content' }}
                >
                  FAQ
                </a>
              </div>
            </div>

            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-3)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 14 }}>
                Legal
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 15, fontWeight: 600 }}>
                <a
                  href="/privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateLegal('privacy');
                  }}
                  className="fd-nl"
                  style={{ width: 'fit-content' }}
                >
                  Privacy Policy
                </a>
                <a
                  href="/terms-of-service"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateLegal('terms');
                  }}
                  className="fd-nl"
                  style={{ width: 'fit-content' }}
                >
                  Terms &amp; Conditions
                </a>
                <a
                  href="/ip-protection"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateLegal('ip');
                  }}
                  className="fd-nl"
                  style={{ width: 'fit-content' }}
                >
                  IP Protection
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Giant Letter-Bouncing Wordmark */}
        <div className="fd-footer-wordmark" aria-label="Vision Forge Labs">
          <span>
            {part1.map((ch, idx) => (
              <span key={`p1-${idx}`} className="fd-letter">
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </span>
          <span style={{ color: 'var(--green-ink)' }}>
            {part2.map((ch, idx) => (
              <span key={`p2-${idx}`} className="fd-letter">
                {ch}
              </span>
            ))}
          </span>
        </div>

        {/* Bottom Legal Bar */}
        <div
          style={{
            borderTop: '1px solid #B5D7FA',
            paddingTop: 24,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            fontSize: 13.5,
            fontWeight: 600,
            color: 'var(--ink-3)',
          }}
        >
          <span>© 2026 Vision Forge Labs. All rights reserved.</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            Built in public, in India{' '}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="#0160FB" aria-hidden="true">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </span>
        </div>
      </div>
    </footer>
  );
}
