
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MOCK_STORES } from '@/app/lib/mock-data';
import { TrendingUp, TrendingDown, Sparkles, AlertCircle, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function FranchiseDashboard() {
  const store = MOCK_STORES[0]; // Spice House - Koramangala

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Here's your week plan.</h1>
        <p className="text-muted-foreground text-lg">Focused actions to grow Spice House – Koramangala.</p>
      </div>

      {/* SECTION 1 – Weekend Performance Snapshot */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          <h2 className="text-[12px] font-bold text-muted-foreground uppercase tracking-widest">Weekend Performance Snapshot</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <MetricCard label="Revenue" value={`₹${store.revenue.toLocaleString()}`} change={+18.2} trend="up" />
          <MetricCard label="Total Orders" value={store.orders.toLocaleString()} change={+8.5} trend="up" />
          <MetricCard label="Avg Rating" value={store.rating.toFixed(1)} change={+0.1} trend="up" />
          <MetricCard label="Cancellations" value={store.cancellations} change={-12.0} trend="down" />
        </div>
        <p className="text-sm text-muted-foreground font-medium pl-1">
          <span className="text-foreground">AI Insight:</span> Strong Friday performance. Sunday slightly below trend due to delivery delays.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* SECTION 2 – What's Holding You Back (Left/Main) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-rose-500" />
            <h2 className="text-[12px] font-bold text-muted-foreground uppercase tracking-widest">What's Holding You Back</h2>
          </div>
          <div className="space-y-4">
            <IssueCard 
              title="3 unanswered 1-star reviews"
              impact="Affects visibility & trust"
              action="Reply Now"
              href="/dashboard/reviews"
              urgency="high"
            />
            <IssueCard 
              title="Tuesday 6–8PM underperforming"
              impact="Missing ₹1,200/wk potential"
              action="Create Promo"
              href="/dashboard/marketing"
              urgency="medium"
            />
            <IssueCard 
              title="Cold food mentioned 4 times"
              impact="Decreasing customer LTV"
              action="Check Packaging"
              href="/dashboard/intelligence"
              urgency="medium"
            />
          </div>
        </div>

        {/* SECTION 3 – This Week's Best Revenue Move (Right/Highlight) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <h2 className="text-[12px] font-bold text-muted-foreground uppercase tracking-widest">This Week's Best Move</h2>
          </div>
          <Card className="border-none shadow-2xl bg-white ring-1 ring-border/50 overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
              <Sparkles className="h-24 w-24 text-primary" />
            </div>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Badge variant="secondary" className="bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest border-none">
                  High Probability
                </Badge>
                <h3 className="text-2xl font-black tracking-tight text-foreground">Boost Tuesday 6–8PM Sales</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Tuesdays between 6–8PM are <span className="text-foreground font-bold">60% slower</span> than your peak time. Recovering this gap is your easiest growth lever.
                </p>
              </div>

              <div className="pt-4 border-t border-border/50 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Estimated Gain</p>
                  <p className="text-2xl font-black text-emerald-600">₹5,000 – ₹8,000 <span className="text-[12px] font-medium text-muted-foreground">/ mo</span></p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Confidence</p>
                  <p className="text-lg font-black text-foreground">High</p>
                </div>
              </div>

              <Button asChild size="lg" className="w-full h-14 text-md font-bold shadow-xl shadow-primary/20 cursor-pointer">
                <Link href="/dashboard/intelligence">See Steps <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, change, trend }: any) {
  const isUp = trend === 'up';
  return (
    <Card className="border-none shadow-sm bg-white ring-1 ring-border/50">
      <CardContent className="p-6">
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.1em] mb-3">{label}</p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-2xl font-black text-foreground">{value}</h3>
          <span className={`text-[11px] font-bold ${isUp ? 'text-emerald-600' : 'text-rose-600'}`}>
            {isUp ? '+' : ''}{change}%
          </span>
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
    <div className={`p-5 rounded-xl bg-white ring-1 ring-border/50 shadow-sm flex items-center justify-between group hover:shadow-md transition-all duration-300 ${urgencyStyles[urgency]}`}>
      <div className="space-y-1">
        <h4 className="text-md font-bold text-foreground">{title}</h4>
        <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">{impact}</p>
      </div>
      <Button asChild variant="ghost" className="text-primary font-bold hover:bg-primary/5 cursor-pointer">
        <Link href={href} className="flex items-center gap-2">
          {action} <ChevronRight className="h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}
