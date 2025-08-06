import { ScrapedCardData, ScrapingResult } from '@/types';
import { TCGPlayerScraper } from './tcgplayer';
import { EbayScraper } from './ebay';
import { FourZeroOneGamesScraper } from './401games';

export interface PriceChartingCardInfo {
  name: string;
  set: string;
  number: string;
  rarity: string;
  priceChartingUrl: string;
  averagePrice?: number;
}

export class PriceChartingOrchestrator {
  private baseUrl = 'https://www.pricecharting.com';
  private tcgPlayerScraper = new TCGPlayerScraper();
  private ebayScraper = new EbayScraper();
  private fourZeroOneGamesScraper = new FourZeroOneGamesScraper();

  async searchCards(query: string): Promise<ScrapingResult> {
    try {
      console.log(`Orchestrating search for: "${query}" via PriceCharting`);
      
      // Step 1: Search PriceCharting to get card names and sets
      const cardInfos = await this.searchPriceCharting(query);
      
      if (cardInfos.length === 0) {
        console.log('No cards found on PriceCharting, returning empty results');
        return { success: true, data: [], timestamp: new Date() };
      }

      // Step 2: Search each marketplace for each card
      const allCards: ScrapedCardData[] = [];
      
      for (const cardInfo of cardInfos.slice(0, 3)) { // Limit to top 3 cards
        console.log(`Searching marketplaces for: ${cardInfo.name}`);
        
        const [tcgPlayerCards, ebayCards, fourZeroOneGamesCards] = await Promise.allSettled([
          this.tcgPlayerScraper.searchCards(cardInfo.name),
          this.ebayScraper.searchCards(cardInfo.name),
          this.fourZeroOneGamesScraper.searchCards(cardInfo.name)
        ]);

        // Process TCGPlayer results
        if (tcgPlayerCards.status === 'fulfilled' && tcgPlayerCards.value.success) {
          const cards = tcgPlayerCards.value.data?.slice(0, 3) || [];
          cards.forEach(card => {
            allCards.push({
              ...card,
              priceChartingLink: cardInfo.priceChartingUrl
            });
          });
        }

        // Process eBay results
        if (ebayCards.status === 'fulfilled' && ebayCards.value.success) {
          const cards = ebayCards.value.data?.slice(0, 3) || [];
          cards.forEach(card => {
            allCards.push({
              ...card,
              priceChartingLink: cardInfo.priceChartingUrl
            });
          });
        }

        // Process 401Games results
        if (fourZeroOneGamesCards.status === 'fulfilled' && fourZeroOneGamesCards.value.success) {
          const cards = fourZeroOneGamesCards.value.data?.slice(0, 3) || [];
          cards.forEach(card => {
            allCards.push({
              ...card,
              priceChartingLink: cardInfo.priceChartingUrl
            });
          });
        }
      }

      console.log(`Found ${allCards.length} total cards across all marketplaces`);
      return { success: true, data: allCards, timestamp: new Date() };
      
    } catch (error) {
      console.error('PriceCharting orchestrator error:', error);
      return { success: true, data: [], timestamp: new Date() };
    }
  }

  private async searchPriceCharting(query: string): Promise<PriceChartingCardInfo[]> {
    try {
      console.log(`Searching PriceCharting for: "${query}"`);
      
      // Simulate PriceCharting search
      await new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 500));
      
      // For now, return mock data that simulates PriceCharting search results
      // In production, this would scrape the actual search page
      const searchUrl = `${this.baseUrl}/search-products?type=prices&q=${encodeURIComponent(query)}`;
      
      const mockCardInfos: PriceChartingCardInfo[] = [
        {
          name: `${query} VSTAR`,
          set: 'Scarlet & Violet 151',
          number: '151/165',
          rarity: 'Ultra Rare',
          priceChartingUrl: `${this.baseUrl}/game/pokemon-scarlet-violet-151/${query.toLowerCase().replace(/\s+/g, '-')}-vstar`,
          averagePrice: 14.50
        },
        {
          name: `${query} EX`,
          set: 'Scarlet & Violet 151',
          number: '151/165',
          rarity: 'Secret Rare',
          priceChartingUrl: `${this.baseUrl}/game/pokemon-scarlet-violet-151/${query.toLowerCase().replace(/\s+/g, '-')}-ex`,
          averagePrice: 42.75
        },
        {
          name: `${query}`,
          set: 'Scarlet & Violet 151',
          number: '151/165',
          rarity: 'Common',
          priceChartingUrl: `${this.baseUrl}/game/pokemon-scarlet-violet-151/${query.toLowerCase().replace(/\s+/g, '-')}`,
          averagePrice: 1.25
        }
      ];

      console.log(`PriceCharting search URL: ${searchUrl}`);
      console.log(`Found ${mockCardInfos.length} card variants on PriceCharting`);

      return mockCardInfos;
      
    } catch (error) {
      console.error('PriceCharting search error:', error);
      return [];
    }
  }
} 