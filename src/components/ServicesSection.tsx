import React from 'react';
import { SERVICES_DATA, ServiceItem } from '../data/agencyData';
import { useScrollReveal } from '../hooks/useReveal';
import { ServiceStrokeIcon } from './Icons';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { ref, shown } = useScrollReveal();

  return (
    <section
      id="what-we-do"
      ref={ref as React.RefObject<HTMLElement>}
      className={`fd-services-sec fd-rv ${shown ? 'fd-on' : ''}`}
    >
      <div className="fd-wrap">
        <div className="fd-sec-head">
          <div>
            <div className="fd-kicker">WHAT WE DO</div>
            <h2 className="fd-h2">
              EVERYTHING YOU NEED TO{' '}
              <span className="fd-green-ink">LAUNCH &amp; GROW.</span>
            </h2>
          </div>

          <p style={{ maxWidth: 400, margin: 0, color: 'var(--ink-2)', fontSize: 16 }}>
            From zero-to-one engineering to AI automation and organic visibility—one senior team owns the outcome.
          </p>
        </div>

        <div className="fd-services-grid">
          {SERVICES_DATA.map((service) => (
            <article
              key={service.id}
              className="fd-wwdc"
              onClick={() => onSelectService(service)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectService(service);
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="fd-wwdc-icon" style={{ background: service.iconBg }}>
                  <ServiceStrokeIcon type={service.iconType} />
                </div>
                <span className="fd-wwdc-arrow" style={{ fontSize: 20, fontWeight: 700 }} aria-hidden="true">
                  →
                </span>
              </div>

              <div>
                <h3
                  style={{
                    fontFamily: 'var(--display)',
                    fontWeight: 700,
                    fontSize: 19,
                    lineHeight: 1.15,
                    letterSpacing: '-0.02em',
                    textTransform: 'uppercase',
                    margin: '0 0 8px',
                  }}
                >
                  {service.title}
                </h3>
                <p style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.48, margin: 0 }}>
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
