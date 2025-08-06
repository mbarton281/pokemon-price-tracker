# Library Directory

This directory contains utility functions, scraping logic, and business logic for the Pokémon Price Tracker.

## Structure

### `/scrapers/` (moved to `/server/scrapers/`)
Contains web scraping logic for different retailers:
- `pokemon-center-canada.ts` - Scraper for Pokémon Center Canada (server-side only)

### `/utils/`
Contains utility functions and helpers:
- `storage.ts` - localStorage management for favorites and alerts
- `helpers.ts` - Common utility functions (formatting, filtering, etc.)

## Usage

```typescript
import { StorageManager, formatPrice } from '@/lib';
import { PokemonCenterCanadaScraper } from '@/server/scrapers/pokemon-center-canada';

// Use scraper (server-side only)
const scraper = new PokemonCenterCanadaScraper();
const result = await scraper.scrapeCards();

// Use storage
StorageManager.addFavorite('card-id');

// Use helpers
const formattedPrice = formatPrice(29.99);
```

## Adding New Scrapers

1. Create a new file in `/server/scrapers/`
2. Implement the scraper class with `scrapeCards()` and `searchCards()` methods
3. Return data in the `ScrapingResult` format
4. Import directly in API routes (no re-export needed for server-side code) 