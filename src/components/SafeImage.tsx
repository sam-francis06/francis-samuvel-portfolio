import { useState } from 'react';
import { Shield } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Resilient image component enforcing referrerPolicy="no-referrer" and a polished
 * architectural fallback container so no broken image frame can ever appear.
 */
export default function SafeImage({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-[#0D0C0C] p-8 text-center ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#232323] bg-[#000000] text-[#A09B99]">
          <Shield className="h-5 w-5" aria-hidden="true" />
        </div>
        {title && (
          <p className="font-display text-sm font-semibold tracking-tight text-[#D6D1CE]">
            {title}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
