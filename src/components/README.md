# Components Directory

This directory contains reusable UI components for the Pokémon Price Tracker.

## Structure

### `/ui/`
Contains reusable UI components:
- `Card.tsx` - Pokemon card display component with actions
- `SearchBar.tsx` - Search input with debounced search
- `FilterBar.tsx` - Filter and sort controls

## Usage

```typescript
import { Card, SearchBar, FilterBar } from '@/components';

// Use Card component
<Card 
  card={pokemonCard} 
  onFavoriteToggle={handleFavoriteToggle}
  onAlertToggle={handleAlertToggle}
/>

// Use SearchBar component
<SearchBar onSearch={handleSearch} />

// Use FilterBar component
<FilterBar 
  cardType={cardType}
  onCardTypeChange={setCardType}
  sortBy={sortBy}
  onSortChange={setSortBy}
  showFavoritesOnly={showFavoritesOnly}
  onFavoritesToggle={setShowFavoritesOnly}
/>
```

## Component Props

### Card
- `card: PokemonCard` - The card data to display
- `onFavoriteToggle?: (cardId: string, isFavorite: boolean) => void` - Favorite toggle callback
- `onAlertToggle?: (cardId: string, targetPrice: number) => void` - Alert toggle callback
- `showActions?: boolean` - Whether to show action buttons

### SearchBar
- `onSearch: (query: string) => void` - Search callback
- `placeholder?: string` - Input placeholder text
- `className?: string` - Additional CSS classes

### FilterBar
- `cardType: string` - Current card type filter
- `onCardTypeChange: (type: string) => void` - Card type change callback
- `sortBy: string` - Current sort option
- `onSortChange: (sort: string) => void` - Sort change callback
- `showFavoritesOnly: boolean` - Whether to show favorites only
- `onFavoritesToggle: (show: boolean) => void` - Favorites toggle callback
- `className?: string` - Additional CSS classes 