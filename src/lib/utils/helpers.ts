import { PokemonCard, ScrapedCardData } from '@/types';

export const formatPrice = (price: number, currency: string = 'CAD'): string => {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
};

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

export const generateCardId = (title: string, retailer: string): string => {
  return `${retailer}-${title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
};

export const transformScrapedDataToCard = (
  scrapedData: ScrapedCardData,
  retailer: string
): PokemonCard => {
  return {
    id: generateCardId(scrapedData.title, retailer),
    title: scrapedData.title,
    price: scrapedData.price,
    currency: 'CAD',
    url: scrapedData.url,
    imageUrl: scrapedData.imageUrl,
    retailer,
    inStock: scrapedData.inStock,
    lastUpdated: new Date(),
  };
};

// Removed card type filtering since we only support single cards now

export const searchCards = (cards: PokemonCard[], query: string): PokemonCard[] => {
  if (!query.trim()) return cards;
  
  const searchTerm = query.toLowerCase();
  return cards.filter(card => 
    card.title.toLowerCase().includes(searchTerm) ||
    card.retailer.toLowerCase().includes(searchTerm)
  );
};

export const sortCardsByPrice = (cards: PokemonCard[], ascending: boolean = true): PokemonCard[] => {
  return [...cards].sort((a, b) => {
    return ascending ? a.price - b.price : b.price - a.price;
  });
};

export const sortCardsByDate = (cards: PokemonCard[], ascending: boolean = false): PokemonCard[] => {
  return [...cards].sort((a, b) => {
    const dateA = new Date(a.lastUpdated).getTime();
    const dateB = new Date(b.lastUpdated).getTime();
    return ascending ? dateA - dateB : dateB - dateA;
  });
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}; 