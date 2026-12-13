import React, { useState } from 'react';
import { BrandLogo, InstagramIcon, SparkleIcon, WhatsAppIcon } from './Icons';

interface ContactPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onBookClick: () => void;
}

const SERVICE_OPTIONS = [
  'Website / Storefront',
  'Mobile App (iOS & Android)',
  'AI & LLM Product',
  'SEO + AEO',
  'Full 0-to-1 Sprint',
];

export function ContactPage({ onNavigateHome, onBookClick }: ContactPageProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>(['Website / Storefront']);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const toggleService = (opt: string) => {
    setSelectedServices((prev) =>
      prev.includes(opt) ? (prev.length > 1 ? prev.filter((x) => x !== opt) : prev) : [...prev, opt]
    );
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText('partnerships@visionforgelabs.com').catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <div className="fd-contact-page">
      {/* Shared Top Navbar */}
      <header className="fd-header" style={{ opacity: 1, transform: 'none', animation: 'none' }}>
        <button
          type="button"
          onClick={() => onNavigateHome('top')}
          className="fd-brand-logo"
          aria-label="Vision Forge Labs Home"
          style={{ background: 'transparent', border: 'none', padding: 0 }}
        >
          <BrandLogo height={48} />
        </button>

        <nav className="fd-nav" aria-label="Main navigation">
          <button type="button" onClick={() => onNavigateHome('work')} className="fd-nl fd-nav-btn">
            Portfolio
          </button>
          <button type="button" onClick={() => onNavigateHome('cases')} className="fd-nl fd-nav-btn">
            Case Study
          </button>
          <button type="button" onClick={() => onNavigateHome('team')} className="fd-nl fd-nav-btn">
            Team
          </button>
          <button type="button" onClick={() => onNavigateHome('what-we-do')} className="fd-nl fd-nav-btn">
            Tools
          </button>
        </nav>

        <div className="fd-header-right">
          <span
            className="fd-contact-nav-pill"
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: 'var(--green-ink)',
              background: '#E6F2FF',
              border: '1px solid #B5D7FA',
              padding: '6px 14px',
              borderRadius: 999,
              whiteSpace: 'nowrap',
            }}
          >
            Contact
          </span>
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
            onClick={() => onNavigateHome('top')}
            aria-label="Back to Home"
          >
            ←
          </button>
        </div>
      </header>

      {/* Contact Hero Header */}
      <section className="fd-contact-hero">
        <div className="fd-wrap">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
            <button
              type="button"
              onClick={() => onNavigateHome('top')}
              className="fd-trust-pill fd-hs"
              style={{ opacity: 1, transform: 'none', animation: 'none', cursor: 'pointer' }}
            >
              <span>← Back to Vision Forge Labs</span>
            </button>

            <div
              className="fd-trust-pill"
              style={{ opacity: 1, transform: 'none', animation: 'none' }}
            >
              <span className="fd-live-dot" />
              <span>Active desk · replies in under 2 hours</span>
            </div>
          </div>

          <div style={{ marginTop: 28, position: 'relative' }}>
            <div className="fd-kicker">
              <SparkleIcon size={16} />
              <span>START A PROJECT</span>
            </div>
            <h1 className="fd-hero-h1" style={{ marginTop: 10 }}>
              LET&apos;S BUILD <span className="fd-green-ink">SOMETHING</span>
              <br />
              UNFORGETTABLE.
            </h1>
            <p
              style={{
                maxWidth: 620,
                fontSize: 'clamp(16px, 2vw, 20px)',
                color: 'var(--ink-2)',
                margin: '16px 0 0',
                lineHeight: 1.5,
              }}
            >
              Tell us what you&apos;re launching—whether it&apos;s a{' '}
              <span className="fd-serif" style={{ fontSize: '1.22em', color: 'var(--green-ink)' }}>
                zero-to-one MVP
              </span>
              , high-converting storefront, mobile app, or custom AI product.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split: Left Enquiry Form + Right Location/Contact/Graphics */}
      <section style={{ padding: '16px 0 90px' }}>
        <div className="fd-wrap">
          <div className="fd-contact-grid">
            {/* LEFT: Interactive Enquiry Form */}
            <div className="fd-contact-form-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 18 }}>
                <div>
                  <div className="fd-kicker">PROJECT ENQUIRY</div>
                  <h2
                    className="fd-display"
                    style={{ fontSize: 'clamp(24px, 2.8vw, 34px)', marginTop: 6 }}
                  >
                    TELL US ABOUT YOUR BUILD
                  </h2>
                </div>
                <SparkleIcon size={36} className="fd-twinkle" />
              </div>

              {submitted ? (
                <div
                  style={{
                    background: 'linear-gradient(155deg, #EAF4FF 0%, #FFFFFF 100%)',
                    border: '1.5px solid var(--ink)',
                    borderRadius: 24,
                    padding: 28,
                    marginTop: 12,
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      background: 'var(--green)',
                      border: '1.5px solid var(--ink)',
                      borderRadius: 999,
                      padding: '5px 14px',
                      fontSize: 12.5,
                      fontWeight: 800,
                    }}
                  >
                    ✓ ENQUIRY RECEIVED
                  </div>
                  <h3 className="fd-display" style={{ fontSize: 28, marginTop: 16 }}>
                    WE&apos;VE GOT YOUR BRIEF, {name ? name.toUpperCase() : 'FOUNDER'}!
                  </h3>
                  <p style={{ color: 'var(--ink-2)', lineHeight: 1.6, marginTop: 10 }}>
                    Arvind &amp; Ananya have received your enquiry for{' '}
                    <strong>{selectedServices.join(', ')}</strong>. We&apos;ll reach out at{' '}
                    <strong>{email || 'your email'}</strong> / <strong>{phone || 'WhatsApp'}</strong> shortly.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 22 }}>
                    <button
                      type="button"
                      onClick={onBookClick}
                      className="fd-btn fd-btn-green"
                      style={{ minHeight: 50, padding: '0 22px' }}
                    >
                      Skip ahead &amp; book Google Meet →
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="fd-btn fd-btn-white"
                      style={{ minHeight: 50, padding: '0 20px' }}
                    >
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
                >
                  {/* Services multi-select pills */}
                  <div>
                    <div style={{ display: 'block', fontSize: 13, fontWeight: 700, marginBottom: 10 }}>
                      What are we building?
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {SERVICE_OPTIONS.map((opt) => {
                        const active = selectedServices.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => toggleService(opt)}
                            className="fd-chip-btn"
                            style={{
                              background: active ? 'var(--green)' : '#FFFFFF',
                              color: 'var(--ink)',
                              fontWeight: 700,
                            }}
                          >
                            {active ? '✓ ' : ''}
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="fd-form-grid-2">
                    <div>
                      <label htmlFor="contact-name" className="fd-field-label">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        required
                        placeholder="e.g. Rohan Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="fd-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="fd-field-label">
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="rohan@startup.in"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="fd-input"
                      />
                    </div>
                  </div>

                  <div className="fd-form-grid-2">
                    <div>
                      <label htmlFor="contact-phone" className="fd-field-label">
                        Mobile / WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="fd-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-company" className="fd-field-label">
                        Company / Startup
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        placeholder="Your brand or stealth idea"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="fd-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-brief" className="fd-field-label">
                      Project Brief &amp; Timeline *
                    </label>
                    <textarea
                      id="contact-brief"
                      name="brief"
                      required
                      rows={4}
                      placeholder="Share your product idea, target launch timeline, or links we should inspect..."
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      className="fd-input"
                      style={{ resize: 'vertical', minHeight: 112 }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="fd-btn fd-btn-green fd-ring"
                    style={{ width: '100%', minHeight: 58, fontSize: 17 }}
                  >
                    <span>Send Enquiry to Founders</span>
                    <span className="fd-cta-circle" aria-hidden="true">→</span>
                  </button>
                </form>
              )}
            </div>

            {/* RIGHT: Direct Details + Interactive Studio Map Graphic */}
            <div className="fd-contact-side">
              {/* Studio Map Graphic Card (matching Home Page SVG vector aesthetic) */}
              <div className="fd-map-card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                  <span className="fd-kicker">
                    <span className="fd-live-dot" />
                    <span>STUDIO LOCATION</span>
                  </span>
                  <span
                    style={{
                      background: '#EAF4FF',
                      border: '1px solid var(--line-2)',
                      borderRadius: 999,
                      padding: '4px 10px',
                      fontSize: 11.5,
                      fontWeight: 700,
                      color: 'var(--green-ink)',
                    }}
                  >
                    30.74° N · 76.78° E
                  </span>
                </div>

                {/* Custom Light-Blue & White Illustrated Studio Map */}
                <div className="fd-map-canvas">
                  <svg
                    viewBox="0 0 420 220"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ width: '100%', height: '100%' }}
                    aria-label="Vision Forge Labs studio location map graphic"
                  >
                    <rect width="420" height="220" fill="#E8F3FF" />
                    {/* City blocks */}
                    <rect x="20" y="20" width="90" height="58" rx="12" fill="#FFFFFF" stroke="#C8DCF5" strokeWidth="1.5" />
                    <rect x="130" y="18" width="130" height="44" rx="12" fill="#FFFFFF" stroke="#C8DCF5" strokeWidth="1.5" />
                    <rect x="280" y="20" width="120" height="72" rx="12" fill="#FFFFFF" stroke="#C8DCF5" strokeWidth="1.5" />
                    <rect x="24" y="102" width="104" height="92" rx="12" fill="#DCEEFF" stroke="#B5D7FA" strokeWidth="1.5" />
                    <rect x="284" y="114" width="114" height="84" rx="12" fill="#FFFFFF" stroke="#C8DCF5" strokeWidth="1.5" />
                    {/* Winding road matching Case Studies Road */}
                    <path
                      d="M0 156 C 90 156, 118 96, 206 96 C 296 96, 314 148, 420 148"
                      stroke="#CFE3FA"
                      strokeWidth="28"
                      strokeLinecap="round"
                    />
                    <path
                      d="M0 156 C 90 156, 118 96, 206 96 C 296 96, 314 148, 420 148"
                      stroke="#0B1930"
                      strokeWidth="20"
                      strokeLinecap="round"
                    />
                    <path
                      d="M0 156 C 90 156, 118 96, 206 96 C 296 96, 314 148, 420 148"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      strokeDasharray="8 8"
                      strokeLinecap="round"
                    />
                    {/* Secondary avenue */}
                    <path d="M206 0 V220" stroke="#FFFFFF" strokeWidth="10" />
                    <path d="M206 0 V220" stroke="#B8D8FA" strokeWidth="1.5" strokeDasharray="5 5" />

                    {/* Studio HQ Pin Pulse */}
                    <circle cx="206" cy="96" r="28" fill="#58BFFF" fillOpacity="0.28" />
                    <circle cx="206" cy="96" r="16" fill="#58BFFF" stroke="#0B1930" strokeWidth="2.2" />
                    <circle cx="206" cy="96" r="5" fill="#0B1930" />
                  </svg>

                  {/* Floating Pin Label */}
                  <div className="fd-map-pin-badge fd-float">
                    <span
                      style={{
                        width: 9,
                        height: 9,
                        borderRadius: '50%',
                        background: 'var(--green)',
                        border: '1.5px solid var(--ink)',
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <div style={{ fontSize: 12.5, fontWeight: 800, lineHeight: 1.1 }}>
                        Vision Forge Labs HQ
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>
                        Sector 17 · Chandigarh
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: 16 }}>
                  <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--ink)' }}>
                    Sector 17, Chandigarh
                  </div>
                  <div style={{ fontSize: 14, color: 'var(--ink-3)', marginTop: 4 }}>
                    Chandigarh 160017 · Open Daily (9:00 AM – 10:00 PM IST)
                  </div>
                </div>
              </div>

              {/* Direct Contact Bento Tiles (Phone, Email, Social) */}
              <div className="fd-contact-tiles">
                <a href="tel:+919876543210" className="fd-wwdc" style={{ minHeight: 152 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div className="fd-wwdc-icon" style={{ background: '#DCEEFF' }}>
                      <WhatsAppIcon size={22} color="#0B1930" />
                    </div>
                    <span className="fd-wwdc-arrow" style={{ fontWeight: 700 }}>↗</span>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--green-ink)', letterSpacing: '0.08em' }}>
                      MOBILE &amp; WHATSAPP
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>+91 98765 43210</div>
                    <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 2 }}>
                      Direct founder desk · quick voice/chat
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="fd-wwdc"
                  style={{ minHeight: 152, textAlign: 'left', width: '100%' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div className="fd-wwdc-icon" style={{ background: '#EBF5FF' }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="14" rx="3" stroke="#0B1930" strokeWidth="1.8" />
                        <path d="M4 7L12 13L20 7" stroke="#0160FB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--green-ink)' }}>
                      {copiedEmail ? 'Copied ✓' : 'Copy email'}
                    </span>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--green-ink)', letterSpacing: '0.08em' }}>
                      PARTNERSHIPS EMAIL
                    </div>
                    <div style={{ fontSize: 16.5, fontWeight: 800, marginTop: 4 }}>
                      partnerships@visionforgelabs.com
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 2 }}>
                      Decks, RFPs &amp; custom retainers
                    </div>
                  </div>
                </button>
              </div>

              {/* Instant Meet Banner Card */}
              <div
                style={{
                  background: 'linear-gradient(145deg, #0D306B 0%, #07193B 100%)',
                  color: '#FFFFFF',
                  borderRadius: 24,
                  border: '1.5px solid #0B1930',
                  padding: 24,
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 16,
                  boxShadow: '0 20px 44px rgba(1, 96, 251, 0.16)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      background: 'rgba(88, 191, 255, 0.18)',
                      border: '1px solid rgba(124, 208, 255, 0.5)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <InstagramIcon size={22} color="#7CD0FF" />
                  </div>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>Prefer a live 30-min call?</div>
                    <div style={{ fontSize: 13.5, color: '#B4D6FA' }}>
                      Pick an instant Google Meet slot with Arvind &amp; Ananya
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onBookClick}
                  className="fd-btn fd-btn-green"
                  style={{ minHeight: 46, padding: '0 20px', fontSize: 14.5 }}
                >
                  Pick a time →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
