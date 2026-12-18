import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { roundCents } from '../utils/format';

export const CART_STORAGE_KEY = 'shopease-cart';
export const TAX_RATE = 0.1;
const DEFAULT_MAX_QTY = 99;

const CartContext = createContext(null);

const clampQty = (qty, max) => Math.max(1, Math.min(Math.floor(qty), max));

function cartReducer(items, action) {
  switch (action.type) {
    case 'ADD': {
      const { product, qty } = action;
      const max = product.stock ?? DEFAULT_MAX_QTY;
      const existing = items.find((i) => i.id === product.id);
      if (existing) {
        return items.map((i) => (i.id === product.id ? { ...i, qty: clampQty(i.qty + qty, max) } : i));
      }
      return [
        ...items,
        {
          id: product.id,
          title: product.title,
          category: product.category,
          price: product.price,
          image: product.image,
          stock: max,
          qty: clampQty(qty, max),
        },
      ];
    }
    case 'REMOVE':
      return items.filter((i) => i.id !== action.id);
    case 'UPDATE_QTY': {
      if (!Number.isFinite(action.qty) || action.qty < 1) {
        return items.filter((i) => i.id !== action.id);
      }
      return items.map((i) => (i.id === action.id ? { ...i, qty: clampQty(action.qty, i.stock) } : i));
    }
    case 'CLEAR':
      return [];
    case 'REPLACE':
      return action.items;
    default:
      throw new Error(`Unknown cart action: ${action.type}`);
  }
}

/** Reads the saved cart, dropping anything malformed (e.g. edited by hand or from an old version). */
function loadCart() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY));
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((i) => i && i.id != null && typeof i.title === 'string' && Number.isFinite(i.price) && Number.isFinite(i.qty) && i.qty > 0)
      .map((i) => ({ ...i, stock: Number.isFinite(i.stock) ? i.stock : DEFAULT_MAX_QTY, qty: clampQty(i.qty, i.stock ?? DEFAULT_MAX_QTY) }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart);

  // Persist on every change.
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore quota / privacy-mode errors */
    }
  }, [items]);

  // Keep several open tabs in sync.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === CART_STORAGE_KEY) dispatch({ type: 'REPLACE', items: loadCart() });
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const addItem = useCallback((product, qty = 1) => dispatch({ type: 'ADD', product, qty }), []);
  const removeItem = useCallback((id) => dispatch({ type: 'REMOVE', id }), []);
  const updateQty = useCallback((id, qty) => dispatch({ type: 'UPDATE_QTY', id, qty }), []);
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR' }), []);

  const value = useMemo(() => {
    const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = roundCents(items.reduce((sum, i) => sum + i.price * i.qty, 0));
    const tax = roundCents(subtotal * TAX_RATE);
    const total = roundCents(subtotal + tax);
    const getQty = (id) => items.find((i) => i.id === id)?.qty ?? 0;
    return { items, totalItems, subtotal, tax, total, getQty, addItem, removeItem, updateQty, clearCart };
  }, [items, addItem, removeItem, updateQty, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
