
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Store, User, Bell, CreditCard, Users, HelpCircle, Shield, Globe, Lock } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-2">
        <h1 className="text-4xl font-black tracking-tight text-foreground">Settings.</h1>
        <p className="text-muted-foreground text-lg">Manage your organization and account preferences.</p>
      </div>

      <div className="space-y-8">
        <SettingsSection 
          icon={Globe} 
          title="Organization Profile" 
          description="Update your brand identity and public details."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="org-name" className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Organization Name</Label>
              <Input id="org-name" defaultValue="Pulse Hospitality Group" className="h-12 border-border/50 focus:ring-primary/20" />
            </div>
            <div className="space-y-3">
              <Label htmlFor="hq" className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Headquarters</Label>
              <Input id="hq" defaultValue="Bangalore, KA" className="h-12 border-border/50 focus:ring-primary/20" />
            </div>
            <div className="space-y-3 md:col-span-2">
              <Label htmlFor="support-email" className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Primary Support Email</Label>
              <Input id="support-email" defaultValue="hq@pulsehospitality.com" className="h-12 border-border/50 focus:ring-primary/20" />
            </div>
          </div>
        </SettingsSection>

        <SettingsSection 
          icon={Users} 
          title="Team Management" 
          description="Manage administrative access and store permissions."
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl ring-1 ring-border/50 bg-white shadow-sm">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-black text-primary">AM</div>
                <div>
                  <p className="text-sm font-black text-foreground">Arjun Mehta</p>
                  <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest">Super Admin</p>
                </div>
              </div>
              <Badge variant="outline" className="bg-muted/50 border-none font-bold rounded-full">Owner</Badge>
            </div>
            <Button variant="outline" className="w-full h-12 font-black border-dashed border-border/100 hover:bg-muted cursor-pointer">
              Invite New Administrator
            </Button>
          </div>
        </SettingsSection>

        <SettingsSection 
          icon={Lock} 
          title="Security & Auth" 
          description="Manage your password and authentication sessions."
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-black text-foreground">Two-Factor Authentication</p>
                <p className="text-xs text-muted-foreground">Adds an extra layer of security to your account.</p>
              </div>
              <Badge variant="outline" className="text-emerald-600 bg-emerald-50 border-emerald-100 font-bold rounded-full">Enabled</Badge>
            </div>
            <Button variant="outline" className="h-10 font-bold cursor-pointer">Change Password</Button>
          </div>
        </SettingsSection>

        <div className="flex justify-end gap-4 pt-10 border-t border-border/50">
          <Button variant="ghost" className="font-bold text-muted-foreground hover:text-foreground cursor-pointer">Discard</Button>
          <Button className="px-10 h-12 font-black shadow-lg shadow-primary/20 cursor-pointer">Save All Changes</Button>
        </div>
      </div>
    </div>
  );
}

function SettingsSection({ icon: Icon, title, description, children }: any) {
  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <div className="p-2.5 bg-white shadow-sm ring-1 ring-border/50 rounded-lg">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-black tracking-tight">{title}</h3>
          <p className="text-sm text-muted-foreground font-medium">{description}</p>
        </div>
      </div>
      <Card className="border-none shadow-sm bg-white ring-1 ring-border/50">
        <CardContent className="p-8">
          {children}
        </CardContent>
      </Card>
    </div>
  );
}
