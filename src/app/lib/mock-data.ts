
export type StoreStatus = 'Good' | 'Needs Attention' | 'Critical';

export interface Store {
  id: string;
  name: string;
  location: string;
  ownerId: string;
  status: StoreStatus;
  revenue: number;
  revenueChange: number;
  orders: number;
  ordersChange: number;
  rating: number;
  ratingChange: number;
  healthScore: number;
  scoreChange: number;
  recentReviewsSummary?: string;
}

export const MOCK_STORES: Store[] = [
  {
    id: 'store-1',
    name: 'Mumbai Central',
    location: 'Mumbai, MH',
    ownerId: 'owner-1',
    status: 'Good',
    revenue: 450000,
    revenueChange: 15.2,
    orders: 1200,
    ordersChange: 8.5,
    rating: 4.6,
    ratingChange: 0.1,
    healthScore: 92,
    scoreChange: 3,
    recentReviewsSummary: "Customers love the quick service and the hygiene standards. Most praised for the new burger range."
  },
  {
    id: 'store-2',
    name: 'Jaipur Pink City',
    location: 'Jaipur, RJ',
    ownerId: 'owner-2',
    status: 'Needs Attention',
    revenue: 210000,
    revenueChange: -12.4,
    orders: 850,
    ordersChange: -5.2,
    rating: 4.1,
    ratingChange: -0.2,
    healthScore: 68,
    scoreChange: -7,
    recentReviewsSummary: "Significant drop in revenue noted. Some complaints about delivery delays during peak hours."
  },
  {
    id: 'store-3',
    name: 'Surat Heritage',
    location: 'Surat, GJ',
    ownerId: 'owner-1',
    status: 'Critical',
    revenue: 180000,
    revenueChange: -5.1,
    orders: 620,
    ordersChange: -12.0,
    rating: 3.8,
    ratingChange: -0.4,
    healthScore: 54,
    scoreChange: -12,
    recentReviewsSummary: "Common complaints regarding food consistency and staff behavior. Action required immediately."
  },
  {
    id: 'store-4',
    name: 'Delhi Metro',
    location: 'New Delhi, DL',
    ownerId: 'owner-3',
    status: 'Good',
    revenue: 520000,
    revenueChange: 22.1,
    orders: 1540,
    ordersChange: 18.2,
    rating: 4.8,
    ratingChange: 0.2,
    healthScore: 96,
    scoreChange: 4,
    recentReviewsSummary: "Top performing store. Excellent feedback on all fronts. 'Highly recommended' by local food bloggers."
  },
  {
    id: 'store-5',
    name: 'Bangalore Tech Park',
    location: 'Bangalore, KA',
    ownerId: 'owner-4',
    status: 'Good',
    revenue: 380000,
    revenueChange: 4.5,
    orders: 980,
    ordersChange: 2.1,
    rating: 4.4,
    ratingChange: 0.0,
    healthScore: 88,
    scoreChange: 1,
    recentReviewsSummary: "Steady performance. Good traction among office workers. Praised for meal combos."
  }
];

export const MOCK_REVIEWS = [
  { id: 'rev-1', storeId: 'store-2', rating: 5, comment: "The food was fresh and hot!", sentiment: 'positive' },
  { id: 'rev-2', storeId: 'store-2', rating: 2, comment: "Delivery took over an hour. Very disappointed.", sentiment: 'negative' },
  { id: 'rev-3', storeId: 'store-2', rating: 4, comment: "Good taste, but a bit pricey.", sentiment: 'neutral' },
  { id: 'rev-4', storeId: 'store-2', rating: 1, comment: "Item was missing from my order.", sentiment: 'negative' },
  { id: 'rev-5', storeId: 'store-2', rating: 5, comment: "Excellent service at the counter.", sentiment: 'positive' },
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
  { hour: '7pm', orders: 120 },
  { hour: '8pm', orders: 150 },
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
