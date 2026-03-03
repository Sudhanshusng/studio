
export type StoreStatus = 'Good' | 'Needs Attention' | 'Critical';

export interface Store {
  id: string;
  name: string;
  location: string;
  ownerId: string;
  status: StoreStatus;
  revenue: number;
  revenueChange: number;
  todayRevenue: number;
  todayRevenueChange: number;
  orders: number;
  ordersChange: number;
  todayOrders: number;
  todayOrdersChange: number;
  aov: number;
  aovChange: number;
  cancellations: number;
  cancellationsChange: number;
  rating: number;
  ratingChange: number;
  healthScore: number;
  scoreChange: number;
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
    revenue: 450000,
    revenueChange: 15.2,
    todayRevenue: 42500,
    todayRevenueChange: 8.4,
    orders: 1200,
    ordersChange: 8.5,
    todayOrders: 112,
    todayOrdersChange: 5.4,
    aov: 375,
    aovChange: 2.1,
    cancellations: 4,
    cancellationsChange: -12,
    rating: 4.6,
    ratingChange: 0.1,
    healthScore: 92,
    scoreChange: 3,
    recentReviewsSummary: "Customers love the quick service and the hygiene standards.",
    sources: [
      { name: 'Swiggy', value: 45, orders: 540 },
      { name: 'Zomato', value: 40, orders: 480 },
      { name: 'Direct', value: 15, orders: 180 },
    ]
  },
  {
    id: 'store-2',
    name: 'Mumbai Central',
    location: 'Mumbai, MH',
    ownerId: 'owner-2',
    status: 'Needs Attention',
    revenue: 210000,
    revenueChange: -12.4,
    todayRevenue: 18000,
    todayRevenueChange: -5.2,
    orders: 850,
    ordersChange: -5.2,
    todayOrders: 48,
    todayOrdersChange: -12.5,
    aov: 310,
    aovChange: -1.5,
    cancellations: 12,
    cancellationsChange: 25,
    rating: 4.1,
    ratingChange: -0.2,
    healthScore: 68,
    scoreChange: -7,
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
  { id: 'rev-2', storeId: 'store-1', rating: 2, comment: "Delivery took over an hour. Very disappointed.", sentiment: 'negative', date: '5 hours ago', replied: false },
  { id: 'rev-3', storeId: 'store-1', rating: 4, comment: "Good taste, but a bit pricey.", sentiment: 'neutral', date: 'Yesterday', replied: true },
  { id: 'rev-4', storeId: 'store-1', rating: 1, comment: "Item was missing from my order.", sentiment: 'negative', date: 'Yesterday', replied: false },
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

export const MOCK_REVENUE_TRENDS = [
  { date: 'Mon', revenue: 42000, orders: 120 },
  { date: 'Tue', revenue: 38000, orders: 105 },
  { date: 'Wed', revenue: 45000, orders: 130 },
  { date: 'Thu', revenue: 51000, orders: 145 },
  { date: 'Fri', revenue: 62000, orders: 180 },
  { date: 'Sat', revenue: 75000, orders: 220 },
  { date: 'Sun', revenue: 68000, orders: 195 },
];
