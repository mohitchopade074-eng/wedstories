import { useState } from 'react';
import { resolveImageSrcSet, resolveImageUrl } from '../utils/imageUrl';

export default function OptimizedImage({
  src,
  alt = '',
  className = '',
  wrapperClassName = '',
  priority = false,
  hoverZoom = false,
  aspectClass = '',
  sizes = '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw',
  onClick
}) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  const resolvedSrc = resolveImageUrl(src);
  const srcSet = resolveImageSrcSet(src);

  if (!resolvedSrc || errored) {
    return (
      <div
        className={`relative overflow-hidden bg-[#ECE7DD] flex items-center justify-center text-[#8A867D] text-xs tracking-widest uppercase ${aspectClass} ${wrapperClassName}`}
        role="img"
        aria-label={alt || 'Photograph unavailable'}
      >
        <span className="px-4 text-center">Image unavailable</span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#ECE7DD] ${aspectClass} ${wrapperClassName} ${
        onClick ? 'cursor-zoom-in' : ''
      }`}
      onClick={onClick}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#EAE4D9] animate-pulse"
        />
      )}
      <img
        src={resolvedSrc}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`block w-full transition-all duration-700 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${hoverZoom ? 'group-hover:scale-[1.03]' : ''} ${className}`}
      />
    </div>
  );
}
