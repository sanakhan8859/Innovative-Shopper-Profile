import {
  ShopperProfile,
  Purchase,
  WardrobeCategory,
  SustainabilityMetrics,
  WishlistItem,
  TimelineData
} from '@/types/shopper';

export const mockShopperProfile: ShopperProfile = {
  id: '1',
  name: 'Amber Afreen',
  email: 'sanakhan38718@gmail.com',
  isFirstTime: false,
  onboardingComplete: true,
  preferences: {
    colors: [
      { name: 'Navy', hex: '#1E3A8A', percentage: 28 },
      { name: 'Cream', hex: '#F7F3EE', percentage: 22 },
      { name: 'Terracotta', hex: '#D97757', percentage: 18 },
      { name: 'Sage', hex: '#8BA888', percentage: 15 },
      { name: 'Charcoal', hex: '#2B2B2B', percentage: 17 }
    ],
    brands: ['Everlane', 'Reformation', 'Cuyana', 'Patagonia', 'Veja'],
    priceRange: { min: 50, max: 300 },
    sizes: {
      'Everlane': { tops: 'M', bottoms: '8', notes: 'Runs true to size' },
      'Reformation': { tops: 'M', bottoms: '8', notes: 'Size up for dresses' },
      'Veja': { shoes: '9', notes: 'Run narrow' }
    },
    styleGoals: ['Build capsule wardrobe', 'Support sustainable brands'],
    values: ['sustainability', 'quality', 'timeless']
  },
  goals: [
    {
      id: '1',
      title: 'Build a Capsule Wardrobe',
      description: 'Curate 30 versatile pieces',
      progress: 22,
      target: 30,
      startDate: '2024-01-15'
    },
    {
      id: '2',
      title: 'Support Local Brands',
      description: '50% of purchases from local makers',
      progress: 7,
      target: 15,
      startDate: '2024-02-01'
    }
  ],
  privacySettings: {
    showPurchaseHistory: true,
    showSpending: true,
    showBrands: true,
    showSustainability: true
  }
};

export const mockPurchases: Purchase[] = [
  {
    id: '1',
    date: '2024-01-15',
    item: 'Organic Cotton Tee',
    category: 'Tops',
    brand: 'Everlane',
    price: 35,
    color: 'Navy',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80',
    sentiment: 'love',
    wearCount: 24
  },
  {
    id: '2',
    date: '2024-01-22',
    item: 'Linen Blazer',
    category: 'Outerwear',
    brand: 'Reformation',
    price: 248,
    color: 'Cream',
    image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=400&q=80',
    sentiment: 'love',
    wearCount: 18
  },
  {
    id: '3',
    date: '2024-02-05',
    item: 'Wide Leg Trousers',
    category: 'Bottoms',
    brand: 'Cuyana',
    price: 168,
    color: 'Terracotta',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&q=80',
    sentiment: 'love',
    wearCount: 15
  },
  {
    id: '4',
    date: '2024-02-18',
    item: 'Cashmere Sweater',
    category: 'Tops',
    brand: 'Everlane',
    price: 120,
    color: 'Sage',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&q=80',
    sentiment: 'love',
    wearCount: 12
  },
  {
    id: '5',
    date: '2024-03-01',
    item: 'V-10 Sneakers',
    category: 'Shoes',
    brand: 'Veja',
    price: 150,
    color: 'White',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&q=80',
    sentiment: 'love',
    wearCount: 30
  },
  {
    id: '6',
    date: '2024-03-14',
    item: 'Silk Midi Skirt',
    category: 'Bottoms',
    brand: 'Reformation',
    price: 218,
    color: 'Charcoal',
    image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&q=80',
    sentiment: null,
    wearCount: 8
  },
  {
    id: '7',
    date: '2024-03-28',
    item: 'Denim Jacket',
    category: 'Outerwear',
    brand: 'Patagonia',
    price: 159,
    color: 'Blue',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80',
    sentiment: 'love',
    wearCount: 20
  },
  {
    id: '8',
    date: '2024-04-10',
    item: 'Leather Tote',
    category: 'Accessories',
    brand: 'Cuyana',
    price: 295,
    color: 'Tan',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&q=80',
    sentiment: 'love',
    wearCount: 45
  }
];

export const mockWardrobeCategories: WardrobeCategory[] = [
  { name: 'Tops', count: 28, percentage: 35, color: '#1E3A8A' },
  { name: 'Bottoms', count: 18, percentage: 22, color: '#D97757' },
  { name: 'Shoes', count: 12, percentage: 15, color: '#8BA888' },
  { name: 'Outerwear', count: 10, percentage: 13, color: '#CA8A04' },
  { name: 'Accessories', count: 8, percentage: 10, color: '#64748B' },
  { name: 'Dresses', count: 4, percentage: 5, color: '#DB2777' }
];

export const mockSustainabilityMetrics: SustainabilityMetrics = {
  costPerWear: 8.5,
  returnRate: 12,
  carbonFootprint: 145,
  ethicalBrands: 8,
  totalBrands: 12
};

export const mockWishlist: WishlistItem[] = [
  {
    id: '1',
    name: 'Merino Wool Cardigan',
    brand: 'Everlane',
    currentPrice: 118,
    originalPrice: 138,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&q=80',
    dateAdded: '2023-11-20',
    priceHistory: [
      { date: '2023-11-20', price: 138 },
      { date: '2024-01-15', price: 128 },
      { date: '2024-04-01', price: 118 }
    ]
  },
  {
    id: '2',
    name: 'Chelsea Boots',
    brand: 'Thursday Boot Co',
    currentPrice: 199,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&q=80',
    dateAdded: '2024-02-10',
    priceHistory: [
      { date: '2024-02-10', price: 199 }
    ]
  },
  {
    id: '3',
    name: 'Linen Shirt Dress',
    brand: 'Reformation',
    currentPrice: 178,
    originalPrice: 218,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80',
    dateAdded: '2024-01-05',
    priceHistory: [
      { date: '2024-01-05', price: 218 },
      { date: '2024-03-15', price: 178 }
    ]
  }
];

export const mockTimelineData: TimelineData[] = [
  { date: '2024-01', purchases: 3, spending: 420 },
  { date: '2024-02', purchases: 5, spending: 890 },
  { date: '2024-03', purchases: 4, spending: 625 },
  { date: '2024-04', purchases: 2, spending: 380 }
];
