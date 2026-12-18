import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CATEGORIES, PRICE_BOUNDS, useProducts } from '../hooks/useProducts';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { FILTER_ACTIONS, countActiveFilters, filtersReducer, initialFilters } from '../reducers/filtersReducer';
import { filterProducts } from '../utils/filterProducts';
import PageTransition from '../components/PageTransition';
import Hero from '../components/Hero';
import FeatureTiles from '../components/FeatureTiles';
import CategoryTiles from '../components/CategoryTiles';
import OfferBanner from '../components/OfferBanner';
import SectionHeading from '../components/SectionHeading';
import Filters from '../components/Filters';
import FilterChips from '../components/FilterChips';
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
  const [searchParams, setSearchParams] = useSearchParams();
  const productsRef = useRef(null);

  const scrollToProducts = useCallback(() => {
    productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  useEffect(() => {
    sessionStorage.setItem(FILTERS_SESSION_KEY, JSON.stringify(filters));
  }, [filters]);

  // Links into the listing: /?q=term (navbar search) and /?category=audio (footer).
  // Apply them to the filter state, tidy the URL, then jump to the results.
  const urlQuery = searchParams.get('q');
  const urlCategory = searchParams.get('category');
  useEffect(() => {
    if (urlQuery === null && urlCategory === null) return undefined;
    if (urlQuery !== null) dispatch({ type: FILTER_ACTIONS.SET_SEARCH, value: urlQuery });
    if (urlCategory !== null && CATEGORIES.includes(urlCategory)) {
      dispatch({ type: FILTER_ACTIONS.SET_CATEGORIES, value: [urlCategory] });
    }
    setSearchParams({}, { replace: true });
    const id = setTimeout(scrollToProducts, 350); // let the page transition finish first
    return () => clearTimeout(id);
  }, [urlQuery, urlCategory, setSearchParams, scrollToProducts]);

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
  const reset = () => dispatch({ type: FILTER_ACTIONS.RESET });

  const selectCategory = (cat) => {
    dispatch({ type: FILTER_ACTIONS.SET_CATEGORIES, value: cat ? [cat] : [] });
    scrollToProducts();
  };

  return (
    <PageTransition contained={false}>
      <Hero onBrowse={scrollToProducts} />
      <FeatureTiles />
      <CategoryTiles categories={CATEGORIES} counts={categoryCounts} selected={filters.categories} onSelect={selectCategory} />
      <OfferBanner />

      <section className="section container shop-section" id="products" ref={productsRef} aria-labelledby="products-title">
        <SectionHeading title="All products" id="products-title" />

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
            resultCount={visible.length}
          />

          <div className="shop__main">
            <div className="toolbar">
              <SearchBar value={filters.search} onChange={(value) => dispatch({ type: FILTER_ACTIONS.SET_SEARCH, value })} />
              <button type="button" className="btn btn--outline toolbar__filters" onClick={() => setDrawerOpen(true)} aria-expanded={drawerOpen}>
                <FilterIcon size={18} /> Filters
                {activeCount > 0 && <span className="pill">{activeCount}</span>}
              </button>
            </div>

            <FilterChips filters={filters} dispatch={dispatch} resultCount={visible.length} loading={loading} />

            {!loading && visible.length === 0 ? (
              <EmptyState
                icon={<SearchIcon size={36} />}
                title="No products match"
                actions={<button type="button" className="btn btn--primary" onClick={reset}>Clear all filters</button>}
              >
                Try a different search term, widen the price range or choose another category.
              </EmptyState>
            ) : (
              <ProductGrid products={visible} loading={loading} />
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
