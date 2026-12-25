import { useEffect, useState } from "react";

// useState gibi çalışır, ek olarak değeri LocalStorage'da saklar.
export function useStoredState(name, initial) {
  const key = `gundem-defteri:${name}`;
  const [value, setValue] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key));
      return Array.isArray(stored) ? stored : initial;
    } catch {
      return initial; // Bozuk veri siteyi durdurmasın.
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Depolama kapalıysa değer yalnızca bu oturumda kalır.
    }
  }, [key, value]);

  return [value, setValue];
}
