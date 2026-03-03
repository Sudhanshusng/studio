
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MOCK_REVIEWS } from '@/app/lib/mock-data';
import { Star, ThumbsUp, ThumbsDown, Send, Sparkles, CheckCircle2, MessageSquare, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ReviewsPage() {
  const sentiment = { positive: 65, neutral: 20, negative: 15 };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-6">
        <Button asChild variant="ghost" className="pl-0 text-muted-foreground hover:text-foreground">
          <Link href="/dashboard/franchise"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Plan</Link>
        </Button>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b pb-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-foreground tracking-tight italic">Customer Feedback.</h1>
            <p className="text-muted-foreground text-lg font-medium">Understand sentiment and recover lost customers.</p>
          </div>
          <div className="flex gap-8">
            <div className="text-right">
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Response Rate</p>
              <p className="text-2xl font-black text-foreground">68% <span className="text-xs font-medium text-muted-foreground">/ Target: 80%</span></p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Waiting Replies</p>
              <p className="text-2xl font-black text-rose-600">3</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column - Intelligence */}
        <div className="lg:col-span-4 space-y-8">
          <Card className="border-none shadow-sm bg-white ring-1 ring-border/50">
            <CardHeader>
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Sentiment Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <SentimentRow label="Positive" percentage={sentiment.positive} color="bg-emerald-500" />
              <SentimentRow label="Neutral" percentage={sentiment.neutral} color="bg-amber-400" />
              <SentimentRow label="Negative" percentage={sentiment.negative} color="bg-rose-500" />
            </CardContent>
          </Card>

          <Card className="border-none shadow-2xl bg-white ring-1 ring-primary/5 overflow-hidden">
            <CardHeader className="bg-primary/5 border-b border-primary/10">
              <CardTitle className="text-sm font-bold flex items-center gap-2 text-primary uppercase tracking-widest">
                <Sparkles className="h-4 w-4" />
                Theme Intelligence
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-8">
              <ThemeSection icon={ThumbsUp} title="People Love" items={['Portion Size', 'Quick Delivery', 'Taste']} color="text-emerald-700" bg="bg-emerald-50" border="border-emerald-100" />
              <ThemeSection icon={ThumbsDown} title="Common Complaints" items={['Cold Food', 'Late Delivery']} color="text-rose-700" bg="bg-rose-50" border="border-rose-100" />
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Feed */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-lg flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-muted-foreground" />
              Recent Feed ({MOCK_REVIEWS.length})
            </h3>
            <div className="flex gap-1 bg-muted/30 p-1 rounded-lg">
              <Button variant="ghost" size="sm" className="text-[11px] font-black uppercase tracking-wider px-4">All</Button>
              <Button variant="ghost" size="sm" className="text-[11px] font-black uppercase tracking-wider px-4 text-muted-foreground">Unreplied</Button>
            </div>
          </div>
          
          <div className="space-y-6">
            {MOCK_REVIEWS.map((review) => (
              <Card key={review.id} className="border-none shadow-sm bg-white ring-1 ring-border/50 hover:shadow-md transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex items-center gap-6">
                      <div className="flex gap-0.5">
                        {Array(5).fill(0).map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-muted/20'}`} />
                        ))}
                      </div>
                      <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">{review.date}</span>
                    </div>
                    {review.replied && (
                      <Badge className="bg-emerald-50 text-emerald-700 border-emerald-100 h-6 text-[10px] font-black uppercase tracking-widest rounded-full border-none">
                        <CheckCircle2 className="h-3 w-3 mr-1.5" /> Replied
                      </Badge>
                    )}
                  </div>
                  <p className="text-xl font-medium text-foreground mb-8 leading-relaxed italic italic">"{review.comment}"</p>
                  
                  {!review.replied && (
                    <div className="p-6 rounded-2xl bg-muted/20 border border-border/50 space-y-4">
                      <div className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest">
                        <Sparkles className="h-3.5 w-3.5" />
                        AI Suggested Reply
                      </div>
                      <p className="text-sm text-muted-foreground italic leading-relaxed">
                        "Thank you for the feedback! We're sorry to hear about the delay. We are working hard to improve our delivery times. We'd like to make this right - please visit us again for a special offer."
                      </p>
                      <div className="flex gap-3 pt-2">
                        <Button size="sm" className="h-10 px-8 font-black rounded-lg cursor-pointer">
                          <Send className="h-4 w-4 mr-2" />
                          Send Now
                        </Button>
                        <Button size="sm" variant="outline" className="h-10 px-8 font-black rounded-lg cursor-pointer bg-white">
                          Edit
                        </Button>
                      </div>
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

function SentimentRow({ label, percentage, color }: any) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between text-[11px] font-black text-muted-foreground uppercase tracking-widest">
        <span>{label}</span>
        <span>{percentage}%</span>
      </div>
      <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

function ThemeSection({ icon: Icon, title, items, color, bg, border }: any) {
  return (
    <div className="space-y-4">
      <div className={`flex items-center gap-2 text-[11px] font-black uppercase tracking-widest ${color}`}>
        <Icon className="h-4 w-4" />
        {title}:
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((item: string) => (
          <Badge key={item} variant="secondary" className={`${bg} ${color} ${border} font-bold px-3 py-1 rounded-full border-none shadow-sm`}>
            {item}
          </Badge>
        ))}
      </div>
    </div>
  );
}
