/**
 * Helpers for Unsplash image URLs: request exactly the size we display
 * (and modern formats via auto=format) instead of one large file everywhere.
 *
 * Most photos are cropped to the requested shape. A product whose photo is much
 * wider than the frame (a speaker, a keyboard) carries `fill=blur` in its URL:
 * the whole product is then kept in frame and the spare space is filled with a
 * soft blur of the same photo, instead of cutting the product off.
 */
export function sized(url, width, height, fit, focus) {
  try {
    const u = new URL(url);
    const mode = fit ?? (u.searchParams.get('fill') === 'blur' ? 'fill' : 'crop');
    u.searchParams.set('w', String(width));
    if (height) {
      u.searchParams.set('h', String(height));
      u.searchParams.set('fit', mode);
      if (mode === 'fill') u.searchParams.set('fill', 'blur');
      else u.searchParams.delete('fill');
      if (mode === 'crop' && focus) u.searchParams.set('crop', focus);
    } else {
      u.searchParams.delete('fit');
      u.searchParams.delete('fill');
    }
    u.searchParams.set('q', '80');
    u.searchParams.set('auto', 'format');
    return u.toString();
  } catch {
    return url; // not a URL we can resize (e.g. a data: URI)
  }
}

/** `srcset` at several widths; `ratio` is height / width (1 = square, null = the photo's own shape). */
export const srcSet = (url, widths = [400, 700, 1000], ratio = 1, fit) =>
  widths.map((w) => `${sized(url, w, ratio ? Math.round(w * ratio) : undefined, fit)} ${w}w`).join(', ');
