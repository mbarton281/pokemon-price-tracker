'use client';

import { useState } from 'react';
import { ScrapedCardData } from '@/types';
import { formatPrice } from '@/lib/utils/helpers';
import { StorageManager } from '@/lib/utils/storage';

interface SearchCardProps {
  card: ScrapedCardData;
  onFavoriteToggle?: (cardId: string, isFavorite: boolean) => void;
  onAlertToggle?: (cardId: string, targetPrice: number) => void;
  showActions?: boolean;
}

export default function SearchCard({ 
  card, 
  onFavoriteToggle, 
  onAlertToggle, 
  showActions = true 
}: SearchCardProps) {
  // Generate a unique ID for the card based on title and source
  const cardId = `${card.source}-${card.title.replace(/\s+/g, '-').toLowerCase()}`;
  
  const [isFavorite, setIsFavorite] = useState(StorageManager.isFavorite(cardId));
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [alertPrice, setAlertPrice] = useState('');

  const handleFavoriteToggle = () => {
    const newFavoriteState = !isFavorite;
    setIsFavorite(newFavoriteState);
    
    if (newFavoriteState) {
      StorageManager.addFavorite(cardId);
    } else {
      StorageManager.removeFavorite(cardId);
    }
    
    onFavoriteToggle?.(cardId, newFavoriteState);
  };

  const handleAlertSubmit = () => {
    const price = parseFloat(alertPrice);
    if (price > 0) {
      StorageManager.addAlert(cardId, price);
      onAlertToggle?.(cardId, price);
      setShowAlertModal(false);
      setAlertPrice('');
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 overflow-hidden border border-gray-100">
      {/* Card Image */}
      <div className="relative aspect-square bg-gray-50">
        {card.imageUrl ? (
          <img
            src={card.imageUrl}
            alt={card.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              // Show fallback when image fails to load
              const fallback = target.parentElement?.querySelector('.image-fallback') as HTMLElement;
              if (fallback) fallback.style.display = 'flex';
            }}
            onLoad={(e) => {
              // Hide fallback when image loads successfully
              const fallback = e.currentTarget.parentElement?.querySelector('.image-fallback') as HTMLElement;
              if (fallback) fallback.style.display = 'none';
            }}
          />
        ) : null}
        
        {/* Fallback Image */}
        <div className={`image-fallback w-full h-full flex items-center justify-center text-gray-400 ${card.imageUrl ? 'hidden' : 'flex'}`}>
          <div className="text-center">
            <svg className="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-xs text-gray-500">No Image</p>
          </div>
        </div>
        
        {/* Stock Status Badge */}
        <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium shadow-sm ${
          card.inStock 
            ? 'bg-green-100 text-green-800 border border-green-200' 
            : 'bg-red-100 text-red-800 border border-red-200'
        }`}>
          {card.inStock ? '✨ In Stock' : '❌ Out of Stock'}
        </div>

        {/* Source Badge */}
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium shadow-sm bg-blue-100 text-blue-800 border border-blue-200">
          {card.source}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6">
        <h3 className="font-bold text-gray-900 text-base leading-tight line-clamp-2 mb-3 min-h-[3rem]">
          {card.title}
        </h3>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-xl font-bold text-blue-600">
            {formatPrice(card.price, 'CAD')}
          </span>
          <span className="text-xs text-gray-500 capitalize bg-gray-100 px-2 py-1 rounded-full">
            Single
          </span>
        </div>
        
        <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            {card.source}
          </span>
          <span>Just now</span>
        </div>

        {/* Price History Placeholder */}
        <div className="mb-4 p-3 bg-gray-50 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-gray-700">📈 Price History</span>
            <span className="text-xs text-gray-500">Coming Soon</span>
          </div>
          <div className="h-16 bg-gray-200 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <svg className="w-6 h-6 mx-auto mb-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
              </svg>
              <p className="text-xs text-gray-500">Price Chart</p>
            </div>
          </div>
          
          {/* PriceCharting Link */}
          {card.priceChartingLink && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <a
                href={card.priceChartingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center text-xs text-blue-600 hover:text-blue-800 transition-colors"
              >
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                View Price History on PriceCharting
              </a>
            </div>
          )}
          
          {/* Debug info for future chart integration */}
          <div className="hidden">
            <p>Card ID: {cardId}</p>
            <p>Card Name: {card.title}</p>
            <p>Marketplace: {card.source}</p>
            <p>PriceCharting Link: {card.priceChartingLink}</p>
          </div>
        </div>

        {/* Actions */}
        {showActions && (
          <div className="flex gap-3 mb-4">
            <button
              onClick={handleFavoriteToggle}
              className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isFavorite
                  ? 'bg-red-100 text-red-700 hover:bg-red-200 border border-red-200'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
              }`}
            >
              {isFavorite ? '❤️ Remove' : '🤍 Favorite'}
            </button>
            
            <button
              onClick={() => setShowAlertModal(true)}
              className="flex-1 px-4 py-2.5 bg-blue-100 text-blue-700 rounded-xl text-sm font-medium hover:bg-blue-200 transition-all duration-200 border border-blue-200"
            >
              🔔 Alert
            </button>
          </div>
        )}

        {/* External Link */}
        <a
          href={card.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full px-4 py-2.5 bg-gray-900 text-white text-center rounded-xl text-sm font-medium hover:bg-gray-800 transition-all duration-200"
          aria-label={`View ${card.title} on ${card.source}`}
        >
          🛒 View Product
        </a>
      </div>

      {/* Alert Modal */}
      {showAlertModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-gray-100">
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔔</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Set Price Alert</h3>
              <p className="text-gray-600 text-sm">
                Get notified when the price drops below your target.
              </p>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Price (CAD)
              </label>
              <input
                type="number"
                value={alertPrice}
                onChange={(e) => setAlertPrice(e.target.value)}
                placeholder="Enter target price"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-base bg-white text-gray-900"
                step="0.01"
                min="0"
                style={{ color: '#111827' }}
              />
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={handleAlertSubmit}
                className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-all duration-200"
              >
                Set Alert
              </button>
              <button
                onClick={() => setShowAlertModal(false)}
                className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 transition-all duration-200 border border-gray-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 