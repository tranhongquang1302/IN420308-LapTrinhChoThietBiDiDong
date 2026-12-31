import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface FavoritesContextValue {
  ids: string[];
  toggle: (id: string) => void;
  clear: () => void;
  isFavorite: (id: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);

  function toggle(id: string) {
    setIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function clear() {
    setIds([]);
  }

  function isFavorite(id: string) {
    return ids.includes(id);
  }

  return (
    <FavoritesContext.Provider value={{ ids, toggle, clear, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites(): FavoritesContextValue {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return ctx;
}
