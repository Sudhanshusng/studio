
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MOCK_STORES } from '@/app/lib/mock-data';
import { TrendingUp, TrendingDown, Package, IndianRupee, Sparkles, AlertCircle, Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function FranchiseDashboard() {
  const store = MOCK_STORES[0]; // Spice House - Koramangala

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-foreground">Here's Your Week Plan</h1>
          <p className="text-muted-foreground mt-1">Focus on these areas to improve performance</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="bg-primary/5 text-primary font-bold px-4 py-1.5 border-primary/10">
            Store: Spice House - Koramangala
          </Badge>
        </div>
      </div>

      {/* SECTION 1 – Weekend Summary */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" />
          Weekend Summary
        </h2>
        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x border-b border-border/50">
              <SummaryMetric label="Revenue" value={`₹${store.revenue.toLocaleString()}`} change={+18} description="Strong Friday evening. Sunday slightly slower than usual." />
              <SummaryMetric label="Total Orders" value={store.orders.toLocaleString()} change={+8.5} description="High volume during lunch hours across Swiggy." />
              <SummaryMetric label="Avg Rating" value={store.rating.toFixed(1)} change={+0.1} description="Positive feedback on portion sizes and taste." />
            </div>
          </CardContent>
        </Card>
      </section>

      {/* SECTION 2 – Fix These First */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
          <AlertCircle className="h-4 w-4" />
          Fix These First
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AlertActionCard 
            title="3 unanswered 1-star reviews" 
            impact="Reduces Trust"
            description="Addressing these immediately can recover lost customer loyalty."
            action="Reply Now"
            href="/dashboard/reviews"
            status="critical"
          />
          <AlertActionCard 
            title="Tuesday 6–8PM is slow" 
            impact="Idle Capacity"
            description="Consistently 60% lower than peak time. Consider a small promo."
            action="Create Promo"
            href="/dashboard/marketing"
            status="warning"
          />
          <AlertActionCard 
            title="Cold food mentioned 4 times" 
            impact="Quality Issue"
            description="Check packaging for Paneer Tikka. Foil audit recommended."
            action="Check Steps"
            href="/dashboard/intelligence"
            status="opportunity"
          />
        </div>
      </section>

      {/* SECTION 3 – This Week’s Best Revenue Move */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          This Week’s Best Revenue Move
        </h2>
        <Card className="border-none shadow-xl bg-gradient-to-br from-primary/5 via-white to-accent/5 overflow-hidden ring-1 ring-primary/10">
          <CardContent className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                Highest Growth Potential
              </div>
              <h3 className="text-3xl font-black text-foreground tracking-tight">Boost Tuesday 6–8PM Sales</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Tuesdays 6–8PM are <span className="text-foreground font-bold">60% slower</span> than your peak time. 
                Recovering this untapped demand could significantly lift your weekly totals.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Est. Monthly Gain</p>
                  <p className="text-2xl font-black text-emerald-600">₹5,000 – ₹8,000</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">AI Confidence</p>
                  <p className="text-2xl font-black text-foreground">82% <span className="text-sm font-medium text-muted-foreground">/ High</span></p>
                </div>
              </div>
              <p className="text-[10px] text-muted-foreground italic">Based on your last 30 days of performance data.</p>
            </div>
            <Button asChild size="lg" className="px-10 h-16 text-lg font-black shadow-2xl shadow-primary/30 cursor-pointer">
              <Link href="/dashboard/intelligence">See How to Capture This <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

function SummaryMetric({ label, value, change, description }: any) {
  const isPositive = change >= 0;
  return (
    <div className="p-8 space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">{label}</p>
        <div className={`flex items-center text-xs font-bold ${isPositive ? 'text-emerald-600' : 'text-rose-600'} px-2 py-0.5 rounded-full bg-muted/50`}>
          {isPositive ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
          {Math.abs(change)}% vs last period
        </div>
      </div>
      <h3 className="text-4xl font-black text-foreground">{value}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}

function AlertActionCard({ title, impact, description, action, href, status }: { title: string; impact: string; description: string; action: string; href: string; status: 'critical' | 'warning' | 'opportunity' }) {
  const styles = {
    critical: 'bg-rose-50 border-rose-100 text-rose-900 ring-rose-200/50',
    warning: 'bg-amber-50 border-amber-100 text-amber-900 ring-amber-200/50',
    opportunity: 'bg-emerald-50 border-emerald-100 text-emerald-900 ring-emerald-200/50'
  };
  
  const iconColors = {
    critical: 'text-rose-600 bg-rose-200/50',
    warning: 'text-amber-600 bg-amber-200/50',
    opportunity: 'text-emerald-600 bg-emerald-200/50'
  };

  return (
    <Card className={`border shadow-sm ring-1 ${styles[status]}`}>
      <CardContent className="p-6 space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <h4 className="text-lg font-black leading-tight tracking-tight">{title}</h4>
            <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Impact: {impact}</p>
          </div>
          <AlertCircle className={`h-5 w-5 ${iconColors[status].split(' ')[0]}`} />
        </div>
        <p className="text-sm leading-relaxed opacity-80">{description}</p>
        <Button asChild variant="outline" className="w-full font-black text-xs uppercase tracking-widest border-current/20 hover:bg-current/5 cursor-pointer">
          <Link href={href}>{action}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
