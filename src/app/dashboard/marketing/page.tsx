
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Megaphone, Target, Users, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function MarketingPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Marketing & Growth</h1>
          <p className="text-muted-foreground">Launch targeted campaigns to boost your revenue</p>
        </div>
        <Button className="gap-2 shadow-lg shadow-primary/20 font-bold cursor-pointer">
          <Megaphone className="h-4 w-4" />
          Create New Campaign
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GrowthMetric label="Total Reach" value="24.5k" change="+12%" />
        <GrowthMetric label="Campaign ROI" value="4.2x" change="+0.5x" />
        <GrowthMetric label="New Customers" value="842" change="+18%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-none shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Recommended Campaigns
            </CardTitle>
            <CardDescription>Based on your store's demand patterns</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <CampaignRecommendation 
              title="Tuesday Night Booster"
              description="Your 6PM-8PM Tuesday slot is low. A 15% discount for families could increase traffic."
              potential="₹12,000 / mo"
            />
            <CampaignRecommendation 
              title="Weekend Combo Special"
              description="High demand for Paneer Tikka. Create a meal combo for dinner hours."
              potential="₹25,000 / mo"
            />
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="text-lg">Active Channels</CardTitle>
            <CardDescription>Where your growth is coming from</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <ChannelRow name="Instagram Ads" reach="12,000" conversion="4.2%" />
            <ChannelRow name="Zomato Featured" reach="8,500" conversion="6.8%" />
            <ChannelRow name="Direct SMS" reach="4,000" conversion="2.1%" />
            <Button variant="outline" className="w-full mt-2 font-bold cursor-pointer">Connect New Channel</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function GrowthMetric({ label, value, change }: any) {
  return (
    <Card className="border-none shadow-sm bg-white">
      <CardContent className="p-6">
        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">{label}</p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-3xl font-black text-foreground tracking-tight">{value}</h3>
          <span className="text-xs font-bold text-emerald-600">{change}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function CampaignRecommendation({ title, description, potential }: any) {
  return (
    <div className="p-4 border rounded-xl bg-muted/5 space-y-2 group hover:bg-primary/5 transition-colors border-border/50">
      <div className="flex justify-between items-start">
        <h4 className="font-bold text-sm text-foreground">{title}</h4>
        <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 font-bold border-none">High Potential</Badge>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
      <div className="flex items-center justify-between pt-2">
        <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Gain: {potential}</span>
        <Button asChild variant="link" className="p-0 h-auto text-xs font-black text-primary group cursor-pointer">
          <span className="flex items-center">
            Launch Now <ArrowRight className="h-3 w-3 ml-1 transition-transform group-hover:translate-x-1" />
          </span>
        </Button>
      </div>
    </div>
  );
}

function ChannelRow({ name, reach, conversion }: any) {
  return (
    <div className="flex items-center justify-between py-1 border-b border-border/30 last:border-0 pb-3">
      <div>
        <p className="text-sm font-bold text-foreground">{name}</p>
        <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Reach: {reach}</p>
      </div>
      <div className="text-right">
        <p className="text-sm font-black text-primary">{conversion}</p>
        <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-black">Conv.</p>
      </div>
    </div>
  );
}
