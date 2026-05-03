import { useState } from 'react';
import { useInventoryStore } from '../stores/inventoryStore';
import { formatCurrency } from '../utils/format';

export function InventoryPage() {
  const products = useInventoryStore(s => s.products);
  const categories = useInventoryStore(s => s.categories);
  const inventory = useInventoryStore(s => s.inventory);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');

  const filtered = products.filter(p => {
    const matchesCat = catFilter === 'all' || p.categoryId === catFilter;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="p-4 h-full overflow-y-auto">
      <h1 className="text-lg font-bold text-cyan-400 neon-text mb-4 uppercase tracking-wider">Inventory</h1>

      <div className="flex gap-2 mb-4 flex-wrap">
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search products..."
          className="flex-1 min-w-40 bg-white/5 border border-white/10 rounded px-3 py-1.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-cyan-500/50"
        />
        <select
          value={catFilter}
          onChange={e => setCatFilter(e.target.value)}
          className="bg-white/5 border border-white/10 rounded px-2 py-1.5 text-white text-sm focus:outline-none"
        >
          <option value="all">All Categories</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-gray-500 border-b border-white/10">
              <th className="text-left pb-2 font-medium">Product</th>
              <th className="text-left pb-2 font-medium">Category</th>
              <th className="text-right pb-2 font-medium">Price</th>
              <th className="text-right pb-2 font-medium">Stock</th>
              <th className="text-right pb-2 font-medium">Low Stock</th>
              <th className="text-center pb-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.map(product => {
              const inv = inventory.find(i => i.productId === product.id);
              const qty = inv?.stock ?? 0;
              const low = inv?.lowStockThreshold ?? 10;
              const isLow = qty <= low;
              return (
                <tr key={product.id} className="hover:bg-white/5">
                  <td className="py-2 text-white">{product.name}</td>
                  <td className="py-2 text-gray-400">{categories.find(c => c.id === product.categoryId)?.name}</td>
                  <td className="py-2 text-right text-cyan-400">{formatCurrency(product.price)}</td>
                  <td className={`py-2 text-right ${isLow ? 'text-red-400' : 'text-white'}`}>{qty}</td>
                  <td className="py-2 text-right text-gray-500">{low}</td>
                  <td className="py-2 text-center">
                    <span className={`px-1.5 py-0.5 rounded text-xs ${
                      !product.stock ? 'bg-red-400/20 text-red-400' :
                      isLow ? 'bg-yellow-400/20 text-yellow-400' :
                      'bg-green-400/20 text-green-400'
                    }`}>
                      {!product.stock ? 'Unavailable' : isLow ? 'Low' : 'OK'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
