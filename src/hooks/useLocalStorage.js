import { useEffect, useState } from 'react';

const resolve = (initial) => (typeof initial === 'function' ? initial() : initial);

/**
 * useState that reads its first value from localStorage and writes every change back.
 * Falls back to `initialValue` when storage is empty, blocked or holds invalid JSON.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : resolve(initialValue);
    } catch {
      return resolve(initialValue);
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage full or disabled — keep working in memory */
    }
  }, [key, value]);

  return [value, setValue];
}
