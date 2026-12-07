import { useState } from 'react';
import { resolveAssetUrl } from '../utils/assets';

export type SafeImageVariant = 'profile' | 'niti-vahan-eyantra' | 'vlsi-learning' | 'generic';

interface SafeImageProps {
  src?: string;
  alt: string;
  variant?: SafeImageVariant;
  caption?: string;
  className?: string;
}

function SchematicFallback({
  variant,
  alt,
  caption,
}: {
  variant: SafeImageVariant;
  alt: string;
  caption?: string;
}) {
  if (variant === 'profile') {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--bg-subtle)] p-6 text-center">
        <svg
          viewBox="0 0 120 120"
          className="h-24 w-24"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="4"
            width="112"
            height="112"
            rx="18"
            fill="var(--bg-canvas)"
            stroke="var(--border-strong)"
            strokeWidth="1.5"
          />
          <circle cx="60" cy="46" r="16" stroke="var(--text-primary)" strokeWidth="2.5" />
          <path
            d="M32 92C35 76 46 68 60 68C74 68 85 76 88 92"
            stroke="var(--text-primary)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="94" cy="26" r="4" fill="var(--accent-text)" />
        </svg>
        <p className="mt-3 text-xs font-medium text-[var(--text-muted)]">
          {caption ?? 'Profile portrait placeholder'}
        </p>
      </div>
    );
  }

  if (variant === 'niti-vahan-eyantra') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-subtle)] p-5">
        <svg viewBox="0 0 360 180" className="w-full h-auto" fill="none" aria-hidden="true">
          <rect
            width="360"
            height="180"
            rx="10"
            fill="var(--bg-canvas)"
            stroke="var(--border-hairline)"
          />
          <path
            d="M36 140C96 140 124 52 194 52C250 52 280 96 324 96"
            stroke="var(--border-strong)"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M36 140C96 140 124 52 194 52C250 52 280 96 324 96"
            stroke="var(--accent-text)"
            strokeWidth="2"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          <g transform="translate(154 40) rotate(-12)">
            <rect x="0" y="0" width="38" height="22" rx="4" fill="var(--text-primary)" />
            <rect x="6" y="-4" width="10" height="4" rx="1" fill="var(--text-muted)" />
            <rect x="22" y="-4" width="10" height="4" rx="1" fill="var(--text-muted)" />
            <rect x="6" y="22" width="10" height="4" rx="1" fill="var(--text-muted)" />
            <rect x="22" y="22" width="10" height="4" rx="1" fill="var(--text-muted)" />
          </g>
          <line x1="173" y1="52" x2="218" y2="52" stroke="var(--accent-text)" strokeWidth="1.5" />
          <circle cx="218" cy="52" r="3.5" fill="var(--accent-text)" />
        </svg>
        <p className="mt-2 text-xs text-[var(--text-muted)]">
          {caption ?? 'Lane tracking & Ackermann steering schematic'}
        </p>
      </div>
    );
  }

  if (variant === 'vlsi-learning') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-subtle)] p-5">
        <svg viewBox="0 0 360 180" className="w-full h-auto" fill="none" aria-hidden="true">
          <rect
            width="360"
            height="180"
            rx="10"
            fill="var(--bg-canvas)"
            stroke="var(--border-hairline)"
          />
          <path
            d="M32 58H64V38H96V58H128V38H160V58H192V38H224V58H256V38H288V58H328"
            stroke="var(--text-primary)"
            strokeWidth="1.75"
          />
          <path
            d="M32 98H96V78H224V98H328"
            stroke="var(--accent-text)"
            strokeWidth="1.75"
          />
          <path
            d="M32 138H88L98 122H154L164 138H218L228 122H284L294 138H328"
            stroke="var(--text-muted)"
            strokeWidth="1.5"
          />
          <path
            d="M32 122H88L98 138H154L164 122H218L228 138H284L294 122H328"
            stroke="var(--text-muted)"
            strokeWidth="1.5"
          />
          <line x1="96" y1="30" x2="96" y2="148" stroke="var(--border-hairline)" strokeDasharray="3 3" />
          <line x1="224" y1="30" x2="224" y2="148" stroke="var(--border-hairline)" strokeDasharray="3 3" />
        </svg>
        <p className="mt-2 text-xs text-[var(--text-muted)]">
          {caption ?? 'RTL simulation & timing waveform schematic'}
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--bg-subtle)] p-6 text-center">
      <svg viewBox="0 0 120 80" className="h-16 w-24" fill="none" aria-hidden="true">
        <rect
          x="4"
          y="4"
          width="112"
          height="72"
          rx="8"
          fill="var(--bg-canvas)"
          stroke="var(--border-strong)"
          strokeWidth="1.5"
        />
        <rect x="18" y="20" width="36" height="40" rx="4" stroke="var(--text-primary)" strokeWidth="1.5" />
        <line x1="66" y1="26" x2="100" y2="26" stroke="var(--text-muted)" strokeWidth="2" />
        <line x1="66" y1="40" x2="94" y2="40" stroke="var(--accent-text)" strokeWidth="2" />
        <line x1="66" y1="54" x2="88" y2="54" stroke="var(--text-muted)" strokeWidth="2" />
      </svg>
      <p className="mt-2 text-xs text-[var(--text-muted)]">
        {caption ?? alt}
      </p>
    </div>
  );
}

export function SafeImage({
  src,
  alt,
  variant = 'generic',
  caption,
  className = '',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(!src);

  if (!src || hasError) {
    return (
      <div
        className={`overflow-hidden rounded-xl border border-[var(--border-hairline)] ${className}`}
        role="img"
        aria-label={alt}
      >
        <SchematicFallback variant={variant} alt={alt} caption={caption} />
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] ${className}`}
    >
      <img
        src={resolveAssetUrl(src)}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
