/** Parses a price input; returns null when the field is empty or not a number. */
export const parsePrice = (value) => {
  if (value === '' || value === null || value === undefined) return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
};

const SORTERS = {
  featured: null,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  'name-asc': (a, b) => a.title.localeCompare(b.title),
  'name-desc': (a, b) => b.title.localeCompare(a.title),
  rating: (a, b) => b.rating - a.rating,
};

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'name-desc', label: 'Name: Z to A' },
  { value: 'rating', label: 'Top rated' },
];

/** Applies search, category, price range and sort to a product list. Never mutates the input. */
export function filterProducts(products, filters) {
  const query = filters.search.trim().toLowerCase();
  const min = parsePrice(filters.minPrice);
  const max = parsePrice(filters.maxPrice);

  const result = products.filter((p) => {
    if (query) {
      const haystack = `${p.title} ${p.category} ${p.description}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    if (filters.categories.length && !filters.categories.includes(p.category)) return false;
    if (min !== null && p.price < min) return false;
    if (max !== null && p.price > max) return false;
    return true;
  });

  const sorter = SORTERS[filters.sort];
  return sorter ? [...result].sort(sorter) : result;
}
