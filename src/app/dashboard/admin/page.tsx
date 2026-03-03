'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { MOCK_STORES, StoreStatus } from '@/app/lib/mock-data';
import { TrendingUp, TrendingDown, Star, Filter, Download, ArrowRight, Store, AlertCircle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function AdminDashboard() {
  const statusColor = (status: StoreStatus) => {
    switch (status) {
      case 'Good': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'Needs Attention': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'Critical': return 'text-rose-600 bg-rose-50 border-rose-100';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground">Multi-Store Performance View</h1>
          <p className="text-muted-foreground text-[13px] font-medium mt-0.5">Comparative metrics across all organization outlets</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mb-0.5">Total Stores</p>
            <p className="text-lg font-bold text-foreground">{MOCK_STORES.length}</p>
          </div>
          <Separator orientation="vertical" className="h-8" />
          <div className="text-right">
            <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mb-0.5">Org Health</p>
            <p className="text-lg font-bold text-emerald-600">84%</p>
          </div>
        </div>
      </div>

      <div className="bg-rose-50 border border-rose-100 p-3 rounded flex items-center justify-between">
        <div className="flex items-center gap-3">
          <AlertCircle className="h-4 w-4 text-rose-600" />
          <p className="text-[12px] font-bold text-rose-800">Underperforming Highlight: Mumbai Central rating dropped 0.2 points this week.</p>
        </div>
        <Button variant="link" size="sm" className="h-auto p-0 text-[11px] font-bold text-rose-700">Audit Now</Button>
      </div>

      <Card className="border border-border shadow-none bg-white rounded-lg overflow-hidden">
        <CardHeader className="py-4 px-6 flex flex-row items-center justify-between space-y-0 border-b border-border">
          <CardTitle className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Store Performance Ranking</CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="h-7 px-2 border-border"><Filter className="h-3.5 w-3.5" /></Button>
            <Button variant="outline" size="sm" className="h-7 px-2 border-border"><Download className="h-3.5 w-3.5" /></Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table className="text-[13px]">
            <TableHeader className="bg-muted/20">
              <TableRow className="border-border">
                <TableHead className="w-[60px] font-bold text-[10px] uppercase tracking-widest">Rank</TableHead>
                <TableHead className="font-bold text-[10px] uppercase tracking-widest">Store Outlet</TableHead>
                <TableHead className="font-bold text-[10px] uppercase tracking-widest">Today's Revenue</TableHead>
                <TableHead className="font-bold text-[10px] uppercase tracking-widest">Rating</TableHead>
                <TableHead className="font-bold text-[10px] uppercase tracking-widest">Perf. Score</TableHead>
                <TableHead className="text-right font-bold text-[10px] uppercase tracking-widest">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_STORES.sort((a, b) => b.healthScore - a.healthScore).map((store, index) => (
                <TableRow key={store.id} className="hover:bg-muted/20 transition-colors border-border">
                  <TableCell className="font-bold text-muted-foreground text-center">#{index + 1}</TableCell>
                  <TableCell>
                    <div className="font-bold text-foreground">{store.name}</div>
                    <div className="text-[10px] text-muted-foreground font-medium uppercase tracking-tight">{store.location}</div>
                  </TableCell>
                  <TableCell>
                    <div className="font-bold text-foreground">₹{store.todayRevenue.toLocaleString()}</div>
                    <div className={`flex items-center gap-1 text-[10px] font-bold ${store.todayRevenueChange >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {store.todayRevenueChange >= 0 ? <TrendingUp className="h-2.5 w-2.5" /> : <TrendingDown className="h-2.5 w-2.5" />}
                      {Math.abs(store.todayRevenueChange)}%
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 font-bold">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {store.rating}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-1.5 w-20 bg-muted rounded-full overflow-hidden">
                        <div className={`h-full ${store.healthScore >= 80 ? 'bg-emerald-500' : store.healthScore >= 60 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${store.healthScore}%` }} />
                      </div>
                      <span className="text-[11px] font-bold">{store.healthScore}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-3">
                      <Badge variant="outline" className={`font-bold uppercase tracking-tight text-[9px] h-5 border-none px-2 rounded ${statusColor(store.status)}`}>
                        {store.status}
                      </Badge>
                      <Link href="/dashboard/franchise" className="text-muted-foreground hover:text-primary transition-colors">
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
