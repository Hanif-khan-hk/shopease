export const initialFilters = {
  search: '',
  categories: [],
  minPrice: '',
  maxPrice: '',
  sort: 'featured',
};

export const FILTER_ACTIONS = {
  SET_SEARCH: 'SET_SEARCH',
  TOGGLE_CATEGORY: 'TOGGLE_CATEGORY',
  SET_CATEGORIES: 'SET_CATEGORIES',
  SET_MIN_PRICE: 'SET_MIN_PRICE',
  SET_MAX_PRICE: 'SET_MAX_PRICE',
  SET_SORT: 'SET_SORT',
  RESET: 'RESET',
};

export function filtersReducer(state, action) {
  switch (action.type) {
    case FILTER_ACTIONS.SET_SEARCH:
      return { ...state, search: action.value };
    case FILTER_ACTIONS.TOGGLE_CATEGORY: {
      const has = state.categories.includes(action.value);
      return {
        ...state,
        categories: has
          ? state.categories.filter((c) => c !== action.value)
          : [...state.categories, action.value],
      };
    }
    case FILTER_ACTIONS.SET_CATEGORIES:
      return { ...state, categories: action.value };
    case FILTER_ACTIONS.SET_MIN_PRICE:
      return { ...state, minPrice: action.value };
    case FILTER_ACTIONS.SET_MAX_PRICE:
      return { ...state, maxPrice: action.value };
    case FILTER_ACTIONS.SET_SORT:
      return { ...state, sort: action.value };
    case FILTER_ACTIONS.RESET:
      return initialFilters;
    default:
      throw new Error(`Unknown filter action: ${action.type}`);
  }
}

/** How many filters differ from the defaults (used for the mobile "Filters (n)" button). */
export const countActiveFilters = (f) =>
  f.categories.length +
  (f.minPrice !== '' ? 1 : 0) +
  (f.maxPrice !== '' ? 1 : 0) +
  (f.sort !== 'featured' ? 1 : 0);
