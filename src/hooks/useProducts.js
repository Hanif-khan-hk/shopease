import { useEffect, useState } from 'react';
import productsData from '../data/products.json';

export const LOAD_DELAY_MS = 900;

// Module-level flag: the fake network delay only happens on the first load of the session,
// so moving between pages afterwards is instant.
let hasLoaded = false;

/** Returns the product catalogue, simulating a network request on first load. */
export function useProducts() {
  const [loading, setLoading] = useState(!hasLoaded);

  useEffect(() => {
    if (hasLoaded) return undefined;
    const timer = setTimeout(() => {
      hasLoaded = true;
      setLoading(false);
    }, LOAD_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  return { products: productsData, loading };
}

export const CATEGORIES = [...new Set(productsData.map((p) => p.category))];

export const PRICE_BOUNDS = {
  min: Math.floor(Math.min(...productsData.map((p) => p.price))),
  max: Math.ceil(Math.max(...productsData.map((p) => p.price))),
};
