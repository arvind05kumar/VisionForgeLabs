import React, { useEffect, useRef, useState } from 'react';
import { REELS_DATA, ReelItem } from '../data/agencyData';
import { formatIndianNumber, useCountUp, useScrollReveal } from '../hooks/useReveal';
import { CurvedArrowSvg, InstagramIcon } from './Icons';

interface SocialReelsSectionProps {
  onSelectReel: (reel: ReelItem) => void;
}

export function SocialReelsSection({ onSelectReel }: SocialReelsSectionProps) {
  const { ref, shown } = useScrollReveal();
  const followers = useCountUp(170000, shown, 1500);
  const [activeIndex, setActiveIndex] = useState(0);
  const pausedRef = useRef(false);

  const prev = () => setActiveIndex((i) => (i - 1 + REELS_DATA.length) % REELS_DATA.length);
  const next = () => setActiveIndex((i) => (i + 1) % REELS_DATA.length);

  // Auto-advance reels every 3.8s on PC & mobile unless user is interacting
  useEffect(() => {
    const id = window.setInterval(() => {
      if (!pausedRef.current) {
        setActiveIndex((i) => (i + 1) % REELS_DATA.length);
      }
    }, 3800);
    return () => window.clearInterval(id);
  }, []);

  // Build visible 5-card window centered on activeIndex
  const offsets = [-2, -1, 0, 1, 2];

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className={`fd-social-sec fd-rv ${shown ? 'fd-on' : ''}`}
    >
      <div className="fd-wrap">
        <div className="fd-sage-card">
          {/* Left Column */}
          <div className="fd-social-left">
            <div className="fd-ig-row">
              <div className="fd-ig-badge fd-hs">
                <InstagramIcon size={28} color="#FFFFFF" />
              </div>
              <div>
                <div style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.2 }}>
                  @visionforgelabs
                </div>
                <div style={{ fontSize: 13, color: 'var(--ink-3)' }}>
                  Instagram · the audience behind us
                </div>
              </div>
            </div>

            <div className="fd-big-counter fd-num">
              {formatIndianNumber(followers)}
              <span className="fd-green-ink">+</span>
            </div>

            <div style={{ fontSize: 22, fontWeight: 700, marginTop: 10 }}>
              Instagram followers
            </div>

            <p style={{ fontSize: 16.5, color: 'var(--ink-2)', lineHeight: 1.55, margin: '10px 0 24px', maxWidth: 420 }}>
              Every week we share teardown videos, product sprints, and{' '}
              <span className="fd-serif" style={{ fontSize: 24, color: 'var(--ink)' }}>
                build-in-public
              </span>{' '}
              experiments straight from our engineering floor.
            </p>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="fd-btn fd-btn-dark"
              style={{ minHeight: 52, padding: '0 24px', fontSize: 15.5 }}
            >
              <InstagramIcon size={18} color="#FFFFFF" />
              <span>Follow on Instagram</span>
            </a>
          </div>

          {/* Right Column */}
          <div
            className="fd-social-right"
            onMouseEnter={() => {
              pausedRef.current = true;
            }}
            onMouseLeave={() => {
              pausedRef.current = false;
            }}
            onTouchStart={() => {
              pausedRef.current = true;
            }}
            onTouchEnd={() => {
              window.setTimeout(() => {
                pausedRef.current = false;
              }, 3000);
            }}
          >
            <div className="fd-reels-head">
              <span className="fd-serif" style={{ fontSize: 26, color: 'var(--ink)' }}>
                our reels
              </span>
              <CurvedArrowSvg />
            </div>

            <div className="fd-reels-stage fd-fade">
              <div className="fd-blurL" />
              <div className="fd-blurR" />

              <div className="fd-reels-track">
                {offsets.map((offset) => {
                  const idx = (activeIndex + offset + REELS_DATA.length) % REELS_DATA.length;
                  const reel = REELS_DATA[idx];
                  const posClass =
                    offset === 0 ? 'is-active' : Math.abs(offset) === 1 ? 'is-side' : 'is-far';

                  return (
                    <div
                      key={`${reel.id}-${offset}`}
                      className={`fd-reel-card ${posClass}`}
                      style={{ background: reel.bgGradient }}
                      onClick={() => {
                        if (offset === 0) {
                          onSelectReel(reel);
                        } else {
                          setActiveIndex(idx);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          if (offset === 0) onSelectReel(reel);
                          else setActiveIndex(idx);
                        }
                      }}
                      aria-label={`Play reel ${reel.title}`}
                    >
                      {/* Top Tag + Views */}
                      <div
                        style={{
                          position: 'relative',
                          zIndex: 1,
                          padding: 14,
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          color: '#FFFFFF',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span
                            style={{
                              fontSize: 9.5,
                              fontWeight: 800,
                              letterSpacing: '0.08em',
                              background: 'rgba(255,255,255,0.16)',
                              backdropFilter: 'blur(6px)',
                              padding: '4px 8px',
                              borderRadius: 999,
                              color: reel.accent,
                            }}
                          >
                            {reel.tag}
                          </span>
                          <span style={{ fontSize: 10.5, opacity: 0.85 }}>{reel.duration}</span>
                        </div>

                        <div>
                          <div style={{ fontSize: 10.5, color: reel.accent, fontWeight: 700, marginBottom: 4 }}>
                            {reel.views}
                          </div>
                          <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.25 }}>
                            {reel.title}
                          </div>
                        </div>
                      </div>

                      <div className="fd-reel-play" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="#111111">
                          <path d="M8 5.5V18.5L19 12L8 5.5Z" />
                        </svg>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Reel Controls */}
            <div className="fd-reels-controls">
              <div className="fd-dots">
                {REELS_DATA.map((r, idx) => (
                  <button
                    key={r.id}
                    type="button"
                    className={`fd-dot ${idx === activeIndex ? 'is-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Go to reel ${idx + 1}`}
                  />
                ))}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span className="fd-num" style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink-3)' }}>
                  {String(activeIndex + 1).padStart(2, '0')} / {String(REELS_DATA.length).padStart(2, '0')}
                </span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    onClick={prev}
                    className="fd-circle-btn"
                    style={{ background: '#FFFFFF' }}
                    aria-label="Previous reel"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="fd-circle-btn"
                    style={{ background: 'var(--green)' }}
                    aria-label="Next reel"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
