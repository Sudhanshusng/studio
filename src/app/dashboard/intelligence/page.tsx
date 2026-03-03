
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowLeft, Info, CheckCircle2, ChevronRight, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function IntelligencePage() {
  const [implemented, setImplemented] = useState<string | null>(null);

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-6">
        <Button asChild variant="ghost" className="pl-0 text-muted-foreground hover:text-foreground">
          <Link href="/dashboard/franchise"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Week Plan</Link>
        </Button>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <h1 className="text-4xl font-black text-foreground tracking-tight italic">Boost Tuesday 6–8PM Sales</h1>
            <p className="text-xl text-muted-foreground font-medium">This week's highest-impact move.</p>
          </div>
          <div className="bg-emerald-50 text-emerald-700 font-black px-6 py-2 rounded-full border border-emerald-100 shadow-sm">
            ₹8,000 Potential Gain
          </div>
        </div>
      </div>

      {/* WHY THIS EXISTS */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Info className="h-4 w-4 text-muted-foreground" />
          <h2 className="text-[12px] font-bold text-muted-foreground uppercase tracking-widest">Why this opportunity exists</h2>
        </div>
        <Card className="border-none shadow-sm bg-white ring-1 ring-border/50">
          <CardContent className="p-8">
            <p className="text-lg text-foreground leading-relaxed font-medium">
              Data analysis from the last 30 days shows your Koramangala outlet is consistently seeing a <span className="text-primary font-bold italic">60% drop</span> in order volume between 6PM and 8PM on Tuesdays. While Mondays and Wednesdays remain stable, Tuesday is a clear demand gap that can be captured with zero extra overhead.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* THE 3 CLEAR STEPS */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          <h2 className="text-[12px] font-bold text-muted-foreground uppercase tracking-widest">The 3 Execution Steps</h2>
        </div>
        <div className="space-y-4">
          <ExecutionStepCard 
            number={1}
            title="Run ₹50 Local Promo"
            reason="Lowering the barrier for early-week diners increases conversion by 14%."
            time="5 mins"
            impact="₹2,400 est."
          />
          <ExecutionStepCard 
            number={2}
            title="Feature top-selling item"
            reason="Pushing 'Paneer Tikka' as a lead item increases average order value."
            time="2 mins"
            impact="₹1,800 est."
          />
          <ExecutionStepCard 
            number={3}
            title="Broadcast via WhatsApp"
            reason="Direct reminder to your 400+ regulars for Tuesday specials."
            time="10 mins"
            impact="₹3,800 est."
          />
        </div>
      </section>

      {/* CALCULATION TRANSPARENCY */}
      <Card className="border-none shadow-sm bg-muted/30">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-bold flex items-center gap-2 text-muted-foreground uppercase tracking-widest">
            <TrendingUp className="h-3 w-3" />
            How we estimated this
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-[12px] text-muted-foreground leading-relaxed italic">
            Estimation assumes a conservative 40% recovery of the current Tuesday demand gap using your current Average Order Value (AOV) of ₹375. We subtract Swiggy/Zomato commissions for a net revenue gain projection.
          </p>
        </CardContent>
      </Card>

      {/* CONFIRMATION LOOP */}
      <div className="bg-white p-10 rounded-2xl border border-border/50 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 ring-1 ring-primary/5">
        <div className="space-y-2">
          <h3 className="text-2xl font-black text-foreground tracking-tight">Have you implemented this?</h3>
          <p className="text-muted-foreground font-medium">We'll track the impact and show you the results next Monday.</p>
        </div>
        <div className="flex gap-4">
          <Button 
            variant={implemented === 'yes' ? 'default' : 'outline'} 
            className="h-12 px-8 font-black rounded-lg cursor-pointer"
            onClick={() => setImplemented('yes')}
          >
            Yes, implemented
          </Button>
          <Button 
            variant={implemented === 'not' ? 'secondary' : 'outline'} 
            className="h-12 px-8 font-black rounded-lg cursor-pointer"
            onClick={() => setImplemented('not')}
          >
            Not yet
          </Button>
        </div>
      </div>
    </div>
  );
}

function ExecutionStepCard({ number, title, reason, time, impact }: any) {
  return (
    <div className="bg-white p-6 rounded-xl ring-1 ring-border/50 shadow-sm flex items-start gap-6 group hover:ring-primary/20 transition-all duration-300">
      <div className="h-10 w-10 shrink-0 bg-foreground text-white rounded-lg flex items-center justify-center font-black text-lg">
        {number}
      </div>
      <div className="flex-1 space-y-2">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
          <h4 className="text-xl font-black text-foreground tracking-tight">{title}</h4>
          <div className="flex gap-2">
            <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-widest bg-muted/50 border-none">{time} req.</Badge>
            <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 border-emerald-100 bg-emerald-50">{impact}</Badge>
          </div>
        </div>
        <p className="text-muted-foreground font-medium leading-relaxed">{reason}</p>
      </div>
    </div>
  );
}
