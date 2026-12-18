import { useState } from 'react';

/** Neutral SVG placeholder used when a product photo fails to load (e.g. offline). */
const fallbackSrc = (label) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#e0e7ff"/><text x="50%" y="50%" fill="#4f46e5" font-family="system-ui,sans-serif" font-size="22" font-weight="600" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`,
  )}`;

/** <img> with a fade-in once loaded and a graceful fallback if the URL fails. */
export default function ProductImage({ src, alt, className = '', eager = false }) {
  const [status, setStatus] = useState('loading');

  return (
    <img
      src={status === 'error' ? fallbackSrc(alt) : src}
      alt={alt}
      className={`${className} img-fade ${status !== 'loading' ? 'is-loaded' : ''}`}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setStatus((s) => (s === 'error' ? s : 'loaded'))}
      onError={() => setStatus('error')}
    />
  );
}
