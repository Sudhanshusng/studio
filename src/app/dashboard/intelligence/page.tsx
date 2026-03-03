
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowLeft, TrendingUp, Info, CheckCircle2, ChevronRight, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function IntelligencePage() {
  const [implemented, setImplemented] = useState<string | null>(null);

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-20">
      <div className="space-y-4">
        <Button asChild variant="ghost" className="pl-0 text-muted-foreground hover:text-foreground">
          <Link href="/dashboard/franchise"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Week Plan</Link>
        </Button>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-foreground tracking-tight">Best Revenue Move</h1>
            <p className="text-xl text-muted-foreground">Boost Tuesday 6–8PM Sales</p>
          </div>
          <Badge className="bg-emerald-100 text-emerald-700 font-bold px-4 py-1.5 border-emerald-200">₹8,000 Potential</Badge>
        </div>
      </div>

      {/* WHY THIS EXISTS */}
      <section className="space-y-4">
        <h2 className="text-xs font-black text-muted-foreground uppercase tracking-widest flex items-center gap-2">
          <Info className="h-4 w-4" />
          Why This Opportunity Exists
        </h2>
        <Card className="border-none shadow-sm bg-white">
          <CardContent className="p-8">
            <p className="text-lg text-foreground leading-relaxed">
              Your store is currently seeing a significant drop in order volume between 6PM and 8PM every Tuesday. 
              While Monday and Wednesday remain steady, Tuesday represents a "demand gap" that can be recovered 
              through targeted outreach to your existing customer base.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* THE 3 CLEAR STEPS */}
      <section className="space-y-6">
        <h2 className="text-xs font-black text-muted-foreground uppercase tracking-widest flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" />
          The 3 Clear Steps
        </h2>
        <div className="space-y-4">
          <StepCard 
            number={1}
            title="Run ₹50 Local Promo"
            reason="Lowers the barrier for budget-conscious Tuesday diners."
            time="5 mins"
            impact="₹2,400 est."
          />
          <StepCard 
            number={2}
            title="Feature top-selling item"
            reason="Using Paneer Tikka as a 'loss leader' increases basket size."
            time="2 mins"
            impact="₹1,800 est."
          />
          <StepCard 
            number={3}
            title="Promote via WhatsApp"
            reason="Remind your 400+ regular customers about the Tuesday special."
            time="10 mins"
            impact="₹3,800 est."
          />
        </div>
      </section>

      {/* TRANSPARENCY */}
      <Card className="border-none shadow-sm bg-muted/20">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-bold flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            How we calculated this
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground leading-relaxed italic">
            We compared your slow Tuesday slot to your average peak slot. 
            By assuming a conservative 40% demand recovery using your current Average Order Value (AOV) of ₹375, 
            the projected revenue lift falls within the ₹5k–₹8k range per month.
          </p>
        </CardContent>
      </Card>

      {/* CONFIRMATION */}
      <div className="bg-white p-8 rounded-2xl border shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1">
          <h3 className="text-lg font-black text-foreground">Have you implemented this?</h3>
          <p className="text-sm text-muted-foreground">We'll track the impact for your next weekly brief.</p>
        </div>
        <div className="flex gap-3">
          <Button 
            variant={implemented === 'yes' ? 'default' : 'outline'} 
            className="font-bold cursor-pointer"
            onClick={() => setImplemented('yes')}
          >
            Yes, implemented
          </Button>
          <Button 
            variant={implemented === 'not' ? 'secondary' : 'outline'} 
            className="font-bold cursor-pointer"
            onClick={() => setImplemented('not')}
          >
            Not yet
          </Button>
        </div>
      </div>
    </div>
  );
}

function StepCard({ number, title, reason, time, impact }: any) {
  return (
    <Card className="border-none shadow-sm bg-white hover:ring-2 hover:ring-primary/10 transition-all group">
      <CardContent className="p-6 flex items-start gap-6">
        <div className="h-10 w-10 shrink-0 bg-primary text-white rounded-full flex items-center justify-center font-black text-lg shadow-lg shadow-primary/20">
          {number}
        </div>
        <div className="flex-1 space-y-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <h4 className="text-xl font-black text-foreground tracking-tight">{title}</h4>
            <div className="flex gap-3">
              <Badge variant="outline" className="text-[10px] font-black uppercase tracking-widest">{time} req.</Badge>
              <Badge variant="outline" className="text-[10px] font-black uppercase tracking-widest text-emerald-600 border-emerald-100 bg-emerald-50">{impact}</Badge>
            </div>
          </div>
          <p className="text-muted-foreground leading-relaxed font-medium">{reason}</p>
        </div>
      </CardContent>
    </Card>
  );
}
