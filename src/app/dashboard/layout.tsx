'use client';

import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger, SidebarInset, SidebarGroup, SidebarGroupLabel, SidebarGroupContent } from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LayoutDashboard, Store, Settings, Bell, Search, LogOut, Activity, Users, TrendingUp, HelpCircle, MessageSquare, Sparkles } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isAdmin = pathname.includes('/admin');

  const navigation = [
    { name: 'Dashboard', href: isAdmin ? '/dashboard/admin' : '/dashboard/franchise', icon: LayoutDashboard },
    { name: 'Customer Feedback', href: '/dashboard/reviews', icon: MessageSquare },
    { name: 'AI Intelligence', href: '/dashboard/intelligence', icon: Sparkles },
    { name: 'Marketing', href: '/dashboard/marketing', icon: TrendingUp },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  if (isAdmin) {
    // Admin specific navigation inserts
    navigation.splice(1, 0, { name: 'Store Fleet', href: '/dashboard/admin', icon: Store });
    navigation.splice(2, 0, { name: 'Owner Directory', href: '/dashboard/owners', icon: Users });
  }

  const handleLogout = () => {
    router.push('/login');
  };

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-background overflow-hidden">
        <Sidebar className="border-r border-border/50">
          <SidebarHeader className="h-16 flex items-center px-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-xl shadow-lg shadow-primary/20">
                <Activity className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-lg text-foreground tracking-tight">Pulse</span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="uppercase tracking-widest text-[10px] font-black text-muted-foreground/60 mb-2">Main Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigation.map((item) => (
                    <SidebarMenuItem key={item.name}>
                      <SidebarMenuButton 
                        asChild 
                        isActive={pathname === item.href}
                        className="h-11 px-4 group data-[active=true]:bg-primary/5 data-[active=true]:text-primary cursor-pointer"
                      >
                        <Link href={item.href}>
                          <item.icon className="h-5 w-5 group-data-[active=true]:text-primary" />
                          <span className="font-semibold">{item.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup className="mt-auto">
              <SidebarGroupLabel className="uppercase tracking-widest text-[10px] font-black text-muted-foreground/60">Support</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild className="h-11 px-4 cursor-pointer">
                      <Link href="/dashboard/settings">
                        <HelpCircle className="h-5 w-5" />
                        <span className="font-semibold">Documentation</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t border-border/50 bg-muted/5">
            <div className="flex items-center gap-3 px-2 py-2">
              <Avatar className="h-10 w-10 border-2 border-primary/10 shadow-sm">
                <AvatarImage src={isAdmin ? "https://picsum.photos/seed/admin/100/100" : "https://picsum.photos/seed/owner/100/100"} />
                <AvatarFallback className="font-bold">{isAdmin ? 'AD' : 'AM'}</AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-bold truncate text-foreground">{isAdmin ? 'Super Admin' : 'Arjun Mehta'}</p>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider truncate">{isAdmin ? 'Brand HQ' : 'Owner'}</p>
              </div>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive transition-colors cursor-pointer" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex-1 flex flex-col min-w-0 bg-background">
          <header className="h-16 border-b border-border/50 bg-white/80 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between px-6 shrink-0">
            <div className="flex items-center gap-4 flex-1">
              <SidebarTrigger />
              <Separator orientation="vertical" className="h-6" />
              <div className="relative w-full max-w-md hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search metrics or insights..." 
                  className="pl-9 bg-muted/30 border-none h-10 ring-offset-background font-medium focus-visible:bg-muted/50"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="relative h-10 w-10 cursor-pointer">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-rose-500 rounded-full border-2 border-white" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-3 hidden sm:flex border-border/50 bg-white h-10 px-4 font-bold rounded-lg shadow-sm cursor-pointer">
                    <div className="flex flex-col items-end leading-none">
                      <span className="text-xs font-black">{isAdmin ? 'Brand HQ' : 'Spice House'}</span>
                      <span className="text-[9px] text-muted-foreground uppercase tracking-wider">{isAdmin ? 'Admin' : 'Store #1024'}</span>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 mt-2">
                  <DropdownMenuLabel className="font-bold">My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild className="font-medium cursor-pointer">
                    <Link href="/dashboard/settings">Profile Settings</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="font-medium cursor-pointer">
                    <Link href="/dashboard/settings">Notification Prefs</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-rose-600 font-bold cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-10">
            <div className="max-w-[1400px] mx-auto">
              {children}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
