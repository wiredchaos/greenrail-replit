import { create } from 'zustand';
import { Product } from '../models';

type ViewType = 'landing' | 'pos' | 'orders' | 'inventory' | 'customers' | 'settings';

interface PosStore {
  currentView: ViewType;
  selectedCategory: string | null;
  searchQuery: string;
  selectedProduct: Product | null;
  setView: (view: ViewType) => void;
  setCategory: (categoryId: string | null) => void;
  setSearch: (query: string) => void;
  selectProduct: (product: Product | null) => void;
}

export const usePosStore = create<PosStore>((set) => ({
  currentView: 'landing',
  selectedCategory: null,
  searchQuery: '',
  selectedProduct: null,
  setView: (view) => set({ currentView: view }),
  setCategory: (categoryId) => set({ selectedCategory: categoryId }),
  setSearch: (query) => set({ searchQuery: query }),
  selectProduct: (product) => set({ selectedProduct: product }),
}));
