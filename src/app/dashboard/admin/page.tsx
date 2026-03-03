'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { MOCK_STORES, StoreStatus } from '@/app/lib/mock-data';
import { TrendingUp, TrendingDown, Star, Filter, Download, ArrowRight } from 'lucide-react';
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
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-foreground uppercase tracking-widest">Brand Overview</h1>
          <p className="text-muted-foreground">Monitoring performance across {MOCK_STORES.length} stores</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-bold px-4 py-1.5 border-border/50">Org: Pulse Hospitality</Badge>
        </div>
      </div>

      <Card className="border-none shadow-sm bg-white overflow-hidden">
        <CardHeader className="p-8 pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-black">Store Performance Ranking</CardTitle>
            <div className="flex gap-2">
              <Filter className="h-4 w-4 text-muted-foreground cursor-pointer" />
              <Download className="h-4 w-4 text-muted-foreground cursor-pointer" />
            </div>
          </div>
          <CardDescription>Focus on stores with 'Critical' status for immediate improvement</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 border-none">
                <TableHead className="w-[100px] font-black uppercase tracking-widest text-[10px]">Rank</TableHead>
                <TableHead className="font-black uppercase tracking-widest text-[10px]">Store Outlet</TableHead>
                <TableHead className="font-black uppercase tracking-widest text-[10px]">Revenue (Wk)</TableHead>
                <TableHead className="font-black uppercase tracking-widest text-[10px]">Avg Rating</TableHead>
                <TableHead className="font-black uppercase tracking-widest text-[10px]">Health Score</TableHead>
                <TableHead className="text-right font-black uppercase tracking-widest text-[10px]">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_STORES.sort((a, b) => b.healthScore - a.healthScore).map((store, index) => (
                <TableRow key={store.id} className="group hover:bg-primary/5 transition-colors border-border/50">
                  <TableCell className="font-black text-muted-foreground">#{index + 1}</TableCell>
                  <TableCell>
                    <div className="font-black text-foreground">{store.name}</div>
                    <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{store.location}</div>
                  </TableCell>
                  <TableCell>
                    <div className="font-bold text-foreground">₹{store.revenue.toLocaleString()}</div>
                    <div className={`flex items-center gap-1 text-[10px] font-bold ${store.revenueChange >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {store.revenueChange >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {Math.abs(store.revenueChange)}%
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 font-bold text-foreground">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      {store.rating}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className={`text-xl font-black ${store.healthScore >= 80 ? 'text-emerald-600' : store.healthScore >= 60 ? 'text-amber-600' : 'text-rose-600'}`}>
                      {store.healthScore}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-3">
                      <Badge variant="outline" className={`font-black uppercase tracking-widest text-[9px] border-none shadow-sm ${statusColor(store.status)}`}>
                        {store.status}
                      </Badge>
                      <Link href="/dashboard/franchise" className="text-muted-foreground group-hover:text-primary transition-colors">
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

      <section className="bg-rose-50 border border-rose-100 rounded-2xl p-8 flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-lg font-black text-rose-900">1 Critical Action Required</h3>
          <p className="text-sm text-rose-700">Mumbai Central revenue has dropped by 12.4% this week. Audit needed.</p>
        </div>
        <Button variant="outline" className="bg-white border-rose-200 text-rose-700 font-bold hover:bg-rose-100 cursor-pointer">
          Audit Store
        </Button>
      </section>
    </div>
  );
}