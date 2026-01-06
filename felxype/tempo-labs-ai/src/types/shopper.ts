export interface ShopperProfile {
  id: string;
  name: string;
  email: string;
  isFirstTime: boolean;
  onboardingComplete: boolean;
  preferences: StylePreferences;
  goals: ShoppingGoal[];
  privacySettings: PrivacySettings;
}

export interface StylePreferences {
  colors: ColorPreference[];
  brands: string[];
  priceRange: {
    min: number;
    max: number;
  };
  sizes: SizeProfile;
  styleGoals: string[];
  values: string[];
}

export interface ColorPreference {
  name: string;
  hex: string;
  percentage: number;
}

export interface SizeProfile {
  [brand: string]: {
    tops?: string;
    bottoms?: string;
    shoes?: string;
    notes?: string;
  };
}

export interface Purchase {
  id: string;
  date: string;
  item: string;
  category: string;
  brand: string;
  price: number;
  color: string;
  image: string;
  sentiment?: 'love' | 'regret' | null;
  wearCount?: number;
  returnDate?: string;
}

export interface WardrobeCategory {
  name: string;
  count: number;
  percentage: number;
  color: string;
}

export interface ShoppingGoal {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  startDate: string;
}

export interface SustainabilityMetrics {
  costPerWear: number;
  returnRate: number;
  carbonFootprint: number;
  ethicalBrands: number;
  totalBrands: number;
}

export interface WishlistItem {
  id: string;
  name: string;
  brand: string;
  currentPrice: number;
  originalPrice: number;
  image: string;
  dateAdded: string;
  priceHistory: Array<{ date: string; price: number }>;
}

export interface PrivacySettings {
  showPurchaseHistory: boolean;
  showSpending: boolean;
  showBrands: boolean;
  showSustainability: boolean;
}

export interface TimelineData {
  date: string;
  purchases: number;
  spending: number;
}
