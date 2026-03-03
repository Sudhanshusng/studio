'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowLeft, Info, CheckCircle2, BarChart3, Clock, Calendar, TrendingUp } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

export default function IntelligencePage() {
  const [implemented, setImplemented] = useState<string | null>(null);

  const heatmapDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const heatmapHours = ['12p', '2p', '4p', '6p', '8p', '10p'];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground">Weekly Operations Review</h1>
          <p className="text-muted-foreground text-[13px] font-medium mt-0.5">Comprehensive audit and recommended growth strategy</p>
        </div>
        <div className="flex gap-6">
          <IntelligenceStat label="Orders Analyzed" value="1,240" />
          <IntelligenceStat label="Net Revenue" value="₹4.5L" />
          <IntelligenceStat label="Rating Trend" value="+0.1" status="up" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT: WEEKLY AUDIT & OPPORTUNITIES */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* PRIMARY FOCUS CARD */}
          <section className="space-y-4">
            <h2 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest px-1">Primary Focus of the Week</h2>
            <div className="border border-border rounded-lg bg-white overflow-hidden">
              <div className="bg-primary/5 p-5 border-b border-border">
                <h3 className="text-sm font-bold text-foreground">Opportunity: Tuesday 6-8PM Booster</h3>
                <p className="text-[12px] text-muted-foreground mt-1 leading-relaxed">
                  Tuesdays 6-8PM are 60% slower than peak weekends. Recovering 40% of this gap is our primary objective.
                </p>
              </div>
              <div className="p-5 space-y-4">
                <StrategyStep 
                  number={1}
                  title="Run ₹50 Local Promo"
                  impact="₹2.4k est."
                  time="5m"
                  desc="Target family dinner segments to build slow-day traffic."
                />
                <StrategyStep 
                  number={2}
                  title="Feature Top-Selling Combo"
                  impact="₹1.8k est."
                  time="10m"
                  desc="Reduce friction in order choices during non-peak hours."
                />
                <StrategyStep 
                  number={3}
                  title="WhatsApp Retargeting"
                  impact="₹1.2k est."
                  time="5m"
                  desc="Direct notifications to high-frequency regular customers."
                />
              </div>
              <div className="p-5 pt-0">
                <details className="group">
                  <summary className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest cursor-pointer hover:text-foreground flex items-center gap-1.5">
                    <Info className="h-3 w-3" /> How we estimated this
                  </summary>
                  <div className="mt-2 text-[11px] text-muted-foreground italic bg-muted/20 p-3 rounded">
                    Calculated by comparing Tuesday slow slots to peak weekend capacity. Estimate assumes 40% gap recovery using current average order value (₹388).
                  </div>
                </details>
              </div>
            </div>
          </section>

          {/* IMPLEMENTATION LOOP */}
          <Card className="border border-border shadow-none">
            <CardContent className="p-6 text-center space-y-5">
              <div className="space-y-1">
                <h3 className="text-sm font-bold">Action Status</h3>
                <p className="text-[12px] text-muted-foreground">Confirm implementation to track performance impact next week.</p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <Button 
                  variant={implemented === 'yes' ? 'default' : 'outline'} 
                  size="sm"
                  className="h-9 px-6 text-[11px] font-bold rounded cursor-pointer"
                  onClick={() => setImplemented('yes')}
                >
                  {implemented === 'yes' && <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />}
                  Implemented
                </Button>
                <Button 
                  variant={implemented === 'planned' ? 'secondary' : 'outline'} 
                  size="sm"
                  className="h-9 px-6 text-[11px] font-bold rounded cursor-pointer"
                  onClick={() => setImplemented('planned')}
                >
                  Planned
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="h-9 px-6 text-[11px] font-bold rounded cursor-pointer text-muted-foreground"
                  onClick={() => setImplemented('na')}
                >
                  Not Applicable
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT: SUMMARY STATS & HEATMAP */}
        <div className="lg:col-span-5 space-y-8">
          {/* BIGGEST OPPORTUNITY */}
          <section className="space-y-4">
            <h2 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest px-1">Weekly Improvement Strategy</h2>
            <Card className="border-border shadow-none bg-emerald-50/30">
              <CardContent className="p-6 space-y-5">
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-emerald-900 uppercase tracking-tighter">Maximize Off-Peak Sales</h3>
                  <p className="text-[12px] text-emerald-700 font-medium leading-relaxed">Our audit identifies the Tuesday 6-8PM slot as your highest recovery probability.</p>
                </div>
                <div className="pt-4 border-t border-emerald-100">
                  <p className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest mb-1">Estimated Gain (Conservative)</p>
                  <p className="text-2xl font-bold text-emerald-900 tracking-tight">₹5k – ₹8k / month</p>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-bold bg-white/50 p-2 rounded">
                  <Info className="h-3.5 w-3.5" />
                  Confidence Level: High
                </div>
              </CardContent>
            </Card>
          </section>

          {/* BUSINESS HEATMAP */}
          <section className="space-y-4">
            <h2 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest px-1 text-center lg:text-left">Business Activity Heatmap</h2>
            <Card className="border border-border shadow-none bg-white">
              <CardContent className="p-4 space-y-4">
                <div className="grid grid-cols-8 gap-1">
                  <div className="h-4 w-4" />
                  {heatmapHours.map(h => <div key={h} className="text-[8px] text-muted-foreground text-center font-bold uppercase">{h}</div>)}
                </div>
                {heatmapDays.map(day => (
                  <div key={day} className="grid grid-cols-8 gap-1">
                    <div className="text-[9px] text-muted-foreground font-bold uppercase text-left self-center">{day}</div>
                    {Array(7).fill(0).map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-4 w-full rounded-sm ${day === 'Fri' && i >= 4 ? 'bg-primary' : i >= 3 ? 'bg-primary/30' : 'bg-muted/40'}`} 
                      />
                    ))}
                  </div>
                ))}
                <div className="flex items-center justify-between pt-2 border-t border-border mt-2">
                  <span className="text-[9px] text-muted-foreground font-bold">Most Activity: Fri 7PM-9PM</span>
                  <div className="flex gap-1.5">
                    <div className="h-2 w-2 rounded-sm bg-muted/40" />
                    <div className="h-2 w-2 rounded-sm bg-primary/30" />
                    <div className="h-2 w-2 rounded-sm bg-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}

function IntelligenceStat({ label, value, status }: any) {
  return (
    <div className="text-right">
      <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mb-0.5">{label}</p>
      <div className="flex items-center justify-end gap-1.5">
        <p className="text-lg font-bold text-foreground">{value}</p>
        {status === 'up' && <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />}
      </div>
    </div>
  );
}

function StrategyStep({ number, title, impact, time, desc }: any) {
  return (
    <div className="flex items-start gap-4 p-3 rounded border border-border bg-muted/5 group hover:bg-muted/10 transition-colors">
      <div className="h-7 w-7 shrink-0 bg-foreground text-white rounded flex items-center justify-center font-bold text-sm">
        {number}
      </div>
      <div className="flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-[13px] font-bold text-foreground">{title}</h4>
          <div className="flex gap-1.5">
            <span className="text-[9px] font-bold px-1.5 bg-muted rounded text-muted-foreground">{time}</span>
            <span className="text-[9px] font-bold px-1.5 bg-emerald-50 text-emerald-700 rounded border border-emerald-100">{impact}</span>
          </div>
        </div>
        <p className="text-[11px] text-muted-foreground font-medium leading-tight">{desc}</p>
      </div>
    </div>
  );
}
