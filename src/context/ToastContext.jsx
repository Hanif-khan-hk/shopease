import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

const ToastContext = createContext(null);

export const TOAST_DURATION_MS = 3000;
const MAX_TOASTS = 3;

let nextId = 1;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  const dismissToast = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
  }, []);

  /**
   * Shows a toast. `options.type` is "success" | "info" | "error";
   * `options.action` is an optional { label, to } link (e.g. "View cart");
   * `options.image` shows a product thumbnail instead of an icon.
   */
  const showToast = useCallback(
    (message, { type = 'success', action, title, image } = {}) => {
      const id = nextId++;
      setToasts((list) => [...list, { id, message, title, type, action, image }].slice(-MAX_TOASTS));
      timers.current.set(id, setTimeout(() => dismissToast(id), TOAST_DURATION_MS));
      return id;
    },
    [dismissToast],
  );

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const value = useMemo(() => ({ toasts, showToast, dismissToast }), [toasts, showToast, dismissToast]);
  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
}
