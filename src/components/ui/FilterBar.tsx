'use client';

interface FilterBarProps {
  sortBy: string;
  onSortChange: (sort: string) => void;
  showFavoritesOnly: boolean;
  onFavoritesToggle: (show: boolean) => void;
  className?: string;
}

export default function FilterBar({
  sortBy,
  onSortChange,
  showFavoritesOnly,
  onFavoritesToggle,
  className = ""
}: FilterBarProps) {
  return (
    <div className={`flex flex-wrap gap-6 items-center ${className}`}>
      {/* Sort Options */}
      <div className="flex items-center space-x-3">
        <label className="text-sm font-medium text-gray-700">📊 Sort by:</label>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="block pl-4 pr-10 py-2.5 text-base border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 rounded-xl shadow-sm"
          style={{ color: '#1f2937' }}
        >
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name-asc">Name: A to Z</option>
          <option value="name-desc">Name: Z to A</option>
        </select>
      </div>

      {/* Favorites Toggle */}
      <div className="flex items-center space-x-3">
        <label className="flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={showFavoritesOnly}
            onChange={(e) => onFavoritesToggle(e.target.checked)}
            className="h-5 w-5 text-blue-600 focus:ring-2 focus:ring-blue-500 border-gray-300 rounded"
          />
          <span className="ml-2 text-sm font-medium text-gray-700">❤️ Favorites Only</span>
        </label>
      </div>
    </div>
  );
} 