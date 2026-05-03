import { useInventoryStore } from '../../stores/inventoryStore';
import { usePosStore } from '../../stores/posStore';

export function CategorySelector() {
  const categories = useInventoryStore(s => s.categories);
  const { selectedCategory, setCategory } = usePosStore();

  return (
    <div className="flex flex-col gap-1 p-2 h-full overflow-y-auto">
      <button
        onClick={() => setCategory(null)}
        className={`px-3 py-2 rounded text-sm font-medium text-left transition-all ${
          selectedCategory === null
            ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
            : 'text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10'
        }`}
      >
        <span className="mr-2">🌐</span>All
      </button>
      {categories.map(cat => (
        <button
          key={cat.id}
          onClick={() => setCategory(cat.id)}
          className={`px-3 py-2 rounded text-sm font-medium text-left transition-all ${
            selectedCategory === cat.id
              ? 'border text-white'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
          style={selectedCategory === cat.id ? {
            backgroundColor: `${cat.color}22`,
            borderColor: `${cat.color}66`,
            color: cat.color,
          } : {}}
        >
          <span className="mr-2">{cat.icon}</span>{cat.name}
        </button>
      ))}
    </div>
  );
}
