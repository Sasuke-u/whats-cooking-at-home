import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_STAPLE_IDS, FRIDGE_INGREDIENTS } from '../data/ingredients';

const STORAGE_KEY = 'wcah_fridge_ingredients';
const VALID_IDS = new Set(FRIDGE_INGREDIENTS.map((item) => item.id));
const STAPLE_SET = new Set<string>(DEFAULT_STAPLE_IDS);

function loadInitialSelection(): Set<string> {
  if (typeof window === 'undefined') {
    return new Set(DEFAULT_STAPLE_IDS);
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set(DEFAULT_STAPLE_IDS);
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set(DEFAULT_STAPLE_IDS);
    const filtered = parsed.filter((id): id is string => typeof id === 'string' && VALID_IDS.has(id));
    return new Set(filtered);
  } catch {
    return new Set(DEFAULT_STAPLE_IDS);
  }
}

interface FridgeContextValue {
  selectedIds: Set<string>;
  selectedCount: number;
  mainSelectedCount: number;
  stapleSelectedCount: number;
  isSelected: (id: string) => boolean;
  toggleIngredient: (id: string) => void;
  resetToStaples: () => void;
}

const FridgeContext = createContext<FridgeContextValue | null>(null);

export function FridgeProvider({ children }: { children: ReactNode }) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(loadInitialSelection);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...selectedIds]));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [selectedIds]);

  const toggleIngredient = useCallback((id: string) => {
    if (!VALID_IDS.has(id)) return;
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const resetToStaples = useCallback(() => {
    setSelectedIds(new Set(DEFAULT_STAPLE_IDS));
  }, []);

  const isSelected = useCallback((id: string) => selectedIds.has(id), [selectedIds]);

  const value = useMemo<FridgeContextValue>(() => {
    let stapleSelectedCount = 0;
    for (const id of selectedIds) {
      if (STAPLE_SET.has(id)) stapleSelectedCount += 1;
    }
    return {
      selectedIds,
      selectedCount: selectedIds.size,
      mainSelectedCount: selectedIds.size - stapleSelectedCount,
      stapleSelectedCount,
      isSelected,
      toggleIngredient,
      resetToStaples,
    };
  }, [selectedIds, isSelected, toggleIngredient, resetToStaples]);

  return <FridgeContext.Provider value={value}>{children}</FridgeContext.Provider>;
}

export function useFridge(): FridgeContextValue {
  const context = useContext(FridgeContext);
  if (!context) {
    throw new Error('useFridge must be used inside a FridgeProvider');
  }
  return context;
}
