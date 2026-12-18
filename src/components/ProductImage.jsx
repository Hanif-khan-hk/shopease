import { useState } from 'react';
import { sized, srcSet } from '../utils/image';

/** Neutral SVG placeholder used when a product photo fails to load (e.g. offline). */
const fallbackSrc = (label) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#f5f5f5"/><text x="50%" y="50%" fill="#707072" font-family="system-ui,sans-serif" font-size="20" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`,
  )}`;

/**
 * Responsive <img>: serves a size that matches the layout (`sizes`), fades in once
 * loaded, and falls back to a labelled placeholder if the URL fails.
 */
export default function ProductImage({ src, alt, className = '', eager = false, sizes = '(max-width: 640px) 50vw, 25vw', widths, ratio = 1 }) {
  const [status, setStatus] = useState('loading');
  const failed = status === 'error';

  return (
    <img
      src={failed ? fallbackSrc(alt) : sized(src, 800, ratio ? Math.round(800 * ratio) : undefined)}
      srcSet={failed ? undefined : srcSet(src, widths, ratio)}
      sizes={failed ? undefined : sizes}
      alt={alt}
      className={`${className} img-fade ${status !== 'loading' ? 'is-loaded' : ''}`}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setStatus((s) => (s === 'error' ? s : 'loaded'))}
      onError={() => setStatus('error')}
    />
  );
}
