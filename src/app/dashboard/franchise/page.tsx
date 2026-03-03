'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MOCK_STORES } from '@/app/lib/mock-data';
import { TrendingUp, TrendingDown, AlertCircle, ChevronRight, Calendar, Info, RefreshCcw, Clock } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

export default function FranchiseDashboard() {
  const [timeRange, setTimeRange] = useState('today');
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const store = MOCK_STORES[0];

  useEffect(() => {
    setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    const interval = setInterval(() => {
      setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 180000); // 3 minutes
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-[1200px] mx-auto pb-10">
      {/* PAGE HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-4">
        <div>
          <h1>Today’s Operations Overview</h1>
          <p className="text-muted-foreground text-[14px] font-medium">Live operational metrics and required actions</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-[12px] font-bold text-muted-foreground uppercase tracking-widest">Today Status:</span>
            <span className="text-[12px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">On Track</span>
            <Separator orientation="vertical" className="h-3" />
            <span className="text-[11px] text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" /> Last updated: {lastUpdated}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="h-9 flex items-center bg-white px-3 rounded border border-border">
            <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[110px] h-7 border-none shadow-none text-[13px] font-bold focus:ring-0 p-0">
                <SelectValue placeholder="Select Range" />
              </SelectTrigger>
              <SelectContent align="end">
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="7d">Last 7 Days</SelectItem>
                <SelectItem value="30d">Last 30 Days</SelectItem>
                <SelectItem value="90d">Last 90 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* KPI ROW */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KPIItem 
          label="Revenue Today" 
          value={`₹${store.todayRevenue.toLocaleString()}`} 
          change={store.todayRevenueChange} 
          comparison="vs yesterday"
        />
        <KPIItem 
          label="Orders Today" 
          value={store.todayOrders} 
          change={store.todayOrdersChange} 
          comparison="vs yesterday"
        />
        <KPIItem 
          label="Avg Order Value" 
          value={`₹${store.aov}`} 
          change={store.aovChange} 
          comparison="vs 7d avg"
        />
        <KPIItem 
          label="Actions Required" 
          value="3" 
          isWarning={true}
          comparison="Urgent tasks"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT: SCORE & ISSUES */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* ISSUES REQUIRING ACTION (PRIMARY) */}
          <section className="space-y-4">
            <h2 className="text-[14px] font-bold text-muted-foreground uppercase tracking-widest px-1">Issues Requiring Action</h2>
            <div className="space-y-3">
              <IssueActionCard 
                type="Critical" 
                title="3 Unanswered 1-Star Reviews" 
                risk="₹2k – ₹4k / week" 
                action="Respond Now" 
                href="/dashboard/reviews" 
                status="red"
              />
              <IssueActionCard 
                type="Warning" 
                title="Tuesday 6-8PM Low Orders" 
                risk="₹5k – ₹8k / month" 
                action="View Plan" 
                href="/dashboard/intelligence" 
                status="yellow"
              />
              <IssueActionCard 
                type="Opportunity" 
                title="Cold Food Mentions (4)" 
                risk="Brand trust impact" 
                action="Investigate" 
                href="/dashboard/reviews" 
                status="green"
              />
            </div>
          </section>

          {/* ACTIVITY PATTERN */}
          <Card className="operational-card">
            <CardHeader className="py-4 px-5 flex flex-row items-center justify-between border-b border-border">
              <div>
                <h3 className="text-[14px] font-bold text-muted-foreground uppercase tracking-widest">Today's Activity Pattern</h3>
              </div>
              <div className="text-right">
                <span className="text-[12px] font-bold text-foreground">Peak: 7PM – 9PM</span>
              </div>
            </CardHeader>
            <CardContent className="px-5 py-6">
              <div className="h-12 flex items-end gap-1.5">
                {[20, 35, 65, 80, 45, 30, 40, 95, 100, 85, 40, 20].map((h, i) => (
                  <div key={i} className="flex-1 group relative">
                    <div 
                      className={`w-full rounded-t-sm transition-colors ${i === 8 ? 'bg-primary' : i === 7 ? 'bg-primary/40' : 'bg-muted/30'}`} 
                      style={{ height: `${h}%` }} 
                    />
                    {i === 8 && <div className="absolute top-full mt-1 left-1/2 -translate-x-1/2 h-1.5 w-1.5 bg-primary rounded-full" />}
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-3 px-1">
                <span className="text-[10px] font-bold text-muted-foreground">11 AM</span>
                <span className="text-[10px] font-bold text-foreground bg-accent px-1.5 rounded">Current: 7 PM</span>
                <span className="text-[10px] font-bold text-muted-foreground">11 PM</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-4 italic">Note: Tuesday 6-8PM window is consistently 40% below typical peak levels.</p>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT: SCORE & HIGHEST OPPORTUNITY */}
        <div className="lg:col-span-4 space-y-6">
          {/* PERFORMANCE SCORE */}
          <Card className="operational-card">
            <CardHeader className="py-4 px-5 border-b border-border">
              <h3 className="text-[14px] font-bold text-muted-foreground uppercase tracking-widest">Performance Score</h3>
            </CardHeader>
            <CardContent className="px-5 py-6 space-y-6">
              <div className="flex items-center gap-5">
                <div className="relative h-20 w-20 flex items-center justify-center shrink-0">
                  <svg className="h-full w-full transform -rotate-90">
                    <circle cx="40" cy="40" r="36" fill="transparent" stroke="currentColor" strokeWidth="5" className="text-muted/20" />
                    <circle cx="40" cy="40" r="36" fill="transparent" stroke="currentColor" strokeWidth="5" strokeDasharray={226} strokeDashoffset={226 - (226 * store.healthScore) / 100} className="text-emerald-500 transition-all duration-1000" strokeLinecap="round" />
                  </svg>
                  <span className="absolute text-xl font-bold">{store.healthScore}</span>
                </div>
                <div className="space-y-1">
                  <p className="text-[13px] font-bold text-foreground">Status: {store.status}</p>
                  <p className="text-[11px] font-bold text-emerald-600">+{store.scoreChange} vs last week</p>
                  <p className="text-[11px] text-muted-foreground leading-tight">Weakest Driver: Review Response Rate</p>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-border">
                <HealthBar label="Revenue" value={95} />
                <HealthBar label="Order Growth" value={88} />
                <HealthBar label="Customer Feedback" value={72} />
                <HealthBar label="Consistency" value={85} />
              </div>
            </CardContent>
          </Card>

          {/* SINGLE HIGHEST OPPORTUNITY */}
          <Card className="operational-card border-l-4 border-l-primary">
            <CardHeader className="py-4 px-5">
              <h3 className="text-[14px] font-bold text-primary uppercase tracking-widest">Highest Priority Opportunity</h3>
            </CardHeader>
            <CardContent className="px-5 pb-6 space-y-4">
              <div className="space-y-1">
                <h4 className="text-[15px] font-bold text-foreground leading-tight">Boost Tuesday 6-8PM Sales</h4>
                <p className="text-[12px] text-muted-foreground leading-relaxed">Recovering this gap is your fastest path to growth this month.</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Revenue Lost (30d)</p>
                  <p className="text-[14px] font-bold text-rose-600">₹14,200</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Estimated Gain</p>
                  <p className="text-[14px] font-bold text-emerald-600">₹5k – ₹8k</p>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] font-bold border-t border-border pt-3">
                <span className="text-muted-foreground">Confidence: High</span>
                <span className="text-muted-foreground">Time: 10 mins</span>
              </div>

              <Button asChild className="w-full h-10 font-bold rounded shadow-none mt-2">
                <Link href="/dashboard/intelligence">View Action Plan</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function KPIItem({ label, value, change, comparison, isWarning }: any) {
  return (
    <Card className="operational-card">
      <CardContent className="card-padding">
        <p className="kpi-number">{value}</p>
        <p className="text-[13px] font-bold text-muted-foreground mt-1">{label}</p>
        <div className="flex items-center gap-1.5 mt-2">
          {change !== undefined && (
            <span className={`text-[11px] font-bold flex items-center ${change >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {change >= 0 ? <TrendingUp className="h-3 w-3 mr-0.5" /> : <TrendingDown className="h-3 w-3 mr-0.5" />}
              {Math.abs(change)}%
            </span>
          )}
          <span className="text-[11px] text-muted-foreground font-medium">{comparison}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function HealthBar({ label, value }: any) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-[11px] font-bold text-muted-foreground">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
        <div className={`h-full ${value > 80 ? 'bg-emerald-500' : value > 60 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function IssueActionCard({ type, title, risk, action, href, status }: any) {
  const borderClass = status === 'red' ? 'status-border-red' : status === 'yellow' ? 'status-border-yellow' : 'status-border-green';
  return (
    <div className={`operational-card ${borderClass} card-padding flex items-center justify-between gap-4`}>
      <div className="space-y-1 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{type}</span>
          <Separator orientation="vertical" className="h-3" />
          <h4 className="text-[15px] font-bold text-foreground leading-tight">{title}</h4>
        </div>
        <p className="text-[13px] font-medium text-muted-foreground">Revenue Risk: {risk}</p>
      </div>
      <Button asChild variant="outline" size="sm" className="h-8 font-bold border-border bg-white text-foreground hover:bg-muted shrink-0">
        <Link href={href}>{action} <ChevronRight className="h-4 w-4 ml-1" /></Link>
      </Button>
    </div>
  );
}