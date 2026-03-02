'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Store, User, Bell, CreditCard, Users, HelpCircle, Shield } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your restaurant profile and team</p>
      </div>

      <div className="space-y-6">
        <SettingsSection 
          icon={Store} 
          title="Restaurant Profile" 
          description="Update your store location, name and contact details."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Store Name</Label>
              <Input id="name" defaultValue="Spice House - Koramangala" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" defaultValue="Bangalore, KA" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="email">Business Email</Label>
              <Input id="email" defaultValue="koramangala@spicehouse.com" />
            </div>
          </div>
        </SettingsSection>

        <SettingsSection 
          icon={Users} 
          title="Team Members" 
          description="Invite managers and staff to view the dashboard."
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border rounded-lg bg-muted/10">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">AM</div>
                <div>
                  <p className="text-sm font-bold">Arjun Mehta</p>
                  <p className="text-xs text-muted-foreground">Owner (You)</p>
                </div>
              </div>
              <Badge variant="outline" className="h-5 text-[10px]">Admin</Badge>
            </div>
            <Button variant="outline" size="sm" className="w-full">Add Team Member</Button>
          </div>
        </SettingsSection>

        <SettingsSection 
          icon={Bell} 
          title="Notifications" 
          description="Configure how you want to be alerted."
        >
          <div className="space-y-3">
            <NotificationToggle label="Email Summaries" description="Daily performance brief at 9AM" defaultChecked />
            <NotificationToggle label="Critical Alerts" description="Immediate email for 1-star reviews" defaultChecked />
            <NotificationToggle label="Promo Reminders" description="Reminders for low-demand periods" />
          </div>
        </SettingsSection>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="outline">Discard Changes</Button>
          <Button className="px-8 font-bold">Save Settings</Button>
        </div>
      </div>
    </div>
  );
}

function SettingsSection({ icon: Icon, title, description, children }: any) {
  return (
    <Card className="border-none shadow-sm">
      <CardHeader>
        <div className="flex items-center gap-3 mb-1">
          <div className="p-2 bg-muted/50 rounded-lg">
            <Icon className="h-4 w-4 text-muted-foreground" />
          </div>
          <CardTitle className="text-base">{title}</CardTitle>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
}

function NotificationToggle({ label, description, defaultChecked }: any) {
  return (
    <div className="flex items-center justify-between">
      <div className="space-y-0.5">
        <p className="text-sm font-bold">{label}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <input type="checkbox" defaultChecked={defaultChecked} className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" />
    </div>
  );
}
