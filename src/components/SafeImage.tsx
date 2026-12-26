import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync';
}

/**
 * Atsparus paveikslėlio komponentas su subtiliu atsarginiu fonu,
 * kad niekada nebūtų rodomas sugadintas vaizdo rėmelis.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  decoding = 'async',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F1E8DA] via-[#E5E9E3] to-[#FAF7F2] text-[#34483D] p-6 text-center ${className}`}
      >
        <Flower2 className="w-7 h-7 stroke-[1.5] text-[#849481]" aria-hidden="true" />
        <span className="font-serif text-lg font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
