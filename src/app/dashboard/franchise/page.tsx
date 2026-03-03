
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MOCK_STORES, MOCK_HOURLY_ORDERS } from '@/app/lib/mock-data';
import { TrendingUp, TrendingDown, Sparkles, AlertCircle, ArrowRight, ChevronRight, Calendar, Info, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { Bar, BarChart, ResponsiveContainer, XAxis, Tooltip, Cell } from 'recharts';

export default function FranchiseDashboard() {
  const [timeRange, setTimeRange] = useState('7d');
  const store = MOCK_STORES[0]; // Spice House - Koramangala
  const isHighDependency = store.sources.some(s => s.value > 70);

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* HEADER WITH MONDAY MORNING HEADLINE */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Live: {store.name}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground italic">Here's your weekend performed.</h1>
          <p className="text-muted-foreground text-lg font-medium">Strong Friday performance. Sunday slightly below trend.</p>
        </div>
        
        <div className="flex items-center gap-3 bg-white p-2 rounded-xl shadow-sm ring-1 ring-border/50">
          <Calendar className="h-4 w-4 text-muted-foreground ml-2" />
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[160px] border-none shadow-none font-bold focus:ring-0">
              <SelectValue placeholder="Select Range" />
            </SelectTrigger>
            <SelectContent align="end" className="rounded-xl border-border/50 shadow-xl">
              <SelectItem value="today" className="font-medium cursor-pointer">Today</SelectItem>
              <SelectItem value="7d" className="font-medium cursor-pointer">Last 7 Days</SelectItem>
              <SelectItem value="30d" className="font-medium cursor-pointer">Last 30 Days</SelectItem>
              <SelectItem value="90d" className="font-medium cursor-pointer">Last 90 Days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* 1️⃣ KPI CARDS (TOP ROW) */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard 
          label="Weekend Revenue" 
          value={`₹${store.weekendRevenue.toLocaleString()}`} 
          change={store.lastWeekendRevenueChange} 
          trend={store.lastWeekendRevenueChange >= 0 ? "up" : "down"}
          subtext="vs. last weekend"
        />
        <MetricCard 
          label="Today's Orders" 
          value={store.todayOrders} 
          change={store.todayOrdersChange} 
          trend={store.todayOrdersChange >= 0 ? "up" : "down"} 
          subtext="vs. yesterday"
        />
        <MetricCard 
          label="Avg Order Value" 
          value={`₹${store.aov}`} 
          change={store.aovChange} 
          trend={store.aovChange >= 0 ? "up" : "down"} 
          subtext="vs. last week"
        />
        <MetricCard 
          label="Cancellations" 
          value={store.cancellations} 
          change={store.cancellationsChange} 
          trend={store.cancellationsChange <= 0 ? "up" : "down"} 
          subtext="vs. yesterday"
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* 2️⃣ STORE HEALTH SCORE (LEFT PANEL) */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="border-none shadow-sm bg-white ring-1 ring-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-[12px] font-bold text-muted-foreground uppercase tracking-widest">Store Health</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="flex flex-col items-center justify-center space-y-2">
                <div className="relative h-40 w-40 flex items-center justify-center">
                  <svg className="h-full w-full transform -rotate-90">
                    <circle cx="80" cy="80" r="70" fill="transparent" stroke="currentColor" strokeWidth="8" className="text-muted/20" />
                    <circle cx="80" cy="80" r="70" fill="transparent" stroke="currentColor" strokeWidth="8" strokeDasharray={440} strokeDashoffset={440 - (440 * store.healthScore) / 100} className="text-emerald-500 transition-all duration-1000" strokeLinecap="round" />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-4xl font-black text-foreground">{store.healthScore}</span>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{store.healthLabel}</span>
                  </div>
                </div>
                <p className={`text-[11px] font-black ${store.scoreChange >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {store.scoreChange >= 0 ? '+' : ''}{store.scoreChange} vs last week
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-border/50">
                <HealthBar label="Revenue Performance" value={95} />
                <HealthBar label="Order Growth" value={88} />
                <HealthBar label="Customer Sentiment" value={92} />
                <HealthBar label="Review Response Rate" value={68} />
                <HealthBar label="Consistency" value={85} />
                <div className="flex items-center gap-1.5 pt-2 text-[10px] text-muted-foreground italic">
                  <Info className="h-3 w-3" />
                  Score based on sales, reviews, and activity.
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 3️⃣ WHERE ORDERS COME FROM */}
          <Card className="border-none shadow-sm bg-white ring-1 ring-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-[12px] font-bold text-muted-foreground uppercase tracking-widest">Order Sources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {store.sources.map((source) => (
                <div key={source.name} className="space-y-2">
                  <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    <span>{source.name}</span>
                    <span>{source.value}% ({source.orders} orders)</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${source.value}%` }} />
                  </div>
                </div>
              ))}
              {isHighDependency && (
                <p className="text-[10px] font-medium text-rose-600 bg-rose-50 p-2 rounded-lg italic">
                  High dependency on one platform may reduce margins.
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* 4️⃣ ORDERS BY HOUR & 5️⃣ NEEDS ATTENTION */}
        <div className="lg:col-span-8 space-y-8">
          {/* ORDERS BY HOUR */}
          <Card className="border-none shadow-sm bg-white ring-1 ring-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-[12px] font-bold text-muted-foreground uppercase tracking-widest">Orders by Hour</CardTitle>
                  <CardDescription className="text-xs font-medium">Peak time: 7PM – 9PM</CardDescription>
                </div>
                <div className="text-right">
                  <Badge variant="outline" className="text-[10px] border-rose-100 text-rose-600 bg-rose-50 font-black px-3 py-1 uppercase tracking-widest">
                    Slow: Tue 6-8PM
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="h-[250px] p-6 pt-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MOCK_HOURLY_ORDERS}>
                  <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#888' }} />
                  <Tooltip 
                    cursor={{ fill: '#f2f6f8' }} 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} 
                  />
                  <Bar dataKey="orders" radius={[4, 4, 0, 0]}>
                    {MOCK_HOURLY_ORDERS.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.isPeak ? 'hsl(var(--primary))' : '#e2e8f0'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <p className="text-[11px] text-muted-foreground font-medium italic mt-4">
                Note: Tuesdays 6-8PM are consistently slower than your peak time.
              </p>
            </CardContent>
          </Card>

          {/* 5️⃣ NEEDS YOUR ATTENTION (PRIORITIZED 3) */}
          <div className="space-y-4">
            <h2 className="text-[12px] font-bold text-muted-foreground uppercase tracking-widest">Needs Your Attention</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <AttentionCard 
                type="Critical" 
                title="3 unanswered 1-star reviews" 
                desc="Directly affecting your platform visibility ranking." 
                action="Reply Now" 
                href="/dashboard/reviews" 
                color="rose"
              />
              <AttentionCard 
                type="Warning" 
                title="Tuesday 6-8PM low orders" 
                desc="Consistently slow slot for the last 30 days." 
                action="Create Promo" 
                href="/dashboard/marketing" 
                color="amber"
              />
              <AttentionCard 
                type="Opportunity" 
                title="Cold food mentioned 4 times" 
                desc="Packaging issues detected in recent customer feedback." 
                action="Check Prep" 
                href="/dashboard/intelligence" 
                color="emerald"
              />
            </div>
          </div>

          {/* 6️⃣ THIS WEEK'S BEST REVENUE MOVE */}
          <Card className="border-none shadow-2xl bg-white ring-1 ring-primary/5 overflow-hidden relative group rounded-2xl">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
              <Sparkles className="h-40 w-40 text-primary" />
            </div>
            <CardContent className="p-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Badge className="bg-primary/10 text-primary font-black uppercase tracking-widest text-[10px] border-none px-3 py-1">
                    Best Revenue Move
                  </Badge>
                  <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Confidence: High</span>
                </div>
                <h3 className="text-3xl font-black text-foreground tracking-tight leading-tight">Boost Tuesday 6-8PM Sales</h3>
                <p className="text-muted-foreground font-medium leading-relaxed max-w-md">
                  Tuesdays between 6-8PM are 60% slower than your peak time. Capturing this gap is your highest probability growth move this week.
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-emerald-600">₹5,000 – ₹8,000</span>
                  <span className="text-[12px] font-bold text-muted-foreground uppercase tracking-widest">Est. Monthly Gain</span>
                </div>
                <p className="text-[10px] text-muted-foreground italic">Based on last 30 days demand patterns.</p>
              </div>
              <Button asChild size="lg" className="h-16 px-10 text-md font-bold shadow-xl shadow-primary/20 rounded-xl cursor-pointer">
                <Link href="/dashboard/intelligence" className="flex items-center">
                  See How to Capture This <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, change, trend, subtext }: any) {
  const isUp = trend === 'up';
  return (
    <Card className="border-none shadow-sm bg-white ring-1 ring-border/50 rounded-xl">
      <CardContent className="p-6">
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.1em] mb-4">{label}</p>
        <div className="space-y-1">
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-black text-foreground tracking-tight">{value}</h3>
            <span className={`text-[11px] font-black flex items-center gap-0.5 ${isUp ? 'text-emerald-600' : 'text-rose-600'}`}>
              {isUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {Math.abs(change)}%
            </span>
          </div>
          <p className="text-[10px] font-medium text-muted-foreground italic">{subtext}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function HealthBar({ label, value }: any) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
        <div className="h-full bg-emerald-500" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function AttentionCard({ type, title, desc, action, href, color }: any) {
  const colors: any = {
    rose: 'border-l-rose-500 bg-rose-50 text-rose-700',
    amber: 'border-l-amber-500 bg-amber-50 text-amber-700',
    emerald: 'border-l-emerald-500 bg-emerald-50 text-emerald-700'
  };

  return (
    <div className={`p-5 rounded-xl border-l-4 shadow-sm space-y-3 ${colors[color]}`}>
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-black uppercase tracking-[0.15em]">{type}</span>
        <AlertCircle className="h-3 w-3" />
      </div>
      <div className="space-y-1">
        <h4 className="text-sm font-black leading-tight text-foreground">{title}</h4>
        <p className="text-[11px] font-medium opacity-80 line-clamp-2">{desc}</p>
      </div>
      <Button asChild variant="ghost" size="sm" className="p-0 h-auto font-black text-[10px] uppercase tracking-widest hover:bg-transparent hover:underline">
        <Link href={href}>{action} <ChevronRight className="h-3 w-3 ml-1" /></Link>
      </Button>
    </div>
  );
}
