import { useState } from 'react';
import { Flame } from 'lucide-react';

interface CandleImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  variant?: 'light' | 'dark';
}

export function CandleImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  variant = 'light',
}: CandleImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    const isDark = variant === 'dark';
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 p-4 text-center ${
          isDark
            ? 'bg-gradient-to-br from-dusk via-[#3a1c2d] to-dusk text-muted-dusk'
            : 'bg-gradient-to-br from-primary-soft via-surface-blush to-cream text-plum'
        } ${className}`}
      >
        <Flame className={`w-7 h-7 ${isDark ? 'text-flame' : 'text-plum/70'}`} />
        {fallbackLabel && (
          <span className="font-headline text-sm leading-tight">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
