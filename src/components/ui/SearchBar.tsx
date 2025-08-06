'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { debounce } from '@/lib/utils/helpers';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  className?: string;
}

export default function SearchBar({ 
  onSearch, 
  placeholder = "Search for cards...",
  className = ""
}: SearchBarProps) {
  const [query, setQuery] = useState('');

  // Create a stable debounced search function
  const debouncedSearch = useMemo(
    () => debounce(onSearch, 600),
    [onSearch]
  );

  useEffect(() => {
    if (query.trim()) {
      debouncedSearch(query);
    } else {
      // Clear results immediately if query is empty
      onSearch('');
    }
  }, [query, debouncedSearch, onSearch]);

  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <span className="text-gray-400 text-lg">🔍</span>
      </div>
      
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="block w-full pl-12 pr-12 py-3 border border-gray-300 rounded-xl leading-5 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-base shadow-sm"
        placeholder={placeholder}
        style={{ color: '#1f2937' }}
      />
      
      {query && (
        <button
          onClick={() => setQuery('')}
          className="absolute inset-y-0 right-0 pr-4 flex items-center"
        >
          <span className="text-gray-400 hover:text-gray-600 text-lg">✕</span>
        </button>
      )}
    </div>
  );
} 