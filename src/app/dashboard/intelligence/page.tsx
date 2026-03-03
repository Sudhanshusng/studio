'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Info, TrendingUp, Clock, BarChart3, AlertCircle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function IntelligencePage() {
  const [implemented, setImplemented] = useState<string | null>(null);

  const heatmapDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const heatmapHours = ['12p', '2p', '4p', '6p', '8p', '10p'];

  return (
    <div className="max-w-[1200px] mx-auto space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-4">
        <div>
          <h1>Weekly Operations Review</h1>
          <p className="text-muted-foreground text-[14px] font-medium">Where did we lose revenue and what are we fixing?</p>
        </div>
        <div className="flex gap-8">
          <div className="text-right">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Orders Analyzed</p>
            <p className="text-[20px] font-bold">1,240</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Revenue Leakage</p>
            <p className="text-[20px] font-bold text-rose-600">₹14.2k</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT: STRATEGY & STEPS */}
        <div className="lg:col-span-7 space-y-6">
          
          <section className="space-y-4">
            <h2 className="text-[14px] font-bold text-muted-foreground uppercase tracking-widest px-1">Highest Priority Growth Opportunity</h2>
            <div className="operational-card border-l-4 border-l-primary">
              <div className="bg-primary/5 p-6 border-b border-border">
                <h3 className="text-[16px] font-bold text-foreground">Boost Tuesday 6-8PM Sales</h3>
                <p className="text-[13px] text-muted-foreground mt-2 leading-relaxed">
                  Tuesdays 6-8PM window is your largest single leakage point. Recovering this gap could increase monthly revenue by up to ₹8,000.
                </p>
              </div>
              <div className="p-6 space-y-4">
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
              
              <div className="p-6 pt-0">
                <details className="group">
                  <summary className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest cursor-pointer hover:text-foreground flex items-center gap-1.5">
                    <Info className="h-3.5 w-3.5" /> How we estimated this
                  </summary>
                  <div className="mt-3 text-[12px] text-muted-foreground leading-relaxed bg-muted/20 p-4 rounded border border-border">
                    <p className="font-bold mb-1 underline">Assumptions:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Compared Tuesday 6-8PM sales to Saturday peak capacity.</li>
                      <li>Assumed 40% conservative recovery rate.</li>
                      <li>Based on current Average Order Value (₹388).</li>
                    </ul>
                  </div>
                </details>
              </div>
            </div>
          </section>

          <Card className="operational-card">
            <CardContent className="card-padding text-center space-y-5">
              <div className="space-y-1">
                <h3 className="text-[15px] font-bold">Action Status</h3>
                <p className="text-[12px] text-muted-foreground">Confirm implementation to track performance impact next week.</p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <Button 
                  variant={implemented === 'yes' ? 'default' : 'outline'} 
                  size="sm"
                  className="h-9 px-6 font-bold rounded cursor-pointer"
                  onClick={() => setImplemented('yes')}
                >
                  {implemented === 'yes' && <CheckCircle2 className="mr-1.5 h-4 w-4" />}
                  Implemented
                </Button>
                <Button 
                  variant={implemented === 'planned' ? 'secondary' : 'outline'} 
                  size="sm"
                  className="h-9 px-6 font-bold rounded cursor-pointer"
                  onClick={() => setImplemented('planned')}
                >
                  Planned
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="h-9 px-6 font-bold rounded cursor-pointer text-muted-foreground"
                  onClick={() => setImplemented('na')}
                >
                  Not Applicable
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT: HEATMAP & SUMMARY */}
        <div className="lg:col-span-5 space-y-6">
          <section className="space-y-4">
            <h2 className="text-[14px] font-bold text-muted-foreground uppercase tracking-widest px-1">Revenue Loss Areas</h2>
            <div className="space-y-3">
              <LossAreaCard label="Slow Mid-Week Windows" value="₹8,200" risk="High" />
              <LossAreaCard label="Unanswered Feedback" value="₹3,400" risk="Medium" />
              <LossAreaCard label="Menu Item Drop-off" value="₹2,600" risk="Low" />
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-[14px] font-bold text-muted-foreground uppercase tracking-widest px-1">Business Activity Heatmap</h2>
            <Card className="operational-card">
              <CardContent className="p-5 space-y-5">
                <div className="grid grid-cols-8 gap-1.5">
                  <div className="h-4 w-4" />
                  {heatmapHours.map(h => <div key={h} className="text-[9px] text-muted-foreground text-center font-bold uppercase">{h}</div>)}
                </div>
                {heatmapDays.map(day => (
                  <div key={day} className="grid grid-cols-8 gap-1.5">
                    <div className="text-[10px] text-muted-foreground font-bold uppercase text-left self-center">{day}</div>
                    {Array(7).fill(0).map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-5 w-full rounded-sm border border-border/10 ${day === 'Fri' && i >= 4 ? 'bg-primary' : i >= 3 ? 'bg-primary/30' : 'bg-muted/30'}`} 
                      />
                    ))}
                  </div>
                ))}
                <div className="pt-4 border-t border-border mt-2 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-muted-foreground font-bold">Lowest Conversion Window</span>
                    <span className="text-[11px] font-bold text-rose-600">Tue 6PM – 8PM</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-muted-foreground font-bold">Highest Profit Window</span>
                    <span className="text-[11px] font-bold text-emerald-600">Fri 7PM – 10PM</span>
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

function StrategyStep({ number, title, impact, time, desc }: any) {
  return (
    <div className="flex items-start gap-4 p-4 rounded border border-border bg-muted/5 group hover:bg-muted/10 transition-colors">
      <div className="h-8 w-8 shrink-0 bg-foreground text-white rounded flex items-center justify-center font-bold text-sm">
        {number}
      </div>
      <div className="flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-[14px] font-bold text-foreground">{title}</h4>
          <div className="flex gap-2">
            <span className="text-[10px] font-bold px-2 py-0.5 bg-muted rounded text-muted-foreground tracking-widest">{time}</span>
            <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded border border-emerald-100 tracking-widest">{impact}</span>
          </div>
        </div>
        <p className="text-[12px] text-muted-foreground font-medium leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

function LossAreaCard({ label, value, risk }: any) {
  return (
    <div className="operational-card card-padding flex items-center justify-between">
      <div>
        <p className="text-[13px] font-bold text-foreground">{label}</p>
        <p className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${risk === 'High' ? 'text-rose-600' : 'text-muted-foreground'}`}>Risk: {risk}</p>
      </div>
      <p className="text-[16px] font-bold text-foreground">{value}</p>
    </div>
  );
}