import React, { useEffect, useRef, useState } from 'react';
import { WhatsAppIcon } from './Icons';

export function PageLoader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setDone(true), 2100);
    return () => window.clearTimeout(t);
  }, []);

  if (done) return null;

  return (
    <div className="fd-loader" aria-hidden="true">
      <div className="fd-loader-word">
        <img
          src="/images/vision-forge-logo.png"
          alt="Vision Forge Labs"
          style={{ width: 'min(340px, 74vw)', height: 'auto', objectFit: 'contain' }}
        />
      </div>
      <div className="fd-loader-track">
        <div className="fd-loader-fill" />
      </div>
    </div>
  );
}

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: -100, y: -100, tx: -100, ty: -100 });
  const idleTimer = useRef<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [idle, setIdle] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [down, setDown] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (pointer: coarse)');
    if (mq.matches) return;

    let rafId = 0;

    const tick = () => {
      const p = posRef.current;
      p.x += (p.tx - p.x) * 0.22;
      p.y += (p.ty - p.y) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      posRef.current.tx = e.clientX;
      posRef.current.ty = e.clientY;
      if (!visible) setVisible(true);
      setIdle(false);
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => setIdle(true), 1200);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], .fd-case-card, .fd-wwdc, .fd-badge, .fd-reel-card, .fd-letter');
      setHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [visible]);

  const cls = [
    'fd-cursor',
    visible ? 'is-visible' : '',
    idle ? 'is-idle' : '',
    hovering ? 'is-hover' : '',
    down ? 'is-down' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return <div ref={cursorRef} className={cls} aria-hidden="true" />;
}

export function FloatingWhatsApp({ onBookClick }: { onBookClick: () => void }) {
  return (
    <div className="fd-wa">
      <div className="fd-wa-ring" />
      <div className="fd-wa-ring r2" />
      <span className="fd-wa-tip">Chat with us on WhatsApp</span>
      <button
        type="button"
        onClick={onBookClick}
        className="fd-wa-btn"
        aria-label="Chat with Vision Forge Labs on WhatsApp"
      >
        <WhatsAppIcon size={28} color="#FFFFFF" />
      </button>
    </div>
  );
}
