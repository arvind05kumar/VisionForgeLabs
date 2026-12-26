import React from 'react';
import { CONTACT_INFO } from '../data/agencyData';
import { SparkleIcon } from './Icons';
import { Navbar } from './Navbar';

export type LegalKind = 'privacy' | 'terms' | 'ip';

interface LegalPageProps {
  kind: LegalKind;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateWorks: () => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
  onBookClick: () => void;
}

const LEGAL_CONTENT: Record<
  LegalKind,
  {
    kicker: string;
    title: string;
    highlight: string;
    subtitle: string;
    updated: string;
    sections: { heading: string; body: string }[];
  }
> = {
  privacy: {
    kicker: 'LEGAL · PRIVACY POLICY',
    title: 'PRIVACY',
    highlight: 'POLICY.',
    subtitle: 'How Vision Forge Labs collects, safeguards, and handles founder enquiries and contact details.',
    updated: 'Last updated: December 26, 2026',
    sections: [
      {
        heading: '1. Information We Collect',
        body: `When you submit an enquiry or schedule a discovery call with Vision Forge Labs, we collect only the details you voluntarily share—such as your name, work email, phone/WhatsApp number, company name, and project brief.`,
      },
      {
        heading: '2. How We Use Your Details',
        body: `Your information is used solely to respond to your project request, prepare technical scope proposals, coordinate discovery calls, and communicate regarding active sprints. We never sell, rent, or trade your data to third parties.`,
      },
      {
        heading: '3. Confidentiality & Security',
        body: `All pitch decks, product concepts, repositories, and business requirements shared with Arvind Kumar, Pranay Kumar, and our team are treated as strictly confidential. Access is restricted to builders assigned to your discovery or project.`,
      },
      {
        heading: '4. Contact & Data Requests',
        body: `You may request access to, correction of, or deletion of your enquiry details at any time by emailing ${CONTACT_INFO.email} or contacting our Sector 17, Chandigarh office.`,
      },
    ],
  },
  terms: {
    kicker: 'LEGAL · TERMS & CONDITIONS',
    title: 'TERMS &',
    highlight: 'CONDITIONS.',
    subtitle: 'Clear guidelines covering project scopes, sprint engagements, and use of Vision Forge Labs services.',
    updated: 'Last updated: December 26, 2026',
    sections: [
      {
        heading: '1. Scope & Sprint Engagements',
        body: `Every project with Vision Forge Labs begins with a written sprint blueprint outlining deliverables, timelines, milestones, and transparent pricing prior to engineering kickoff.`,
      },
      {
        heading: '2. Client Responsibilities & Feedback',
        body: `Timely feedback during weekly Friday staging demos, brand asset delivery, and access to required third-party accounts (domains, cloud hosting, app store developer accounts) helps keep launches on schedule.`,
      },
      {
        heading: '3. Payments & Milestones',
        body: `Milestone invoices and sprint retainers follow the schedule agreed in your Statement of Work (SOW). Deliverables created during an active sprint remain ready for handoff upon milestone settlement.`,
      },
      {
        heading: '4. Website & Content Usage',
        body: `All case showcases, copy, visuals, and interactive components published on visionforgelabs.in remain the property of Vision Forge Labs unless explicitly licensed or transferred under a client agreement.`,
      },
    ],
  },
  ip: {
    kicker: 'LEGAL · INTELLECTUAL PROPERTY',
    title: 'IP PROTECTION &',
    highlight: 'OWNERSHIP.',
    subtitle: '100% source code, design system, and intellectual property ownership from day one.',
    updated: 'Last updated: December 26, 2026',
    sections: [
      {
        heading: '1. 100% Client IP Ownership',
        body: `Upon milestone completion, you own 100% of the custom source code, Figma design files, brand assets, database schemas, and trained AI/RAG workflows created specifically for your startup—with zero vendor lock-in.`,
      },
      {
        heading: '2. Your Repositories & Cloud Accounts',
        body: `We develop directly inside your GitHub organization, Vercel/AWS/cloud accounts, and Google/Apple Store accounts whenever preferred so your infrastructure stays under your full control.`,
      },
      {
        heading: '3. NDA & Stealth Protection',
        body: `Building in stealth? We sign mutual NDAs before reviewing sensitive architectures, pitch decks, or proprietary datasets, and never showcase stealth projects without written founder approval.`,
      },
      {
        heading: '4. Open-Source & Third-Party Transparency',
        body: `We rely on clean, permissive open-source dependencies (such as MIT/Apache 2.0 packages) and document all third-party APIs or licenses clearly before production launch.`,
      },
    ],
  },
};

export function LegalPage({
  kind,
  onNavigateHome,
  onNavigateWorks,
  onNavigateAbout,
  onNavigateContact,
  onBookClick,
}: LegalPageProps) {
  const doc = LEGAL_CONTENT[kind];

  return (
    <div className="fd-subpage">
      <Navbar
        currentRoute="home"
        onNavigateHome={onNavigateHome}
        onNavigateWorks={onNavigateWorks}
        onNavigateAbout={onNavigateAbout}
        onNavigateContact={onNavigateContact}
        onBookClick={onBookClick}
      />

      <section className="fd-subpage-hero">
        <div className="fd-wrap" style={{ maxWidth: 940 }}>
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
              <span>{doc.updated}</span>
            </div>
          </div>

          <div style={{ marginTop: 28 }}>
            <div className="fd-kicker">{doc.kicker}</div>
            <h1 className="fd-hero-h1" style={{ marginTop: 10 }}>
              {doc.title} <span className="fd-green-ink">{doc.highlight}</span>
            </h1>
            <p
              style={{
                maxWidth: 640,
                fontSize: 'clamp(16px, 2vw, 19px)',
                color: 'var(--ink-2)',
                margin: '16px 0 0',
                lineHeight: 1.55,
              }}
            >
              {doc.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section style={{ padding: '8px 0 90px' }}>
        <div className="fd-wrap" style={{ maxWidth: 940 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {doc.sections.map((sec) => (
              <article
                key={sec.heading}
                style={{
                  background: '#FFFFFF',
                  border: '1.5px solid var(--ink)',
                  borderRadius: 24,
                  padding: '24px 26px',
                  boxShadow: '0 14px 32px rgba(1, 96, 251, 0.06)',
                }}
              >
                <h2 style={{ fontSize: 20, fontWeight: 800, margin: '0 0 10px', color: 'var(--ink)' }}>
                  {sec.heading}
                </h2>
                <p style={{ fontSize: 15.5, color: 'var(--ink-2)', lineHeight: 1.65, margin: 0 }}>
                  {sec.body}
                </p>
              </article>
            ))}
          </div>

          <div className="fd-subpage-cta-banner" style={{ marginTop: 36 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', color: '#7CD0FF' }}>
                QUESTIONS OR NDA REQUEST?
              </div>
              <h2 className="fd-display" style={{ fontSize: 'clamp(22px, 3vw, 34px)', color: '#FFFFFF', marginTop: 8 }}>
                REACH OUT DIRECTLY
              </h2>
              <p style={{ color: '#C5DDF7', margin: '8px 0 0', fontSize: 15 }}>
                Email {CONTACT_INFO.email} or start an enquiry from our Contact page.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button
                type="button"
                onClick={onNavigateContact}
                className="fd-btn fd-btn-green"
                style={{ minHeight: 50, padding: '0 22px', fontSize: 15 }}
              >
                Go to Contact Page →
              </button>
              <button
                type="button"
                onClick={onBookClick}
                className="fd-btn fd-btn-white"
                style={{ minHeight: 50, padding: '0 20px', fontSize: 15 }}
              >
                Book discovery call
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
