import { create } from "zustand";
import { persist } from "zustand/middleware";

export type SearchFilters = {
  query: string;
  minPrice: number | null;
  maxPrice: number | null;
  bedrooms: number | null;
  propertyType: string | null;
};

type SearchState = {
  filters: SearchFilters;
  setFilters: (filters: Partial<SearchFilters>) => void;
  resetFilters: () => void;
};

const defaultFilters: SearchFilters = {
  query: "",
  minPrice: null,
  maxPrice: null,
  bedrooms: null,
  propertyType: null,
};

export const useSearchStore = create<SearchState>()(
  persist(
    (set) => ({
      filters: defaultFilters,
      setFilters: (filters) =>
        set((state) => ({ filters: { ...state.filters, ...filters } })),
      resetFilters: () => set({ filters: defaultFilters }),
    }),
    { name: "haven-search-filters" }
  )
);
