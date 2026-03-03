'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MOCK_STORES } from '@/app/lib/mock-data';
import { TrendingUp, TrendingDown, AlertCircle, ChevronRight, Calendar, Info, RefreshCcw } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

export default function FranchiseDashboard() {
  const [timeRange, setTimeRange] = useState('today');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const store = MOCK_STORES[0];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* PAGE HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground">Today's Operations Overview</h1>
          <p className="text-muted-foreground text-[13px] font-medium mt-0.5">Live operational metrics and issues requiring action</p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="h-8 gap-2 text-[11px] font-bold border-border"
            onClick={handleRefresh}
          >
            <RefreshCcw className={`h-3 w-3 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <div className="h-8 flex items-center bg-white px-2 rounded border border-border">
            <Calendar className="h-3 w-3 text-muted-foreground mr-2" />
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[120px] h-7 border-none shadow-none text-[11px] font-bold focus:ring-0 p-0">
                <SelectValue placeholder="Select Range" />
              </SelectTrigger>
              <SelectContent align="end" className="rounded-md border-border text-[11px]">
                <SelectItem value="today" className="cursor-pointer">Today</SelectItem>
                <SelectItem value="7d" className="cursor-pointer">Last 7 Days</SelectItem>
                <SelectItem value="30d" className="cursor-pointer">Last 30 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: KPI & ISSUES */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* KPI ROW: COMPACT */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <CompactMetricCard 
              label="Today's Revenue" 
              value={`₹${store.todayRevenue.toLocaleString()}`} 
              change={store.todayRevenueChange} 
              subtext="vs. yesterday"
            />
            <CompactMetricCard 
              label="Orders Today" 
              value={store.todayOrders} 
              change={store.todayOrdersChange} 
              subtext="vs. yesterday"
            />
            <CompactMetricCard 
              label="Avg Order Value" 
              value={`₹${store.aov}`} 
              change={store.aovChange} 
              subtext="vs. 7d avg"
            />
            <CompactMetricCard 
              label="Active Issues" 
              value="3" 
              status="Needs Attention"
              subtext="Requiring action"
            />
          </div>

          {/* ISSUES REQUIRING ACTION (PRIMARY) */}
          <section className="space-y-3">
            <h2 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest px-1">Issues Requiring Action</h2>
            <div className="space-y-2">
              <IssueActionCard 
                type="Critical" 
                title="3 Unanswered 1-Star Reviews" 
                impact="May affect platform visibility ranking" 
                action="Respond Now" 
                href="/dashboard/reviews" 
                color="rose"
              />
              <IssueActionCard 
                type="Warning" 
                title="Tuesday 6-8PM Low Orders" 
                impact="Consistently underperforming vs 7d average" 
                action="View Opportunity" 
                href="/dashboard/intelligence" 
                color="amber"
              />
              <IssueActionCard 
                type="Opportunity" 
                title="Cold Food Mentioned 4 Times" 
                impact="Detected in recent customer feedback trends" 
                action="Investigate" 
                href="/dashboard/reviews" 
                color="emerald"
              />
            </div>
          </section>

          {/* TODAY'S ACTIVITY PATTERN (HORIZONTAL STRIP) */}
          <Card className="border border-border shadow-none">
            <CardHeader className="py-3 px-4 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Today's Activity Pattern</CardTitle>
                <p className="text-[10px] text-muted-foreground mt-0.5">Hourly order distribution vs trend</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold text-foreground">Peak Time Today: 7PM – 9PM</span>
              </div>
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <div className="h-10 flex items-end gap-1">
                {[20, 35, 65, 80, 45, 30, 40, 95, 100, 85, 40, 20].map((h, i) => (
                  <div key={i} className="flex-1 group relative">
                    <div 
                      className={`w-full rounded-t-sm transition-colors ${i === 8 ? 'bg-primary' : 'bg-muted-foreground/20'}`} 
                      style={{ height: `${h}%` }} 
                    />
                    <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-foreground text-white text-[8px] px-1 rounded transition-opacity">
                      {h} orders
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-2 px-0.5">
                <span className="text-[9px] font-bold text-muted-foreground">11AM</span>
                <span className="text-[9px] font-bold text-muted-foreground">3PM</span>
                <span className="text-[9px] font-bold text-foreground">7PM</span>
                <span className="text-[9px] font-bold text-muted-foreground">11PM</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT COLUMN: PERFORMANCE & OPPORTUNITY */}
        <div className="lg:col-span-4 space-y-6">
          {/* PERFORMANCE SCORE */}
          <Card className="border border-border shadow-none">
            <CardHeader className="py-3 px-4">
              <CardTitle className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Performance Score</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 px-4 pb-5">
              <div className="flex items-center justify-between">
                <div className="relative h-24 w-24 flex items-center justify-center">
                  <svg className="h-full w-full transform -rotate-90">
                    <circle cx="48" cy="48" r="42" fill="transparent" stroke="currentColor" strokeWidth="6" className="text-muted/20" />
                    <circle cx="48" cy="48" r="42" fill="transparent" stroke="currentColor" strokeWidth="6" strokeDasharray={264} strokeDashoffset={264 - (264 * store.healthScore) / 100} className="text-emerald-500 transition-all duration-1000" strokeLinecap="round" />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-2xl font-bold text-foreground">{store.healthScore}</span>
                  </div>
                </div>
                <div className="flex-1 ml-6 space-y-1">
                  <p className="text-[12px] font-bold text-foreground">Status: {store.status}</p>
                  <p className="text-[10px] font-bold text-emerald-600">+{store.scoreChange} vs 7-day average</p>
                  <p className="text-[10px] text-muted-foreground mt-2">Score based on sales, reviews, and customer activity.</p>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-border">
                <HealthBar label="Revenue Performance" value={95} />
                <HealthBar label="Order Growth" value={88} />
                <HealthBar label="Customer Sentiment" value={92} />
                <HealthBar label="Consistency" value={85} />
              </div>
            </CardContent>
          </Card>

          {/* WEEKLY IMPROVEMENT OPPORTUNITY */}
          <Card className="border border-border shadow-none">
            <CardHeader className="py-3 px-4">
              <CardTitle className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Recommended Weekly Action</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 px-4 pb-5">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-foreground leading-tight">Boost Tuesday 6-8PM Sales</h3>
                <p className="text-[11px] text-muted-foreground">Tuesdays 6-8PM are consistently slower than your peak slots.</p>
              </div>
              
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div>
                  <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Est. Monthly Gain</p>
                  <p className="text-sm font-bold text-emerald-600 tracking-tight">₹5k – ₹8k</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Impact Level</p>
                  <p className="text-sm font-bold text-foreground">Medium</p>
                </div>
              </div>

              <Button asChild className="w-full h-9 text-[11px] font-bold rounded-md mt-2 shadow-none cursor-pointer">
                <Link href="/dashboard/intelligence">View Action Plan</Link>
              </Button>
            </CardContent>
          </Card>

          {/* WHERE ORDERS COME FROM */}
          <Card className="border border-border shadow-none">
            <CardHeader className="py-3 px-4">
              <CardTitle className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Order Sources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 px-4 pb-5">
              {store.sources.map((source) => (
                <div key={source.name} className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-bold text-muted-foreground">
                    <span>{source.name}</span>
                    <span className="text-foreground">{source.value}% ({source.orders})</span>
                  </div>
                  <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary/80" style={{ width: `${source.value}%` }} />
                  </div>
                </div>
              ))}
              <p className="text-[9px] text-muted-foreground italic mt-2">
                Note: High dependency on Swiggy may reduce overall margins.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function CompactMetricCard({ label, value, change, status, subtext }: any) {
  const isUp = change >= 0;
  return (
    <Card className="border border-border shadow-none bg-white">
      <CardContent className="p-3">
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1.5">{label}</p>
        <div className="flex items-baseline gap-1.5">
          <h3 className="text-lg font-bold text-foreground tracking-tight">{value}</h3>
          {change !== undefined && (
            <span className={`text-[10px] font-bold flex items-center ${isUp ? 'text-emerald-600' : 'text-rose-600'}`}>
              {isUp ? <TrendingUp className="h-2.5 w-2.5 mr-0.5" /> : <TrendingDown className="h-2.5 w-2.5 mr-0.5" />}
              {Math.abs(change)}%
            </span>
          )}
          {status && (
            <span className="text-[9px] font-bold text-amber-600 bg-amber-50 px-1 rounded">{status}</span>
          )}
        </div>
        <p className="text-[9px] text-muted-foreground font-medium mt-0.5">{subtext}</p>
      </CardContent>
    </Card>
  );
}

function HealthBar({ label, value }: any) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[9px] font-bold text-muted-foreground">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
        <div className="h-full bg-emerald-500" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function IssueActionCard({ type, title, impact, action, href, color }: any) {
  const colors: any = {
    rose: 'border-l-rose-500 bg-white text-rose-700',
    amber: 'border-l-amber-500 bg-white text-amber-700',
    emerald: 'border-l-emerald-500 bg-white text-emerald-700'
  };

  return (
    <div className={`p-4 rounded border border-border border-l-4 shadow-none flex items-center justify-between gap-4 ${colors[color]}`}>
      <div className="space-y-0.5 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-bold uppercase tracking-widest">{type}</span>
          <Separator orientation="vertical" className="h-2" />
          <h4 className="text-[13px] font-bold leading-tight text-foreground">{title}</h4>
        </div>
        <p className="text-[11px] font-medium text-muted-foreground">Impact: {impact}</p>
      </div>
      <Button asChild variant="outline" size="sm" className="h-7 text-[10px] font-bold border-border bg-white text-foreground hover:bg-muted cursor-pointer">
        <Link href={href}>{action} <ChevronRight className="h-3 w-3 ml-1" /></Link>
      </Button>
    </div>
  );
}
