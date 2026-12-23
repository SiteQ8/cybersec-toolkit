import { useEffect, useState } from 'react';

/** Whether this browser keeps anything for this address. Private windows and strict settings may not. */
export const keeps = (() => {
  try {
    localStorage.setItem('cst-try', '1');
    localStorage.removeItem('cst-try');
    return true;
  } catch {
    return false;
  }
})();

export function read<T>(key: string): T | undefined {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '') as T;
  } catch {
    return undefined;
  }
}

/** A value that is kept in this browser each time it changes. */
export function useKept<T>(key: string, start: T) {
  const [value, setValue] = useState<T>(() => read<T>(key) ?? start);
  useEffect(() => {
    if (keeps) localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue] as const;
}
