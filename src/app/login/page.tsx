
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Pizza, ShieldCheck, Store } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogin = (role: 'admin' | 'franchise') => {
    setLoading(true);
    // Simulate auth logic
    setTimeout(() => {
      if (role === 'admin') {
        router.push('/dashboard/admin');
      } else {
        router.push('/dashboard/franchise');
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center">
          <div className="bg-primary p-3 rounded-2xl mb-4 shadow-lg shadow-primary/20">
            <Pizza className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">QSR Compass</h1>
          <p className="text-muted-foreground mt-2">Revenue OS for Modern Franchise Chains</p>
        </div>

        <Tabs defaultValue="admin" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="admin" className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" />
              Super Admin
            </TabsTrigger>
            <TabsTrigger value="franchise" className="flex items-center gap-2">
              <Store className="h-4 w-4" />
              Franchise
            </TabsTrigger>
          </TabsList>

          <Card className="border-none shadow-xl">
            <CardHeader>
              <CardTitle className="text-xl">Sign In</CardTitle>
              <CardDescription>
                Enter your credentials to access your dashboard.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input id="email" type="email" placeholder="name@company.com" required />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Button variant="link" className="px-0 font-normal h-auto text-xs">
                    Forgot password?
                  </Button>
                </div>
                <Input id="password" type="password" required />
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="remember" />
                <Label htmlFor="remember" className="text-sm font-normal cursor-pointer">
                  Remember me for 30 days
                </Label>
              </div>
            </CardContent>
            <CardFooter>
              <TabsContent value="admin" className="w-full mt-0">
                <Button 
                  className="w-full" 
                  disabled={loading}
                  onClick={() => handleLogin('admin')}
                >
                  {loading ? 'Authenticating...' : 'Sign in as Admin'}
                </Button>
              </TabsContent>
              <TabsContent value="franchise" className="w-full mt-0">
                <Button 
                  className="w-full" 
                  disabled={loading}
                  onClick={() => handleLogin('franchise')}
                >
                  {loading ? 'Authenticating...' : 'Sign in as Franchise'}
                </Button>
              </TabsContent>
            </CardFooter>
          </Card>
        </Tabs>

        <p className="text-center text-xs text-muted-foreground">
          &copy; 2024 QSR Compass Inc. All rights reserved.
        </p>
      </div>
    </div>
  );
}
