import { useEffect } from 'react';
import { FILTER_ACTIONS } from '../reducers/filtersReducer';
import { SORT_OPTIONS, parsePrice } from '../utils/filterProducts';
import { capitalize } from '../utils/format';
import { CloseIcon } from './Icons';

/**
 * Sidebar filters. On desktop it is a sticky sidebar; below 900px it becomes
 * an off-canvas drawer controlled by `open` / `onClose`.
 */
export default function Filters({ filters, dispatch, categories, categoryCounts, priceBounds, open, onClose, activeCount, resultCount }) {
  // Close the drawer with Escape and stop the page scrolling behind it.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
  }, [open, onClose]);

  const min = parsePrice(filters.minPrice);
  const max = parsePrice(filters.maxPrice);
  const rangeError = min !== null && max !== null && min > max;

  return (
    <>
      <div className={`filters-overlay${open ? ' is-open' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside className={`filters${open ? ' is-open' : ''}`} aria-label="Product filters">
        <div className="filters__header">
          <h2 className="filters__title">Filters</h2>
          {activeCount > 0 && (
            <button type="button" className="link-btn" onClick={() => dispatch({ type: FILTER_ACTIONS.RESET })}>
              Clear all
            </button>
          )}
          <button type="button" className="icon-btn filters__close" onClick={onClose} aria-label="Close filters">
            <CloseIcon />
          </button>
        </div>

        <fieldset className="filters__group">
          <legend className="filters__legend">Category</legend>
          {categories.map((cat) => (
            <label key={cat} className="check">
              <input
                type="checkbox"
                checked={filters.categories.includes(cat)}
                onChange={() => dispatch({ type: FILTER_ACTIONS.TOGGLE_CATEGORY, value: cat })}
              />
              <span className="check__box" aria-hidden="true" />
              <span className="check__label">{capitalize(cat)}</span>
              <span className="check__count">{categoryCounts[cat] ?? 0}</span>
            </label>
          ))}
        </fieldset>

        <fieldset className="filters__group">
          <legend className="filters__legend">Price range</legend>
          <div className="price-range">
            <label className="price-range__field">
              <span>Min</span>
              <div className="input-prefix">
                <span aria-hidden="true">$</span>
                <input
                  type="number"
                  min="0"
                  inputMode="decimal"
                  placeholder={String(priceBounds.min)}
                  value={filters.minPrice}
                  onChange={(e) => dispatch({ type: FILTER_ACTIONS.SET_MIN_PRICE, value: e.target.value })}
                  aria-label="Minimum price"
                  aria-invalid={rangeError}
                />
              </div>
            </label>
            <span className="price-range__dash" aria-hidden="true">–</span>
            <label className="price-range__field">
              <span>Max</span>
              <div className="input-prefix">
                <span aria-hidden="true">$</span>
                <input
                  type="number"
                  min="0"
                  inputMode="decimal"
                  placeholder={String(priceBounds.max)}
                  value={filters.maxPrice}
                  onChange={(e) => dispatch({ type: FILTER_ACTIONS.SET_MAX_PRICE, value: e.target.value })}
                  aria-label="Maximum price"
                  aria-invalid={rangeError}
                />
              </div>
            </label>
          </div>
          {rangeError && <p className="field-error" role="alert">Min price is higher than max price.</p>}
        </fieldset>

        <fieldset className="filters__group">
          <legend className="filters__legend">Sort by</legend>
          <select
            className="select"
            value={filters.sort}
            onChange={(e) => dispatch({ type: FILTER_ACTIONS.SET_SORT, value: e.target.value })}
            aria-label="Sort products"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </fieldset>

        <button type="button" className="btn btn--primary filters__apply" onClick={onClose}>
          {resultCount === 1 ? 'Show 1 result' : `Show ${resultCount} results`}
        </button>
      </aside>
    </>
  );
}
