import React, { useEffect, useRef } from 'react';
import { CASE_STUDIES, CaseStudyItem } from '../data/agencyData';
import { useCountUp, useScrollReveal } from '../hooks/useReveal';
import { TopDownCarSvg } from './Icons';
import { CaseStudyArtwork } from './VisualArt';

interface CaseStudiesRoadProps {
  onSelectCase: (cs: CaseStudyItem) => void;
  onMoreCases: () => void;
}

const ROAD_PATH_D =
  'M100,0 L100,165 C100,270 172,240 172,330 C172,420 28,430 28,530 C28,630 172,640 172,740 C172,840 100,850 100,990';

export function CaseStudiesRoad({ onSelectCase, onMoreCases }: CaseStudiesRoadProps) {
  const { ref, shown } = useScrollReveal();
  const crores = useCountUp(3, shown, 1200);

  const roadContainerRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const carRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateCar = () => {
      const roadEl = roadContainerRef.current;
      const pathEl = pathRef.current;
      const carEl = carRef.current;
      if (!roadEl || !pathEl || !carEl) return;

      const rect = roadEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const startY = vh * 0.72;
      const totalTravel = rect.height + vh * 0.35;
      const raw = (startY - rect.top) / totalTravel;
      const progress = Math.max(0, Math.min(1, raw));

      const totalLen = pathEl.getTotalLength();
      const len = progress * totalLen;
      const pt = pathEl.getPointAtLength(len);
      const ptAhead = pathEl.getPointAtLength(Math.min(totalLen, len + 4));
      const ptBehind = pathEl.getPointAtLength(Math.max(0, len - 4));

      const dx = ptAhead.x - ptBehind.x;
      const dy = ptAhead.y - ptBehind.y;
      // Car SVG faces UP (0 deg = -Y); convert path tangent to CSS rotation
      const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

      const svgRect = pathEl.ownerSVGElement?.getBoundingClientRect();
      const scaleX = svgRect ? svgRect.width / 200 : 1;
      const scaleY = svgRect ? svgRect.height / 990 : 1;

      const xPx = pt.x * scaleX;
      const yPx = pt.y * scaleY;
      const mobileScale = window.innerWidth <= 900 ? ' scale(0.74)' : '';

      carEl.style.transform = `translate3d(${xPx}px, ${yPx}px, 0) rotate(${angleDeg}deg)${mobileScale}`;
    };

    const onScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateCar);
    };

    updateCar();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      id="cases"
      ref={ref as React.RefObject<HTMLElement>}
      className={`fd-cases-sec fd-rv ${shown ? 'fd-on' : ''}`}
    >
      <div className="fd-wrap">
        {/* Top Header */}
        <div className="fd-sec-head">
          <div>
            <div className="fd-kicker">CASE STUDIES</div>
            <h2 className="fd-h2">
              <span className="fd-green-ink">3 FOUNDERS.</span> 3 WINS. ONE ROAD.
            </h2>
          </div>

          <div style={{ textAlign: 'left', maxWidth: 290 }}>
            <div
              className="fd-num"
              style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 54, lineHeight: 0.96, letterSpacing: '-0.02em', color: 'var(--ink)' }}
            >
              ₹{crores}Cr<span className="fd-green-ink">+</span>
            </div>
            <div style={{ fontSize: 15, color: 'var(--ink-3)', marginTop: 6 }}>
              raised or realised by clients on products we built
            </div>
          </div>
        </div>

        {/* Winding Road Grid */}
        <div ref={roadContainerRef} className="fd-road">
          {/* Center SVG Road Column */}
          <div className="fd-road-center">
            <svg
              className="fd-rsvg"
              viewBox="0 0 200 990"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              {/* Outer Curb */}
              <path
                d={ROAD_PATH_D}
                stroke="#CFE3FA"
                strokeWidth="56"
                strokeLinecap="round"
              />
              {/* Asphalt */}
              <path
                ref={pathRef}
                d={ROAD_PATH_D}
                stroke="#0B1930"
                strokeWidth="48"
                strokeLinecap="round"
              />
              {/* Center Dashed Line */}
              <path
                d={ROAD_PATH_D}
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeDasharray="14 13"
                strokeLinecap="round"
              />
            </svg>

            {/* Milestone Stops 1, 2, 3 */}
            <div className="fd-st fd-pulse" style={{ top: '17%' }}>
              1
            </div>
            <div className="fd-st fd-pulse" style={{ top: '50%' }}>
              2
            </div>
            <div className="fd-st fd-pulse" style={{ top: '83%' }}>
              3
            </div>

            {/* Scroll-driven Car */}
            <div ref={carRef} className="fd-car" aria-hidden="true">
              <div className="fd-beam" />
              <TopDownCarSvg />
            </div>
          </div>

          {/* Row 1: Card Left, Quote Right */}
          <div className="fd-case-slot" style={{ gridColumn: 1, gridRow: 1 }}>
            <CaseCard item={CASE_STUDIES[0]} tilt="tilt-left" onClick={() => onSelectCase(CASE_STUDIES[0])} />
          </div>
          <div className="fd-road-quote" style={{ gridColumn: 3, gridRow: 1, justifySelf: 'start' }}>
            {CASE_STUDIES[0].quote}
          </div>

          {/* Row 2: Quote Left, Card Right */}
          <div className="fd-road-quote" style={{ gridColumn: 1, gridRow: 2, justifySelf: 'end', textAlign: 'right' }}>
            {CASE_STUDIES[1].quote}
          </div>
          <div className="fd-case-slot" style={{ gridColumn: 3, gridRow: 2 }}>
            <CaseCard item={CASE_STUDIES[1]} tilt="tilt-right" onClick={() => onSelectCase(CASE_STUDIES[1])} />
          </div>

          {/* Row 3: Card Left, Quote Right */}
          <div className="fd-case-slot" style={{ gridColumn: 1, gridRow: 3 }}>
            <CaseCard item={CASE_STUDIES[2]} tilt="tilt-left" onClick={() => onSelectCase(CASE_STUDIES[2])} />
          </div>
          <div className="fd-road-quote" style={{ gridColumn: 3, gridRow: 3, justifySelf: 'start' }}>
            {CASE_STUDIES[2].quote}
          </div>
        </div>

        {/* Bottom CTA */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 56 }}>
          <button
            type="button"
            onClick={onMoreCases}
            className="fd-btn fd-btn-white"
            style={{ minHeight: 56, padding: '0 28px', fontSize: 16 }}
          >
            More case studies →
          </button>
        </div>
      </div>
    </section>
  );
}

function CaseCard({
  item,
  tilt,
  onClick,
}: {
  item: CaseStudyItem;
  tilt: 'tilt-left' | 'tilt-right';
  onClick: () => void;
}) {
  return (
    <article
      className={`fd-case-card fd-zoom ${tilt}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <div className="fd-case-thumb">
        <CaseStudyArtwork item={item} />
      </div>

      <div style={{ padding: '18px 10px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.1em', color: 'var(--ink-3)' }}>
            {item.caseCode}
          </span>
          <span
            style={{
              background: item.badgeBg,
              border: '1px solid var(--line)',
              borderRadius: 999,
              padding: '4px 12px',
              fontSize: 12.5,
              fontWeight: 700,
              color: 'var(--ink)',
            }}
          >
            {item.sector}
          </span>
        </div>

        <div
          className="fd-num"
          style={{
            fontFamily: 'var(--display)',
            fontWeight: 800,
            fontSize: 'clamp(40px, 4vw, 56px)',
            lineHeight: 0.98,
            letterSpacing: '-0.02em',
            marginTop: 14,
            color: 'var(--ink)',
          }}
        >
          {item.metric}
        </div>
        <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--green-ink)', marginTop: 4 }}>
          {item.metricLabel}
        </div>

        <h3 style={{ fontSize: 22, fontWeight: 700, margin: '12px 0 6px' }}>{item.title}</h3>
        <p style={{ fontSize: 15, color: 'var(--ink-2)', margin: '0 0 12px', lineHeight: 1.5 }}>
          {item.subtitle}
        </p>
        <p className="fd-case-mobile-quote fd-serif">{item.quote}</p>

        <span style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--ink)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          Read the story →
        </span>
      </div>
    </article>
  );
}
