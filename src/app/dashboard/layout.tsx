'use client';

import { useState, useEffect } from 'react';
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger, SidebarInset, SidebarGroup, SidebarGroupLabel, SidebarGroupContent } from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LayoutDashboard, Store, Settings, Bell, Search, LogOut, Activity, Users, TrendingUp, HelpCircle, MessageSquare, Sparkles, CalendarCheck, ShieldCheck, ClipboardList, BarChart3 } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    
    // Auto-refresh logic for Today view
    const interval = setInterval(() => {
      setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 120000); // 2 minutes

    return () => clearInterval(interval);
  }, []);

  const isAdmin = pathname.includes('/admin');

  const navigation = [
    { name: 'Today\'s Operations', href: isAdmin ? '/dashboard/admin' : '/dashboard/franchise', icon: ClipboardList },
    { name: 'Weekly Review', href: '/dashboard/intelligence', icon: BarChart3 },
    { name: 'Customer Feedback', href: '/dashboard/reviews', icon: MessageSquare },
    { name: 'Marketing', href: '/dashboard/marketing', icon: TrendingUp },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  if (isAdmin) {
    navigation.splice(1, 0, { name: 'Multi-Store View', href: '/dashboard/admin', icon: Store });
    navigation.splice(2, 0, { name: 'Store Owners', href: '/dashboard/owners', icon: Users });
  }

  const handleLogout = () => {
    router.push('/login');
  };

  if (!mounted) return <div className="min-h-screen bg-background" />;

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-background overflow-hidden font-sans">
        <Sidebar className="border-r border-border bg-background">
          <SidebarHeader className="h-14 flex items-center px-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary p-1 rounded">
                <ShieldCheck className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-sm tracking-tight text-foreground uppercase">QSR Revenue OS</span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="uppercase tracking-widest text-[10px] font-bold text-muted-foreground mb-2 px-2">Operational Control</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="px-1">
                  {navigation.map((item) => (
                    <SidebarMenuItem key={item.name}>
                      <SidebarMenuButton 
                        asChild 
                        isActive={pathname === item.href}
                        className="h-9 px-3 data-[active=true]:bg-accent data-[active=true]:text-primary transition-colors rounded-md"
                      >
                        <Link href={item.href}>
                          <item.icon className="h-4 w-4" />
                          <span className="font-medium text-[13px]">{item.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="p-3 border-t border-border">
            <div className="flex items-center gap-3 px-2 py-1">
              <Avatar className="h-7 w-7 border border-border">
                <AvatarImage src={isAdmin ? "https://picsum.photos/seed/admin/100/100" : "https://picsum.photos/seed/owner/100/100"} />
                <AvatarFallback className="text-[10px] font-bold">{isAdmin ? 'HQ' : 'AM'}</AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <p className="text-[11px] font-bold truncate">{isAdmin ? 'Brand Admin' : 'Arjun Mehta'}</p>
                <p className="text-[9px] text-muted-foreground uppercase tracking-wider truncate">{isAdmin ? 'Corporate' : 'Koramangala'}</p>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex-1 flex flex-col min-w-0 bg-background">
          <header className="h-14 border-b border-border bg-white sticky top-0 z-10 flex items-center justify-between px-6 shrink-0">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="h-8 w-8" />
              <Separator orientation="vertical" className="h-4" />
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">{isAdmin ? 'Organization Overview' : 'Koramangala Outlet'}</span>
                {!isAdmin && <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-bold uppercase tracking-tighter">Live</span>}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex flex-col items-end mr-2">
                <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-tighter leading-none">Last Synced</p>
                <p className="text-[10px] font-bold text-foreground">{lastUpdated}</p>
              </div>
              <Button variant="outline" size="icon" className="h-8 w-8 border-border hover:bg-muted relative">
                <Bell className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="absolute top-1.5 right-1.5 h-1 w-1 bg-red-500 rounded-full" />
              </Button>
              <Separator orientation="vertical" className="h-4" />
              <Button variant="outline" className="h-8 gap-2 px-3 border-border text-[11px] font-bold rounded hover:bg-muted">
                Action Center
              </Button>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-[1400px] mx-auto">
              {children}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}