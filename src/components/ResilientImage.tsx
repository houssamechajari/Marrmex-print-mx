import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  containerClassName = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2F2EE] to-[#E7E7E1] px-6 text-center text-[#575752] ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <ImageIcon className="mb-2 h-8 w-8 stroke-[1.5] text-[#7A7A72]" aria-hidden="true" />
        <span className="text-sm font-medium text-[#2E2E2B]">{fallbackTitle}</span>
        <span className="mt-1 text-xs text-[#6E6E66]">Espacio listo para foto real</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
