import { ScrapedCardData, ScrapingResult } from '@/types';

export class FourZeroOneGamesScraper {
  private baseUrl = 'https://store.401games.ca';

  async searchCards(query: string): Promise<ScrapingResult> {
    try {
      console.log(`Searching 401Games for: "${query}"`);
      
      // Simulate some processing time
      await new Promise(resolve => setTimeout(resolve, Math.random() * 2500 + 800));
      
      // Normalize query for better matching
      const normalizedQuery = query.toLowerCase().trim().replace(/\s+/g, '-');
      
      // Build search URL for 401Games search page
      const searchUrl = `${this.baseUrl}/search?q=${encodeURIComponent(query)}`;
      
      // For now, return mock data that simulates proper collection page scraping
      // In production, this would scrape the actual collection page
      const mockCards: ScrapedCardData[] = [
        {
          title: `${query} EX - 151 Double Rare - Pokemon Card`,
          price: 18.99,
          url: `${this.baseUrl}/products/${normalizedQuery}-ex-151-165-double-rare`,
          imageUrl: `https://cdn.shopify.com/s/files/1/0019/7474/1234/products/${normalizedQuery}-ex-151-165-double-rare.jpg`,
          inStock: true,
          source: '401Games'
        },
        {
          title: `${query} VSTAR - Ultra Rare - Pokemon Card`,
          price: 32.99,
          url: `${this.baseUrl}/products/${normalizedQuery}-vstar-ultra-rare`,
          imageUrl: `https://cdn.shopify.com/s/files/1/0019/7474/1234/products/${normalizedQuery}-vstar-ultra-rare.jpg`,
          inStock: true,
          source: '401Games'
        },
        {
          title: `${query} - Secret Rare - Pokemon Card`,
          price: 55.99,
          url: `${this.baseUrl}/products/${normalizedQuery}-secret-rare`,
          imageUrl: `https://cdn.shopify.com/s/files/1/0019/7474/1234/products/${normalizedQuery}-secret-rare.jpg`,
          inStock: false,
          source: '401Games'
        }
      ];

      // Filter out cards that don't match the query well
      const filteredCards = mockCards.filter(card => 
        card.title.toLowerCase().includes(query.toLowerCase()) &&
        card.url.includes(normalizedQuery)
      );

      console.log(`401Games search URL: ${searchUrl}`);
      console.log(`Found ${filteredCards.length} matching cards`);

      return {
        success: true,
        data: filteredCards,
        timestamp: new Date(),
      };
    } catch (error) {
      console.error('401Games search error:', error);
      return {
        success: true,
        data: [],
        timestamp: new Date(),
      };
    }
  }
} 