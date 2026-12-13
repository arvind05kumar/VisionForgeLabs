import React, { useState } from 'react';
import { VIDEO_TESTIMONIALS } from '../data/agencyData';
import { useScrollReveal } from '../hooks/useReveal';

export function TestimonialsSection() {
  const { ref, shown } = useScrollReveal();
  const [unmutedId, setUnmutedId] = useState<string | null>(null);

  const playSoftChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.26);
    } catch {
      // Ignore audio context restrictions
    }
  };

  const toggleSound = (id: string) => {
    if (unmutedId === id) {
      setUnmutedId(null);
    } else {
      playSoftChime();
      setUnmutedId(id);
    }
  };

  return (
    <section
      id="video-testimonials"
      ref={ref as React.RefObject<HTMLElement>}
      className={`fd-testimonials-sec fd-rv ${shown ? 'fd-on' : ''}`}
    >
      <div className="fd-wrap">
        <div className="fd-sec-head">
          <div>
            <div className="fd-kicker">
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  background: 'var(--red)',
                  display: 'inline-block',
                }}
              />
              VIDEO TESTIMONIALS
            </div>
            <h2 className="fd-h2">
              DON&apos;T TAKE OUR WORD. <span className="fd-green-ink">TAKE THEIRS.</span>
            </h2>
          </div>

          <p style={{ maxWidth: 360, margin: 0, color: 'var(--ink-2)', fontSize: 15.5 }}>
            Founders we&apos;ve built for, on camera and unscripted. Tap any video for sound.
          </p>
        </div>

        <div className="fd-vg">
          {VIDEO_TESTIMONIALS.map((item) => {
            const isPlayingSound = unmutedId === item.id;
            return (
              <article key={item.id} className={`fd-polaroid ${item.tiltClass}`}>
                <div
                  className="fd-polaroid-media"
                  style={{ background: item.bgGradient, cursor: 'pointer' }}
                  onClick={() => toggleSound(item.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleSound(item.id);
                    }
                  }}
                >
                  {/* Animated Founder Portrait Stage */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 18,
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        width: 78,
                        height: 78,
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.12)',
                        border: `2px solid ${item.accent}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--display)',
                        fontSize: 30,
                        color: '#FFFFFF',
                        boxShadow: isPlayingSound ? `0 0 0 8px rgba(88, 191, 255, 0.35)` : 'none',
                        transition: 'box-shadow 0.3s ease',
                      }}
                    >
                      {item.initials}
                    </div>

                    <p
                      style={{
                        color: '#FFFFFF',
                        fontSize: 13.5,
                        lineHeight: 1.4,
                        fontWeight: 600,
                        marginTop: 16,
                        opacity: 0.94,
                      }}
                    >
                      {item.quote}
                    </p>
                  </div>

                  {/* Bottom gradient scrim */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(17,17,17,0.15) 0%, transparent 45%, rgba(17,17,17,0.72) 100%)',
                      pointerEvents: 'none',
                    }}
                  />

                  {/* Top Left Pill */}
                  <span
                    style={{
                      position: 'absolute',
                      top: 10,
                      left: 10,
                      background: '#FFFFFF',
                      color: '#111111',
                      borderRadius: 999,
                      padding: '4px 10px',
                      fontSize: 11,
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                    }}
                  >
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--red)' }} />
                    Real client
                  </span>

                  {/* Top Right Duration */}
                  <span
                    style={{
                      position: 'absolute',
                      top: 10,
                      right: 10,
                      background: 'rgba(17,17,17,0.78)',
                      color: '#FFFFFF',
                      borderRadius: 999,
                      padding: '4px 9px',
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                    {item.duration}
                  </span>

                  {/* Bottom Center Sound Toggle Pill */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSound(item.id);
                    }}
                    style={{
                      position: 'absolute',
                      left: '50%',
                      bottom: 12,
                      transform: 'translateX(-50%)',
                      whiteSpace: 'nowrap',
                      background: isPlayingSound ? 'var(--green)' : '#FFFFFF',
                      color: '#111111',
                      border: '1.5px solid #111111',
                      borderRadius: 999,
                      padding: '6px 13px',
                      fontSize: 12,
                      fontWeight: 700,
                      boxShadow: '0 8px 18px rgba(17,17,17,0.24)',
                    }}
                  >
                    {isPlayingSound ? '🔊 Sound on' : '🔇 Tap for sound'}
                  </button>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: 8,
                    padding: '14px 6px 2px',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.2 }}>{item.name}</div>
                    <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 2 }}>{item.company}</div>
                  </div>
                  <div style={{ color: '#0160FB', fontSize: 13, letterSpacing: 1, flexShrink: 0 }} aria-label="5 stars">
                    ★★★★★
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
