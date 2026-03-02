'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MOCK_STORES, MOCK_HOURLY_ORDERS, MOCK_REVENUE_TRENDS } from '@/app/lib/mock-data';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Package, IndianRupee, Sparkles, Clock, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import Link from 'next/link';

export default function FranchiseDashboard() {
  const store = MOCK_STORES[0]; // Spice House - Koramangala
  const peakTime = MOCK_HOURLY_ORDERS.find(h => h.isPeak)?.hour || '7PM';

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Good morning, Arjun</h1>
          <p className="text-muted-foreground">{store.name} • Last 7 Days Overview</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-border/50 bg-white cursor-pointer">Last 7 Days</Button>
          <Button variant="outline" className="border-border/50 bg-white cursor-pointer">Export</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard title="Today's Sales" value={`₹${store.todayRevenue.toLocaleString()}`} change={store.todayRevenueChange} icon={IndianRupee} subtitle="vs yesterday" />
        <KPICard title="Total Orders" value={store.orders.toString()} change={store.ordersChange} icon={Package} subtitle="vs last week" />
        <KPICard title="Avg Order Value" value={`₹${store.aov}`} change={store.aovChange} icon={TrendingUp} subtitle="vs last week" />
        <KPICard title="Cancellations" value={store.cancellations.toString()} change={store.cancellationsChange} icon={AlertCircle} subtitle="vs yesterday" inverseColor />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column - Store Health */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="border-none shadow-sm h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Store Health Score</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center text-center py-6">
              <div className="relative h-40 w-40 flex items-center justify-center mb-6">
                <svg className="h-full w-full rotate-[-90deg]">
                  <circle cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeWidth="12" className="text-muted/10" />
                  <circle 
                    cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeWidth="12" 
                    strokeDasharray={2 * Math.PI * 70}
                    strokeDasharray={`${(store.healthScore / 100) * (2 * Math.PI * 70)} ${2 * Math.PI * 70}`}
                    strokeLinecap="round"
                    className={`${store.healthScore >= 80 ? 'text-emerald-500' : store.healthScore >= 60 ? 'text-amber-500' : 'text-rose-500'}`} 
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-black text-foreground">{store.healthScore}</span>
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">/ 100</span>
                </div>
              </div>
              
              <div className="space-y-4 w-full">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className={`${store.healthScore >= 80 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'} font-bold px-3 py-1`}>
                    {store.healthScore >= 80 ? 'On Track' : 'Needs Attention'}
                  </Badge>
                  <span className="text-sm font-medium text-emerald-600">+{store.scoreChange} vs last week</span>
                </div>

                <div className="space-y-3 pt-2">
                  <HealthBar label="Sales Performance" value={95} />
                  <HealthBar label="Order Growth" value={82} />
                  <HealthBar label="Customer Feedback" value={88} />
                  <HealthBar label="Review Response" value={65} />
                </div>

                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground mt-4 cursor-help">
                        <Info className="h-3 w-3" />
                        How is this calculated?
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-[200px] text-xs leading-relaxed">Score based on sales, customer feedback, and overall store activity.</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Charts & Activity */}
        <div className="lg:col-span-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader>
                <CardTitle className="text-base font-bold">Where Orders Come From</CardTitle>
                <CardDescription>Order distribution by platform</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {store.sources.map((source) => (
                  <div key={source.name} className="space-y-1.5">
                    <div className="flex justify-between text-sm font-medium">
                      <span>{source.name}</span>
                      <span className="text-muted-foreground">{source.orders} orders ({source.value}%)</span>
                    </div>
                    <div className="h-2 w-full bg-muted/50 rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${source.value}%` }} />
                    </div>
                  </div>
                ))}
                <p className="text-[11px] text-muted-foreground italic mt-4">Note: High dependency on Swiggy may reduce margins.</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader>
                <CardTitle className="text-base font-bold">Orders by Hour</CardTitle>
                <CardDescription>Peak time: {peakTime} – 9PM</CardDescription>
              </CardHeader>
              <CardContent className="h-[180px] p-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MOCK_HOURLY_ORDERS} margin={{ top: 10, right: 10, left: -30, bottom: 0 }}>
                    <Bar dataKey="orders" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]}>
                      {MOCK_HOURLY_ORDERS.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.isPeak ? 'hsl(var(--primary))' : 'hsl(var(--primary)/20%)'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                <p className="text-[11px] text-center text-muted-foreground mt-4">Tuesday 6-8PM consistently slow.</p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-amber-500" />
              Needs Your Attention
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <AttentionCard 
                title="3 Unanswered Reviews" 
                description="1-star reviews need immediate attention to maintain store score."
                action="Reply Now"
                href="/dashboard/reviews"
                status="critical"
              />
              <AttentionCard 
                title="Low Tuesday Demand" 
                description="Orders dropped by 40% last Tuesday. Consider a lunch promo."
                action="Create Promo"
                href="/dashboard/marketing"
                status="warning"
              />
              <AttentionCard 
                title="Top Seller Drop" 
                description="Paneer Tikka sales are down. Check packaging consistency."
                action="Check Details"
                href="/dashboard/intelligence"
                status="opportunity"
              />
            </div>
          </div>
        </div>
      </div>

      <Card className="border-none shadow-sm bg-gradient-to-br from-primary/5 to-accent/5 overflow-hidden">
        <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-lg">
            <div className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-black text-foreground tracking-tight">Today's Opportunity</h2>
            </div>
            <p className="text-lg font-medium text-foreground">Potential Monthly Gain: ₹18,000</p>
            <p className="text-sm text-muted-foreground leading-relaxed">Based on last 30 days demand patterns. Focus on dinner combos to capture untapped demand between 8PM-10PM.</p>
            <div className="flex items-center gap-4 mt-4">
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest bg-white/50 px-2 py-1 rounded">AI Confidence: 82%</div>
            </div>
          </div>
          <Button asChild size="lg" className="px-10 h-14 text-base font-bold shadow-xl shadow-primary/20 cursor-pointer">
            <Link href="/dashboard/intelligence">See How to Capture This</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function KPICard({ title, value, change, icon: Icon, subtitle, inverseColor }: any) {
  const isPositive = change > 0;
  const isActuallyGood = inverseColor ? !isPositive : isPositive;
  return (
    <Card className="border-none shadow-sm group hover:ring-2 hover:ring-primary/10 transition-all bg-white">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-muted/30 p-2.5 rounded-xl group-hover:bg-primary/10 group-hover:text-primary transition-colors">
            <Icon className="h-5 w-5" />
          </div>
          <div className={`flex items-center text-xs font-bold ${isActuallyGood ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'} px-2 py-1 rounded-full`}>
            {isPositive ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
            {Math.abs(change)}%
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold text-muted-foreground">{title}</p>
          <h3 className="text-3xl font-black text-foreground tracking-tight">{value}</h3>
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function HealthBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="space-y-1.5 text-left">
      <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-1.5 w-full bg-muted/30 rounded-full overflow-hidden">
        <div className={`h-full ${value >= 80 ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function AttentionCard({ title, description, action, href, status }: { title: string; description: string; action: string; href: string; status: 'critical' | 'warning' | 'opportunity' }) {
  const styles = {
    critical: 'border-rose-200 bg-rose-50/50 text-rose-700',
    warning: 'border-amber-200 bg-amber-50/50 text-amber-700',
    opportunity: 'border-emerald-200 bg-emerald-50/50 text-emerald-700'
  };
  return (
    <div className={`border rounded-xl p-4 flex flex-col justify-between ${styles[status]}`}>
      <div className="space-y-1">
        <h4 className="text-sm font-bold leading-tight">{title}</h4>
        <p className="text-xs leading-relaxed opacity-90">{description}</p>
      </div>
      <Button asChild variant="link" className={`p-0 h-auto text-xs font-bold mt-3 justify-start cursor-pointer ${styles[status]}`}>
        <Link href={href}>{action} →</Link>
      </Button>
    </div>
  );
}
