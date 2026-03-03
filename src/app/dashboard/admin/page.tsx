
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { MOCK_STORES, StoreStatus } from '@/app/lib/mock-data';
import { TrendingUp, TrendingDown, Star, Filter, Download, ArrowRight, Activity, Users } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function AdminDashboard() {
  const statusColor = (status: StoreStatus) => {
    switch (status) {
      case 'Good': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'Needs Attention': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'Critical': return 'text-rose-600 bg-rose-50 border-rose-100';
    }
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-black tracking-tight text-foreground italic">Multi-Store View.</h1>
          <p className="text-muted-foreground text-lg font-medium">Monitoring Pulse Hospitality Group performance across all outlets.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Total Stores</p>
            <p className="text-2xl font-black text-foreground">{MOCK_STORES.length}</p>
          </div>
          <Separator orientation="vertical" className="h-10" />
          <div className="text-right">
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Weekly Growth</p>
            <p className="text-2xl font-black text-emerald-600">+12.4%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="Brand Health Score" value={84} change="+5" color="emerald" />
        <StatCard label="Review Response Rate" value={68} target={80} unit="%" color="amber" />
        <StatCard label="Avg Rating" value={4.4} target={4.5} unit="/ 5" color="emerald" />
      </div>

      <Card className="border-none shadow-sm bg-white ring-1 ring-border/50 overflow-hidden">
        <CardHeader className="p-8 pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[12px] font-bold uppercase tracking-widest text-muted-foreground">Performance Ranking</CardTitle>
              <CardDescription className="text-xs font-medium mt-1">Showing stores ordered by health score</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-muted cursor-pointer"><Filter className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-muted cursor-pointer"><Download className="h-4 w-4" /></Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 border-none">
                <TableHead className="w-[80px] font-bold uppercase tracking-[0.1em] text-[10px] px-8">Rank</TableHead>
                <TableHead className="font-bold uppercase tracking-[0.1em] text-[10px]">Store Outlet</TableHead>
                <TableHead className="font-bold uppercase tracking-[0.1em] text-[10px]">Revenue (Wk)</TableHead>
                <TableHead className="font-bold uppercase tracking-[0.1em] text-[10px]">Rating</TableHead>
                <TableHead className="font-bold uppercase tracking-[0.1em] text-[10px]">Health</TableHead>
                <TableHead className="text-right font-bold uppercase tracking-[0.1em] text-[10px] px-8">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_STORES.sort((a, b) => b.healthScore - a.healthScore).map((store, index) => (
                <TableRow key={store.id} className="group hover:bg-muted/30 transition-colors border-border/50">
                  <TableCell className="font-black text-muted-foreground px-8">#{index + 1}</TableCell>
                  <TableCell>
                    <div className="font-bold text-foreground">{store.name}</div>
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
                    <div className="flex items-center gap-1.5 font-black text-foreground">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {store.rating}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-4">
                      <div className="h-1.5 w-24 bg-muted rounded-full overflow-hidden">
                        <div className={`h-full ${store.healthScore >= 80 ? 'bg-emerald-500' : store.healthScore >= 60 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${store.healthScore}%` }} />
                      </div>
                      <span className="text-[11px] font-black">{store.healthScore}%</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right px-8">
                    <div className="flex items-center justify-end gap-4">
                      <Badge variant="outline" className={`font-black uppercase tracking-widest text-[9px] border-none shadow-sm rounded-full ${statusColor(store.status)}`}>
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
    </div>
  );
}

function StatCard({ label, value, change, target, unit = '', color }: any) {
  const isEmerald = color === 'emerald';
  return (
    <Card className="border-none shadow-sm bg-white ring-1 ring-border/50">
      <CardContent className="p-8 space-y-4">
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{label}</p>
        <div className="flex items-end justify-between">
          <h3 className="text-4xl font-black text-foreground tracking-tight">{value}{unit}</h3>
          {change && <span className={`font-black text-sm ${isEmerald ? 'text-emerald-600' : 'text-amber-600'}`}>{change} vs last wk</span>}
          {target && <span className="text-muted-foreground font-bold text-xs italic">Target: {target}{unit}</span>}
        </div>
      </CardContent>
    </Card>
  );
}
