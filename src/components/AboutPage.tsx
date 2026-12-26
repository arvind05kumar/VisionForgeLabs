import React, { useRef, useState } from 'react';
import { CULTURE_ROW_1, CULTURE_ROW_2, TEAM_MEMBERS } from '../data/agencyData';
import { SparkleIcon } from './Icons';
import { Navbar } from './Navbar';
import { CulturePhotoTile, TeamAvatarSvg } from './VisualArt';

interface AboutPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateWorks: () => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
  onBookClick: () => void;
  onOpenGallery: () => void;
}

const STUDIO_PILLARS = [
  {
    num: '01',
    title: 'Design-Led Engineering',
    desc: 'Every product starts with high-craft UI, tactile micro-interactions, and crisp typography before a single API endpoint is wired.',
    tint: '#DCEEFF',
  },
  {
    num: '02',
    title: 'Senior-Only Squads',
    desc: 'Zero junior hand-offs. You build directly with our founding product leads, senior engineers, and AI specialists in weekly sprints.',
    tint: '#EBF5FF',
  },
  {
    num: '03',
    title: 'Built for Speed & AEO',
    desc: 'Sub-second loads, clean code ownership, and Answer Engine Optimization so Google, ChatGPT, and Perplexity cite your brand.',
    tint: '#CFE7FF',
  },
];

export function AboutPage({
  onNavigateHome,
  onNavigateWorks,
  onNavigateAbout,
  onNavigateContact,
  onBookClick,
  onOpenGallery,
}: AboutPageProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const nudge = (delta: number) => {
    scrollRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <div className="fd-subpage">
      <Navbar
        currentRoute="about"
        onNavigateHome={onNavigateHome}
        onNavigateWorks={onNavigateWorks}
        onNavigateAbout={onNavigateAbout}
        onNavigateContact={onNavigateContact}
        onBookClick={onBookClick}
      />

      {/* About Hero */}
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
              <span>Sector 17, Chandigarh · Building Worldwide</span>
            </div>
          </div>

          <div className="fd-about-hero-grid">
            <div>
              <div className="fd-kicker">ABOUT US · VISION FORGE LABS</div>
              <h1 className="fd-hero-h1" style={{ marginTop: 10 }}>
                CRAFTING <span className="fd-green-ink">CATEGORY</span>
                <br />
                LEADERS.
              </h1>
              <p
                style={{
                  fontSize: 'clamp(16px, 1.9vw, 19px)',
                  color: 'var(--ink-2)',
                  lineHeight: 1.6,
                  margin: '18px 0 26px',
                }}
              >
                Vision Forge Labs is a product engineering, brand, and AI studio founded by{' '}
                <strong>Arvind Kumar</strong> and <strong>Pranay Kumar</strong>. We partner with ambitious
                founders from day zero—combining{' '}
                <span className="fd-serif" style={{ fontSize: '1.22em', color: 'var(--green-ink)' }}>
                  kinetic craft
                </span>{' '}
                with relentless execution.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <button
                  type="button"
                  onClick={onNavigateWorks}
                  className="fd-btn fd-btn-green"
                  style={{ minHeight: 52, padding: '0 24px', fontSize: 15.5 }}
                >
                  Explore our Works →
                </button>
                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="fd-btn fd-btn-white"
                  style={{ minHeight: 52, padding: '0 22px', fontSize: 15.5 }}
                >
                  Visit Contact Page
                </button>
              </div>
            </div>

            {/* Studio Visual Pair */}
            <div className="fd-about-visual-card">
              <SparkleIcon size={40} className="fd-twinkle fd-arch-sparkle" />
              <img
                src="/images/about-team.jpg"
                alt="Vision Forge Labs team together"
                width={1024}
                height={681}
                loading="lazy"
                decoding="async"
                style={{
                  width: '100%',
                  aspectRatio: '3 / 2',
                  objectFit: 'cover',
                  objectPosition: 'center bottom',
                  borderRadius: 18,
                  border: '1px solid var(--line)',
                }}
              />
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  marginTop: 14,
                }}
              >
                <div>
                  <div style={{ fontWeight: 800, fontSize: 16 }}>Inside Vision Forge Labs</div>
                  <div style={{ fontSize: 13, color: 'var(--ink-3)' }}>
                    14 builders · Product, Motion, Mobile, AI &amp; Growth
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenGallery}
                  style={{
                    background: 'var(--soft)',
                    border: '1.5px solid var(--ink)',
                    borderRadius: 999,
                    padding: '6px 14px',
                    fontSize: 12.5,
                    fontWeight: 700,
                  }}
                >
                  Studio photos →
                </button>
              </div>
            </div>
          </div>

          {/* Key Stats Strip */}
          <div className="fd-about-stats">
            {[
              { val: '25+', label: 'Products Shipped Live' },
              { val: '₹3Cr+', label: 'Client Value & Grants Raised' },
              { val: '1.7L+', label: 'Founder Audience on IG' },
              { val: '14', label: 'Full-Time Studio Builders' },
            ].map((stat) => (
              <div key={stat.label} className="fd-about-stat-tile">
                <div
                  className="fd-num"
                  style={{
                    fontFamily: 'var(--display)',
                    fontWeight: 800,
                    fontSize: 'clamp(30px, 3.2vw, 44px)',
                    color: 'var(--green-ink)',
                    lineHeight: 1,
                  }}
                >
                  {stat.val}
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-2)', marginTop: 8 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Meet the Founders Showcase */}
          <div className="fd-about-founders-grid">
            <div
              className="fd-arch-wrap"
              style={{
                width: '100%',
                maxWidth: 500,
                marginInline: 'auto',
                opacity: 1,
                transform: 'none',
                animation: 'none',
              }}
            >
              <SparkleIcon size={44} className="fd-twinkle fd-arch-sparkle" />

              <div className="fd-arch">
                <img
                  src="/images/founders-cutout.webp"
                  alt="Arvind Kumar and Pranay Kumar, Founder and Co-founder of Vision Forge Labs"
                  width={960}
                  height={768}
                  loading="lazy"
                  decoding="async"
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
                  <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.15 }}>Arvind Kumar</div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>Founder</div>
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
                  <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.15 }}>Pranay Kumar</div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>Co-founder</div>
                </div>
              </div>
            </div>

            <div>
              <div className="fd-kicker">MEET THE FOUNDERS</div>
              <h2 className="fd-h2" style={{ fontSize: 'clamp(30px, 3.8vw, 52px)' }}>
                FOUNDERS WHO <span className="fd-green-ink">SHIP</span> WITH YOU.
              </h2>
              <p style={{ fontSize: 16.5, color: 'var(--ink-2)', lineHeight: 1.6, margin: '18px 0 22px' }}>
                Led directly by <strong>Arvind Kumar</strong> (Founder) and <strong>Pranay Kumar</strong> (Co-founder),
                Vision Forge Labs works as your embedded product &amp; engineering arm—no layers of account managers, no
                generic templates, just sharp strategy and production code every week.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 24 }}>
                {['✓ Direct founder-led sprints', '✓ 25+ products shipped live', '✓ Web · Apps · AI SaaS'].map((item) => (
                  <span
                    key={item}
                    style={{
                      background: '#FFFFFF',
                      border: '1.5px solid var(--ink)',
                      borderRadius: 999,
                      padding: '8px 15px',
                      fontSize: 13.5,
                      fontWeight: 700,
                      color: 'var(--ink)',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={onBookClick}
                className="fd-btn fd-btn-green"
                style={{ minHeight: 54, padding: '0 24px', fontSize: 15.5 }}
              >
                Book a 1:1 call with Arvind &amp; Pranay →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Pillars */}
      <section style={{ background: '#FFFFFF', borderBlock: '1px solid var(--line)', padding: '80px 0' }}>
        <div className="fd-wrap">
          <div className="fd-sec-head">
            <div>
              <div className="fd-kicker">HOW WE OPERATE</div>
              <h2 className="fd-h2">
                WHY FOUNDERS <span className="fd-green-ink">TRUST US</span>
              </h2>
            </div>
            <p style={{ maxWidth: 380, margin: 0, color: 'var(--ink-2)', fontSize: 15.5 }}>
              Built like an embedded founding team—obsessed with craft, clarity, and commercial results.
            </p>
          </div>

          <div className="fd-works-cases-grid">
            {STUDIO_PILLARS.map((p) => (
              <article key={p.num} className="fd-wwdc" style={{ minHeight: 220 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span
                    className="fd-wwdc-icon"
                    style={{
                      background: p.tint,
                      fontFamily: 'var(--display)',
                      fontWeight: 800,
                      fontSize: 18,
                    }}
                  >
                    {p.num}
                  </span>
                  <SparkleIcon size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: 20, fontWeight: 800, margin: '0 0 8px' }}>{p.title}</h3>
                  <p style={{ fontSize: 14.5, color: 'var(--ink-2)', margin: 0, lineHeight: 1.55 }}>{p.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full Interactive 3D Team Lanyards */}
      <section style={{ padding: '80px 0 90px' }}>
        <div className="fd-wrap">
          <div className="fd-sec-head">
            <div>
              <div className="fd-kicker">THE SQUAD</div>
              <h2 className="fd-h2">
                MEET THE PEOPLE{' '}
                <span
                  className="fd-serif"
                  style={{ textTransform: 'none', fontWeight: 400, color: 'var(--ink-3)', fontSize: '1.1em' }}
                >
                  behind the work.
                </span>
              </h2>
            </div>
            <p style={{ maxWidth: 340, margin: 0, color: 'var(--ink-3)', fontSize: 15 }}>
              Hover or tap any lanyard badge to flip and read their builder note.
            </p>
          </div>
        </div>

        <div className="fd-bscroll-wrap">
          <div className="fd-wire" />
          <div ref={scrollRef} className="fd-bscroll fd-fade">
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
                >
                  <div className="fd-badge-inner">
                    <div className="fd-face">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                        <span style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 10.5, letterSpacing: '-0.01em' }}>
                          VISION FORGE
                        </span>
                        <span style={{ width: 34, height: 6, borderRadius: 99, background: '#D3D3CB' }} />
                        <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-3)' }}>{member.badgeNo}</span>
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
                              border: '1px solid #0B1930',
                              flexShrink: 0,
                            }}
                          />
                          <span style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 500 }}>{member.role}</span>
                        </div>
                      </div>
                    </div>

                    <div className="fd-face fd-holo">
                      <div>
                        <div style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.15 }}>{member.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 2 }}>{member.role}</div>
                        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.1em', color: 'var(--green-ink)', marginTop: 18 }}>
                          LOVES BUILDING
                        </div>
                        <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 3 }}>{member.lovesBuilding}</div>
                        <p className="fd-serif" style={{ fontSize: 20, lineHeight: 1.2, margin: '14px 0 0' }}>
                          “{member.quote}”
                        </p>
                      </div>

                      <div>
                        <span
                          style={{
                            display: 'inline-block',
                            background: '#0B1930',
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
                          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-2)' }}>visionforgelabs.in</span>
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
            <button type="button" onClick={() => nudge(-300)} className="fd-circle-btn" style={{ background: '#FFFFFF' }} aria-label="Scroll team left">
              ←
            </button>
            <button type="button" onClick={() => nudge(300)} className="fd-circle-btn" style={{ background: 'var(--green)' }} aria-label="Scroll team right">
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
    </div>
  );
}
