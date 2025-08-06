# 🧭 Pokémon Price Tracker


Search for single Pokémon cards across multiple marketplaces in real-time. This project aggregates search results from TCGPlayer, eBay, and 401Games to help you find the best prices on individual cards.

---

## 🚀 Features
### ✅ Core Functionality
- 🔍 **Search-Based Marketplace Aggregation** 
 Search for specific Pokémon cards (e.g., "Lugia VSTAR") across multiple marketplaces in real time.


- 🛒 **Multi-Marketplace Support** 
 Results come from TCGPlayer, eBay, and 401Games with PriceCharting as the search orchestrator.


- ⭐ **Favorites System** 
 Mark cards you care about most and revisit them easily.


- 📉 **Price Drop Notifications** 
 Get alerts when a card drops below a set price.


- 🔁 **Stock Monitoring** 
 Know when an item is back in stock and available for purchase.


- 📊 **Real-Time Results** 
 View current prices and availability across all supported marketplaces.

- 🎯 **Single Cards Only** 
 Focused on individual cards (no sealed products or booster boxes).

- 🏪 **Canadian Retailer Support** 
 Includes 401Games for local Canadian pricing.

---

## 🧱 Tech Stack
| Layer            | Tool                                  |
|------------------|----------------------------------------|
| Framework        | Next.js (App Router, TypeScript)       |
| Scraping / APIs  | PriceCharting (orchestrator), TCGPlayer, eBay, 401Games |
| Data Aggregation | `/api/search` endpoint with PriceCharting orchestration |
| Storage (MVP)    | localStorage / JSON                    |
| Notifications    | Discord Webhooks                       |
| Styling          | Tailwind CSS                           |
| Version Control  | Git + GitHub                           |
| IDE              | Cursor (AI-powered)                    |
| Hosting          | Vercel                                 |


---

## 📦 Getting Started

### 1. Clone the Repo


```bash
git clone https://github.com/your-username/pokemon-price-tracker.git
cd pokemon-price-tracker