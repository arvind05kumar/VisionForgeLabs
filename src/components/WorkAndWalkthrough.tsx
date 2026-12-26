import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PORTFOLIO_ITEMS, PortfolioItem } from '../data/agencyData';
import { useScrollReveal } from '../hooks/useReveal';
import { SparkleIcon } from './Icons';
import { PortfolioMockup } from './VisualArt';

interface WorkAndWalkthroughProps {
  onOpenPortfolio: (item?: PortfolioItem) => void;
  onExploreAllWorks: () => void;
}

// Triple the list so the 3D coverflow loops seamlessly in both directions
const LOOP_ITEMS = [...PORTFOLIO_ITEMS, ...PORTFOLIO_ITEMS, ...PORTFOLIO_ITEMS];
const BASE_LEN = PORTFOLIO_ITEMS.length;

export function WorkAndWalkthrough({
  onOpenPortfolio,
  onExploreAllWorks,
}: WorkAndWalkthroughProps) {
  const { ref: workRef, shown: workShown } = useScrollReveal();
  const { ref: watchRef, shown: watchShown } = useScrollReveal();

  const trackRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  const [activeIdx, setActiveIdx] = useState(0);

  // Walkthrough Interactive Video State
  const [playingDemo, setPlayingDemo] = useState(false);
  const [demoProgress, setDemoProgress] = useState(18);

  useEffect(() => {
    if (!playingDemo) return;
    const id = window.setInterval(() => {
      setDemoProgress((p) => (p >= 100 ? 0 : p + 1.2));
    }, 180);
    return () => window.clearInterval(id);
  }, [playingDemo]);

  const scheduleResume = useCallback((delayMs = 2200) => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      pausedRef.current = false;
    }, delayMs);
  }, []);

  // Apply 3D coverflow transform based on each card's distance from viewport center
  const updateCoverflowTransforms = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>('.fd-cfc');
    if (!cards.length) return;

    const viewCenter = el.scrollLeft + el.clientWidth / 2;
    const isMobile = el.clientWidth < 640;
    const spread = isMobile ? 280 : 440;

    let bestIndex = 0;
    let bestDist = Infinity;

    cards.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const dist = cardCenter - viewCenter;
      const absDist = Math.abs(dist);
      const norm = Math.max(-1.4, Math.min(1.4, dist / spread));

      const rotateY = -norm * (isMobile ? 22 : 30);
      const scale = Math.max(0.76, 1 - Math.abs(norm) * 0.22);
      const translateY = Math.min(34, Math.abs(norm) * 28);
      const opacity = Math.max(0.36, 1 - Math.abs(norm) * 0.55);

      card.style.transform = `perspective(1100px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)}) translateY(${translateY.toFixed(1)}px)`;
      card.style.opacity = opacity.toFixed(3);
      card.style.zIndex = String(Math.round(100 - Math.abs(norm) * 40));

      if (absDist < bestDist) {
        bestDist = absDist;
        bestIndex = i % BASE_LEN;
      }
    });

    setActiveIdx((prev) => (prev === bestIndex ? prev : bestIndex));
  }, []);

  const scrollToBaseIndex = useCallback(
    (baseIdx: number) => {
      const el = trackRef.current;
      if (!el) return;
      const wrapped = ((baseIdx % BASE_LEN) + BASE_LEN) % BASE_LEN;
      const targetDomIndex = BASE_LEN + wrapped;
      const cards = el.querySelectorAll<HTMLElement>('.fd-cfc');
      const card = cards[targetDomIndex];
      if (!card) return;

      pausedRef.current = true;
      const targetLeft = card.offsetLeft - (el.clientWidth - card.clientWidth) / 2;
      el.scrollTo({ left: targetLeft, behavior: 'smooth' });
      setActiveIdx(wrapped);
      scheduleResume(2600);
    },
    [scheduleResume]
  );

  // Continuous auto-scrolling loop across both PC and mobile
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const getSetWidth = () => {
      const cards = el.querySelectorAll<HTMLElement>('.fd-cfc');
      if (cards.length <= BASE_LEN) return 0;
      return cards[BASE_LEN].offsetLeft - cards[0].offsetLeft;
    };

    // Start centered on the middle copy so wrapping never hits an edge
    const initPosition = () => {
      const cards = el.querySelectorAll<HTMLElement>('.fd-cfc');
      const startCard = cards[BASE_LEN];
      if (startCard) {
        el.scrollLeft = startCard.offsetLeft - (el.clientWidth - startCard.clientWidth) / 2;
      }
      updateCoverflowTransforms();
    };

    initPosition();

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      const setWidth = getSetWidth();
      if (setWidth > 0) {
        if (!pausedRef.current && !dragState.current.active) {
          // Smooth constant glide (~52px/sec on desktop, ~42px/sec on mobile)
          const speed = el.clientWidth < 640 ? 0.044 : 0.058;
          el.scrollLeft += speed * dt;
        }

        // Seamless infinite wrap around the middle set
        if (el.scrollLeft >= setWidth * 2) {
          el.scrollLeft -= setWidth;
        } else if (el.scrollLeft <= setWidth * 0.35) {
          el.scrollLeft += setWidth;
        }
      }

      updateCoverflowTransforms();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('resize', updateCoverflowTransforms, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateCoverflowTransforms);
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, [updateCoverflowTransforms]);

  const currentItem = PORTFOLIO_ITEMS[activeIdx] || PORTFOLIO_ITEMS[0];

  return (
    <>
      {/* SECTION 3: SHIPPED WORK 3D COVERFLOW (AUTO-MOVING ON PC & MOBILE) */}
      <section
        id="work"
        ref={workRef as React.RefObject<HTMLElement>}
        className={`fd-work-sec fd-rv ${workShown ? 'fd-on' : ''}`}
      >
        <div className="fd-wrap">
          <div className="fd-sec-head">
            <div>
              <div className="fd-kicker">CUSTOM DEVELOPMENT</div>
              <h2 className="fd-h2">
                LIVE, SELLING, <span className="fd-green-ink">SCALING</span>
              </h2>
            </div>
            <p style={{ maxWidth: 380, margin: 0, color: 'var(--ink-2)', fontSize: 16 }}>
              Every website, storefront, mobile app, and AI SaaS shipped from our studio—auto-gliding live, or drag &amp; tap to inspect.
            </p>
          </div>
        </div>

        <div
          className="fd-cfw"
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            if (!dragState.current.active) pausedRef.current = false;
          }}
          onTouchStart={() => {
            pausedRef.current = true;
            if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
          }}
          onTouchEnd={() => {
            scheduleResume(2400);
          }}
        >
          <button
            type="button"
            className="fd-cfa prev"
            onClick={() => scrollToBaseIndex(activeIdx - 1)}
            aria-label="Previous project"
          >
            ←
          </button>
          <button
            type="button"
            className="fd-cfa next"
            onClick={() => scrollToBaseIndex(activeIdx + 1)}
            aria-label="Next project"
          >
            →
          </button>

          <div
            ref={trackRef}
            className="fd-cfr"
            onPointerDown={(e) => {
              const el = trackRef.current;
              if (!el) return;
              pausedRef.current = true;
              dragState.current = {
                active: true,
                startX: e.clientX,
                scrollLeft: el.scrollLeft,
                moved: false,
              };
            }}
            onPointerMove={(e) => {
              const el = trackRef.current;
              if (!el || !dragState.current.active) return;
              const dx = e.clientX - dragState.current.startX;
              if (Math.abs(dx) > 5) dragState.current.moved = true;
              el.scrollLeft = dragState.current.scrollLeft - dx;
              updateCoverflowTransforms();
            }}
            onPointerUp={() => {
              dragState.current.active = false;
              scheduleResume(2200);
            }}
            onPointerCancel={() => {
              dragState.current.active = false;
              scheduleResume(2200);
            }}
          >
            {LOOP_ITEMS.map((item, idx) => {
              const baseIdx = idx % BASE_LEN;
              return (
                <article
                  key={`${item.id}-loop-${idx}`}
                  className={`fd-cfc ${baseIdx === activeIdx ? 'is-active' : ''}`}
                  onClick={() => {
                    if (dragState.current.moved) return;
                    onOpenPortfolio(item);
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

                  <div className="fd-cfc-shot">
                    <PortfolioMockup item={item} />
                  </div>

                  <div className="fd-cfc-foot">
                    <div>
                      <div style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.2 }}>{item.name}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 2 }}>{item.category}</div>
                    </div>
                    <span
                      style={{
                        background: 'var(--soft-2)',
                        padding: '5px 11px',
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 700,
                        border: '1px solid var(--line)',
                        flexShrink: 0,
                      }}
                    >
                      {item.tag}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Coverflow Pagination & Active Caption */}
        <div
          className="fd-wrap"
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center' }}
        >
          <div className="fd-dots">
            {PORTFOLIO_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`fd-dot ${idx === activeIdx ? 'is-active' : ''}`}
                onClick={() => scrollToBaseIndex(idx)}
                aria-label={`Select ${item.name}`}
              />
            ))}
          </div>

          <div style={{ fontSize: 15.5, color: 'var(--ink-2)', fontWeight: 500, maxWidth: 640 }}>
            {currentItem.caption}{' '}
            {currentItem.liveUrl ? (
              <a
                href={currentItem.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${currentItem.name} live site`}
                style={{
                  fontWeight: 700,
                  color: 'var(--green-ink)',
                  textDecoration: 'underline',
                  textUnderlineOffset: 4,
                }}
              >
                {currentItem.ctaLabel}
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenPortfolio(currentItem)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  fontWeight: 700,
                  color: 'var(--green-ink)',
                  textDecoration: 'underline',
                  textUnderlineOffset: 4,
                }}
              >
                {currentItem.ctaLabel}
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onExploreAllWorks}
            className="fd-btn fd-btn-white"
            style={{ minHeight: 54, padding: '0 26px', fontSize: 15.5, marginTop: 6 }}
          >
            Explore all works →
          </button>
        </div>
      </section>

      {/* SECTION 4: VIDEO WALKTHROUGH */}
      <section
        id="walkthrough"
        ref={watchRef as React.RefObject<HTMLElement>}
        className={`fd-watch-sec fd-rv ${watchShown ? 'fd-on' : ''}`}
      >
        <div className="fd-wrap" style={{ textAlign: 'center' }}>
          <div className="fd-kicker" style={{ justifyContent: 'center' }}>
            WATCH FIRST
          </div>
          <h2 className="fd-h2">
            SEE HOW WE <span className="fd-green-ink">WORK</span>
          </h2>

          <div className="fd-video-frame">
            <SparkleIcon size={56} fill="#FFFFFF" stroke="#0B1930" className="fd-watch-sparkle fd-twinkle" />

            <div className="fd-video-inner">
              <div className="fd-walkthrough-stage">
                <div className="fd-walkthrough-top">
                  <span className="fd-walkthrough-badge">
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: playingDemo ? '#58BFFF' : '#FFFFFF',
                        flexShrink: 0,
                      }}
                    />
                    Vision Forge Labs · Studio Walkthrough (02:14)
                  </span>
                  <span style={{ fontSize: 12, color: '#B4D6FA', fontWeight: 600 }}>
                    {playingDemo ? 'PLAYING REEL' : 'CLICK TO PLAY'}
                  </span>
                </div>

                {/* Center Animated Storyboard */}
                <div className="fd-walkthrough-chapters">
                  {[
                    { step: '01 · WEEK 1', label: 'Strategy & High-Craft Figma', active: demoProgress < 35 },
                    { step: '02 · WEEK 2-4', label: 'Full-Stack & AI Sprint Builds', active: demoProgress >= 35 && demoProgress < 70 },
                    { step: '03 · LAUNCH', label: 'QA, AEO & Scale Analytics', active: demoProgress >= 70 },
                  ].map((ch) => (
                    <div
                      key={ch.step}
                      style={{
                        padding: 16,
                        borderRadius: 16,
                        border: `1.5px solid ${ch.active ? '#58BFFF' : 'rgba(255,255,255,0.18)'}`,
                        background: ch.active ? 'rgba(88, 191, 255, 0.16)' : 'rgba(255,255,255,0.05)',
                        transition: 'all 0.35s ease',
                      }}
                    >
                      <div style={{ fontSize: 11, fontWeight: 700, color: '#7CD0FF', letterSpacing: '0.08em' }}>
                        {ch.step}
                      </div>
                      <div style={{ fontSize: 16, fontWeight: 700, marginTop: 6 }}>{ch.label}</div>
                    </div>
                  ))}
                </div>

                {/* Bottom Player Bar */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => setPlayingDemo((p) => !p)}
                    className="fd-btn fd-btn-green"
                    style={{ minHeight: 44, padding: '0 20px', fontSize: 14 }}
                  >
                    {playingDemo ? '❚❚ Pause Walkthrough' : '▶ Watch Walkthrough'}
                  </button>
                  <div
                    style={{
                      flex: '1 1 160px',
                      height: 6,
                      borderRadius: 999,
                      background: 'rgba(255,255,255,0.18)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${demoProgress}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, #7CD0FF, #4AB6F7)',
                        transition: 'width 0.18s linear',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
