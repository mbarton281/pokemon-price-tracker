# Server Directory

This directory contains server-side code that should not be imported by frontend components. This includes Puppeteer scrapers and other Node.js-specific utilities.

## Structure

### `/scrapers/`
Contains web scraping logic for different marketplaces:
- `pokemon-center-canada.ts` - Puppeteer-based scraper for Pokémon Center Canada (deprecated)
- `tcgplayer.ts` - TCGPlayer scraper for single cards
- `ebay.ts` - eBay scraper for single cards
- `401games.ts` - 401Games scraper for single cards

## Usage

```typescript
import { TCGPlayerScraper, EbayScraper, FourZeroOneGamesScraper } from '@/server';

// Use scrapers in API routes only
const tcgPlayerScraper = new TCGPlayerScraper();
const ebayScraper = new EbayScraper();
const fourZeroOneGamesScraper = new FourZeroOneGamesScraper();

const result = await tcgPlayerScraper.searchCards('Lugia VSTAR');
```

## Important Notes

- **Server-side only**: These modules use Node.js APIs like `fs`, `puppeteer`, etc.
- **No frontend imports**: Never import these modules in client-side code
- **API routes only**: Use these scrapers only in `/app/api/` routes
- **Type safety**: All scrapers return typed `ScrapingResult` objects

## Adding New Scrapers

1. Create a new file in `/scrapers/`
2. Implement the scraper class with `searchCards(query: string)` method
3. Return data in the `ScrapingResult` format with `source` field
4. Export the class from `/server/index.ts`
5. Import in API routes as needed 