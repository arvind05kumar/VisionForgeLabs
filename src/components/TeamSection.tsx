import React, { useEffect, useRef, useState } from 'react';
import { CULTURE_ROW_1, CULTURE_ROW_2, TEAM_MEMBERS } from '../data/agencyData';
import { useScrollReveal } from '../hooks/useReveal';
import { CulturePhotoTile, TeamAvatarSvg } from './VisualArt';

interface TeamSectionProps {
  onOpenGallery: () => void;
}

export function TeamSection({ onOpenGallery }: TeamSectionProps) {
  const { ref, shown } = useScrollReveal();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let rafId = 0;
    const step = () => {
      if (!pausedRef.current && !dragRef.current.active) {
        el.scrollLeft += 0.55;
        if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 2) {
          el.scrollLeft = 0;
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const nudge = (delta: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="team"
      ref={ref as React.RefObject<HTMLElement>}
      className={`fd-team-sec fd-rv ${shown ? 'fd-on' : ''}`}
    >
      <div className="fd-wrap">
        <div className="fd-sec-head">
          <div>
            <div className="fd-kicker">THE TEAM</div>
            <h2 className="fd-h2">
              MEET THE PEOPLE{' '}
              <span
                className="fd-serif"
                style={{
                  textTransform: 'none',
                  fontSize: 'clamp(42px, 5vw, 76px)',
                  color: 'var(--ink-3)',
                  fontWeight: 400,
                }}
              >
                behind the work.
              </span>
            </h2>
          </div>

          <p style={{ maxWidth: 360, margin: 0, color: 'var(--ink-3)', fontSize: 15 }}>
            14 people · drag or use the arrows · hover or tap a badge to flip it
          </p>
        </div>
      </div>

      {/* Hanging Lanyards Wire + Draggable Marquee */}
      <div
        className="fd-bscroll-wrap"
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
          dragRef.current.active = false;
        }}
      >
        <div className="fd-wire" />

        <div
          ref={scrollRef}
          className="fd-bscroll fd-fade"
          onPointerDown={(e) => {
            const el = scrollRef.current;
            if (!el) return;
            dragRef.current = { active: true, startX: e.clientX, scrollLeft: el.scrollLeft };
          }}
          onPointerMove={(e) => {
            const el = scrollRef.current;
            if (!el || !dragRef.current.active) return;
            const dx = e.clientX - dragRef.current.startX;
            el.scrollLeft = dragRef.current.scrollLeft - dx;
          }}
          onPointerUp={() => {
            dragRef.current.active = false;
          }}
        >
          {TEAM_MEMBERS.map((member, idx) => (
            <div
              key={member.id}
              className="fd-badge-hang"
              style={{ animationDelay: `${(idx % 6) * -0.75}s` }}
            >
              <div className="fd-eyelet" />
              <div className="fd-lanyard-stem" />

              <div
                className={`fd-badge ${flippedIds[member.id] ? 'is-flipped' : ''}`}
                onClick={() => toggleFlip(member.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleFlip(member.id);
                  }
                }}
                aria-label={`Flip badge for ${member.name}`}
              >
                <div className="fd-badge-inner">
                  {/* Front */}
                  <div className="fd-face">
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 10,
                      }}
                    >
                      <span style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 10.5, letterSpacing: '-0.01em' }}>
                        VISION FORGE
                      </span>
                      <span
                        style={{
                          width: 34,
                          height: 6,
                          borderRadius: 99,
                          background: '#D3D3CB',
                        }}
                      />
                      <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-3)' }}>
                        {member.badgeNo}
                      </span>
                    </div>

                    <TeamAvatarSvg member={member} />

                    <div style={{ marginTop: 12 }}>
                      <div style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.2 }}>{member.name}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 5 }}>
                        <span
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            background: 'var(--green)',
                            border: '1px solid #111111',
                            flexShrink: 0,
                          }}
                        />
                        <span style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 500 }}>
                          {member.role}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Holographic Back */}
                  <div className="fd-face fd-holo">
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.15 }}>{member.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 2 }}>{member.role}</div>

                      <div
                        style={{
                          fontSize: 10,
                          fontWeight: 800,
                          letterSpacing: '0.1em',
                          color: 'var(--green-ink)',
                          marginTop: 18,
                        }}
                      >
                        LOVES BUILDING
                      </div>
                      <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 3 }}>
                        {member.lovesBuilding}
                      </div>

                      <p
                        className="fd-serif"
                        style={{ fontSize: 20, lineHeight: 1.2, margin: '14px 0 0', color: 'var(--ink)' }}
                      >
                        “{member.quote}”
                      </p>
                    </div>

                    <div>
                      <span
                        style={{
                          display: 'inline-block',
                          background: '#111111',
                          color: '#FFFFFF',
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '5px 10px',
                          borderRadius: 999,
                          marginBottom: 12,
                        }}
                      >
                        {member.tenure}
                      </span>

                      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-2)' }}>
                          visionforgelabs.com
                        </span>
                        <div className="fd-qr" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="fd-wrap" style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button
            type="button"
            onClick={() => nudge(-300)}
            className="fd-circle-btn"
            style={{ background: '#FFFFFF' }}
            aria-label="Scroll team left"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => nudge(300)}
            className="fd-circle-btn"
            style={{ background: 'var(--green)' }}
            aria-label="Scroll team right"
          >
            →
          </button>
        </div>
      </div>

      {/* Team Behind The Wonders Dual Marquee */}
      <div className="fd-culture-wrap">
        <div className="fd-wrap" style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="fd-serif" style={{ fontSize: 36, color: 'var(--ink)' }}>
            Team behind the wonders
          </div>
          <p style={{ margin: '6px 0 0', color: 'var(--ink-3)', fontSize: 15.5 }}>
            Festivals, birthdays, cricket — and a lot of launches.
          </p>
        </div>

        <div className="fd-lmw fd-fade">
          <div className="fd-lm">
            {[...CULTURE_ROW_1, ...CULTURE_ROW_1].map((photo, idx) => (
              <CulturePhotoTile key={`${photo.id}-r1-${idx}`} photo={photo} />
            ))}
          </div>
        </div>

        <div className="fd-lmw fd-fade">
          <div className="fd-lm2">
            {[...CULTURE_ROW_2, ...CULTURE_ROW_2].map((photo, idx) => (
              <CulturePhotoTile key={`${photo.id}-r2-${idx}`} photo={photo} />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 34 }}>
          <button
            type="button"
            onClick={onOpenGallery}
            className="fd-btn fd-btn-white"
            style={{ minHeight: 54, padding: '0 26px', fontSize: 15.5 }}
          >
            See all photos →
          </button>
        </div>
      </div>
    </section>
  );
}
