
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MOCK_STORES } from '@/app/lib/mock-data';
import { TrendingUp, TrendingDown, Sparkles, AlertCircle, ArrowRight, CheckCircle2, ChevronRight, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function FranchiseDashboard() {
  const [timeRange, setTimeRange] = useState('7d');
  const store = MOCK_STORES[0]; // Spice House - Koramangala

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* HEADER WITH DATE FILTER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Live: {store.name}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground italic">Here's your week plan.</h1>
          <p className="text-muted-foreground text-lg font-medium">Focused actions to grow your revenue.</p>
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

      {/* SECTION 1 – Performance Snapshot */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <h2 className="text-[12px] font-bold text-muted-foreground uppercase tracking-widest">Performance Snapshot</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <MetricCard 
            label="Today's Sales" 
            value={`₹${store.todayRevenue.toLocaleString()}`} 
            change={store.todayRevenueChange} 
            trend={store.todayRevenueChange >= 0 ? "up" : "down"}
            subtext="vs. yesterday"
          />
          <MetricCard 
            label="Orders Today" 
            value={store.todayOrders} 
            change={store.todayOrdersChange} 
            trend={store.todayOrdersChange >= 0 ? "up" : "down"} 
            subtext="vs. yesterday"
          />
          <MetricCard 
            label="Avg Rating" 
            value={store.rating.toFixed(1)} 
            change={+0.1} 
            trend="up" 
            subtext="latest reviews"
          />
          <MetricCard 
            label="Store Health" 
            value={`${store.healthScore}%`} 
            change={+3} 
            trend="up" 
            subtext="on track"
          />
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* SECTION 2 – What's Holding You Back (Left/Main) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-rose-500" />
            <h2 className="text-[12px] font-bold text-muted-foreground uppercase tracking-widest text-rose-600">Fix These First</h2>
          </div>
          <div className="space-y-4">
            <IssueCard 
              title="3 unanswered 1-star reviews"
              impact="Affecting search visibility & trust"
              action="Reply Now"
              href="/dashboard/reviews"
              urgency="high"
            />
            <IssueCard 
              title="Tuesday 6–8PM underperforming"
              impact="Consistent revenue gap detected"
              action="Create Promo"
              href="/dashboard/marketing"
              urgency="medium"
            />
            <IssueCard 
              title="Cold food mentioned 4 times"
              impact="Risking customer retention"
              action="Check Packaging"
              href="/dashboard/intelligence"
              urgency="medium"
            />
          </div>
        </div>

        {/* SECTION 3 – This Week's Best Revenue Move (Right/Highlight) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-2 text-amber-600">
            <Sparkles className="h-4 w-4" />
            <h2 className="text-[12px] font-black uppercase tracking-widest">This Week's Best Move</h2>
          </div>
          <Card className="border-none shadow-2xl bg-white ring-1 ring-border/50 overflow-hidden relative group rounded-2xl">
            <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
              <Sparkles className="h-32 w-32 text-primary" />
            </div>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-3">
                <Badge variant="secondary" className="bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest border-none px-3 py-1">
                  High Probability
                </Badge>
                <h3 className="text-3xl font-black tracking-tight text-foreground leading-tight">Boost Tuesday 6–8PM Sales</h3>
                <p className="text-muted-foreground leading-relaxed font-medium">
                  Tuesdays between 6–8PM are <span className="text-foreground font-bold">60% slower</span> than your peak time. Recovering this gap is your easiest growth lever.
                </p>
              </div>

              <div className="pt-6 border-t border-border/50 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Estimated Gain</p>
                  <p className="text-2xl font-black text-emerald-600 tracking-tight">₹5,000 – ₹8,000 <span className="text-[12px] font-medium text-muted-foreground">/ mo</span></p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Confidence</p>
                  <p className="text-lg font-black text-foreground">High</p>
                </div>
              </div>

              <Button asChild size="lg" className="w-full h-14 text-md font-bold shadow-xl shadow-primary/20 cursor-pointer rounded-xl group">
                <Link href="/dashboard/intelligence" className="flex items-center justify-center">
                  See Action Plan <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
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
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.1em] mb-3">{label}</p>
        <div className="space-y-1">
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-black text-foreground tracking-tight">{value}</h3>
            <span className={`text-[11px] font-black flex items-center gap-0.5 ${isUp ? 'text-emerald-600' : 'text-rose-600'}`}>
              {isUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {isUp ? '+' : ''}{change}%
            </span>
          </div>
          <p className="text-[10px] font-medium text-muted-foreground italic">{subtext}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function IssueCard({ title, impact, action, href, urgency }: any) {
  const urgencyStyles = {
    high: 'border-l-4 border-l-rose-500',
    medium: 'border-l-4 border-l-amber-400',
    low: 'border-l-4 border-l-emerald-400'
  };

  return (
    <div className={`p-6 rounded-2xl bg-white ring-1 ring-border/50 shadow-sm flex items-center justify-between group hover:shadow-md transition-all duration-300 ${urgencyStyles[urgency]}`}>
      <div className="space-y-1">
        <h4 className="text-md font-bold text-foreground">{title}</h4>
        <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">{impact}</p>
      </div>
      <Button asChild variant="ghost" className="text-primary font-bold hover:bg-primary/5 cursor-pointer rounded-lg group-hover:translate-x-1 transition-transform">
        <Link href={href} className="flex items-center gap-2">
          {action} <ChevronRight className="h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}
