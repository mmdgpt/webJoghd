import { useState } from 'react';

interface OwlArtworkProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  width?: number;
  height?: number;
}

export function OwlArtwork({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  width,
  height,
}: OwlArtworkProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`grid place-items-center rounded-3xl bg-[#16244A] border border-[#2C3D70] text-[#B9A9FF] ${className}`}
      >
        <svg
          width="56"
          height="56"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="32" cy="34" r="20" fill="#202D58" stroke="#B9A9FF" strokeWidth="2.5" />
          <circle cx="24" cy="30" r="6" fill="#0F1A33" stroke="#B9A9FF" strokeWidth="2" />
          <circle cx="40" cy="30" r="6" fill="#0F1A33" stroke="#B9A9FF" strokeWidth="2" />
          <circle cx="24" cy="30" r="2.2" fill="#F5B841" />
          <circle cx="40" cy="30" r="2.2" fill="#F5B841" />
          <path d="M29 37L32 41L35 37" stroke="#B9A9FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      width={width}
      height={height}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} ${imgClassName}`.trim()}
    />
  );
}
