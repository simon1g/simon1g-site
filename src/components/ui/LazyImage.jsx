import React, { useState } from 'react';

/**
 * Uses native lazy loading so image URLs are present in server-rendered HTML.
 */
export default function LazyImage({
  src,
  alt,
  className,
  decoding = 'async',
  loading, // Allow override but use smart default
  fetchPriority,
  sizes,
  srcSet,
  ...props
}) {
  const [loadedSrc, setLoadedSrc] = useState(null);
  const [errorSrc, setErrorSrc] = useState(null);

  const hasError = errorSrc === src;
  const hasLoaded = loadedSrc === src || hasError;
  const effectiveLoading = loading || (fetchPriority === 'high' ? 'eager' : 'lazy');

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={effectiveLoading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      sizes={sizes}
      srcSet={srcSet}
      onLoad={() => setLoadedSrc(src)}
      onError={() => setErrorSrc(src)}
      style={{
        opacity: (hasLoaded || fetchPriority === 'high') ? 1 : 0,
        transition: fetchPriority === 'high' ? 'none' : 'opacity 0.3s ease-out',
        background: (hasError || (fetchPriority === 'high' && !hasLoaded)) ? 'transparent' : (hasLoaded ? 'transparent' : 'var(--card-bg)'),
        ...props.style,
      }}
      {...props}
    />
  );
}