
'use client';

import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger, SidebarInset, SidebarGroup, SidebarGroupLabel, SidebarGroupContent } from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LayoutDashboard, Store, BarChart3, Settings, Bell, Search, LogOut, Pizza, Users, TrendingUp, HelpCircle } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isAdmin = pathname.includes('/admin');

  const navigation = [
    { name: 'Dashboard', href: isAdmin ? '/dashboard/admin' : '/dashboard/franchise', icon: LayoutDashboard },
    { name: 'Analytics', href: '#', icon: BarChart3 },
    { name: 'Marketing', href: '#', icon: TrendingUp },
    { name: 'Settings', href: '#', icon: Settings },
  ];

  if (isAdmin) {
    navigation.splice(1, 0, { name: 'Store Fleet', href: '#', icon: Store });
    navigation.splice(2, 0, { name: 'Owner Directory', href: '#', icon: Users });
  }

  const handleLogout = () => {
    router.push('/login');
  };

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-background overflow-hidden">
        <Sidebar className="border-r border-border/50">
          <SidebarHeader className="h-16 flex items-center px-6">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-xl">
                <Pizza className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-lg text-foreground tracking-tight">QSR Compass</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Main Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigation.map((item) => (
                    <SidebarMenuItem key={item.name}>
                      <SidebarMenuButton 
                        asChild 
                        isActive={pathname === item.href}
                        className="h-11 px-4"
                      >
                        <a href={item.href}>
                          <item.icon className="h-5 w-5" />
                          <span className="font-medium">{item.name}</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup className="mt-auto">
              <SidebarGroupLabel>Support</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton className="h-11 px-4">
                      <HelpCircle className="h-5 w-5" />
                      <span>Documentation</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t border-border/50">
            <div className="flex items-center gap-3 px-2 py-2">
              <Avatar className="h-10 w-10 border-2 border-primary/10">
                <AvatarImage src={isAdmin ? "https://picsum.photos/seed/admin/100/100" : "https://picsum.photos/seed/owner/100/100"} />
                <AvatarFallback>{isAdmin ? 'AD' : 'FO'}</AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold truncate text-foreground">{isAdmin ? 'Super Admin' : 'Surat Owner'}</p>
                <p className="text-xs text-muted-foreground truncate">{isAdmin ? 'Head Office' : 'Store #1024'}</p>
              </div>
              <Button variant="ghost" size="icon" className="text-muted-foreground" onClick={handleLogout}>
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
                  placeholder="Search stores, metrics, or reports..." 
                  className="pl-9 bg-muted/50 border-none h-10 ring-offset-background"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 right-2 h-2 w-2 bg-destructive rounded-full" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2 hidden sm:flex border-border/50">
                    <div className="flex flex-col items-end leading-none">
                      <span className="text-xs font-semibold">{isAdmin ? 'Brand HQ' : 'Surat Store'}</span>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{isAdmin ? 'Admin' : 'Franchise'}</span>
                    </div>
                  </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profile Settings</DropdownMenuItem>
                  <DropdownMenuItem>Notification Prefs</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-6 md:p-8">
            <div className="max-w-[1400px] mx-auto space-y-8">
              {children}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
