
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { MOCK_STORES, MOCK_HOURLY_ORDERS, MOCK_REVENUE_TRENDS, MOCK_REVIEWS } from '@/app/lib/mock-data';
import { franchiseAiReviewSummary, type FranchiseAiReviewSummaryOutput } from '@/ai/flows/franchise-ai-review-summary';
import { franchiseAiRecommendations, type FranchiseAiRecommendationsOutput } from '@/ai/flows/franchise-ai-recommendations';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Star, Package, IndianRupee, Sparkles, Clock, MessageSquare, ThumbsUp, ThumbsDown, CheckCircle2 } from 'lucide-react';

export default function FranchiseDashboard() {
  const store = MOCK_STORES.find(s => s.id === 'store-3') || MOCK_STORES[2]; // Using Surat Heritage as example
  const [reviewSummary, setReviewSummary] = useState<FranchiseAiReviewSummaryOutput | null>(null);
  const [recommendations, setRecommendations] = useState<FranchiseAiRecommendationsOutput | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [summary, recs] = await Promise.all([
          franchiseAiReviewSummary({
            reviews: MOCK_REVIEWS.map(r => ({ comment: r.comment, rating: r.rating }))
          }),
          franchiseAiRecommendations({
            storeName: store.name,
            currentRevenue: store.revenue,
            revenueGrowthPercentage: store.revenueChange / 100,
            currentOrders: store.orders,
            averageRating: store.rating,
            healthScore: store.healthScore,
            sentimentSummary: "Mixed sentiment with high volumes of complaints about delivery speed.",
            commonComplaints: ["Delivery delays", "Food arrived cold", "Missing items"],
            commonPraises: ["Taste is authentic", "Competitive pricing"]
          })
        ]);
        setReviewSummary(summary);
        setRecommendations(recs);
      } catch (error) {
        console.error("Dashboard AI failed:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [store]);

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{store.name} Outlet</h1>
          <p className="text-muted-foreground">{store.location} • Franchise Owner Portal</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white px-4 py-2 rounded-lg border border-border/50 shadow-sm flex items-center gap-3">
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Store Health</p>
              <p className={`text-xl font-black ${store.healthScore >= 80 ? 'text-emerald-600' : store.healthScore >= 60 ? 'text-amber-600' : 'text-rose-600'}`}>
                {store.healthScore}/100
              </p>
            </div>
            <div className="relative h-12 w-12 flex items-center justify-center">
               <svg className="h-full w-full rotate-[-90deg]">
                  <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="4" className="text-muted/20" />
                  <circle 
                    cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="4" 
                    strokeDasharray={2 * Math.PI * 20}
                    strokeDasharray={`${(store.healthScore / 100) * (2 * Math.PI * 20)} ${2 * Math.PI * 20}`}
                    strokeLinecap="round"
                    className={`${store.healthScore >= 80 ? 'text-emerald-500' : store.healthScore >= 60 ? 'text-amber-500' : 'text-rose-500'}`} 
                  />
               </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="My Weekly Revenue" value={`₹${(store.revenue/1000).toFixed(1)}k`} change={store.revenueChange} icon={IndianRupee} />
        <StatCard title="Total Orders" value={store.orders.toString()} change={store.ordersChange} icon={Package} />
        <StatCard title="My Rating" value={store.rating.toString()} change={store.ratingChange} icon={Star} isRating />
        <StatCard title="Staffing Efficiency" value="84%" subtext="Optimal coverage" icon={Clock} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-white">
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>Daily sales performance this week</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] p-6 pt-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_REVENUE_TRENDS}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} />
                <RechartsTooltip />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={4} 
                  dot={{ r: 4, fill: 'white', strokeWidth: 2 }} 
                  activeDot={{ r: 7 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-white">
            <CardTitle>Peak Hours</CardTitle>
            <CardDescription>Orders by time of day</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] p-6 pt-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_HOURLY_ORDERS}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 10 }} />
                <YAxis hide />
                <RechartsTooltip cursor={{ fill: '#f8fafc' }} />
                <Bar dataKey="orders" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-none shadow-sm flex flex-col h-full">
          <CardHeader>
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              <CardTitle>Customer Reviews Summary</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 flex-1">
            {loading ? (
              <div className="space-y-4 animate-pulse">
                <div className="h-20 bg-muted/20 rounded-lg" />
                <div className="h-40 bg-muted/20 rounded-lg" />
              </div>
            ) : (
              <>
                <div className="bg-primary/5 border border-primary/10 rounded-xl p-4">
                  <p className="text-sm font-medium leading-relaxed italic text-foreground/90">
                    "{reviewSummary?.overallSummary}"
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-xs font-bold uppercase text-muted-foreground tracking-widest">
                    <span>Sentiment Breakdown</span>
                    <span>{reviewSummary?.sentimentBreakdown.positive} Positive</span>
                  </div>
                  <div className="h-3 w-full bg-muted/30 rounded-full flex overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${(reviewSummary?.sentimentBreakdown.positive || 0) * 20}%` }} />
                    <div className="h-full bg-amber-400" style={{ width: `${(reviewSummary?.sentimentBreakdown.neutral || 0) * 20}%` }} />
                    <div className="h-full bg-rose-500" style={{ width: `${(reviewSummary?.sentimentBreakdown.negative || 0) * 20}%` }} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-rose-600">
                      <ThumbsDown className="h-4 w-4" />
                      <span className="text-sm font-bold">Top Complaints</span>
                    </div>
                    <ul className="space-y-1">
                      {reviewSummary?.commonComplaints.slice(0, 3).map((item, i) => (
                        <li key={i} className="text-xs text-muted-foreground">• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-emerald-600">
                      <ThumbsUp className="h-4 w-4" />
                      <span className="text-sm font-bold">Most Praised</span>
                    </div>
                    <ul className="space-y-1">
                      {reviewSummary?.mostPraisedKeywords.slice(0, 3).map((item, i) => (
                        <li key={i} className="text-xs text-muted-foreground">• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm border-primary/20 bg-gradient-to-br from-white to-primary/5">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <CardTitle>AI Action Recommendations</CardTitle>
            </div>
            <CardDescription>Generated based on your store's latest trends</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {loading ? (
              Array(3).fill(0).map((_, i) => (
                <div key={i} className="h-24 bg-muted/20 animate-pulse rounded-xl" />
              ))
            ) : (
              recommendations?.recommendations.map((rec, i) => (
                <div key={i} className="group flex items-start gap-4 p-4 rounded-xl bg-white/60 border border-border/40 hover:border-primary/30 hover:shadow-md transition-all">
                  <div className={`mt-1 p-2 rounded-full ${
                    rec.impactLevel === 'High' ? 'bg-rose-50 text-rose-600' : 
                    rec.impactLevel === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-primary/5 text-primary'
                  }`}>
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">{rec.title}</h4>
                      <Badge variant="secondary" className="text-[10px] font-bold uppercase tracking-tighter">
                        {rec.impactLevel} Impact
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground leading-snug">{rec.description}</p>
                  </div>
                </div>
              ))
            )}
            <Button className="w-full mt-2 gap-2 shadow-lg shadow-primary/20">
              Apply Recommended Actions
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function StatCard({ title, value, change, subtext, icon: Icon, isRating }: any) {
  const isPositive = change >= 0;
  return (
    <Card className="border-none shadow-sm overflow-hidden group hover:ring-2 hover:ring-primary/10 transition-all">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-muted/50 p-2.5 rounded-xl group-hover:bg-primary/10 group-hover:text-primary transition-colors">
            <Icon className="h-5 w-5" />
          </div>
          {change !== undefined && (
            <div className={`flex items-center text-xs font-bold ${isPositive ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'} px-2 py-1 rounded-full`}>
              {isPositive ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
              {Math.abs(change)}%
            </div>
          )}
        </div>
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div className="flex items-baseline gap-1">
            <h3 className="text-2xl font-bold text-foreground leading-none">{value}</h3>
            {isRating && <span className="text-xs text-muted-foreground">/ 5.0</span>}
          </div>
          {subtext && <p className="text-xs text-muted-foreground mt-1">{subtext}</p>}
        </div>
      </CardContent>
    </Card>
  );
}
