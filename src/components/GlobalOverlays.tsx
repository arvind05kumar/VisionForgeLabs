import React, { useEffect, useState } from 'react';
import { CONTACT_INFO } from '../data/agencyData';
import { WhatsAppIcon } from './Icons';

export function PageLoader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setDone(true), 1050);
    return () => window.clearTimeout(t);
  }, []);

  if (done) return null;

  return (
    <div className="fd-loader" aria-hidden="true">
      <div className="fd-loader-word">
        <img
          src="/images/vision-forge-logo.png"
          alt="Vision Forge Labs"
          width={593}
          height={201}
          style={{ width: 'min(340px, 74vw)', height: 'auto', objectFit: 'contain' }}
        />
      </div>
      <div className="fd-loader-track">
        <div className="fd-loader-fill" />
      </div>
    </div>
  );
}

export function FloatingWhatsApp() {
  return (
    <div className="fd-wa">
      <div className="fd-wa-ring" />
      <div className="fd-wa-ring r2" />
      <span className="fd-wa-tip">Chat with us on WhatsApp</span>
      <a
        href={CONTACT_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fd-wa-btn"
        aria-label="Chat with Vision Forge Labs on WhatsApp"
      >
        <WhatsAppIcon size={28} color="#FFFFFF" />
      </a>
    </div>
  );
}
