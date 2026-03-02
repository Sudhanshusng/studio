'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { MOCK_STORES, StoreStatus, MOCK_REVENUE_TRENDS } from '@/app/lib/mock-data';
import { adminAiActionCenter, type AdminAiActionCenterOutput } from '@/ai/flows/admin-ai-action-center';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';
import { TrendingUp, TrendingDown, Star, Store as StoreIcon, Package, IndianRupee, Sparkles, Filter, Download } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import Link from 'next/link';

export default function AdminDashboard() {
  const [insights, setInsights] = useState<AdminAiActionCenterOutput>([]);
  const [loadingInsights, setLoadingInsights] = useState(true);

  useEffect(() => {
    async function fetchInsights() {
      try {
        const result = await adminAiActionCenter({
          timeframe: 'last week',
          storesData: MOCK_STORES.map(s => ({
            storeId: s.id,
            name: s.name,
            currentRevenue: s.revenue,
            revenueChangePercent: s.revenueChange,
            currentOrders: s.orders,
            ordersChangePercent: s.ordersChange,
            currentRating: s.rating,
            ratingChange: s.ratingChange,
            currentScore: s.healthScore,
            scoreChange: s.scoreChange,
            recentReviewsSummary: s.recentReviewsSummary
          }))
        });
        setInsights(result);
      } catch (error) {
        console.error("Failed to load AI insights:", error);
      } finally {
        setLoadingInsights(false);
      }
    }
    fetchInsights();
  }, []);

  const totalRevenue = MOCK_STORES.reduce((sum, s) => sum + s.revenue, 0);
  const avgRating = MOCK_STORES.reduce((sum, s) => sum + s.rating, 0) / MOCK_STORES.length;
  const totalOrders = MOCK_STORES.reduce((sum, s) => sum + s.orders, 0);

  const statusColor = (status: StoreStatus) => {
    switch (status) {
      case 'Good': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'Needs Attention': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'Critical': return 'text-rose-600 bg-rose-50 border-rose-100';
    }
  };

  const scoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-rose-600';
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Brand Overview</h1>
          <p className="text-muted-foreground">Aggregated performance across {MOCK_STORES.length} stores</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2 border-border/50 cursor-pointer">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" className="gap-2 border-border/50 cursor-pointer">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPIItem 
          title="Total Revenue" 
          value={`₹${(totalRevenue / 100000).toFixed(2)}L`} 
          change={+12.4} 
          icon={IndianRupee} 
        />
        <KPIItem 
          title="Total Orders" 
          value={totalOrders.toLocaleString()} 
          change={+8.1} 
          icon={Package} 
        />
        <KPIItem 
          title="Avg. Chain Rating" 
          value={avgRating.toFixed(1)} 
          change={-0.1} 
          icon={Star} 
          isRating
        />
        <KPIItem 
          title="Active Stores" 
          value={MOCK_STORES.length.toString()} 
          subtext="100% Operational"
          icon={StoreIcon} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-white">
            <CardTitle className="text-lg">Revenue by Store</CardTitle>
            <CardDescription>Performance comparison across outlets</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] p-6 pt-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_STORES} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} tickFormatter={(val) => `₹${val/1000}k`} />
                <RechartsTooltip 
                  cursor={{ fill: '#f8fafc' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-white p-3 border rounded-lg shadow-xl text-xs space-y-1">
                          <p className="font-bold">{data.name}</p>
                          <p className="text-primary">Revenue: ₹{data.revenue.toLocaleString()}</p>
                          <p className={data.revenueChange >= 0 ? 'text-emerald-600' : 'text-rose-600'}>
                            Growth: {data.revenueChange}%
                          </p>
                          <p className="text-muted-foreground">Rating: {data.rating} ★</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-white">
            <CardTitle className="text-lg">Fleet Growth</CardTitle>
            <CardDescription>Monthly revenue trends per store</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] p-6 pt-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_REVENUE_TRENDS}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} />
                <RechartsTooltip />
                <Legend iconType="circle" />
                <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Revenue (₹)" />
                <Line type="monotone" dataKey="orders" stroke="hsl(var(--accent))" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Orders" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 px-1">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-bold text-foreground">Action Center</h2>
          <Badge variant="secondary" className="bg-primary/10 text-primary font-bold">AI Insights</Badge>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {loadingInsights ? (
            Array(3).fill(0).map((_, i) => (
              <Card key={i} className="animate-pulse border-none shadow-sm bg-muted/20 h-[180px]" />
            ))
          ) : (
            insights.map((insight, idx) => (
              <Card key={idx} className="border-none shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden bg-white">
                <div className={`absolute top-0 left-0 w-1.5 h-full ${
                  insight.impactLevel === 'High' ? 'bg-rose-500' : 
                  insight.impactLevel === 'Medium' ? 'bg-amber-500' : 'bg-primary'
                }`} />
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-sm font-black leading-tight group-hover:text-primary transition-colors">
                      {insight.title}
                    </CardTitle>
                    <Badge variant="outline" className={
                      insight.impactLevel === 'High' ? 'text-rose-600 border-rose-100 bg-rose-50' : 
                      insight.impactLevel === 'Medium' ? 'text-amber-600 border-amber-100 bg-amber-50' : 'text-primary border-primary/10 bg-primary/5'
                    }>
                      {insight.impactLevel}
                    </Badge>
                  </div>
                  <CardDescription className="text-[11px] mt-1 line-clamp-2">{insight.explanation}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xs font-medium text-foreground mb-4 leading-relaxed">{insight.suggestedAction}</p>
                  <Button asChild variant="link" className="p-0 h-auto text-[11px] text-primary font-bold cursor-pointer">
                    <Link href={`/dashboard/franchise`}>View Store Details →</Link>
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>

      <Card className="border-none shadow-sm bg-white">
        <CardHeader>
          <CardTitle className="text-lg">Store Performance Table</CardTitle>
          <CardDescription>Live health scoring across the franchise network</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30">
                <TableHead className="w-[80px] font-bold">Rank</TableHead>
                <TableHead className="font-bold">Store Outlet</TableHead>
                <TableHead className="font-bold">Revenue</TableHead>
                <TableHead className="font-bold">Weekly Growth</TableHead>
                <TableHead className="font-bold">Avg Rating</TableHead>
                <TableHead className="font-bold">Health Score</TableHead>
                <TableHead className="text-right font-bold">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_STORES.sort((a, b) => b.healthScore - a.healthScore).map((store, index) => (
                <TableRow key={store.id} className="group hover:bg-muted/5 transition-colors">
                  <TableCell className="font-black text-muted-foreground">#{index + 1}</TableCell>
                  <TableCell>
                    <div className="font-black text-foreground">{store.name}</div>
                    <div className="text-[11px] text-muted-foreground font-medium">{store.location}</div>
                  </TableCell>
                  <TableCell className="font-bold text-foreground">₹{store.revenue.toLocaleString()}</TableCell>
                  <TableCell>
                    <div className={`flex items-center gap-1 font-bold ${store.revenueChange >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {store.revenueChange >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {Math.abs(store.revenueChange)}%
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 font-bold text-foreground">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      {store.rating}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className={`text-lg font-black ${scoreColor(store.healthScore)}`}>
                      {store.healthScore}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant="outline" className={`font-bold border-none shadow-sm ${statusColor(store.status)}`}>
                      {store.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function KPIItem({ title, value, change, subtext, icon: Icon, isRating }: any) {
  const isPositive = change >= 0;
  return (
    <Card className="border-none shadow-sm overflow-hidden group hover:ring-2 hover:ring-primary/10 transition-all bg-white">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-muted/50 p-2.5 rounded-xl group-hover:bg-primary/10 group-hover:text-primary transition-colors">
            <Icon className="h-5 w-5" />
          </div>
          {change !== undefined && (
            <div className={`flex items-center text-[10px] font-black ${isPositive ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'} px-2 py-1 rounded-full`}>
              {isPositive ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
              {Math.abs(change)}%
            </div>
          )}
        </div>
        <div className="space-y-1">
          <p className="text-[11px] font-black text-muted-foreground uppercase tracking-wider">{title}</p>
          <div className="flex items-baseline gap-1">
            <h3 className="text-2xl font-black text-foreground tracking-tight leading-none">{value}</h3>
            {isRating && <span className="text-xs font-bold text-muted-foreground">/ 5.0</span>}
          </div>
          {subtext && <p className="text-[10px] text-muted-foreground font-medium mt-1">{subtext}</p>}
        </div>
      </CardContent>
    </Card>
  );
}
