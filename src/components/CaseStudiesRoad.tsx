import React, { useEffect, useRef } from 'react';
import { PROCESS_STAGES, ProcessStage } from '../data/agencyData';
import { useCountUp, useScrollReveal } from '../hooks/useReveal';
import { TopDownCarSvg } from './Icons';

interface CaseStudiesRoadProps {
  onBookClick: () => void;
  onExploreWorks: () => void;
}

// 6-turn continuous winding S-curve across viewBox 0..200 x 0..1800
const ROAD_PATH_D =
  'M100,0 L100,115 ' +
  'C100,210 170,210 170,300 ' +
  'C170,390 30,410 30,520 ' +
  'C30,630 170,650 170,760 ' +
  'C170,870 30,890 30,1000 ' +
  'C30,1110 170,1130 170,1240 ' +
  'C170,1350 30,1380 30,1490 ' +
  'C30,1600 100,1630 100,1800';

const STOP_POSITIONS = ['8.5%', '25%', '41.5%', '58%', '74.5%', '91%'];

export function CaseStudiesRoad({ onBookClick, onExploreWorks }: CaseStudiesRoadProps) {
  const { ref, shown } = useScrollReveal();
  const stageCount = useCountUp(6, shown, 900);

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
      const ptAhead = pathEl.getPointAtLength(Math.min(totalLen, len + 5));
      const ptBehind = pathEl.getPointAtLength(Math.max(0, len - 5));

      const dx = ptAhead.x - ptBehind.x;
      const dy = ptAhead.y - ptBehind.y;
      const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

      const svgRect = pathEl.ownerSVGElement?.getBoundingClientRect();
      const scaleX = svgRect ? svgRect.width / 200 : 1;
      const scaleY = svgRect ? svgRect.height / 1800 : 1;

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
            <div className="fd-kicker">INSIDE THE FORGE · HOW WE WORK</div>
            <h2 className="fd-h2">
              <span className="fd-green-ink">SIX STAGES.</span> FROM SPARK TO{' '}
              <span className="fd-serif" style={{ textTransform: 'none', fontWeight: 400, fontSize: '1.08em' }}>
                market dominance.
              </span>
            </h2>
          </div>

          <div style={{ textAlign: 'left', maxWidth: 320 }}>
            <div
              className="fd-num"
              style={{
                fontFamily: 'var(--display)',
                fontWeight: 800,
                fontSize: 50,
                lineHeight: 0.96,
                letterSpacing: '-0.02em',
                color: 'var(--ink)',
              }}
            >
              0{stageCount} <span className="fd-green-ink">STAGES</span>
            </div>
            <div style={{ fontSize: 14.5, color: 'var(--ink-3)', marginTop: 6 }}>
              3–4 weeks for brand sites · 8–12 weeks for SaaS &amp; Commerce
            </div>
          </div>
        </div>

        {/* 6-Stage Winding Road Grid */}
        <div ref={roadContainerRef} className="fd-road">
          {/* Center SVG Road Column */}
          <div className="fd-road-center">
            <svg
              className="fd-rsvg"
              viewBox="0 0 200 1800"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path
                d={ROAD_PATH_D}
                stroke="#CFE3FA"
                strokeWidth="54"
                strokeLinecap="round"
              />
              <path
                ref={pathRef}
                d={ROAD_PATH_D}
                stroke="#0B1930"
                strokeWidth="44"
                strokeLinecap="round"
              />
              <path
                d={ROAD_PATH_D}
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeDasharray="14 14"
                strokeLinecap="round"
              />
            </svg>

            {/* 6 Milestone Stops */}
            {PROCESS_STAGES.map((stage, i) => (
              <div
                key={stage.stopNumber}
                className="fd-st fd-pulse"
                style={{ top: STOP_POSITIONS[i] }}
              >
                {stage.stopNumber}
              </div>
            ))}

            {/* Scroll-driven Car */}
            <div ref={carRef} className="fd-car" aria-hidden="true">
              <div className="fd-beam" />
              <TopDownCarSvg />
            </div>
          </div>

          {/* 6 Alternating Stage Tiles + Margin Quotes */}
          {PROCESS_STAGES.map((stage, idx) => {
            const isLeft = idx % 2 === 0;
            const row = idx + 1;
            return (
              <React.Fragment key={stage.stopNumber}>
                <div
                  className="fd-case-slot"
                  style={{ gridColumn: isLeft ? 1 : 3, gridRow: row }}
                >
                  <StageTile
                    stage={stage}
                    tilt={isLeft ? 'tilt-left' : 'tilt-right'}
                    onClick={onBookClick}
                  />
                </div>
                <div
                  className="fd-road-quote"
                  style={{
                    gridColumn: isLeft ? 3 : 1,
                    gridRow: row,
                    justifySelf: isLeft ? 'start' : 'end',
                    textAlign: isLeft ? 'left' : 'right',
                  }}
                >
                  {stage.quote}
                </div>
              </React.Fragment>
            );
          })}
        </div>

        {/* Bottom CTAs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14, marginTop: 52 }}>
          <button
            type="button"
            onClick={onBookClick}
            className="fd-btn fd-btn-green"
            style={{ minHeight: 54, padding: '0 26px', fontSize: 15.5 }}
          >
            Start at Stage 01 →
          </button>
          <button
            type="button"
            onClick={onExploreWorks}
            className="fd-btn fd-btn-white"
            style={{ minHeight: 54, padding: '0 26px', fontSize: 15.5 }}
          >
            See shipped works
          </button>
        </div>
      </div>
    </section>
  );
}

function StageTile({
  stage,
  tilt,
  onClick,
}: {
  stage: ProcessStage;
  tilt: 'tilt-left' | 'tilt-right';
  onClick: () => void;
}) {
  return (
    <article
      className={`fd-stage-card ${tilt}`}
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
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 11.5, fontWeight: 800, letterSpacing: '0.1em', color: 'var(--green-ink)' }}>
          {stage.stepLabel}
        </span>
        <span
          style={{
            background: stage.badgeBg,
            border: '1px solid var(--line-2)',
            borderRadius: 999,
            padding: '4px 10px',
            fontSize: 11.5,
            fontWeight: 700,
            color: 'var(--ink)',
          }}
        >
          {stage.deliverable}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginTop: 12 }}>
        <h3
          style={{
            fontFamily: 'var(--display)',
            fontWeight: 800,
            fontSize: 'clamp(22px, 2.3vw, 28px)',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            textTransform: 'uppercase',
            margin: 0,
          }}
        >
          {stage.title}
        </h3>
        <span
          style={{
            width: 30,
            height: 30,
            borderRadius: '50%',
            background: 'var(--soft)',
            border: '1px solid var(--line)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 13,
            fontWeight: 800,
            flexShrink: 0,
          }}
        >
          →
        </span>
      </div>

      <p style={{ fontSize: 14.5, color: 'var(--ink-2)', margin: '10px 0 0', lineHeight: 1.52 }}>
        {stage.description}
      </p>
      <p className="fd-case-mobile-quote fd-serif" style={{ marginTop: 10, marginBottom: 0 }}>
        {stage.quote}
      </p>
    </article>
  );
}
