'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MOCK_REVIEWS } from '@/app/lib/mock-data';
import { Star, ThumbsUp, ThumbsDown, Send, Sparkles, CheckCircle2, MessageSquare, ArrowLeft, Info, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

export default function ReviewsPage() {
  const [expandedReply, setExpandedReply] = useState<string | null>(null);
  const sentiment = { positive: 65, neutral: 20, negative: 15 };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground">Customer Feedback</h1>
          <p className="text-muted-foreground text-[13px] font-medium mt-0.5">Understand sentiment and manage guest relations</p>
        </div>
        <div className="flex gap-4">
          <div className="text-right">
            <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Response Rate</p>
            <p className="text-lg font-bold text-foreground">62% <span className="text-[10px] font-medium text-muted-foreground">/ Target: 80%</span></p>
          </div>
          <Separator orientation="vertical" className="h-8" />
          <div className="text-right">
            <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">New Today</p>
            <p className="text-lg font-bold text-rose-600">3</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* SIDEBAR: SENTIMENT & THEMES */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="border border-border shadow-none">
            <CardHeader className="py-3 px-4">
              <CardTitle className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Sentiment Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 px-4 pb-5">
              <SentimentBar label="Positive" percentage={sentiment.positive} color="bg-emerald-500" />
              <SentimentBar label="Neutral" percentage={sentiment.neutral} color="bg-amber-400" />
              <SentimentBar label="Negative" percentage={sentiment.negative} color="bg-rose-500" />
            </CardContent>
          </Card>

          <Card className="border border-border shadow-none bg-white">
            <CardHeader className="py-3 px-4 border-b border-border">
              <CardTitle className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Customer Themes</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-5">
              <ThemeSection icon={ThumbsUp} title="People Love" items={['Portion Size', 'Quick Delivery', 'Taste']} color="text-emerald-700" />
              <Separator />
              <ThemeSection icon={ThumbsDown} title="Common Complaints" items={['Cold Food', 'Late Delivery']} color="text-rose-700" />
            </CardContent>
          </Card>
        </div>

        {/* FEED: REVIEWS */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-amber-50 border border-amber-200 p-3 rounded flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-4 w-4 text-amber-600" />
              <p className="text-[12px] font-bold text-amber-800">Primary Issue This Week: Delivery speed consistently mentioned in 1-star reviews.</p>
            </div>
            <Button variant="link" size="sm" className="h-auto p-0 text-[11px] font-bold text-amber-700">See Details</Button>
          </div>

          <div className="flex items-center justify-between px-1">
            <h3 className="font-bold text-sm text-foreground">Recent Activity Feed</h3>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="h-7 text-[10px] font-bold uppercase tracking-wider px-3 bg-muted">All</Button>
              <Button variant="ghost" size="sm" className="h-7 text-[10px] font-bold uppercase tracking-wider px-3 text-muted-foreground">Unreplied</Button>
            </div>
          </div>
          
          <div className="space-y-3">
            {MOCK_REVIEWS.map((review) => (
              <Card key={review.id} className="border border-border shadow-none bg-white overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-4">
                      <div className="flex gap-0.5">
                        {Array(5).fill(0).map((_, i) => (
                          <Star key={i} className={`h-3 w-3 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-muted/20'}`} />
                        ))}
                      </div>
                      <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{review.date}</span>
                    </div>
                    {review.replied && (
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
                        <CheckCircle2 className="h-3 w-3" /> Replied
                      </div>
                    )}
                  </div>
                  
                  <p className="text-[13px] font-medium text-foreground leading-relaxed">"{review.comment}"</p>
                  
                  {!review.replied && (
                    <div className="mt-4 pt-3 border-t border-border">
                      <button 
                        onClick={() => setExpandedReply(expandedReply === review.id ? null : review.id)}
                        className="flex items-center gap-1.5 text-[10px] font-bold text-primary uppercase tracking-widest hover:underline"
                      >
                        <Sparkles className="h-3 w-3" />
                        AI Suggested Reply
                        {expandedReply === review.id ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                      </button>
                      
                      {expandedReply === review.id && (
                        <div className="mt-3 p-3 rounded bg-muted/30 border border-border space-y-3 animate-in slide-in-from-top-1 duration-200">
                          <p className="text-[12px] text-muted-foreground italic leading-relaxed">
                            "Thank you for the feedback! We're sorry to hear about the delay. We are working hard to improve our delivery times. We'd like to make this right - please visit us again for a special offer."
                          </p>
                          <div className="flex gap-2">
                            <Button size="sm" className="h-7 px-4 text-[10px] font-bold rounded shadow-none cursor-pointer">
                              <Send className="h-3 w-3 mr-1.5" />
                              Send Now
                            </Button>
                            <Button size="sm" variant="outline" className="h-7 px-4 text-[10px] font-bold rounded border-border bg-white cursor-pointer">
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
    <div className="space-y-1.5">
      <div className="flex justify-between text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
        <span>{label}</span>
        <span>{percentage}%</span>
      </div>
      <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

function ThemeSection({ icon: Icon, title, items, color }: any) {
  return (
    <div className="space-y-3">
      <div className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest ${color}`}>
        <Icon className="h-3.5 w-3.5" />
        {title}
      </div>
      <ul className="space-y-1.5">
        {items.map((item: string) => (
          <li key={item} className="text-[12px] font-medium text-foreground flex items-center gap-2">
            <div className={`h-1 w-1 rounded-full ${color === 'text-emerald-700' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
