
export type StoreStatus = 'Good' | 'Needs Attention' | 'Critical';
export type HealthLabel = 'On Track' | 'Needs Attention' | 'Critical';

export interface Store {
  id: string;
  name: string;
  location: string;
  ownerId: string;
  status: StoreStatus;
  healthLabel: HealthLabel;
  healthScore: number;
  scoreChange: number;
  
  // Weekend Logic
  weekendRevenue: number;
  lastWeekendRevenueChange: number;
  
  // Today Metrics
  todayRevenue: number;
  todayRevenueChange: number;
  todayOrders: number;
  todayOrdersChange: number;
  aov: number;
  aovChange: number;
  cancellations: number;
  cancellationsChange: number;
  
  // Stats
  revenue: number;
  revenueChange: number;
  orders: number;
  ordersChange: number;
  rating: number;
  ratingChange: number;
  
  recentReviewsSummary?: string;
  sources: { name: string; value: number; orders: number }[];
}

export const MOCK_STORES: Store[] = [
  {
    id: 'store-1',
    name: 'Spice House - Koramangala',
    location: 'Bangalore, KA',
    ownerId: 'owner-1',
    status: 'Good',
    healthLabel: 'On Track',
    healthScore: 92,
    scoreChange: 3,
    weekendRevenue: 72400,
    lastWeekendRevenueChange: 18,
    todayRevenue: 12400,
    todayRevenueChange: 8.4,
    todayOrders: 32,
    todayOrdersChange: 5.4,
    aov: 388,
    aovChange: 2.1,
    cancellations: 2,
    cancellationsChange: -12,
    revenue: 450000,
    revenueChange: 15.2,
    orders: 1200,
    ordersChange: 8.5,
    rating: 4.6,
    ratingChange: 0.1,
    recentReviewsSummary: "Strong Friday evening. Sunday slightly slower than usual.",
    sources: [
      { name: 'Swiggy', value: 75, orders: 900 }, // High dependency trigger
      { name: 'Zomato', value: 15, orders: 180 },
      { name: 'Direct', value: 10, orders: 120 },
    ]
  },
  {
    id: 'store-2',
    name: 'Mumbai Central',
    location: 'Mumbai, MH',
    ownerId: 'owner-2',
    status: 'Needs Attention',
    healthLabel: 'Needs Attention',
    healthScore: 68,
    scoreChange: -7,
    weekendRevenue: 48000,
    lastWeekendRevenueChange: -5,
    todayRevenue: 8500,
    todayRevenueChange: -5.2,
    todayOrders: 21,
    todayOrdersChange: -12.5,
    aov: 405,
    aovChange: -1.5,
    cancellations: 8,
    cancellationsChange: 25,
    revenue: 210000,
    revenueChange: -12.4,
    orders: 850,
    ordersChange: -5.2,
    rating: 4.1,
    ratingChange: -0.2,
    recentReviewsSummary: "Complaints about delivery delays during peak hours.",
    sources: [
      { name: 'Swiggy', value: 55, orders: 467 },
      { name: 'Zomato', value: 35, orders: 297 },
      { name: 'Direct', value: 10, orders: 86 },
    ]
  }
];

export const MOCK_REVIEWS = [
  { id: 'rev-1', storeId: 'store-1', rating: 5, comment: "The Paneer Tikka was fresh and hot!", sentiment: 'positive', date: '2 hours ago', replied: false },
  { id: 'rev-2', storeId: 'store-1', rating: 1, comment: "Item was missing from my order. Cold food too.", sentiment: 'negative', date: '5 hours ago', replied: false },
  { id: 'rev-3', storeId: 'store-1', rating: 4, comment: "Good taste, but a bit pricey.", sentiment: 'neutral', date: 'Yesterday', replied: true },
  { id: 'rev-4', storeId: 'store-1', rating: 1, comment: "Delivery took over an hour. Very disappointed.", sentiment: 'negative', date: 'Yesterday', replied: false },
  { id: 'rev-5', storeId: 'store-1', rating: 5, comment: "Excellent service at the counter.", sentiment: 'positive', date: '2 days ago', replied: true },
];

export const MOCK_HOURLY_ORDERS = [
  { hour: '11am', orders: 15 },
  { hour: '12pm', orders: 45 },
  { hour: '1pm', orders: 85 },
  { hour: '2pm', orders: 60 },
  { hour: '3pm', orders: 30 },
  { hour: '4pm', orders: 25 },
  { hour: '5pm', orders: 40 },
  { hour: '6pm', orders: 95 },
  { hour: '7pm', orders: 140, isPeak: true },
  { hour: '8pm', orders: 150, isPeak: true },
  { hour: '9pm', orders: 110 },
  { hour: '10pm', orders: 50 },
];
