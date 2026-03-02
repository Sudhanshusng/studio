
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MOCK_REVIEWS } from '@/app/lib/mock-data';
import { Star, MessageSquare, ThumbsUp, ThumbsDown, Send, Sparkles } from 'lucide-react';

export default function ReviewsPage() {
  const sentiment = { positive: 65, neutral: 20, negative: 15 };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Customer Feedback</h1>
        <p className="text-muted-foreground">Manage your brand's reputation across all platforms</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column - Sentiment & Intelligence */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Sentiment Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <SentimentRow label="Positive" percentage={sentiment.positive} color="bg-emerald-500" />
                <SentimentRow label="Neutral" percentage={sentiment.neutral} color="bg-amber-400" />
                <SentimentRow label="Negative" percentage={sentiment.negative} color="bg-rose-500" />
              </div>
              <div className="pt-4 border-t space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Response Rate</span>
                  <span className="font-bold">68%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Industry Target</span>
                  <span className="font-bold text-emerald-600">80%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-primary/5">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Theme Intelligence
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-700">
                  <ThumbsUp className="h-4 w-4" />
                  People Love:
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 border-emerald-100">Portion Size</Badge>
                  <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 border-emerald-100">Quick Delivery</Badge>
                  <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 border-emerald-100">Taste</Badge>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-rose-700">
                  <ThumbsDown className="h-4 w-4" />
                  Common Complaints:
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-rose-50 text-rose-700 border-rose-100">Cold Food</Badge>
                  <Badge variant="secondary" className="bg-rose-50 text-rose-700 border-rose-100">Late Delivery</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Review List */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="font-bold">Recent Reviews ({MOCK_REVIEWS.length})</h3>
            <Badge variant="outline" className="text-rose-600 bg-rose-50 border-rose-100 font-bold">3 Unreplied</Badge>
          </div>
          
          <div className="space-y-4">
            {MOCK_REVIEWS.map((review) => (
              <Card key={review.id} className="border-none shadow-sm overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="flex gap-0.5">
                        {Array(5).fill(0).map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-muted/30'}`} />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">{review.date}</span>
                    </div>
                    {review.replied && <Badge className="bg-emerald-50 text-emerald-700 border-emerald-100 h-5 text-[10px]">Replied</Badge>}
                  </div>
                  <p className="text-sm font-medium text-foreground mb-4 leading-relaxed">"{review.comment}"</p>
                  
                  {!review.replied && (
                    <div className="mt-6 p-4 rounded-xl bg-muted/30 border border-border/50 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest">
                        <Sparkles className="h-3 w-3" />
                        AI Suggested Reply
                      </div>
                      <p className="text-xs text-muted-foreground italic leading-relaxed">
                        "Thank you for the feedback! We're sorry to hear about the delay. We are working hard to improve our delivery times. We'd like to make this right - please visit us again for a special offer."
                      </p>
                      <div className="flex gap-2 pt-2">
                        <Button size="sm" variant="outline" className="h-8 text-[10px] font-bold">Edit Reply</Button>
                        <Button size="sm" className="h-8 text-[10px] font-bold gap-1.5 px-4">
                          <Send className="h-3 w-3" />
                          Send Now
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
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs font-bold text-muted-foreground">
        <span>{label}</span>
        <span>{percentage}%</span>
      </div>
      <div className="h-2 w-full bg-muted/30 rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
