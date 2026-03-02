
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sparkles, Calendar, TrendingUp, AlertCircle, CheckCircle2, IndianRupee, Star, Package } from 'lucide-react';
import { MOCK_STORES } from '@/app/lib/mock-data';

export default function IntelligencePage() {
  const store = MOCK_STORES[0];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-primary" />
            AI Weekly Brief
          </h1>
          <p className="text-muted-foreground">3 things holding back your revenue this week</p>
        </div>
        <Badge variant="secondary" className="bg-primary/5 text-primary font-bold px-4 py-1">
          Last 7 Days Analysis
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryItem label="Orders Analyzed" value="1,240" />
        <SummaryItem label="Revenue Analyzed" value="₹4.5L" />
        <SummaryItem label="Avg Rating" value="4.6" />
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-black tracking-tight uppercase text-muted-foreground/60">Act on these today</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ActionItem 
            title="Reply to 3 negative reviews" 
            impact="High" 
            time="10 mins" 
            description="Addressing the recent delivery complaints will recover approximately 3-5% in potential lost loyalty."
            icon={Star}
          />
          <ActionItem 
            title="Create 'Tuesday Night' Promo" 
            impact="Medium" 
            time="15 mins" 
            description="Your 6PM-8PM Tuesday slot is consistently 40% lower than Monday. A 10% discount could bridge this."
            icon={TrendingUp}
          />
          <ActionItem 
            title="Check packaging for Paneer Tikka" 
            impact="High" 
            time="5 mins" 
            description="3 reviews mentioned 'cold food' for this specific item. A foil-wrap audit is recommended."
            icon={Package}
          />
          <ActionItem 
            title="Feature Paneer Tikka on Zomato" 
            impact="Medium" 
            time="5 mins" 
            description="It's your highest rated item but currently has low visibility on delivery platforms."
            icon={IndianRupee}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">This Period vs Last</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/10">
                    <th className="text-left p-4 font-bold text-muted-foreground uppercase tracking-widest text-[10px]">Metric</th>
                    <th className="text-left p-4 font-bold text-muted-foreground uppercase tracking-widest text-[10px]">Current</th>
                    <th className="text-left p-4 font-bold text-muted-foreground uppercase tracking-widest text-[10px]">Previous</th>
                    <th className="text-right p-4 font-bold text-muted-foreground uppercase tracking-widest text-[10px]">Change</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <ComparisonRow label="Revenue" current="₹4,50,000" prev="₹3,90,000" change="+15.2%" isGood={true} />
                  <ComparisonRow label="Orders" current="1,200" prev="1,105" change="+8.5%" isGood={true} />
                  <ComparisonRow label="Rating" current="4.6" prev="4.5" change="+0.1" isGood={true} />
                  <ComparisonRow label="Response Rate" current="68%" prev="75%" change="-7.0%" isGood={false} />
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-4">
          <Card className="border-none shadow-sm h-full flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">Business Heatmap</CardTitle>
              <CardDescription>Busiest hours per day</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between">
              <div className="grid grid-cols-7 gap-1 h-32">
                {Array(28).fill(0).map((_, i) => (
                  <div key={i} className={`rounded-sm ${i % 7 === 4 || i % 7 === 5 ? 'bg-primary/80' : 'bg-primary/20'}`} />
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-4 leading-relaxed italic">
                "Most activity Friday 7PM–9PM. Staffing should be at 100% capacity during this window."
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white p-4 rounded-xl border-none shadow-sm">
      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">{label}</p>
      <p className="text-2xl font-black text-foreground">{value}</p>
    </div>
  );
}

function ActionItem({ title, impact, time, description, icon: Icon }: any) {
  return (
    <Card className="border-none shadow-sm group hover:ring-1 hover:ring-primary/20 transition-all">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="mt-1 p-2 bg-primary/5 rounded-lg text-primary">
            <Icon className="h-5 w-5" />
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-foreground">{title}</h4>
              <div className="flex gap-2">
                <Badge variant="outline" className={`${impact === 'High' ? 'text-rose-600 bg-rose-50 border-rose-100' : 'text-primary bg-primary/5 border-primary/10'} h-5 text-[10px]`}>
                  {impact} Impact
                </Badge>
                <Badge variant="outline" className="h-5 text-[10px] border-border/50">{time}</Badge>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
            <Button variant="link" className="p-0 h-auto text-xs font-bold text-primary">Take Action →</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ComparisonRow({ label, current, prev, change, isGood }: any) {
  return (
    <tr>
      <td className="p-4 font-medium text-foreground">{label}</td>
      <td className="p-4">{current}</td>
      <td className="p-4 text-muted-foreground">{prev}</td>
      <td className={`p-4 text-right font-bold ${isGood ? 'text-emerald-600' : 'text-rose-600'}`}>{change}</td>
    </tr>
  );
}
