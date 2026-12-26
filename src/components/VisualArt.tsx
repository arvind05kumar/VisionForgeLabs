import React from 'react';
import { CaseStudyItem, CulturePhoto, PortfolioItem, TeamMember } from '../data/agencyData';

export function PortfolioMockup({ item }: { item: PortfolioItem }) {
  if (item.image && item.showcaseFrame) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at 50% 25%, #231C10 0%, #0D0B07 100%)',
          padding: '10px 14px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 6,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '3px 10px',
            borderRadius: 999,
            border: '1px solid rgba(217, 182, 92, 0.35)',
            background: 'rgba(255, 255, 255, 0.03)',
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#F5EFE2',
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: '#D9B65C',
              color: '#111111',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 8,
              fontWeight: 800,
            }}
          >
            {item.name.charAt(0)}
          </span>
          <span>{item.name}</span>
          <span style={{ color: '#D9B65C' }}>· {item.category}</span>
        </div>

        <div
          style={{
            width: '94%',
            borderRadius: 10,
            overflow: 'hidden',
            border: '1px solid rgba(217, 182, 92, 0.25)',
            background: '#141210',
            boxShadow: '0 10px 24px rgba(0, 0, 0, 0.45)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              padding: '4px 8px',
              background: '#1B1814',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#4B453B' }} />
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#4B453B' }} />
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#4B453B' }} />
          </div>
          <img
            src={item.image}
            alt={`${item.name} — ${item.category}`}
            loading="lazy"
            style={{
              width: '100%',
              aspectRatio: '1024 / 480',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>

        <div style={{ fontSize: 9, color: '#C8BFA8', textAlign: 'center', lineHeight: 1.2 }}>
          Timeless wedding storytelling with <span style={{ color: '#D9B65C', fontWeight: 700 }}>cinematic warmth</span>.
        </div>
      </div>
    );
  }

  if (item.image) {
    return (
      <img
        src={item.image}
        alt={`${item.name} — ${item.category}`}
        loading="lazy"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      />
    );
  }

  const [bg, accent, dark] = item.palette;

  if (item.tag === 'App') {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: `radial-gradient(circle at 30% 20%, ${bg}, #FAFAF6)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 16,
            left: 16,
            background: '#FFFFFF',
            border: '1px solid #DCDCD5',
            borderRadius: 999,
            padding: '4px 10px',
            fontSize: 11,
            fontWeight: 700,
            color: dark,
          }}
        >
          {item.metrics}
        </div>
        {/* Phone Frame */}
        <div
          style={{
            width: 158,
            height: 268,
            borderRadius: 28,
            background: '#111111',
            padding: 8,
            boxShadow: '0 22px 40px rgba(17,17,17,0.22)',
            marginTop: 18,
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 21,
              background: '#FFFFFF',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              padding: 12,
              gap: 10,
            }}
          >
            <div style={{ width: 42, height: 5, borderRadius: 99, background: '#E2E2DB', margin: '0 auto' }} />
            <div
              style={{
                borderRadius: 14,
                background: bg,
                padding: 12,
                border: '1px solid rgba(17,17,17,0.08)',
              }}
            >
              <div style={{ fontSize: 10, fontWeight: 700, color: accent, textTransform: 'uppercase' }}>
                {item.name}
              </div>
              <div style={{ fontSize: 15, fontWeight: 800, color: '#111111', lineHeight: 1.15, marginTop: 4 }}>
                Fast, Seamless & Native
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <div style={{ height: 48, borderRadius: 10, background: '#F4F3EE', padding: 8 }}>
                <div style={{ width: 16, height: 16, borderRadius: 5, background: accent }} />
                <div style={{ width: '75%', height: 6, borderRadius: 4, background: '#DCDCD5', marginTop: 8 }} />
              </div>
              <div style={{ height: 48, borderRadius: 10, background: '#F4F3EE', padding: 8 }}>
                <div style={{ width: 16, height: 16, borderRadius: 5, background: dark }} />
                <div style={{ width: '65%', height: 6, borderRadius: 4, background: '#DCDCD5', marginTop: 8 }} />
              </div>
            </div>
            <div
              style={{
                marginTop: 'auto',
                height: 32,
                borderRadius: 999,
                background: accent,
                border: '1.5px solid #111111',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 11,
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              Continue →
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: `linear-gradient(155deg, ${bg} 0%, #FFFFFF 100%)`,
        padding: 18,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
      }}
    >
      {/* Top Mini Navbar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: 3, background: accent }} />
          <span style={{ fontSize: 11, fontWeight: 800, color: dark }}>{item.name}</span>
        </div>
        <div
          style={{
            background: '#FFFFFF',
            border: '1px solid #DCDCD5',
            borderRadius: 999,
            padding: '3px 9px',
            fontSize: 10,
            fontWeight: 700,
            color: '#111111',
          }}
        >
          {item.metrics}
        </div>
      </div>

      {/* Center Hero Mock */}
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: 16,
          border: '1.5px solid #111111',
          padding: 16,
          boxShadow: '0 14px 28px rgba(17,17,17,0.08)',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            fontSize: 9.5,
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            padding: '3px 8px',
            borderRadius: 999,
            background: bg,
            color: dark,
          }}
        >
          {item.category}
        </div>
        <div
          style={{
            fontFamily: 'var(--display)',
            fontSize: 24,
            lineHeight: 1.0,
            textTransform: 'uppercase',
            color: '#111111',
            marginTop: 10,
          }}
        >
          BUILT TO CONVERT & SCALE
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <div style={{ flex: 1, height: 54, borderRadius: 10, background: bg, padding: 10 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: dark }}>Growth</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: accent, marginTop: 2 }}>+240%</div>
          </div>
          <div style={{ flex: 1, height: 54, borderRadius: 10, background: '#0B1930', padding: 10 }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: '#B4D6FA' }}>Speed</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#58BFFF', marginTop: 2 }}>99 / 100</div>
          </div>
        </div>
      </div>

      {/* Bottom Mini Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ height: 10, flex: 1, borderRadius: 99, background: 'rgba(17,17,17,0.08)' }} />
        <div style={{ width: 62, height: 22, borderRadius: 999, background: accent, border: '1px solid #111111' }} />
      </div>
    </div>
  );
}

export function CaseStudyArtwork({ item }: { item: CaseStudyItem }) {
  const [tint, accent] = item.palette;
  return (
    <div
      className="fd-zoom-target"
      style={{
        width: '100%',
        height: '100%',
        background: `linear-gradient(135deg, ${tint} 0%, #FFFFFF 100%)`,
        padding: 18,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            background: '#111111',
            color: '#FFFFFF',
            fontSize: 11,
            fontWeight: 700,
            padding: '4px 10px',
            borderRadius: 999,
          }}
        >
          {item.timeline} Sprint
        </span>
        <span style={{ fontSize: 12, fontWeight: 700, color: accent }}>● Live in production</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12 }}>
        <div
          style={{
            flex: 1,
            background: '#FFFFFF',
            border: '1.5px solid #111111',
            borderRadius: 14,
            padding: 12,
            boxShadow: '0 10px 20px rgba(17,17,17,0.08)',
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: '#5B5B57' }}>{item.title}</div>
          <svg width="100%" height="56" viewBox="0 0 200 56" fill="none" style={{ marginTop: 6 }}>
            <path
              d="M4 46 C 34 42, 46 30, 74 32 C 102 34, 118 16, 146 18 C 166 19, 180 8, 196 4"
              stroke={accent}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="194" cy="5" r="4" fill="#111111" />
          </svg>
        </div>

        <div
          style={{
            width: 82,
            height: 92,
            borderRadius: 14,
            background: '#0B1930',
            color: '#FFFFFF',
            padding: 10,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ width: 22, height: 22, borderRadius: 7, background: accent }} />
          <div>
            <div style={{ fontSize: 10, color: '#B4D6FA' }}>Impact</div>
            <div style={{ fontFamily: 'var(--display)', fontSize: 22, color: '#58BFFF', lineHeight: 1 }}>
              {item.metric}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TeamAvatarSvg({ member }: { member: TeamMember }) {
  return (
    <div
      style={{
        width: '100%',
        height: 154,
        borderRadius: 12,
        background: member.bgTint,
        border: '1px solid rgba(17,17,17,0.08)',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
      }}
    >
      <svg width="140" height="140" viewBox="0 0 140 140" fill="none" aria-hidden="true">
        {/* Shoulders */}
        <path
          d="M24 140C24 112 44 98 70 98C96 98 116 112 116 140H24Z"
          fill={member.shirtColor}
          stroke="#111111"
          strokeWidth="2"
        />
        {/* Neck */}
        <rect x="60" y="78" width="20" height="24" rx="8" fill={member.skinTone} stroke="#111111" strokeWidth="1.8" />
        {/* Hair Back */}
        <circle cx="70" cy="54" r="28" fill={member.hairColor} />
        {/* Face */}
        <rect x="47" y="34" width="46" height="50" rx="22" fill={member.skinTone} stroke="#111111" strokeWidth="2" />
        {/* Hair Fringe */}
        <path
          d="M46 50C46 33 58 26 71 26C84 26 94 34 94 48C86 41 75 40 65 42C56 44 50 47 46 50Z"
          fill={member.hairColor}
        />
        {/* Eyes */}
        <circle cx="60" cy="57" r="2.6" fill="#111111" />
        <circle cx="80" cy="57" r="2.6" fill="#111111" />
        {member.glasses && (
          <>
            <rect x="52" y="51" width="16" height="12" rx="4" stroke="#111111" strokeWidth="1.8" />
            <rect x="72" y="51" width="16" height="12" rx="4" stroke="#111111" strokeWidth="1.8" />
            <line x1="68" y1="56" x2="72" y2="56" stroke="#111111" strokeWidth="1.8" />
          </>
        )}
        {/* Smile */}
        <path d="M62 69C65 73 75 73 78 69" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function CulturePhotoTile({ photo }: { photo: CulturePhoto }) {
  return (
    <figure className={`fd-lf ${photo.shape}`}>
      {photo.useRealPhoto ? (
        <img
          src="/images/studio-team.webp"
          alt={photo.caption}
          width={960}
          height={640}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = 'none';
          }}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : null}
      <div
        style={{
          width: '100%',
          height: '100%',
          background: `radial-gradient(circle at 25% 25%, #FFFFFF, ${photo.bg})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
        }}
      >
        <svg width="160" height="140" viewBox="0 0 160 140" fill="none" aria-hidden="true">
          <rect x="14" y="24" width="132" height="90" rx="16" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
          <circle cx="48" cy="58" r="14" fill={photo.accent} stroke="#111111" strokeWidth="1.8" />
          <circle cx="80" cy="54" r="14" fill="#111111" />
          <circle cx="112" cy="58" r="14" fill={photo.bg} stroke="#111111" strokeWidth="1.8" />
          <path d="M30 98C36 82 60 82 66 98" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          <path d="M62 98C68 80 92 80 98 98" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          <path d="M94 98C100 82 124 82 130 98" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}
