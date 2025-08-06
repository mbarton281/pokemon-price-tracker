export interface PriceHistoryPoint {
  date: string;
  price: number;
  source: string;
}

export interface PriceHistoryData {
  cardId: string;
  cardName: string;
  marketplace: string;
  data: PriceHistoryPoint[];
}

/**
 * Fetch price history for a specific card
 * Currently returns mock data, but ready for real API integration
 */
export async function fetchPriceHistory(
  cardName: string,
  marketplace: string
): Promise<PriceHistoryData> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Generate mock price history data
  const now = new Date();
  const data: PriceHistoryPoint[] = [];
  
  // Generate 30 days of mock data
  for (let i = 29; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    // Generate realistic price fluctuations
    const basePrice = 15.99;
    const variation = (Math.random() - 0.5) * 5; // ±$2.50 variation
    const price = Math.max(0.01, basePrice + variation);
    
    data.push({
      date: date.toISOString().split('T')[0],
      price: Math.round(price * 100) / 100,
      source: marketplace
    });
  }
  
  return {
    cardId: `${marketplace}-${cardName.toLowerCase().replace(/\s+/g, '-')}`,
    cardName,
    marketplace,
    data
  };
}

/**
 * Get price statistics from history data
 */
export function getPriceStats(data: PriceHistoryPoint[]) {
  if (data.length === 0) return null;
  
  const prices = data.map(point => point.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const avg = prices.reduce((sum, price) => sum + price, 0) / prices.length;
  const current = data[data.length - 1]?.price || 0;
  
  return {
    min: Math.round(min * 100) / 100,
    max: Math.round(max * 100) / 100,
    average: Math.round(avg * 100) / 100,
    current: Math.round(current * 100) / 100,
    trend: current > avg ? 'up' : current < avg ? 'down' : 'stable'
  };
} 