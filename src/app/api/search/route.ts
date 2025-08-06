import { NextRequest, NextResponse } from 'next/server';
import { PriceChartingOrchestrator } from '@/server/scrapers/pricecharting-orchestrator';
import { ApiResponse, ScrapedCardData } from '@/types';
import { validateProductUrl, validateImageUrl, normalizeUrl } from '@/lib/utils/urlValidation';

// In-memory cache for search results
const searchCache = new Map<string, { data: ScrapedCardData[]; timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds
const SCRAPER_TIMEOUT = 10 * 1000; // 10 seconds timeout for each scraper

// Helper function to deduplicate and validate cards
function deduplicateCards(cards: ScrapedCardData[]): ScrapedCardData[] {
  const seen = new Set<string>();
  const uniqueCards: ScrapedCardData[] = [];
  
  for (const card of cards) {
    // Validate product URL
    const urlValidation = validateProductUrl(card.url, card.source);
    if (!urlValidation.isValid) {
      console.log(`Skipping invalid URL for ${card.title}: ${urlValidation.reason}`);
      continue;
    }
    
    // Validate image URL
    if (card.imageUrl && !validateImageUrl(card.imageUrl, card.title)) {
      console.log(`Skipping card with invalid image URL: ${card.title}`);
      continue;
    }
    
    // Normalize URL
    const normalizedUrl = normalizeUrl(card.url, card.source);
    
    // Create a key based on title and source to identify duplicates
    const key = `${card.source}-${card.title.toLowerCase().trim()}`;
    
    if (!seen.has(key)) {
      seen.add(key);
      uniqueCards.push({
        ...card,
        url: normalizedUrl
      });
    } else {
      // If we have a duplicate, keep the cheaper one
      const existingIndex = uniqueCards.findIndex(c => 
        `${c.source}-${c.title.toLowerCase().trim()}` === key
      );
      
      if (existingIndex !== -1 && card.price < uniqueCards[existingIndex].price) {
        uniqueCards[existingIndex] = {
          ...card,
          url: normalizedUrl
        }; // Replace with cheaper option
      }
    }
  }
  
  return uniqueCards;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    
    if (!query || query.trim().length === 0) {
      return NextResponse.json<ApiResponse<ScrapedCardData[]>>({
        success: false,
        error: 'Query parameter "q" is required',
        timestamp: new Date(),
      }, { status: 400 });
    }

    console.log(`Searching for: "${query}" via PriceCharting orchestrator`);

    // Check cache first
    const cacheKey = query.toLowerCase().trim();
    const cachedResult = searchCache.get(cacheKey);
    if (cachedResult && (Date.now() - cachedResult.timestamp) < CACHE_DURATION) {
      console.log(`Returning cached result for: "${query}"`);
      return NextResponse.json<ApiResponse<ScrapedCardData[]>>({
        success: true,
        data: cachedResult.data,
        timestamp: new Date(),
      });
    }

    // Initialize orchestrator
    const orchestrator = new PriceChartingOrchestrator();

    // Search via PriceCharting orchestrator with timeout
    const orchestratorResults = await Promise.race([
      orchestrator.searchCards(query),
      new Promise<never>((_, reject) => 
        setTimeout(() => reject(new Error('Orchestrator timeout')), SCRAPER_TIMEOUT * 2)
      )
    ]);

    // Process orchestrator results
    const allCards: ScrapedCardData[] = [];
    if (orchestratorResults.success) {
      allCards.push(...(orchestratorResults.data || []));
      console.log(`Orchestrator: Found ${orchestratorResults.data?.length || 0} cards across all marketplaces`);
    } else {
      console.log(`Orchestrator: Failed or timed out`);
    }

    console.log(`Found ${allCards.length} total cards across all marketplaces`);

    // Deduplicate and normalize results
    const deduplicatedCards = deduplicateCards(allCards);
    console.log(`After deduplication: ${deduplicatedCards.length} unique cards`);

    // Cache the results
    searchCache.set(cacheKey, {
      data: deduplicatedCards,
      timestamp: Date.now()
    });

    return NextResponse.json<ApiResponse<ScrapedCardData[]>>({
      success: true,
      data: deduplicatedCards,
      timestamp: new Date(),
    });

  } catch (error) {
    console.error('Search aggregation error:', error);
    
    return NextResponse.json<ApiResponse<ScrapedCardData[]>>({
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred',
      timestamp: new Date(),
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query } = body;
    
    if (!query || query.trim().length === 0) {
      return NextResponse.json<ApiResponse<ScrapedCardData[]>>({
        success: false,
        error: 'Query parameter is required',
        timestamp: new Date(),
      }, { status: 400 });
    }

    console.log(`Searching for: "${query}" via PriceCharting orchestrator`);

    // Check cache first
    const cacheKey = query.toLowerCase().trim();
    const cachedResult = searchCache.get(cacheKey);
    if (cachedResult && (Date.now() - cachedResult.timestamp) < CACHE_DURATION) {
      console.log(`Returning cached result for: "${query}"`);
      return NextResponse.json<ApiResponse<ScrapedCardData[]>>({
        success: true,
        data: cachedResult.data,
        timestamp: new Date(),
      });
    }

    // Initialize orchestrator
    const orchestrator = new PriceChartingOrchestrator();

    // Search via PriceCharting orchestrator with timeout
    const orchestratorResults = await Promise.race([
      orchestrator.searchCards(query),
      new Promise<never>((_, reject) => 
        setTimeout(() => reject(new Error('Orchestrator timeout')), SCRAPER_TIMEOUT * 2)
      )
    ]);

    // Process orchestrator results
    const allCards: ScrapedCardData[] = [];
    if (orchestratorResults.success) {
      allCards.push(...(orchestratorResults.data || []));
      console.log(`Orchestrator: Found ${orchestratorResults.data?.length || 0} cards across all marketplaces`);
    } else {
      console.log(`Orchestrator: Failed or timed out`);
    }

    console.log(`Found ${allCards.length} total cards across all marketplaces`);

    // Deduplicate and normalize results
    const deduplicatedCards = deduplicateCards(allCards);
    console.log(`After deduplication: ${deduplicatedCards.length} unique cards`);

    // Cache the results
    searchCache.set(cacheKey, {
      data: deduplicatedCards,
      timestamp: Date.now()
    });

    return NextResponse.json<ApiResponse<ScrapedCardData[]>>({
      success: true,
      data: deduplicatedCards,
      timestamp: new Date(),
    });

  } catch (error) {
    console.error('Search aggregation error:', error);
    
    return NextResponse.json<ApiResponse<ScrapedCardData[]>>({
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred',
      timestamp: new Date(),
    }, { status: 500 });
  }
} 