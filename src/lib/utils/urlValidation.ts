/**
 * URL validation utilities for scraped marketplace data
 */

export interface UrlValidationResult {
  isValid: boolean;
  isProductPage: boolean;
  reason?: string;
}

/**
 * Validate that a URL points to a product page, not a search or homepage
 */
export function validateProductUrl(url: string, marketplace: string): UrlValidationResult {
  try {
    const urlObj = new URL(url);
    
    // Check for common non-product patterns
    const invalidPatterns = [
      '/search',
      '/collections',
      '/category',
      '/browse',
      '/home',
      '/index',
      '?q=',
      'search?',
      'filter=',
      'sort='
    ];
    
    const pathname = urlObj.pathname.toLowerCase();
    const search = urlObj.search.toLowerCase();
    
    // Check if URL contains invalid patterns
    for (const pattern of invalidPatterns) {
      if (pathname.includes(pattern) || search.includes(pattern)) {
        return {
          isValid: false,
          isProductPage: false,
          reason: `URL contains invalid pattern: ${pattern}`
        };
      }
    }
    
    // Marketplace-specific validation
    switch (marketplace.toLowerCase()) {
      case 'tcgplayer':
        return validateTCGPlayerUrl(urlObj);
      case 'ebay':
        return validateEbayUrl(urlObj);
      case '401games':
        return validate401GamesUrl(urlObj);
      case 'pricecharting':
        return validatePriceChartingUrl(urlObj);
      default:
        return {
          isValid: true,
          isProductPage: true
        };
    }
  } catch (error) {
    return {
      isValid: false,
      isProductPage: false,
      reason: 'Invalid URL format'
    };
  }
}

function validateTCGPlayerUrl(urlObj: URL): UrlValidationResult {
  const pathname = urlObj.pathname.toLowerCase();
  
  // TCGPlayer product URLs should contain /product/
  if (!pathname.includes('/product/')) {
    return {
      isValid: false,
      isProductPage: false,
      reason: 'TCGPlayer URL must contain /product/'
    };
  }
  
  return {
    isValid: true,
    isProductPage: true
  };
}

function validateEbayUrl(urlObj: URL): UrlValidationResult {
  const pathname = urlObj.pathname.toLowerCase();
  
  // eBay product URLs should contain /itm/
  if (!pathname.includes('/itm/')) {
    return {
      isValid: false,
      isProductPage: false,
      reason: 'eBay URL must contain /itm/'
    };
  }
  
  return {
    isValid: true,
    isProductPage: true
  };
}

function validate401GamesUrl(urlObj: URL): UrlValidationResult {
  const pathname = urlObj.pathname.toLowerCase();
  
  // 401Games product URLs should contain /products/
  if (!pathname.includes('/products/')) {
    return {
      isValid: false,
      isProductPage: false,
      reason: '401Games URL must contain /products/'
    };
  }
  
  return {
    isValid: true,
    isProductPage: true
  };
}

function validatePriceChartingUrl(urlObj: URL): UrlValidationResult {
  const pathname = urlObj.pathname.toLowerCase();
  
  // PriceCharting URLs should contain /game/ and card-specific paths
  if (!pathname.includes('/game/')) {
    return {
      isValid: false,
      isProductPage: false,
      reason: 'PriceCharting URL must contain /game/'
    };
  }
  
  return {
    isValid: true,
    isProductPage: true
  };
}

/**
 * Validate image URLs to ensure they correspond to the card
 */
export function validateImageUrl(imageUrl: string, cardName: string): boolean {
  if (!imageUrl) return false;
  
  try {
    const urlObj = new URL(imageUrl);
    const pathname = urlObj.pathname.toLowerCase();
    const normalizedCardName = cardName.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    // Check if image URL contains card name or common image patterns
    return pathname.includes(normalizedCardName) || 
           pathname.includes('card') ||
           pathname.includes('product') ||
           pathname.includes('image');
  } catch {
    return false;
  }
}

/**
 * Clean and normalize a URL for consistency
 */
export function normalizeUrl(url: string, marketplace: string): string {
  try {
    const urlObj = new URL(url);
    
    // Remove tracking parameters
    const trackingParams = ['utm_source', 'utm_medium', 'utm_campaign', 'ref', 'source'];
    trackingParams.forEach(param => {
      urlObj.searchParams.delete(param);
    });
    
    return urlObj.toString();
  } catch {
    return url;
  }
} 