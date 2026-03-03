
'use client';

import { useState, useEffect } from 'react';
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger, SidebarInset, SidebarGroup, SidebarGroupLabel, SidebarGroupContent } from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LayoutDashboard, Store, Settings, Bell, Search, LogOut, Activity, Users, TrendingUp, HelpCircle, MessageSquare, Sparkles, CalendarCheck, ShieldCheck } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isAdmin = pathname.includes('/admin');

  const navigation = [
    { name: 'Week Plan', href: isAdmin ? '/dashboard/admin' : '/dashboard/franchise', icon: CalendarCheck },
    { name: 'Customer Feedback', href: '/dashboard/reviews', icon: MessageSquare },
    { name: 'AI Intelligence', href: '/dashboard/intelligence', icon: Sparkles },
    { name: 'Marketing', href: '/dashboard/marketing', icon: TrendingUp },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  if (isAdmin) {
    navigation.splice(1, 0, { name: 'Multi-Store View', href: '/dashboard/admin', icon: Store });
    navigation.splice(2, 0, { name: 'Team Directory', href: '/dashboard/owners', icon: Users });
  }

  const handleLogout = () => {
    router.push('/login');
  };

  if (!mounted) return <div className="min-h-screen bg-background" />;

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-background overflow-hidden">
        <Sidebar className="border-r border-border/40 bg-background">
          <SidebarHeader className="h-16 flex items-center px-6">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="bg-primary p-1.5 rounded-lg shadow-sm">
                <Activity className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-lg text-foreground tracking-tight italic">pulse.</span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="uppercase tracking-[0.1em] text-[10px] font-bold text-muted-foreground/50 mb-4 px-4">Insights</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="px-2">
                  {navigation.map((item) => (
                    <SidebarMenuItem key={item.name}>
                      <SidebarMenuButton 
                        asChild 
                        isActive={pathname === item.href}
                        className="h-10 px-3 group data-[active=true]:bg-white data-[active=true]:shadow-sm data-[active=true]:text-primary transition-all duration-200 rounded-xl"
                      >
                        <Link href={item.href}>
                          <item.icon className="h-4.5 w-4.5 group-data-[active=true]:text-primary" />
                          <span className="font-semibold text-[13px]">{item.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t border-border/40">
            <div className="flex items-center gap-3 px-2 py-2">
              <Avatar className="h-8 w-8 border border-border/50">
                <AvatarImage src={isAdmin ? "https://picsum.photos/seed/admin/100/100" : "https://picsum.photos/seed/owner/100/100"} />
                <AvatarFallback className="text-[10px] font-bold">{isAdmin ? 'AD' : 'AM'}</AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <p className="text-[12px] font-bold truncate text-foreground">{isAdmin ? 'Brand HQ' : 'Arjun Mehta'}</p>
                <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider truncate">{isAdmin ? 'Organization Admin' : 'Spice House'}</p>
              </div>
              <button className="text-muted-foreground hover:text-destructive transition-colors ml-auto cursor-pointer" onClick={handleLogout}>
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex-1 flex flex-col min-w-0 bg-background">
          <header className="h-16 border-b border-border/40 bg-white/50 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between px-8 shrink-0">
            <div className="flex items-center gap-4 flex-1">
              <SidebarTrigger className="hover:bg-muted" />
              <Separator orientation="vertical" className="h-4" />
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">{isAdmin ? 'Org Admin' : 'Koramangala Outlet'}</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="h-9 w-9 relative hover:bg-muted cursor-pointer">
                <Bell className="h-4.5 w-4.5 text-muted-foreground" />
                <span className="absolute top-2 right-2 h-1.5 w-1.5 bg-primary rounded-full" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="h-9 gap-2 px-3 border-border/50 text-[12px] font-bold rounded-xl shadow-sm hover:bg-muted cursor-pointer">
                    Profile
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 mt-2 rounded-xl shadow-xl border-border/50">
                  <DropdownMenuLabel className="font-bold">My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild className="cursor-pointer font-medium">
                    <Link href="/dashboard/settings">Settings</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive font-bold cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-8 lg:p-12">
            <div className="max-w-[1200px] mx-auto">
              {children}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
