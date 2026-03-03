'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Megaphone, Target, Users, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function MarketingPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-[1200px] mx-auto pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-4">
        <div>
          <h1>Campaign Performance</h1>
          <p className="text-muted-foreground text-[14px] font-medium">Growth actions connected directly to weekly opportunities</p>
        </div>
        <Button className="h-10 px-6 font-bold shadow-none">
          <Megaphone className="h-4 w-4 mr-2" />
          Launch New Campaign
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GrowthMetric label="Total Reach (30d)" value="24.5k" change="+12%" />
        <GrowthMetric label="Avg Conversion" value="4.8%" change="+0.5%" />
        <GrowthMetric label="Campaign ROI" value="4.2x" change="+0.2x" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* PRIMARY CAMPAIGN */}
        <div className="lg:col-span-7 space-y-6">
          <section className="space-y-4">
            <h2 className="text-[14px] font-bold text-muted-foreground uppercase tracking-widest px-1">Supports Primary Opportunity</h2>
            <Card className="operational-card border-l-4 border-l-primary">
              <CardContent className="p-6 space-y-5">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h3 className="text-[16px] font-bold">Tuesday Night Booster</h3>
                    <p className="text-[13px] text-muted-foreground leading-relaxed">Designed to capture the 6PM-8PM Tuesday revenue gap through localized SMS and platform promotions.</p>
                  </div>
                  <Badge className="bg-emerald-50 text-emerald-700 font-bold border-emerald-100 hover:bg-emerald-50">High Confidence</Badge>
                </div>
                
                <div className="grid grid-cols-3 gap-6 pt-4 border-t border-border">
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Est. Gain</p>
                    <p className="text-[15px] font-bold text-emerald-600">₹5k – ₹8k</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Execution</p>
                    <p className="text-[15px] font-bold">10 mins</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Target</p>
                    <p className="text-[15px] font-bold">Lapsed Locals</p>
                  </div>
                </div>

                <div className="pt-2">
                  <Button className="w-full h-10 font-bold rounded shadow-none">Launch Action Plan</Button>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>

        {/* ACTIVE CHANNELS */}
        <div className="lg:col-span-5">
          <Card className="operational-card">
            <CardHeader className="py-4 px-5 border-b border-border">
              <h3 className="text-[14px] font-bold text-muted-foreground uppercase tracking-widest">Channel Distribution</h3>
            </CardHeader>
            <CardContent className="px-5 py-6 space-y-6">
              <ChannelRow name="Swiggy Local Promos" reach="12,000" conversion="4.2%" />
              <ChannelRow name="Zomato CPC" reach="8,500" conversion="6.8%" />
              <ChannelRow name="WhatsApp Marketing" reach="4,000" conversion="2.1%" />
              <Button variant="outline" className="w-full h-10 font-bold border-dashed border-border hover:bg-muted">Connect New Channel</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function GrowthMetric({ label, value, change }: any) {
  return (
    <Card className="operational-card">
      <CardContent className="card-padding">
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">{label}</p>
        <div className="flex items-baseline gap-2">
          <p className="text-[28px] font-bold tracking-tight">{value}</p>
          <span className="text-[11px] font-bold text-emerald-600">{change}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function ChannelRow({ name, reach, conversion }: any) {
  return (
    <div className="flex items-center justify-between pb-4 border-b border-border last:border-0 last:pb-0">
      <div className="space-y-1">
        <p className="text-[14px] font-bold text-foreground">{name}</p>
        <p className="text-[11px] text-muted-foreground">Reach: {reach}</p>
      </div>
      <div className="text-right">
        <p className="text-[14px] font-bold text-primary">{conversion}</p>
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Conv.</p>
      </div>
    </div>
  );
}