export interface PokemonCard {
  id: string;
  title: string;
  price: number;
  currency: string;
  url: string;
  imageUrl?: string;
  retailer: string;
  inStock: boolean;
  lastUpdated: Date;
}

export interface ScrapedCardData {
  title: string;
  price: number;
  url: string;
  imageUrl?: string;
  inStock: boolean;
  source: string;
  priceChartingLink?: string;
}

export interface PriceAlert {
  id: string;
  cardId: string;
  targetPrice: number;
  isActive: boolean;
  createdAt: Date;
}

export interface FavoriteCard {
  id: string;
  cardId: string;
  addedAt: Date;
}

export interface ScrapingResult {
  success: boolean;
  data?: ScrapedCardData[];
  error?: string;
  timestamp: Date;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: Date;
} 