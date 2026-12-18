/**
 * Helpers for Unsplash image URLs: request exactly the size we display
 * (and modern formats via auto=format) instead of one large file everywhere.
 */
export function sized(url, width, height) {
  try {
    const u = new URL(url);
    u.searchParams.set('w', String(width));
    if (height) {
      u.searchParams.set('h', String(height));
      u.searchParams.set('fit', 'crop');
    }
    u.searchParams.set('q', '80');
    u.searchParams.set('auto', 'format');
    return u.toString();
  } catch {
    return url; // not a URL we can resize (e.g. a data: URI)
  }
}

/** `srcset` for a square-ish image at several widths. */
export const srcSet = (url, widths = [400, 700, 1000]) => widths.map((w) => `${sized(url, w)} ${w}w`).join(', ');
