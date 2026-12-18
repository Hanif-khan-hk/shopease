import { useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import { CATEGORIES, PRICE_BOUNDS, useProducts } from '../hooks/useProducts';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { FILTER_ACTIONS, countActiveFilters, filtersReducer, initialFilters } from '../reducers/filtersReducer';
import { filterProducts } from '../utils/filterProducts';
import { pluralize } from '../utils/format';
import PageTransition from '../components/PageTransition';
import Filters from '../components/Filters';
import SearchBar from '../components/SearchBar';
import ProductGrid from '../components/ProductGrid';
import EmptyState from '../components/EmptyState';
import { FilterIcon, SearchIcon } from '../components/Icons';

const FILTERS_SESSION_KEY = 'shopease-filters';
const DESKTOP_QUERY = '(min-width: 900px)';

// Filters survive a visit to a product page and back (sessionStorage), but reset in a new tab.
const loadFilters = () => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(FILTERS_SESSION_KEY));
    return saved && Array.isArray(saved.categories) ? { ...initialFilters, ...saved } : initialFilters;
  } catch {
    return initialFilters;
  }
};

export default function Home() {
  useDocumentTitle('Shop');
  const { products, loading } = useProducts();
  const [filters, dispatch] = useReducer(filtersReducer, undefined, loadFilters);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    sessionStorage.setItem(FILTERS_SESSION_KEY, JSON.stringify(filters));
  }, [filters]);

  // If the window grows to desktop size while the mobile drawer is open, close it.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (e) => e.matches && setDrawerOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const visible = useMemo(() => filterProducts(products, filters), [products, filters]);

  const categoryCounts = useMemo(
    () => products.reduce((acc, p) => ({ ...acc, [p.category]: (acc[p.category] || 0) + 1 }), {}),
    [products],
  );

  const activeCount = countActiveFilters(filters);
  const hasAnyFilter = activeCount > 0 || filters.search.trim() !== '';
  const reset = () => dispatch({ type: FILTER_ACTIONS.RESET });

  return (
    <PageTransition>
      <section className="hero">
        <div>
          <p className="hero__eyebrow">New season · Free shipping</p>
          <h1 className="hero__title">Tech that keeps up with you.</h1>
          <p className="hero__text">
            Headphones, wearables and desk upgrades, picked for everyday use.
          </p>
        </div>
      </section>

      <div className="shop">
        <Filters
          filters={filters}
          dispatch={dispatch}
          categories={CATEGORIES}
          categoryCounts={categoryCounts}
          priceBounds={PRICE_BOUNDS}
          open={drawerOpen}
          onClose={closeDrawer}
          activeCount={activeCount}
        />

        <section className="shop__main" aria-label="Products">
          <div className="toolbar">
            <SearchBar value={filters.search} onChange={(value) => dispatch({ type: FILTER_ACTIONS.SET_SEARCH, value })} />
            <button type="button" className="btn btn--ghost toolbar__filters" onClick={() => setDrawerOpen(true)} aria-expanded={drawerOpen}>
              <FilterIcon size={18} /> Filters
              {activeCount > 0 && <span className="pill">{activeCount}</span>}
            </button>
          </div>

          <p className="results-count" aria-live="polite">
            {loading ? 'Loading products…' : `Showing ${pluralize(visible.length, 'product')}`}
            {!loading && hasAnyFilter && (
              <button type="button" className="link-btn" onClick={reset}>
                Reset filters
              </button>
            )}
          </p>

          {!loading && visible.length === 0 ? (
            <EmptyState
              icon={<SearchIcon size={32} />}
              title="No products match"
              actions={<button type="button" className="btn btn--primary" onClick={reset}>Clear all filters</button>}
            >
              Try a different search term, widen the price range or pick another category.
            </EmptyState>
          ) : (
            <ProductGrid products={visible} loading={loading} />
          )}
        </section>
      </div>
    </PageTransition>
  );
}
