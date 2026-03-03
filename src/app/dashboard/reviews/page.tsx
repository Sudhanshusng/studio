'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MOCK_REVIEWS } from '@/app/lib/mock-data';
import { Star, ThumbsUp, ThumbsDown, Send, Sparkles, CheckCircle2, MessageSquare, ArrowLeft, Info, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function ReviewsPage() {
  const [expandedReply, setExpandedReply] = useState<string | null>(null);
  const sentiment = { positive: 65, neutral: 20, negative: 15 };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-[1200px] mx-auto pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-4">
        <div>
          <h1>Customer Feedback</h1>
          <p className="text-muted-foreground text-[14px] font-medium">Identify revenue risks in customer sentiment</p>
        </div>
        <div className="flex gap-6">
          <div className="text-right">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Response Rate</p>
            <p className="text-[20px] font-bold text-foreground">62% <span className="text-[12px] font-medium text-muted-foreground">/ Target 80%</span></p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">New Today</p>
            <p className="text-[20px] font-bold text-rose-600">3</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT: SUMMARY & RISKS */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="operational-card">
            <CardHeader className="py-4 px-5 border-b border-border">
              <h3 className="text-[14px] font-bold text-muted-foreground uppercase tracking-widest">Sentiment Overview</h3>
            </CardHeader>
            <CardContent className="px-5 py-6 space-y-5">
              <SentimentBar label="Positive" percentage={sentiment.positive} color="bg-emerald-500" />
              <SentimentBar label="Neutral" percentage={sentiment.neutral} color="bg-amber-400" />
              <SentimentBar label="Negative" percentage={sentiment.negative} color="bg-rose-500" />
            </CardContent>
          </Card>

          <Card className="operational-card border-l-4 border-l-rose-500">
            <CardHeader className="py-4 px-5">
              <h3 className="text-[14px] font-bold text-rose-600 uppercase tracking-widest">Primary Revenue Risk</h3>
            </CardHeader>
            <CardContent className="px-5 pb-6">
              <p className="text-[14px] font-bold text-foreground">Delivery Speed Complaints</p>
              <p className="text-[12px] text-muted-foreground mt-2 leading-relaxed">Increasing mentions of delivery delays are impacting store visibility by an estimated 5–8%.</p>
              <Button variant="outline" className="w-full mt-4 h-9 font-bold border-rose-200 text-rose-700 bg-rose-50 hover:bg-rose-100">Investigate Logistics</Button>
            </CardContent>
          </Card>

          <Card className="operational-card">
            <CardHeader className="py-4 px-5 border-b border-border">
              <h3 className="text-[14px] font-bold text-muted-foreground uppercase tracking-widest">Customer Themes</h3>
            </CardHeader>
            <CardContent className="px-5 py-6 space-y-6">
              <ThemeSection icon={ThumbsUp} title="People Love" items={['Portion Size', 'Quick Delivery', 'Taste']} color="text-emerald-700" />
              <Separator />
              <ThemeSection icon={ThumbsDown} title="Common Complaints" items={['Cold Food', 'Late Delivery']} color="text-rose-700" />
            </CardContent>
          </Card>
        </div>

        {/* RIGHT: FEED */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-[15px] font-bold text-foreground tracking-tight">Recent Feedback Activity</h3>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="h-8 text-[11px] font-bold uppercase tracking-widest px-4 bg-muted">All</Button>
              <Button variant="ghost" size="sm" className="h-8 text-[11px] font-bold uppercase tracking-widest px-4 text-muted-foreground">Unreplied</Button>
            </div>
          </div>
          
          <div className="space-y-3">
            {MOCK_REVIEWS.map((review) => (
              <Card key={review.id} className="operational-card">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="flex gap-0.5">
                        {Array(5).fill(0).map((_, i) => (
                          <Star key={i} className={`h-3.5 w-3.5 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-muted/20'}`} />
                        ))}
                      </div>
                      <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">{review.date}</span>
                    </div>
                    {review.replied && (
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 uppercase tracking-widest">
                        <CheckCircle2 className="h-4 w-4" /> Replied
                      </div>
                    )}
                  </div>
                  
                  <p className="text-[14px] font-medium text-foreground leading-relaxed">"{review.comment}"</p>
                  
                  {!review.replied && (
                    <div className="mt-4 pt-4 border-t border-border">
                      <button 
                        onClick={() => setExpandedReply(expandedReply === review.id ? null : review.id)}
                        className="flex items-center gap-1.5 text-[11px] font-bold text-primary uppercase tracking-widest hover:underline"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        AI Suggested Reply
                        {expandedReply === review.id ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                      </button>
                      
                      {expandedReply === review.id && (
                        <div className="mt-4 p-4 rounded bg-muted/30 border border-border space-y-4 animate-in slide-in-from-top-1 duration-200">
                          <p className="text-[13px] text-muted-foreground italic leading-relaxed">
                            "Thank you for the feedback! We're sorry to hear about the delay. We are working hard to improve our delivery times. We'd like to make this right - please visit us again for a special offer."
                          </p>
                          <div className="flex gap-2">
                            <Button size="sm" className="h-8 px-5 font-bold rounded shadow-none">
                              <Send className="h-3.5 w-3.5 mr-2" />
                              Send Now
                            </Button>
                            <Button size="sm" variant="outline" className="h-8 px-5 font-bold rounded border-border bg-white">
                              Edit
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SentimentBar({ label, percentage, color }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[11px] font-bold text-muted-foreground uppercase tracking-widest">
        <span>{label}</span>
        <span>{percentage}%</span>
      </div>
      <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

function ThemeSection({ icon: Icon, title, items, color }: any) {
  return (
    <div className="space-y-3">
      <div className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest ${color}`}>
        <Icon className="h-4 w-4" />
        {title}
      </div>
      <ul className="space-y-2">
        {items.map((item: string) => (
          <li key={item} className="text-[13px] font-medium text-foreground flex items-center gap-3">
            <div className={`h-1.5 w-1.5 rounded-full ${color === 'text-emerald-700' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}