import React, { useState } from 'react';
import { CASE_STUDIES, CaseStudyItem, PORTFOLIO_ITEMS, PortfolioItem } from '../data/agencyData';
import { SparkleIcon } from './Icons';
import { Navbar } from './Navbar';
import { CaseStudyArtwork, PortfolioMockup } from './VisualArt';

interface WorksPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateWorks: () => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
  onBookClick: () => void;
  onSelectPortfolio: (item: PortfolioItem) => void;
  onSelectCase: (cs: CaseStudyItem) => void;
}

const FILTERS = ['All', 'Website', 'App', 'AI SaaS'] as const;

export function WorksPage({
  onNavigateHome,
  onNavigateWorks,
  onNavigateAbout,
  onNavigateContact,
  onBookClick,
  onSelectPortfolio,
  onSelectCase,
}: WorksPageProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>('All');

  const filtered = PORTFOLIO_ITEMS.filter(
    (item) => activeFilter === 'All' || item.tag === activeFilter
  );

  return (
    <div className="fd-subpage">
      <Navbar
        currentRoute="works"
        onNavigateHome={onNavigateHome}
        onNavigateWorks={onNavigateWorks}
        onNavigateAbout={onNavigateAbout}
        onNavigateContact={onNavigateContact}
        onBookClick={onBookClick}
      />

      {/* Works Hero */}
      <section className="fd-subpage-hero">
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

            <div className="fd-trust-pill" style={{ opacity: 1, transform: 'none', animation: 'none' }}>
              <SparkleIcon size={16} />
              <span>25+ Products Live &amp; Scaling</span>
            </div>
          </div>

          <div style={{ marginTop: 28 }}>
            <div className="fd-kicker">OUR WORKS · PORTFOLIO</div>
            <h1 className="fd-hero-h1" style={{ marginTop: 10 }}>
              PRODUCTS BUILT TO <span className="fd-green-ink">WIN</span>
              <br />
              MARKETS.
            </h1>
            <p
              style={{
                maxWidth: 640,
                fontSize: 'clamp(16px, 2vw, 20px)',
                color: 'var(--ink-2)',
                margin: '16px 0 0',
                lineHeight: 1.5,
              }}
            >
              Custom websites, high-velocity mobile apps, and production AI copilots crafted with{' '}
              <span className="fd-serif" style={{ fontSize: '1.22em', color: 'var(--green-ink)' }}>
                zero shortcuts
              </span>{' '}
              for ambitious startups.
            </p>
          </div>

          {/* Filter Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 30 }}>
            {FILTERS.map((f) => {
              const count =
                f === 'All'
                  ? PORTFOLIO_ITEMS.length
                  : PORTFOLIO_ITEMS.filter((p) => p.tag === f).length;
              if (f !== 'All' && count === 0) return null;
              const isActive = activeFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setActiveFilter(f)}
                  className="fd-chip-btn"
                  style={{
                    background: isActive ? '#0B1930' : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : '#0B1930',
                    fontWeight: 700,
                    padding: '10px 18px',
                  }}
                >
                  {f} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Shipped Works Grid */}
      <section style={{ padding: '12px 0 80px' }}>
        <div className="fd-wrap">
          <div className="fd-works-grid">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="fd-work-tile fd-zoom"
                onClick={() => onSelectPortfolio(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectPortfolio(item);
                  }
                }}
              >
                <div className="fd-cfc-bar">
                  <div className="fd-cfc-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span style={{ marginLeft: 4 }}>{item.barLabel}</span>
                </div>

                <div className="fd-cfc-shot fd-zoom-target">
                  <PortfolioMockup item={item} />
                </div>

                <div style={{ padding: '18px 20px 22px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                    <div>
                      <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0 }}>{item.name}</h2>
                      <div style={{ fontSize: 13.5, color: 'var(--ink-3)', marginTop: 2 }}>{item.category}</div>
                    </div>
                    <span
                      style={{
                        background: 'var(--soft)',
                        border: '1px solid var(--line)',
                        borderRadius: 999,
                        padding: '5px 12px',
                        fontSize: 12,
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {item.tag}
                    </span>
                  </div>

                  <p style={{ fontSize: 14.5, color: 'var(--ink-2)', margin: '12px 0 14px', lineHeight: 1.5 }}>
                    {item.caption}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--green-ink)' }}>{item.metrics}</span>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${item.name} live site`}
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            fontSize: 13,
                            fontWeight: 700,
                            color: 'var(--green-ink)',
                            textDecoration: 'underline',
                            textUnderlineOffset: 3,
                          }}
                        >
                          Live site ↗
                        </a>
                      )}
                      <span style={{ fontSize: 13.5, fontWeight: 700 }}>Inspect →</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Case Studies Strip */}
      <section style={{ background: '#FFFFFF', borderBlock: '1px solid var(--line)', padding: '80px 0' }}>
        <div className="fd-wrap">
          <div className="fd-sec-head">
            <div>
              <div className="fd-kicker">DEEP DIVES</div>
              <h2 className="fd-h2">
                FLAGSHIP <span className="fd-green-ink">CASE STUDIES</span>
              </h2>
            </div>
            <p style={{ maxWidth: 360, margin: 0, color: 'var(--ink-2)', fontSize: 15.5 }}>
              Explore the strategy, sprint breakdown, and outcomes behind our highest-impact builds.
            </p>
          </div>

          <div className="fd-works-cases-grid">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                className="fd-case-card fd-zoom"
                onClick={() => onSelectCase(cs)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCase(cs);
                  }
                }}
              >
                <div className="fd-case-thumb">
                  <CaseStudyArtwork item={cs} />
                </div>
                <div style={{ padding: '16px 8px 0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--ink-3)' }}>{cs.caseCode}</span>
                    <span
                      style={{
                        background: cs.badgeBg,
                        border: '1px solid var(--line)',
                        borderRadius: 999,
                        padding: '3px 10px',
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      {cs.sector}
                    </span>
                  </div>
                  <div
                    className="fd-num"
                    style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 38, marginTop: 10 }}
                  >
                    {cs.metric}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--green-ink)' }}>{cs.metricLabel}</div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, margin: '10px 0 6px' }}>{cs.title}</h3>
                  <p style={{ fontSize: 14, color: 'var(--ink-2)', margin: '0 0 12px', lineHeight: 1.48 }}>
                    {cs.subtitle}
                  </p>
                  <span style={{ fontSize: 14, fontWeight: 700 }}>Read the story →</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Launch CTA */}
      <section style={{ padding: '72px 0 90px' }}>
        <div className="fd-wrap">
          <div className="fd-subpage-cta-banner">
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', color: '#7CD0FF' }}>
                NEXT LAUNCH COULD BE YOURS
              </div>
              <h2 className="fd-display" style={{ fontSize: 'clamp(26px, 3.6vw, 44px)', color: '#FFFFFF', marginTop: 8 }}>
                READY TO SHIP YOUR PRODUCT?
              </h2>
              <p style={{ color: '#C5DDF7', margin: '10px 0 0', maxWidth: 500, fontSize: 15.5 }}>
                Book a free 30-minute discovery call or drop a brief on our Contact page.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button
                type="button"
                onClick={onBookClick}
                className="fd-btn fd-btn-green"
                style={{ minHeight: 54, padding: '0 24px', fontSize: 15.5 }}
              >
                Book discovery call →
              </button>
              <button
                type="button"
                onClick={onNavigateContact}
                className="fd-btn fd-btn-white"
                style={{ minHeight: 54, padding: '0 22px', fontSize: 15.5 }}
              >
                Start an enquiry
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
