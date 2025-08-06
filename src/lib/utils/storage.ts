import { PokemonCard, PriceAlert, FavoriteCard } from '@/types';

const STORAGE_KEYS = {
  FAVORITES: 'pokemon-tracker-favorites',
  ALERTS: 'pokemon-tracker-alerts',
  CARDS: 'pokemon-tracker-cards',
} as const;

export class StorageManager {
  // Favorites management
  static getFavorites(): FavoriteCard[] {
    if (typeof window === 'undefined') return [];
    
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error reading favorites from localStorage:', error);
      return [];
    }
  }

  static addFavorite(cardId: string): void {
    if (typeof window === 'undefined') return;
    
    try {
      const favorites = this.getFavorites();
      const existingIndex = favorites.findIndex(fav => fav.cardId === cardId);
      
      if (existingIndex === -1) {
        favorites.push({
          id: crypto.randomUUID(),
          cardId,
          addedAt: new Date(),
        });
        localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
      }
    } catch (error) {
      console.error('Error adding favorite to localStorage:', error);
    }
  }

  static removeFavorite(cardId: string): void {
    if (typeof window === 'undefined') return;
    
    try {
      const favorites = this.getFavorites();
      const filtered = favorites.filter(fav => fav.cardId !== cardId);
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error removing favorite from localStorage:', error);
    }
  }

  static isFavorite(cardId: string): boolean {
    const favorites = this.getFavorites();
    return favorites.some(fav => fav.cardId === cardId);
  }

  // Price alerts management
  static getAlerts(): PriceAlert[] {
    if (typeof window === 'undefined') return [];
    
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ALERTS);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error reading alerts from localStorage:', error);
      return [];
    }
  }

  static addAlert(cardId: string, targetPrice: number): void {
    if (typeof window === 'undefined') return;
    
    try {
      const alerts = this.getAlerts();
      const existingIndex = alerts.findIndex(alert => alert.cardId === cardId);
      
      if (existingIndex === -1) {
        alerts.push({
          id: crypto.randomUUID(),
          cardId,
          targetPrice,
          isActive: true,
          createdAt: new Date(),
        });
        localStorage.setItem(STORAGE_KEYS.ALERTS, JSON.stringify(alerts));
      } else {
        // Update existing alert
        alerts[existingIndex].targetPrice = targetPrice;
        alerts[existingIndex].isActive = true;
        localStorage.setItem(STORAGE_KEYS.ALERTS, JSON.stringify(alerts));
      }
    } catch (error) {
      console.error('Error adding alert to localStorage:', error);
    }
  }

  static removeAlert(cardId: string): void {
    if (typeof window === 'undefined') return;
    
    try {
      const alerts = this.getAlerts();
      const filtered = alerts.filter(alert => alert.cardId !== cardId);
      localStorage.setItem(STORAGE_KEYS.ALERTS, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error removing alert from localStorage:', error);
    }
  }

  static getAlertForCard(cardId: string): PriceAlert | null {
    const alerts = this.getAlerts();
    return alerts.find(alert => alert.cardId === cardId) || null;
  }

  // Cached cards management
  static cacheCards(cards: PokemonCard[]): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(STORAGE_KEYS.CARDS, JSON.stringify(cards));
    } catch (error) {
      console.error('Error caching cards to localStorage:', error);
    }
  }

  static getCachedCards(): PokemonCard[] {
    if (typeof window === 'undefined') return [];
    
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.CARDS);
      if (!stored) return [];
      
      const cards = JSON.parse(stored);
      // Convert string dates back to Date objects
      return cards.map((card: any) => ({
        ...card,
        lastUpdated: new Date(card.lastUpdated),
      }));
    } catch (error) {
      console.error('Error reading cached cards from localStorage:', error);
      return [];
    }
  }

  static clearCache(): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.removeItem(STORAGE_KEYS.CARDS);
    } catch (error) {
      console.error('Error clearing cache from localStorage:', error);
    }
  }
} 