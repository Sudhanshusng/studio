
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MOCK_REVIEWS } from '@/app/lib/mock-data';
import { Star, MessageSquare, ThumbsUp, ThumbsDown, Send, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ReviewsPage() {
  const sentiment = { positive: 65, neutral: 20, negative: 15 };

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-foreground tracking-tight">Customer Feedback</h1>
          <p className="text-muted-foreground mt-1">What your diners are saying and how to respond</p>
        </div>
        <div className="flex gap-4">
          <div className="text-right">
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Response Rate</p>
            <p className="text-xl font-black text-foreground">68% <span className="text-xs font-medium text-muted-foreground">/ Target: 80%</span></p>
          </div>
          <Badge className="bg-rose-100 text-rose-700 font-bold px-4 py-1.5 border-rose-200 self-center">3 Unanswered</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column - Sentiment & Theme Intelligence */}
        <div className="lg:col-span-4 space-y-8">
          <Card className="border-none shadow-sm bg-white">
            <CardHeader>
              <CardTitle className="text-lg font-black">Sentiment Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <SentimentRow label="Positive" percentage={sentiment.positive} color="bg-emerald-500" />
                <SentimentRow label="Neutral" percentage={sentiment.neutral} color="bg-amber-400" />
                <SentimentRow label="Negative" percentage={sentiment.negative} color="bg-rose-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl bg-gradient-to-br from-primary/5 to-white ring-1 ring-primary/10">
            <CardHeader>
              <CardTitle className="text-lg font-black flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Theme Intelligence
              </CardTitle>
              <CardDescription className="text-xs font-medium">Auto-extracted from recent reviews</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-black text-emerald-700 uppercase tracking-widest">
                  <ThumbsUp className="h-4 w-4" />
                  People Love:
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 border-emerald-100 font-bold">Portion Size</Badge>
                  <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 border-emerald-100 font-bold">Quick Delivery</Badge>
                  <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 border-emerald-100 font-bold">Taste</Badge>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-black text-rose-700 uppercase tracking-widest">
                  <ThumbsDown className="h-4 w-4" />
                  Common Complaints:
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-rose-50 text-rose-700 border-rose-100 font-bold">Cold Food</Badge>
                  <Badge variant="secondary" className="bg-rose-50 text-rose-700 border-rose-100 font-bold">Late Delivery</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Review List */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between border-b pb-4">
            <h3 className="font-black text-lg">Recent Feedack ({MOCK_REVIEWS.length})</h3>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="text-xs font-bold text-primary">All Reviews</Button>
              <Button variant="ghost" size="sm" className="text-xs font-bold text-muted-foreground">Unreplied Only</Button>
            </div>
          </div>
          
          <div className="space-y-6">
            {MOCK_REVIEWS.map((review) => (
              <Card key={review.id} className="border-none shadow-sm overflow-hidden bg-white">
                <CardContent className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-6">
                      <div className="flex gap-0.5">
                        {Array(5).fill(0).map((_, i) => (
                          <Star key={i} className={`h-5 w-5 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-muted/20'}`} />
                        ))}
                      </div>
                      <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{review.date}</span>
                    </div>
                    {review.replied && (
                      <Badge className="bg-emerald-50 text-emerald-700 border-emerald-100 h-6 text-[10px] font-black uppercase tracking-widest">
                        <CheckCircle2 className="h-3 w-3 mr-1.5" /> Replied
                      </Badge>
                    )}
                  </div>
                  <p className="text-xl font-medium text-foreground mb-8 leading-relaxed italic">"{review.comment}"</p>
                  
                  {!review.replied && (
                    <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 space-y-4">
                      <div className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest">
                        <Sparkles className="h-3 w-3" />
                        AI Suggested Reply
                      </div>
                      <p className="text-sm text-muted-foreground italic leading-relaxed">
                        "Thank you for the feedback! We're sorry to hear about the delay. We are working hard to improve our delivery times. We'd like to make this right - please visit us again for a special offer."
                      </p>
                      <div className="flex gap-3 pt-2">
                        <Button size="sm" className="h-10 text-[10px] font-black uppercase tracking-widest px-6 cursor-pointer">
                          <Send className="h-3.5 w-3.5 mr-2" />
                          Send Now
                        </Button>
                        <Button size="sm" variant="outline" className="h-10 text-[10px] font-black uppercase tracking-widest border-border/50 bg-white cursor-pointer">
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

function SentimentRow({ label, percentage, color }: { label: string; percentage: number; color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-black text-muted-foreground uppercase tracking-widest">
        <span>{label}</span>
        <span>{percentage}%</span>
      </div>
      <div className="h-3 w-full bg-muted/30 rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
