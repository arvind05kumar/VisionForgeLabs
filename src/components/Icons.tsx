import React from 'react';

export function BrandLogo({ height = 44 }: { dark?: boolean; height?: number }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        height,
        userSelect: 'none',
      }}
    >
      <img
        src="/images/vision-forge-logo.png"
        alt="Vision Forge Labs"
        style={{
          height,
          width: 'auto',
          objectFit: 'contain',
          display: 'block',
        }}
      />
    </span>
  );
}

export function SparkleIcon({
  size = 20,
  fill = '#58BFFF',
  stroke = '#0B1930',
  className = '',
}: {
  size?: number;
  fill?: string;
  stroke?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 2C16.8 10.5 21.5 15.2 30 16C21.5 16.8 16.8 21.5 16 30C15.2 21.5 10.5 16.8 2 16C10.5 15.2 15.2 10.5 16 2Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CurvedArrowSvg() {
  return (
    <svg width="70" height="30" viewBox="0 0 70 30" fill="none" aria-hidden="true">
      <path
        d="M4 18C18 5 42 5 61 17"
        stroke="#0B1930"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M54 9L63 18L51 20"
        stroke="#0B1930"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InstagramIcon({ size = 24, color = '#FFFFFF' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke={color} strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke={color} strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill={color} />
    </svg>
  );
}

export function WhatsAppIcon({ size = 26, color = '#0B1930' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3C7.17 3 3.25 6.92 3.25 11.75C3.25 13.5 3.77 15.13 4.66 16.5L3.35 20.85L7.85 19.58C9.09 20.17 10.5 20.5 12 20.5C16.83 20.5 20.75 16.58 20.75 11.75C20.75 6.92 16.83 3 12 3Z"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g transform="translate(12 11.75) scale(0.75) translate(-12.07 -13.95)">
        <path
          d="M9.1 8.8C8.88 8.32 8.65 8.31 8.44 8.3H7.88C7.68 8.3 7.36 8.38 7.09 8.67C6.82 8.97 6.06 9.68 6.06 11.13C6.06 12.58 7.12 13.98 7.26 14.18C7.41 14.37 9.31 17.44 12.31 18.63C14.8 19.61 15.31 19.42 15.85 19.37C16.39 19.32 17.59 18.66 17.83 17.97C18.08 17.28 18.08 16.69 18.01 16.57C17.93 16.45 17.74 16.37 17.44 16.22C17.15 16.07 15.7 15.36 15.43 15.26C15.16 15.16 14.96 15.11 14.77 15.41C14.57 15.71 14.01 16.37 13.84 16.57C13.66 16.77 13.49 16.79 13.2 16.64C12.9 16.49 11.95 16.18 10.82 15.18C9.94 14.39 9.35 13.43 9.18 13.13C9.01 12.83 9.16 12.67 9.31 12.52C9.44 12.39 9.61 12.17 9.75 12C9.9 11.83 9.95 11.7 10.05 11.5C10.15 11.3 10.1 11.13 10.02 10.98C9.95 10.83 9.37 9.39 9.1 8.8Z"
          fill={color}
        />
      </g>
    </svg>
  );
}

export function ServiceStrokeIcon({ type }: { type: 'web' | 'app' | 'marketing' | 'seo' | 'ai' }) {
  switch (type) {
    case 'web':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" stroke="#0B1930" strokeWidth="1.8" />
          <path d="M3 9H21" stroke="#0B1930" strokeWidth="1.8" />
          <path d="M9 13L7 15L9 17M15 13L17 15L15 17" stroke="#0160FB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'app':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="7" y="2.5" width="10" height="19" rx="2.5" stroke="#0B1930" strokeWidth="1.8" />
          <path d="M10.5 18.5H13.5" stroke="#0B1930" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="9.5" r="2.2" stroke="#0160FB" strokeWidth="1.8" />
        </svg>
      );
    case 'marketing':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 16L9.5 10.5L13.5 14.5L20 7.5" stroke="#0160FB" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 7.5H20V12.5" stroke="#0B1930" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'seo':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" stroke="#0B1930" strokeWidth="1.8" />
          <path d="M16 16L20.5 20.5" stroke="#0B1930" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M11 8V14M8 11H14" stroke="#0160FB" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'ai':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3L13.8 8.2L19 10L13.8 11.8L12 17L10.2 11.8L5 10L10.2 8.2L12 3Z"
            stroke="#0160FB"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="18.5" cy="18.5" r="2" stroke="#0B1930" strokeWidth="1.6" />
        </svg>
      );
  }
}

export function ClientBrandWordmark({ name, mark }: { name: string; mark: string }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        {mark === 'leaf' && (
          <path d="M5 19C5 10 11 5 19 5C19 13 14 19 5 19Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        )}
        {mark === 'bolt' && (
          <path d="M13 3L5 14H12L11 21L19 10H12L13 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        )}
        {mark === 'pulse' && (
          <path d="M3 12H7L10 5L14 19L17 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        )}
        {mark === 'spark' && (
          <path d="M12 3L14.5 9.5L21 12L14.5 14.5L12 21L9.5 14.5L3 12L9.5 9.5L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        )}
        {mark === 'grid' && (
          <>
            <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
            <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
            <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
            <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" fill="currentColor" />
          </>
        )}
        {mark === 'cross' && (
          <path d="M9 4H15V9H20V15H15V20H9V15H4V9H9V4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        )}
        {mark === 'orbit' && (
          <>
            <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="12" cy="12" r="2.5" fill="currentColor" />
          </>
        )}
        {mark === 'arch' && (
          <path d="M6 20V11C6 7.686 8.686 5 12 5C15.314 5 18 7.686 18 11V20H6Z" stroke="currentColor" strokeWidth="1.8" />
        )}
      </svg>
      <span
        style={{
          fontFamily: 'var(--body)',
          fontWeight: 800,
          fontSize: 18,
          letterSpacing: '-0.02em',
        }}
      >
        {name}
      </span>
    </span>
  );
}

export function TopDownCarSvg() {
  return (
    <svg width="28" height="48" viewBox="0 0 28 48" fill="none" aria-hidden="true">
      {/* Tires */}
      <rect x="1" y="8" width="4" height="9" rx="1.5" fill="#0B1930" />
      <rect x="23" y="8" width="4" height="9" rx="1.5" fill="#0B1930" />
      <rect x="1" y="31" width="4" height="9" rx="1.5" fill="#0B1930" />
      <rect x="23" y="31" width="4" height="9" rx="1.5" fill="#0B1930" />
      {/* Body */}
      <rect x="4" y="3" width="20" height="42" rx="8" fill="#58BFFF" stroke="#0B1930" strokeWidth="1.8" />
      {/* Headlights */}
      <rect x="6.5" y="4.5" width="4.5" height="2.6" rx="1.2" fill="#FFFFFF" />
      <rect x="17" y="4.5" width="4.5" height="2.6" rx="1.2" fill="#FFFFFF" />
      {/* Windshield & Cabin */}
      <rect x="6.5" y="12" width="15" height="10" rx="3.5" fill="#0B1930" />
      <rect x="7.5" y="23.5" width="13" height="9" rx="2.5" fill="#0160FB" stroke="#0B1930" strokeWidth="1.2" />
      <rect x="7" y="34" width="14" height="5.5" rx="2.5" fill="#0B1930" />
      {/* Taillights */}
      <rect x="6.5" y="41.5" width="4" height="2" rx="1" fill="#E0F2FE" />
      <rect x="17.5" y="41.5" width="4" height="2" rx="1" fill="#E0F2FE" />
    </svg>
  );
}
