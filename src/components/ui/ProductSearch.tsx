import { usePosStore } from '../../stores/posStore';

export function ProductSearch() {
  const { searchQuery, setSearch } = usePosStore();

  return (
    <div className="relative flex-1">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400">⌕</span>
      <input
        type="text"
        value={searchQuery}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search products..."
        className="w-full pl-9 pr-4 py-2 bg-white/5 border border-cyan-500/20 rounded text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/60 text-sm"
      />
    </div>
  );
}
