const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

/** Formats a number as US dollars, e.g. 129.99 → "$129.99". */
export const formatPrice = (value) => currency.format(Number(value) || 0);

/** Rounds to whole cents so totals never show floating-point noise. */
export const roundCents = (value) => Math.round((Number(value) + Number.EPSILON) * 100) / 100;

/** "audio" → "Audio" */
export const capitalize = (text = '') => text.charAt(0).toUpperCase() + text.slice(1);

/** Whole-number discount from the old price, e.g. (159.99 → 129.99) → 19. Returns 0 if no sale. */
export const discountPercent = (product) =>
  product.oldPrice && product.oldPrice > product.price
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

export const pluralize = (count, singular, plural = `${singular}s`) =>
  `${count} ${count === 1 ? singular : plural}`;
