import { Suspense, useCallback } from 'react';
import { Scene3D } from '../components/3d/Scene3D';
import { CategorySelector } from '../components/ui/CategorySelector';
import { ProductSearch } from '../components/ui/ProductSearch';
import { CartPanel } from '../components/ui/CartPanel';
import { useMobile } from '../hooks/useMobile';
import { useInventoryStore } from '../stores/inventoryStore';
import { usePosStore } from '../stores/posStore';
import { useCartStore } from '../stores/cartStore';
import { Product } from '../models';

export function POSWorkspace() {
  const isMobile = useMobile();
  const products = useInventoryStore(s => s.products);
  const selectedCategory = usePosStore(s => s.selectedCategory);
  const searchQuery = usePosStore(s => s.searchQuery);
  const addItem = useCartStore(s => s.addItem);

  const filteredProducts = products.filter(p => {
    const matchesCat = !selectedCategory || p.categoryId === selectedCategory;
    const matchesSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleProductClick = useCallback((product: Product) => {
    addItem(product);
  }, [addItem]);

  if (isMobile) {
    return (
      <div className="flex flex-col h-full">
        <div className="p-2 border-b border-cyan-500/20">
          <ProductSearch />
        </div>
        <CategorySelector />
        <div className="flex-1 overflow-hidden">
          <Suspense fallback={<div className="flex items-center justify-center h-full text-cyan-400">Loading 3D...</div>}>
            <Scene3D products={filteredProducts} onProductClick={handleProductClick} />
          </Suspense>
        </div>
        <div className="h-64 border-t border-cyan-500/20">
          <CartPanel />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full">
      <div className="w-36 shrink-0 border-r border-cyan-500/20 overflow-y-auto">
        <CategorySelector />
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="p-3 border-b border-cyan-500/20">
          <ProductSearch />
        </div>
        <div className="flex-1 overflow-hidden">
          <Suspense fallback={<div className="flex items-center justify-center h-full text-cyan-400">Loading 3D Scene...</div>}>
            <Scene3D products={filteredProducts} onProductClick={handleProductClick} />
          </Suspense>
        </div>
      </div>

      <div className="w-72 shrink-0 border-l border-cyan-500/20 overflow-hidden flex flex-col">
        <CartPanel />
      </div>
    </div>
  );
}
