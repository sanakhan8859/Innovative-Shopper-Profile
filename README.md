# Intelligent Shopper Profile Dashboard

A reimagined shopper profile that transforms a static information page into an intelligent shopping companion. This application reveals personalized shopping patterns, style preferences, and actionable insights that help users make smarter purchase decisions.

## 🎨 Design Philosophy

**Modern Editorial meets Data Visualization**

Blending the sophistication of editorial design (cream backgrounds, serif typography, elegant spacing) with the clarity of data visualization (charts, timelines, pattern recognition). This creates a premium, magazine-like experience that makes shopping data feel aspirational rather than transactional.

## ✨ Key Features

### 1. **Style DNA Card**
A visual fingerprint of the user's aesthetic preferences:
- Color palette analysis with interactive color swatches
- Favorite brands showcase
- Price range comfort zone visualization

### 2. **Wardrobe Composition Wheel**
Interactive radial chart breaking down wardrobe by category:
- Visual breakdown by category (Tops, Bottoms, Shoes, etc.)
- Click to explore detailed category insights
- Real-time wear frequency data

### 3. **Shopping Rhythm Timeline**
Interactive timeline showing purchase patterns:
- Seasonal trends visualization
- Spending cycle analysis
- Visual density indicators for purchase frequency

### 4. **Taste Evolution Gallery**
Chronological grid of past purchases:
- Mark items as "still love" or "regret"
- Track style progression over time
- Visual purchase history with sentiment tracking

### 5. **Smart Recommendations Engine**
Contextual prompts based on actual behavior:
- Gap analysis (e.g., "You haven't bought winter boots in 3 years")
- Color palette suggestions
- Seasonal recommendations
- New brand discoveries

### 6. **Sustainability Scorecard**
Transparent metrics on conscious shopping:
- Cost-per-wear calculations
- Return rate tracking
- Carbon footprint monitoring
- Brand ethics alignment

### 7. **Smart Wishlist with Memory**
Price tracking and purchase intent monitoring:
- Historical price tracking
- "You've been watching this for X months" insights
- Price drop notifications
- Purchase probability indicators

### 8. **Shopping Goals Tracker**
Set and track intentional shopping goals:
- Build capsule wardrobe
- Support local brands
- Reduce impulse purchases
- Visual progress tracking

### 9. **Onboarding Flow**
First-time user experience with 5-7 questions:
- Style preferences assessment
- Shopping goals identification
- Values alignment
- Initial profile seeding

## 🎯 Design System

### Typography
- **Display/Headings**: Fraunces (sophisticated serif)
- **Body Text**: Manrope (warm, humanist sans-serif)
- **Data/Metrics**: JetBrains Mono (monospaced for precision)

### Color Palette
- **Cream**: `#F7F3EE` - Primary background
- **Charcoal**: `#2B2B2B` - Primary text
- **Terracotta**: `#D97757` - Accent color
- **Sage**: `#8BA888` - Secondary accent
- **Ochre**: `#CA8A04` - Tertiary accent
- **Slate**: `#64748B` - Muted text

### Layout Principles
- Asymmetrical grid with generous whitespace (80-120px gaps)
- Bento-box style cards with rounded corners (16px radius)
- Soft shadows for depth (`0 4px 24px rgba(0,0,0,0.06)`)
- Noise texture overlay for premium feel

### Motion Design
- Entrance choreography with staggered delays (100ms between cards)
- Hover states with lift effect (`translateY(-4px)`)
- Smooth transitions (`cubic-bezier(0.4, 0, 0.2, 1)`)
- Data visualization animations (charts fill, nodes appear sequentially)

## 🏗️ Architecture

### Component Structure
```
src/
├── components/
│   └── shopper/
│       ├── ShopperProfile.tsx          # Main dashboard
│       ├── OnboardingFlow.tsx          # First-time user experience
│       ├── StyleDNACard.tsx            # Color & brand preferences
│       ├── WardrobeComposition.tsx     # Category breakdown
│       ├── ShoppingRhythm.tsx          # Timeline visualization
│       ├── TasteEvolution.tsx          # Purchase history gallery
│       ├── SustainabilityScorecard.tsx # Environmental metrics
│       ├── SmartWishlist.tsx           # Price-tracked wishlist
│       ├── GoalTracker.tsx             # Goal progress tracking
│       └── SmartRecommendations.tsx    # Contextual suggestions
├── data/
│   └── mockData.ts                     # Sample data for demo
└── types/
    └── shopper.ts                      # TypeScript interfaces
```

## 🚀 Tech Stack

- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS with custom design tokens
- **Animations**: Framer Motion
- **Charts**: Recharts
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Type Safety**: TypeScript

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🎭 Usage

The application automatically displays the onboarding flow for first-time users. Once completed, users see their personalized dashboard with all components.

### Mock Data
The application includes comprehensive mock data demonstrating:
- 8 sample purchases with sentiment tracking
- 6 wardrobe categories with percentages
- 4 months of shopping timeline data
- 3 wishlist items with price history
- 2 active shopping goals
- Sustainability metrics and recommendations

## 🎨 Customization

### Adding New Components
Each component is modular and accepts props for customization:

```tsx
<StyleDNACard
  colors={userColors}
  brands={userBrands}
  priceRange={userPriceRange}
  onColorClick={(color) => handleColorClick(color)}
/>
```

### Theming
Custom colors are defined in `src/index.css` as CSS variables:

```css
:root {
  --cream: 31 33% 96%;
  --charcoal: 0 0% 17%;
  --terracotta: 14 60% 58%;
  --sage: 140 24% 58%;
  --ochre: 45 78% 58%;
  --slate: 215 16% 47%;
}
```

## 🎯 Key Interactions

1. **Color Exploration**: Click any color in Style DNA to drill into items
2. **Category Insights**: Click wardrobe categories for detailed breakdowns
3. **Timeline Navigation**: Click timeline nodes to explore specific periods
4. **Sentiment Tracking**: Mark purchases as "love" or "regret"
5. **Goal Management**: Track progress toward shopping intentions
6. **Recommendation Actions**: Explore contextual shopping suggestions

## 📱 Responsive Design

The dashboard is fully responsive with breakpoints for:
- Mobile (< 640px)
- Tablet (640px - 1024px)
- Desktop (> 1024px)

All components adapt gracefully across screen sizes with optimized layouts and touch-friendly interactions.

## 🎉 Future Enhancements

- Backend integration for real user data
- Social sharing of Style Reports
- Quarterly shopping reviews
- Advanced analytics and insights
- Integration with e-commerce platforms
- Privacy controls for data visibility
- Export functionality (PDF, CSV)

## 📄 License

This project is part of a demonstration of modern web application design and development practices.

---

Built with ❤️ using modern web technologies and thoughtful design principles.
