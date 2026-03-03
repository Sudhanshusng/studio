'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Store, Users, Lock, Bell, Shield, ChevronRight } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="border-b border-border pb-4">
        <h1 className="text-xl font-bold tracking-tight text-foreground">System Settings</h1>
        <p className="text-muted-foreground text-[13px] font-medium mt-0.5">Manage operational parameters and team access</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* NAV */}
        <div className="md:col-span-1 space-y-1">
          <SettingsNav label="General Profile" active />
          <SettingsNav label="Team Access" />
          <SettingsNav label="Notifications" />
          <SettingsNav label="Security" />
          <SettingsNav label="Billing" />
        </div>

        {/* CONTENT */}
        <div className="md:col-span-3 space-y-6">
          <SettingsSection 
            icon={Store} 
            title="Restaurant Profile" 
            desc="Primary identity and contact information"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="store-name" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Outlet Name</Label>
                <Input id="store-name" defaultValue="Spice House - Koramangala" className="h-9 text-sm border-border focus:ring-0 rounded" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="location" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Location</Label>
                <Input id="location" defaultValue="Bangalore, KA" className="h-9 text-sm border-border focus:ring-0 rounded" />
              </div>
              <div className="space-y-1.5 md:col-span-2">
                <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Contact Email</Label>
                <Input id="email" defaultValue="koramangala@spicehouse.com" className="h-9 text-sm border-border focus:ring-0 rounded" />
              </div>
            </div>
          </SettingsSection>

          <SettingsSection 
            icon={Users} 
            title="Team Access" 
            desc="Control user roles and permissions"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded border border-border bg-white shadow-none">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded bg-muted flex items-center justify-center text-[10px] font-bold text-muted-foreground">AM</div>
                  <div>
                    <p className="text-[12px] font-bold text-foreground leading-none">Arjun Mehta</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">Store Owner</p>
                  </div>
                </div>
                <Badge variant="outline" className="h-5 text-[9px] font-bold uppercase tracking-widest border-border text-muted-foreground">Admin</Badge>
              </div>
              <Button variant="outline" className="w-full h-9 text-[11px] font-bold border-dashed border-border hover:bg-muted cursor-pointer rounded">
                Add Team Member
              </Button>
            </div>
          </SettingsSection>

          <div className="flex justify-end gap-3 pt-6 border-t border-border">
            <Button variant="ghost" size="sm" className="font-bold text-[11px] text-muted-foreground hover:text-foreground">Cancel</Button>
            <Button size="sm" className="px-8 font-bold text-[11px] rounded shadow-none">Save Configuration</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsNav({ label, active }: any) {
  return (
    <button className={`w-full text-left px-3 py-2 rounded text-[12px] font-bold transition-colors ${active ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
      {label}
    </button>
  );
}

function SettingsSection({ icon: Icon, title, desc, children }: any) {
  return (
    <Card className="border border-border shadow-none bg-white rounded-lg">
      <CardHeader className="py-4 px-6 border-b border-border flex flex-row items-center justify-between space-y-0">
        <div className="flex items-center gap-3">
          <Icon className="h-4 w-4 text-primary" />
          <div>
            <CardTitle className="text-sm font-bold">{title}</CardTitle>
            <p className="text-[11px] text-muted-foreground font-medium">{desc}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        {children}
      </CardContent>
    </Card>
  );
}