import { create } from 'zustand';
import { InventoryEntry, Product, Category } from '../models';
import { inventory as mockInventory, products as mockProducts, categories as mockCategories } from '../data/mockData';

interface InventoryStore {
  inventory: InventoryEntry[];
  products: Product[];
  categories: Category[];
  updateStock: (productId: string, delta: number) => void;
  getProductById: (id: string) => Product | undefined;
  getCategoryById: (id: string) => Category | undefined;
}

export const useInventoryStore = create<InventoryStore>((set, get) => ({
  inventory: mockInventory,
  products: mockProducts,
  categories: mockCategories,
  updateStock: (productId, delta) => set((state) => ({
    inventory: state.inventory.map(entry =>
      entry.productId === productId
        ? { ...entry, stock: Math.max(0, entry.stock + delta), lastUpdated: new Date().toISOString() }
        : entry
    ),
    products: state.products.map(p =>
      p.id === productId ? { ...p, stock: Math.max(0, p.stock + delta) } : p
    ),
  })),
  getProductById: (id) => get().products.find(p => p.id === id),
  getCategoryById: (id) => get().categories.find(c => c.id === id),
}));
