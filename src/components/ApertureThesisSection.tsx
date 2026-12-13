import React, { useEffect, useRef, useState } from 'react';

interface ThesisWord {
  text: string;
  accent?: boolean;
}

const THESIS_WORDS: ThesisWord[] = [
  { text: 'Most' },
  { text: 'agencies' },
  { text: 'assemble' },
  { text: 'recycled' },
  { text: 'templates' },
  { text: 'and' },
  { text: 'call' },
  { text: 'it' },
  { text: 'a' },
  { text: 'launch.' },
  { text: 'At' },
  { text: 'Vision', accent: true },
  { text: 'Forge', accent: true },
  { text: 'Labs', accent: true },
  { text: 'we' },
  { text: 'treat' },
  { text: 'software' },
  { text: 'and' },
  { text: 'brand' },
  { text: 'storytelling' },
  { text: 'as' },
  { text: 'precision', accent: true },
  { text: 'craft—where', accent: true },
  { text: 'custom', accent: true },
  { text: 'code,', accent: true },
  { text: 'kinetic', accent: true },
  { text: 'interfaces,' },
  { text: 'studio' },
  { text: 'production,' },
  { text: 'and' },
  { text: 'growth' },
  { text: 'strategy' },
  { text: 'ignite', accent: true },
  { text: 'together', accent: true },
  { text: 'into' },
  { text: 'unfair' },
  { text: 'market' },
  { text: 'advantage.' },
];

export function ApertureThesisSection() {
  const apertureWrapRef = useRef<HTMLDivElement | null>(null);
  const thesisSectionRef = useRef<HTMLDivElement | null>(null);

  const [apertureProgress, setApertureProgress] = useState(0);
  const [thesisProgress, setThesisProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      const vh = window.innerHeight || 900;

      // 1. Expanding Circle Aperture Progress
      const apEl = apertureWrapRef.current;
      if (apEl) {
        const rect = apEl.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - vh);
        // Start expanding slightly before top hits 0 so circle opens smoothly right after marquee
        const startOffset = vh * 0.45;
        const raw = (startOffset - rect.top) / (scrollable + startOffset * 0.65);
        setApertureProgress(Math.max(0, Math.min(1, raw)));
      }

      // 2. Word-by-word Thesis Illumination Progress
      const thEl = thesisSectionRef.current;
      if (thEl) {
        const rect = thEl.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - vh);
        const startOffset = vh * 0.55;
        const raw = (startOffset - rect.top) / (scrollable + startOffset * 0.45);
        setThesisProgress(Math.max(0, Math.min(1, raw)));
      }
    };

    const onScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Radius expands from 4% -> 88% so it opens into a clean full-bleed white/ice canvas
  const easedAp = 1 - Math.pow(1 - apertureProgress, 2.2);
  const circleRadius = 4 + easedAp * 84;
  const textScale = 0.88 + easedAp * 0.12;
  const textOpacity = Math.min(1, Math.max(0, (apertureProgress - 0.12) * 2.2));

  // Lit word count across the 38 words of the thesis
  const litWordFloat = thesisProgress * (THESIS_WORDS.length + 2);

  return (
    <section className="fd-aperture-flow" aria-label="Studio Craft and Thesis">
      {/* PART 1: Expanding Circle Aperture + Crafted Under Pressure */}
      <div ref={apertureWrapRef} className="fd-aperture-track">
        <div className="fd-aperture-sticky">
          {/* Outer Sky-Blue Backdrop behind the expanding circle */}
          <div className="fd-aperture-outer" aria-hidden="true">
            <div className="fd-aperture-grid" />
          </div>

          {/* Subtle Ring Outline tracking the circle edge */}
          <div
            className="fd-aperture-ring"
            style={{
              width: `${circleRadius * 2}vmax`,
              height: `${circleRadius * 2}vmax`,
              opacity: apertureProgress > 0.02 && apertureProgress < 0.85 ? 0.55 : 0,
            }}
            aria-hidden="true"
          />

          {/* Expanding White Circle Mask */}
          <div
            className="fd-aperture-circle"
            style={{
              clipPath: `circle(${circleRadius}% at 50% 50%)`,
            }}
          >
            <div
              className="fd-aperture-inner"
              style={{
                transform: `scale(${textScale})`,
                opacity: textOpacity,
              }}
            >
              <div className="fd-aperture-eyebrow">
                <span className="fd-aperture-dot" />
                <span>APERTURE OPEN &nbsp;·&nbsp; ENTERING THE FORGE</span>
              </div>

              <h2 className="fd-aperture-headline">Crafted Under Pressure.</h2>
            </div>
          </div>
        </div>
      </div>

      {/* PART 2: Studio Thesis — Word-by-Word Scroll Illumination */}
      <div ref={thesisSectionRef} className="fd-thesis-track">
        <div className="fd-thesis-sticky">
          <div className="fd-wrap" style={{ maxWidth: 1080 }}>
            <div className="fd-thesis-eyebrow">
              <span className="fd-thesis-square" />
              <span>02 &nbsp;·&nbsp; THE STUDIO THESIS</span>
            </div>

            <p className="fd-thesis-copy">
              {THESIS_WORDS.map((word, idx) => {
                const isLit = idx <= litWordFloat;
                return (
                  <React.Fragment key={`${word.text}-${idx}`}>
                    <span
                      className={`fd-thesis-word ${isLit ? 'is-lit' : ''} ${
                        word.accent ? 'is-accent' : ''
                      }`}
                    >
                      {word.text}
                    </span>
                    {idx < THESIS_WORDS.length - 1 ? ' ' : ''}
                  </React.Fragment>
                );
              })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
