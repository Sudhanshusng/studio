
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowLeft, Info, CheckCircle2, TrendingUp, Clock, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function IntelligencePage() {
  const [implemented, setImplemented] = useState<string | null>(null);

  const heatmapDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const heatmapHours = ['12p', '2p', '4p', '6p', '8p', '10p'];

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-6">
        <Button asChild variant="ghost" className="pl-0 text-muted-foreground hover:text-foreground">
          <Link href="/dashboard/franchise"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Plan</Link>
        </Button>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b pb-8">
          <div className="space-y-3">
            <h1 className="text-4xl font-black text-foreground tracking-tight italic">AI Weekly Brief.</h1>
            <p className="text-xl text-muted-foreground font-medium">3 things holding back your revenue this week.</p>
          </div>
          <div className="flex gap-6">
            <IntelligenceStat label="Orders Analyzed" value="1,240" />
            <IntelligenceStat label="Revenue Analyzed" value="₹4.5L" />
            <IntelligenceStat label="Rating Trend" value="+0.1" trend="up" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* PRIMARY FOCUS - THE STRATEGY */}
        <div className="lg:col-span-7 space-y-10">
          <section className="space-y-6">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <h2 className="text-[12px] font-bold text-muted-foreground uppercase tracking-widest">Primary Focus of the Week</h2>
            </div>
            
            <div className="bg-primary/5 p-8 rounded-2xl border border-primary/10 space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-foreground tracking-tight">Strategy: Tuesday 6-8PM Booster</h3>
                <p className="text-muted-foreground font-medium">
                  Tuesdays between 6-8PM are 60% slower than your peak time. We found that a small targeted incentive can recover 40% of this lost demand.
                </p>
              </div>

              <div className="space-y-4">
                <ExecutionStepCard 
                  number={1}
                  title="Run ₹50 Local Promo"
                  reason="Small fixed-amount discounts convert better for family dinner segments."
                  time="5 mins"
                  impact="₹2,400 est."
                />
                <ExecutionStepCard 
                  number={2}
                  title="Feature Top-Selling Combo"
                  reason="Reducing friction in order choices during slow hours increases conversion by 14%."
                  time="10 mins"
                  impact="₹1,800 est."
                />
                <ExecutionStepCard 
                  number={3}
                  title="Promote via WhatsApp"
                  reason="Direct notification to regular customers for slow-day specials has an 8% higher ROI."
                  time="5 mins"
                  impact="₹1,200 est."
                />
              </div>

              <div className="pt-6 border-t border-primary/10">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 flex items-center gap-1.5">
                  <Info className="h-3 w-3" /> How we estimated this
                </p>
                <p className="text-xs text-muted-foreground italic leading-relaxed">
                  We compared your current Tuesday slow slot to your peak weekend slots, assumed a conservative 40% recovery of the gap, and applied your current average order value of ₹388.
                </p>
              </div>
            </div>
          </section>

          {/* CONFIRMATION LOOP */}
          <div className="bg-white p-10 rounded-2xl border border-border/50 shadow-2xl flex flex-col items-center text-center gap-8 ring-1 ring-primary/5">
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-foreground tracking-tight">Have you implemented this?</h3>
              <p className="text-muted-foreground font-medium">System tracks the impact of implemented moves automatically.</p>
            </div>
            <div className="flex gap-4">
              <Button 
                variant={implemented === 'yes' ? 'default' : 'outline'} 
                className="h-12 px-8 font-black rounded-lg cursor-pointer"
                onClick={() => setImplemented('yes')}
              >
                {implemented === 'yes' ? <CheckCircle2 className="mr-2 h-4 w-4" /> : null}
                Yes, implemented
              </Button>
              <Button 
                variant={implemented === 'not' ? 'secondary' : 'outline'} 
                className="h-12 px-8 font-black rounded-lg cursor-pointer"
                onClick={() => setImplemented('not')}
              >
                Not yet
              </Button>
              <Button 
                variant="outline" 
                className="h-12 px-8 font-black rounded-lg cursor-pointer text-muted-foreground"
                onClick={() => setImplemented('not-relevant')}
              >
                Not relevant
              </Button>
            </div>
          </div>
        </div>

        {/* SIDEBAR - BIGGEST OPPORTUNITY & HEATMAP */}
        <div className="lg:col-span-5 space-y-10">
          <section className="space-y-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-600" />
              <h2 className="text-[12px] font-bold text-muted-foreground uppercase tracking-widest text-emerald-600">Biggest Opportunity</h2>
            </div>
            <Card className="border-none shadow-sm bg-emerald-50 ring-1 ring-emerald-100">
              <CardContent className="p-8 space-y-6">
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-emerald-900 leading-tight">Boost Tuesday Demand</h3>
                  <p className="text-sm text-emerald-700 font-medium">Capture the 60% gap in your Tuesday evening slots.</p>
                </div>
                <div className="pt-4 border-t border-emerald-200">
                  <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">Potential Monthly Gain</p>
                  <p className="text-3xl font-black text-emerald-900 tracking-tight">₹5,000 – ₹8,000</p>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-bold bg-white/50 p-2 rounded-lg">
                  <Info className="h-3.5 w-3.5" />
                  Confidence: High
                </div>
              </CardContent>
            </Card>
          </section>

          {/* HEATMAP */}
          <section className="space-y-6">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-[12px] font-bold text-muted-foreground uppercase tracking-widest">Business Heatmap</h2>
            </div>
            <Card className="border-none shadow-sm bg-white ring-1 ring-border/50">
              <CardHeader className="pb-4">
                <CardDescription className="text-[11px] font-bold uppercase tracking-widest">Busiest: Fri 7PM-9PM</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-8 gap-1">
                  <div className="h-6 w-6" />
                  {heatmapHours.map(h => <div key={h} className="text-[9px] text-muted-foreground text-center font-bold uppercase">{h}</div>)}
                </div>
                {heatmapDays.map(day => (
                  <div key={day} className="grid grid-cols-8 gap-1">
                    <div className="text-[10px] text-muted-foreground font-black uppercase text-left self-center">{day}</div>
                    {Array(7).fill(0).map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-6 w-full rounded-sm ${day === 'Fri' && i >= 4 ? 'bg-primary' : i >= 3 ? 'bg-primary/40' : 'bg-muted/50'}`} 
                      />
                    ))}
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}

function IntelligenceStat({ label, value, trend }: any) {
  return (
    <div className="text-right">
      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">{label}</p>
      <div className="flex items-center justify-end gap-1.5">
        <p className="text-2xl font-black text-foreground">{value}</p>
        {trend && (
          <span className="text-[10px] font-black text-emerald-600 flex items-center">
            <TrendingUp className="h-3 w-3 mr-0.5" /> {trend}
          </span>
        )}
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
          <h4 className="text-lg font-black text-foreground tracking-tight">{title}</h4>
          <div className="flex gap-2">
            <Badge variant="outline" className="text-[9px] font-bold uppercase tracking-widest bg-muted/50 border-none">{time}</Badge>
            <Badge variant="outline" className="text-[9px] font-bold uppercase tracking-widest text-emerald-600 border-emerald-100 bg-emerald-50">{impact}</Badge>
          </div>
        </div>
        <p className="text-[13px] text-muted-foreground font-medium leading-relaxed">{reason}</p>
      </div>
    </div>
  );
}
