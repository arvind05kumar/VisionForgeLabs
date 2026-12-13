import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/agencyData';
import { useScrollReveal } from '../hooks/useReveal';
import { SparkleIcon } from './Icons';

interface FaqAndBookingSectionProps {
  onBookClick: () => void;
}

export function FaqAndBookingSection({ onBookClick }: FaqAndBookingSectionProps) {
  const { ref, shown } = useScrollReveal();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="book"
      ref={ref as React.RefObject<HTMLElement>}
      className={`fd-book-sec fd-rv ${shown ? 'fd-on' : ''}`}
    >
      <div className="fd-wrap">
        <div className="fd-book-split">
          {/* Left Column: FAQ */}
          <div className="fd-faq-col">
            <h2 className="fd-h2" style={{ marginTop: 0 }}>
              QUESTIONS, <span className="fd-green-ink">ANSWERED</span>
            </h2>

            <div className="fd-faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.q} className={`fd-faq ${isOpen ? 'fd-open' : ''}`}>
                    <button
                      type="button"
                      className="fd-faq-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="fd-faq-plus" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <path d="M7 1V13M1 7H13" stroke="#0B1930" strokeWidth="1.9" strokeLinecap="round" />
                        </svg>
                      </span>
                    </button>

                    <div className="fd-faq-panel">
                      <div>
                        <div className="fd-faq-ans">{item.a}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <p style={{ marginTop: 28, fontSize: 15, color: 'var(--ink-2)' }}>
              Still curious?{' '}
              <button
                type="button"
                onClick={onBookClick}
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  fontWeight: 700,
                  color: 'var(--green-ink)',
                  textDecoration: 'underline',
                  textUnderlineOffset: 3,
                }}
              >
                WhatsApp us
              </button>{' '}
              or mail{' '}
              <a
                href="mailto:partnerships@visionforgelabs.com"
                style={{ fontWeight: 700, color: 'var(--green-ink)', textDecoration: 'underline', textUnderlineOffset: 3 }}
              >
                partnerships@visionforgelabs.com
              </a>
            </p>
          </div>

          {/* Right Column: Light-Blue & White Discovery Call Card */}
          <div className="fd-book-col">
            <SparkleIcon
              size={56}
              fill="#58BFFF"
              stroke="#0B1930"
              className="fd-twinkle"
            />
            <div style={{ marginTop: -28 }}>
              <div className="fd-book-card">
                <span
                  style={{
                    display: 'inline-block',
                    background: 'linear-gradient(135deg, #74CEFF, #48B5FF)',
                    color: '#0B1930',
                    border: '1px solid #0B1930',
                    fontSize: 12.5,
                    fontWeight: 800,
                    padding: '6px 14px',
                    borderRadius: 999,
                  }}
                >
                  Free · 30 min · Google Meet
                </span>

                <h3
                  className="fd-display"
                  style={{
                    fontSize: 'clamp(36px, 4vw, 46px)',
                    lineHeight: 0.98,
                    marginTop: 20,
                    color: 'var(--ink)',
                  }}
                >
                  BOOK YOUR <span className="fd-green-ink">DISCOVERY CALL</span>
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 24 }}>
                  {[
                    'Meet the founders directly',
                    'Real-time availability',
                    'Instant Google Meet link',
                  ].map((line) => (
                    <div key={line} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: '50%',
                          background: '#58BFFF',
                          border: '1.5px solid #0B1930',
                          color: '#0B1930',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 800,
                          fontSize: 13,
                          flexShrink: 0,
                        }}
                      >
                        ✓
                      </span>
                      <span style={{ fontSize: 15.5, fontWeight: 600 }}>{line}</span>
                    </div>
                  ))}
                </div>

                {/* Live Calendar Status Bar */}
                <div
                  style={{
                    marginTop: 26,
                    background: '#FFFFFF',
                    border: '1px solid var(--line-2)',
                    borderRadius: 14,
                    padding: '13px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    fontSize: 13.5,
                    fontWeight: 600,
                    color: 'var(--ink-2)',
                  }}
                >
                  <span className="fd-live-dot" />
                  <span>Live calendar · see this week&apos;s open slots</span>
                </div>

                <button
                  type="button"
                  onClick={onBookClick}
                  className="fd-btn fd-btn-green"
                  style={{
                    width: '100%',
                    minHeight: 58,
                    fontSize: 17,
                    marginTop: 22,
                  }}
                >
                  Pick a time →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
