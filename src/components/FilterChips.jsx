import { FILTER_ACTIONS } from '../reducers/filtersReducer';
import { capitalize, formatPrice } from '../utils/format';
import { parsePrice } from '../utils/filterProducts';
import { CloseIcon } from './Icons';

/** Applied filters shown above the results as removable chips (Baymard: keep applied filters visible). */
export default function FilterChips({ filters, dispatch, resultCount, loading }) {
  const chips = [];
  const search = filters.search.trim();
  if (search) chips.push({ key: 'q', label: `“${search}”`, remove: { type: FILTER_ACTIONS.SET_SEARCH, value: '' } });
  filters.categories.forEach((c) =>
    chips.push({ key: `c-${c}`, label: capitalize(c), remove: { type: FILTER_ACTIONS.TOGGLE_CATEGORY, value: c } }),
  );
  const min = parsePrice(filters.minPrice);
  const max = parsePrice(filters.maxPrice);
  if (min !== null) chips.push({ key: 'min', label: `From ${formatPrice(min)}`, remove: { type: FILTER_ACTIONS.SET_MIN_PRICE, value: '' } });
  if (max !== null) chips.push({ key: 'max', label: `Up to ${formatPrice(max)}`, remove: { type: FILTER_ACTIONS.SET_MAX_PRICE, value: '' } });

  return (
    <div className="results-bar">
      <p className="results-count" aria-live="polite">
        {loading ? 'Loading products…' : `${resultCount} ${resultCount === 1 ? 'product' : 'products'}`}
      </p>
      {chips.map((chip) => (
        <button key={chip.key} type="button" className="chip-filter" onClick={() => dispatch(chip.remove)} aria-label={`Remove filter ${chip.label}`}>
          {chip.label} <CloseIcon size={14} />
        </button>
      ))}
      {chips.length > 1 && (
        <button type="button" className="link-btn" onClick={() => dispatch({ type: FILTER_ACTIONS.RESET })}>
          Clear all
        </button>
      )}
    </div>
  );
}
