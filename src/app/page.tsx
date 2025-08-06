'use client';

import { useState, useEffect, useCallback } from 'react';
import { SearchCard, SearchBar, FilterBar } from '@/components';
import { ScrapedCardData } from '@/types';
import { StorageManager } from '@/lib';

export default function Home() {
  const [cards, setCards] = useState<ScrapedCardData[]>([]);
  const [filteredCards, setFilteredCards] = useState<ScrapedCardData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [lastExecutedQuery, setLastExecutedQuery] = useState('');
  const [sortBy, setSortBy] = useState('price-asc');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Search cards from multiple marketplaces - memoized to prevent recreation
  const searchCards = useCallback(async (query: string) => {
    if (!query.trim()) {
      setCards([]);
      setFilteredCards([]);
      setLastExecutedQuery('');
      return;
    }

    // Prevent duplicate searches
    if (query === lastExecutedQuery) {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setLastExecutedQuery(query);
      
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to search cards');
      }
      
      setCards(result.data || []);
      
    } catch (err) {
      console.error('Error searching cards:', err);
      setError(err instanceof Error ? err.message : 'Failed to search cards');
      setCards([]);
    } finally {
      setLoading(false);
    }
  }, [lastExecutedQuery]);

  // Apply filters and sorting
  useEffect(() => {
    let filtered = [...cards];
    
    // Apply favorites filter
    if (showFavoritesOnly) {
      const favorites = StorageManager.getFavorites();
      const favoriteIds = favorites.map(fav => fav.cardId);
      filtered = filtered.filter(card => {
        const cardId = `${card.source}-${card.title.replace(/\s+/g, '-').toLowerCase()}`;
        return favoriteIds.includes(cardId);
      });
    }
    
    // Apply sorting
    switch (sortBy) {
      case 'price-asc':
        filtered = filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered = filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        filtered = filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'name-desc':
        filtered = filtered.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        filtered = filtered.sort((a, b) => a.price - b.price);
    }
    
    setFilteredCards(filtered);
  }, [cards, showFavoritesOnly, sortBy]);

  // Handle search - memoized to prevent unnecessary re-renders
  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    searchCards(query);
  }, [searchCards]);

  const handleFavoriteToggle = (cardId: string, isFavorite: boolean) => {
    console.log(`Card ${cardId} ${isFavorite ? 'added to' : 'removed from'} favorites`);
  };

  const handleAlertToggle = (cardId: string, targetPrice: number) => {
    console.log(`Alert set for card ${cardId} at price ${targetPrice}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">🧭 Pokémon Price Tracker</h1>
              <p className="text-gray-600 mt-1">Search for single cards across multiple marketplaces</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">🔍 Search-driven • 🛒 Multi-marketplace • 📊 Real-time prices</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Section */}
        <div className="mb-8">
          <SearchBar 
            onSearch={handleSearch}
            placeholder="Search for a card (e.g., 'Lugia VSTAR', 'Charizard')"
            className="mb-6"
          />
          
          {/* Filter Bar */}
          <FilterBar
            sortBy={sortBy}
            onSortChange={setSortBy}
            showFavoritesOnly={showFavoritesOnly}
            onFavoritesToggle={setShowFavoritesOnly}
            className="mb-6"
          />
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {/* Loading State */}
          {loading && (
            <div className="text-center py-12">
              <div className="inline-flex items-center px-4 py-2 font-semibold leading-6 text-sm shadow rounded-md text-white bg-blue-500 hover:bg-blue-400 transition ease-in-out duration-150 cursor-not-allowed">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                🔍 Searching across TCGPlayer, eBay, and 401Games...
              </div>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="text-center py-12">
              <div className="inline-flex items-center px-4 py-2 font-semibold leading-6 text-sm shadow rounded-md text-white bg-red-500">
                ❌ {error}
              </div>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && cards.length === 0 && searchQuery && (
            <div className="text-center py-12">
              <div className="inline-flex items-center px-4 py-2 font-semibold leading-6 text-sm shadow rounded-md text-gray-700 bg-gray-100">
                🔍 No cards found for "{searchQuery}". Try a different search term.
              </div>
            </div>
          )}

          {/* Welcome State */}
          {!loading && !error && cards.length === 0 && !searchQuery && (
            <div className="text-center py-12">
              <div className="max-w-md mx-auto">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Search for Pokémon Cards</h3>
                <p className="text-gray-600 mb-6">
                  Enter a card name above to search across TCGPlayer, eBay, and 401Games for the best prices on single cards.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-gray-500">
                  <div className="bg-white p-4 rounded-xl shadow-sm">
                    <div className="font-semibold mb-1">🃏 TCGPlayer</div>
                    <div>Official marketplace prices</div>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm">
                    <div className="font-semibold mb-1">🛒 eBay</div>
                    <div>Auction and buy-it-now</div>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm">
                    <div className="font-semibold mb-1">🏪 401Games</div>
                    <div>Canadian retailer</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Results Grid */}
          {!loading && !error && filteredCards.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Found {filteredCards.length} card{filteredCards.length !== 1 ? 's' : ''} for "{searchQuery}"
                </h2>
                <div className="text-sm text-gray-500">
                  Showing results from multiple marketplaces
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredCards.map((card, index) => (
                  <SearchCard
                    key={`${card.source}-${index}`}
                    card={card}
                    onFavoriteToggle={handleFavoriteToggle}
                    onAlertToggle={handleAlertToggle}
                    showActions={true}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
