import React, { useState } from 'react';
import {
  CASE_STUDIES,
  CULTURE_ROW_1,
  CULTURE_ROW_2,
  CaseStudyItem,
  PORTFOLIO_ITEMS,
  PortfolioItem,
  ReelItem,
  ServiceItem,
  openMailtoDraft,
} from '../data/agencyData';
import { CaseStudyArtwork, CulturePhotoTile, PortfolioMockup } from './VisualArt';

export type ActiveModal =
  | { type: 'booking' }
  | { type: 'portfolio'; selected?: PortfolioItem }
  | { type: 'case'; item: CaseStudyItem }
  | { type: 'cases-all' }
  | { type: 'reel'; item: ReelItem }
  | { type: 'service'; item: ServiceItem }
  | { type: 'gallery' }
  | null;

export function InteractiveModals({
  modal,
  onClose,
  onOpenBooking,
}: {
  modal: ActiveModal;
  onClose: () => void;
  onOpenBooking: () => void;
}) {
  const [selectedDay, setSelectedDay] = useState('Tomorrow');
  const [selectedSlot, setSelectedSlot] = useState('4:00 PM IST');
  const [founderName, setFounderName] = useState('');
  const [founderEmail, setFounderEmail] = useState('');
  const [projectGoal, setProjectGoal] = useState('Website / Storefront');
  const [bookedMailtoUrl, setBookedMailtoUrl] = useState('');
  const [booked, setBooked] = useState(false);

  const [portfolioFilter, setPortfolioFilter] = useState<'All' | 'Website' | 'App' | 'AI SaaS'>('All');

  if (!modal) return null;

  const closeAndReset = () => {
    setBooked(false);
    setBookedMailtoUrl('');
    onClose();
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Google Meet Booking — ${founderName || 'Founder'} (${selectedDay} · ${selectedSlot})`;
    const mailtoUrl = openMailtoDraft(subject, [
      `Name: ${founderName}`,
      `Work Email: ${founderEmail}`,
      `Preferred Day: ${selectedDay}`,
      `Preferred Time Slot: ${selectedSlot}`,
      `Project Focus: ${projectGoal}`,
    ]);
    setBookedMailtoUrl(mailtoUrl);
    setBooked(true);
  };

  return (
    <div className="fd-modal-backdrop" onClick={closeAndReset} role="dialog" aria-modal="true">
      <div className="fd-modal-box" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={closeAndReset}
          aria-label="Close modal"
          style={{
            position: 'sticky',
            top: 0,
            float: 'right',
            width: 36,
            height: 36,
            borderRadius: '50%',
            border: '1.5px solid #111111',
            background: '#FFFFFF',
            fontWeight: 800,
            fontSize: 16,
          }}
        >
          ×
        </button>

        {/* 1. DISCOVERY CALL BOOKING */}
        {modal.type === 'booking' && (
          <div>
            <span
              style={{
                display: 'inline-block',
                background: 'var(--green)',
                border: '1px solid #111111',
                borderRadius: 999,
                padding: '4px 12px',
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              Free 30-Min Discovery Call · Google Meet
            </span>
            <h3 className="fd-display" style={{ fontSize: 38, marginTop: 12 }}>
              BOOK WITH VISION FORGE LABS
            </h3>

            {booked ? (
              <div
                style={{
                  marginTop: 20,
                  background: '#EAF4FF',
                  border: '1.5px solid #0B1930',
                  borderRadius: 20,
                  padding: 24,
                }}
              >
                <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--green-ink)' }}>
                  ✓ Slot Locked — {selectedDay} at {selectedSlot}
                </div>
                <p style={{ margin: '10px 0 0', color: 'var(--ink-2)' }}>
                  We&apos;ve prepared a Google Meet invite for <strong>{founderName || 'you'}</strong> ({founderEmail || 'your inbox'}) to discuss{' '}
                  <strong>{projectGoal}</strong> with Arvind &amp; Pranay.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
                  {bookedMailtoUrl && (
                    <a
                      href={bookedMailtoUrl}
                      className="fd-btn fd-btn-green"
                      style={{ minHeight: 48, padding: '0 22px' }}
                    >
                      Open Email Draft →
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={closeAndReset}
                    className="fd-btn fd-btn-dark"
                    style={{ minHeight: 48, padding: '0 22px' }}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleBookingSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 18 }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Select Day</div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {['Today', 'Tomorrow', 'Thu, Dec 17', 'Fri, Dec 18'].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setSelectedDay(d)}
                        style={{
                          padding: '8px 14px',
                          borderRadius: 999,
                          border: '1.5px solid #111111',
                          background: selectedDay === d ? 'var(--green)' : '#FFFFFF',
                          fontWeight: 700,
                          fontSize: 13,
                        }}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Available Time Slots</div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {['11:30 AM IST', '2:00 PM IST', '4:00 PM IST', '6:30 PM IST'].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSelectedSlot(s)}
                        style={{
                          padding: '8px 14px',
                          borderRadius: 999,
                          border: '1.5px solid #111111',
                          background: selectedSlot === s ? '#111111' : '#FFFFFF',
                          color: selectedSlot === s ? '#FFFFFF' : '#111111',
                          fontWeight: 700,
                          fontSize: 13,
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="fd-form-grid-2">
                  <input
                    id="booking-founder-name"
                    name="founderName"
                    required
                    placeholder="Your name"
                    value={founderName}
                    onChange={(e) => setFounderName(e.target.value)}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 12,
                      border: '1.5px solid #DCDCD5',
                      fontSize: 14.5,
                    }}
                  />
                  <input
                    id="booking-founder-email"
                    name="founderEmail"
                    required
                    type="email"
                    placeholder="Work email"
                    value={founderEmail}
                    onChange={(e) => setFounderEmail(e.target.value)}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 12,
                      border: '1.5px solid #DCDCD5',
                      fontSize: 14.5,
                    }}
                  />
                </div>

                <select
                  id="booking-project-goal"
                  name="projectGoal"
                  value={projectGoal}
                  onChange={(e) => setProjectGoal(e.target.value)}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 12,
                    border: '1.5px solid #DCDCD5',
                    fontSize: 14.5,
                    background: '#FFFFFF',
                  }}
                >
                  <option>Website / Storefront</option>
                  <option>Mobile App (iOS &amp; Android)</option>
                  <option>AI &amp; LLM Product / Agent</option>
                  <option>SEO + AEO &amp; App Marketing</option>
                </select>

                <button type="submit" className="fd-btn fd-btn-green" style={{ minHeight: 54, fontSize: 16 }}>
                  Confirm Google Meet Slot →
                </button>
              </form>
            )}
          </div>
        )}

        {/* 2. PORTFOLIO EXPLORER */}
        {modal.type === 'portfolio' && (
          <div>
            <div className="fd-kicker">SHIPPED WORK</div>
            <h3 className="fd-display" style={{ fontSize: 38, marginTop: 6 }}>
              {modal.selected ? modal.selected.name : 'FULL PORTFOLIO'}
            </h3>

            {modal.selected ? (
              <div style={{ marginTop: 16 }}>
                <div style={{ borderRadius: 18, overflow: 'hidden', border: '1.5px solid #111111', aspectRatio: '944 / 640', background: '#0B0D12' }}>
                  <PortfolioMockup item={modal.selected} />
                </div>
                <p style={{ fontSize: 16, color: 'var(--ink-2)', marginTop: 16 }}>{modal.selected.caption}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginTop: 16 }}>
                  <span style={{ fontWeight: 700, color: 'var(--green-ink)' }}>{modal.selected.metrics}</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    {modal.selected.liveUrl && (
                      <a
                        href={modal.selected.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="fd-btn fd-btn-white"
                        style={{ minHeight: 46, padding: '0 18px' }}
                      >
                        Visit live site ↗
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={onOpenBooking}
                      className="fd-btn fd-btn-green"
                      style={{ minHeight: 46, padding: '0 20px' }}
                    >
                      Build something similar →
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ marginTop: 16 }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
                  {(['All', 'Website', 'App', 'AI SaaS'] as const)
                    .filter((cat) => cat === 'All' || PORTFOLIO_ITEMS.some((p) => p.tag === cat))
                    .map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setPortfolioFilter(cat)}
                      style={{
                        padding: '7px 14px',
                        borderRadius: 999,
                        border: '1.5px solid #111111',
                        background: portfolioFilter === cat ? '#111111' : '#FFFFFF',
                        color: portfolioFilter === cat ? '#FFFFFF' : '#111111',
                        fontWeight: 700,
                        fontSize: 13,
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
                  {PORTFOLIO_ITEMS.filter((p) => portfolioFilter === 'All' || p.tag === portfolioFilter).map((p) => (
                    <div
                      key={p.id}
                      style={{
                        border: '1.5px solid #111111',
                        borderRadius: 18,
                        overflow: 'hidden',
                        background: '#FFFFFF',
                      }}
                    >
                      <div style={{ aspectRatio: '944 / 640', background: '#0B0D12' }}>
                        <PortfolioMockup item={p} />
                      </div>
                      <div style={{ padding: 12 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                          <div style={{ fontWeight: 700 }}>{p.name}</div>
                          {p.liveUrl && (
                            <a
                              href={p.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ fontSize: 12, fontWeight: 700, color: 'var(--green-ink)', textDecoration: 'underline' }}
                            >
                              Visit ↗
                            </a>
                          )}
                        </div>
                        <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 2 }}>{p.metrics}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3. CASE STUDY READER */}
        {modal.type === 'case' && (
          <div>
            <div className="fd-kicker">{modal.item.caseCode} · {modal.item.sector}</div>
            <h3 className="fd-display" style={{ fontSize: 40, marginTop: 6 }}>{modal.item.title}</h3>
            <div style={{ borderRadius: 18, overflow: 'hidden', border: '1.5px solid #111111', aspectRatio: '16 / 9', marginTop: 14 }}>
              <CaseStudyArtwork item={modal.item} />
            </div>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--ink-2)', marginTop: 18 }}>
              {modal.item.summary}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
              {modal.item.deliverables.map((d) => (
                <span
                  key={d}
                  style={{
                    background: 'var(--soft)',
                    border: '1px solid var(--line)',
                    padding: '6px 12px',
                    borderRadius: 999,
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  ✓ {d}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={onOpenBooking}
              className="fd-btn fd-btn-green"
              style={{ minHeight: 50, padding: '0 22px', marginTop: 22 }}
            >
              Start a sprint like {modal.item.title} →
            </button>
          </div>
        )}

        {/* 4. ALL CASE STUDIES */}
        {modal.type === 'cases-all' && (
          <div>
            <div className="fd-kicker">ALL CASE STUDIES</div>
            <h3 className="fd-display" style={{ fontSize: 38, marginTop: 6 }}>FOUNDER WINS ARCHIVE</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18 }}>
              {CASE_STUDIES.map((cs) => (
                <div
                  key={cs.id}
                  style={{
                    border: '1.5px solid #111111',
                    borderRadius: 18,
                    padding: 16,
                    background: '#FAFAF6',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong>{cs.title}</strong>
                    <span style={{ fontFamily: 'var(--display)', fontSize: 28, color: 'var(--green-ink)' }}>
                      {cs.metric}
                    </span>
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--ink-2)', margin: '8px 0 0' }}>{cs.summary}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. REEL PLAYER */}
        {modal.type === 'reel' && (
          <div>
            <div className="fd-kicker">{modal.item.tag} · {modal.item.views}</div>
            <h3 className="fd-display" style={{ fontSize: 34, marginTop: 6 }}>{modal.item.title}</h3>
            <div
              style={{
                marginTop: 16,
                borderRadius: 22,
                background: modal.item.bgGradient,
                color: '#FFFFFF',
                padding: 28,
                border: '1.5px solid #111111',
                minHeight: 240,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ color: modal.item.accent, fontWeight: 700 }}>
                @visionforgelabs · Reel {modal.item.number}
              </span>
              <p style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.35, margin: '20px 0' }}>
                {modal.item.caption}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 13, opacity: 0.8 }}>Duration {modal.item.duration}</span>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="fd-btn fd-btn-green"
                  style={{ minHeight: 44, padding: '0 18px', fontSize: 14 }}
                >
                  Build with us →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 6. SERVICE DETAIL */}
        {modal.type === 'service' && (
          <div>
            <div className="fd-kicker">SERVICE CAPABILITY</div>
            <h3 className="fd-display" style={{ fontSize: 40, marginTop: 6 }}>{modal.item.title}</h3>
            <p style={{ fontSize: 16.5, color: 'var(--ink-2)', marginTop: 10 }}>{modal.item.description}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
              {modal.item.highlights.map((h) => (
                <div
                  key={h}
                  style={{
                    padding: '12px 16px',
                    borderRadius: 14,
                    background: modal.item.iconBg,
                    border: '1px solid #111111',
                    fontWeight: 700,
                    fontSize: 14.5,
                  }}
                >
                  ✓ {h}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={onOpenBooking}
              className="fd-btn fd-btn-green"
              style={{ minHeight: 52, padding: '0 24px', marginTop: 22 }}
            >
              Scope your {modal.item.title} sprint →
            </button>
          </div>
        )}

        {/* 7. CULTURE GALLERY */}
        {modal.type === 'gallery' && (
          <div>
            <div className="fd-kicker">STUDIO MOMENTS</div>
            <h3 className="fd-display" style={{ fontSize: 38, marginTop: 6 }}>TEAM BEHIND THE WONDERS</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginTop: 18 }}>
              {[...CULTURE_ROW_1, ...CULTURE_ROW_2].map((p) => (
                <div key={p.id} style={{ height: 170 }}>
                  <CulturePhotoTile photo={{ ...p, shape: 'wide' }} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
