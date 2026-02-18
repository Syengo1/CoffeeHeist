'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Save, Server, Shield, Bell, Clock, 
  Smartphone, Volume2, Key, AlertTriangle, 
  RefreshCw, Power
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { heistToast } from '@/lib/toast';

export default function AdminSettingsPage() {
  const [isSaving, setIsSaving] = useState(false);

  // --- FORM STATE ---
  const [config, setConfig] = useState({
    storeName: 'Coffee Heist Kilimani',
    supportPhone: '+254 712 345 678',
    email: 'professor@coffeeheist.ke',
    openTime: '07:00',
    closeTime: '22:00',
    soundEnabled: true,
    volume: 80,
    mpesaConsumerKey: '************************',
    mpesaSecret: '****************',
  });

  // --- ACTIONS ---
  const handleSave = (section: string) => {
    setIsSaving(true);
    // Simulate API delay
    setTimeout(() => {
      setIsSaving(false);
      heistToast.success(`${section} Protocols Updated.`);
    }, 1000);
  };

  const handleSystemReset = () => {
    if (confirm("WARNING: This will flush local cache and reboot the interface. Continue?")) {
      heistToast.info("System Rebooting...");
      setTimeout(() => window.location.reload(), 1500);
    }
  };

  return (
    <div className="space-y-8 pb-20 max-w-5xl mx-auto">
      
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-display uppercase text-foreground flex items-center gap-3">
          System <span className="text-heist-red">Config</span>
          <Server className="w-6 h-6 text-heist-red opacity-80" />
        </h1>
        <p className="text-foreground/60 text-sm">Configure global variables, API keys, and alert protocols.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN (General & Operations) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* 1. GENERAL IDENTITY */}
          <section className="bg-card-bg border border-border-color rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6 border-b border-border-color pb-4">
              <div className="p-2 bg-foreground/5 rounded text-foreground">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-foreground uppercase tracking-wider text-sm">Operation Identity</h3>
                <p className="text-xs text-foreground/50">Public facing contact details.</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <Input 
                label="Operation Name" 
                value={config.storeName}
                onChange={(e) => setConfig({...config, storeName: e.target.value})}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input 
                  label="Secure Line (Phone)" 
                  value={config.supportPhone}
                  onChange={(e) => setConfig({...config, supportPhone: e.target.value})}
                  icon={<Smartphone className="w-4 h-4" />}
                />
                <Input 
                  label="Command Email" 
                  value={config.email}
                  onChange={(e) => setConfig({...config, email: e.target.value})}
                />
              </div>
              <div className="flex justify-end pt-2">
                <Button onClick={() => handleSave("Identity")} size="sm" isLoading={isSaving} className="gap-2">
                  <Save className="w-4 h-4" /> Save Identity
                </Button>
              </div>
            </div>
          </section>

          {/* 2. OPERATING HOURS */}
          <section className="bg-card-bg border border-border-color rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6 border-b border-border-color pb-4">
              <div className="p-2 bg-heist-gold/10 rounded text-heist-gold">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-foreground uppercase tracking-wider text-sm">Heist Window</h3>
                <p className="text-xs text-foreground/50">Automated open/close times.</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-foreground/50">Vault Opens</label>
                <input 
                  type="time" 
                  value={config.openTime}
                  onChange={(e) => setConfig({...config, openTime: e.target.value})}
                  className="w-full bg-background border border-border-color rounded px-4 py-3 text-foreground focus:border-heist-gold focus:outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-foreground/50">Vault Closes</label>
                <input 
                  type="time" 
                  value={config.closeTime}
                  onChange={(e) => setConfig({...config, closeTime: e.target.value})}
                  className="w-full bg-background border border-border-color rounded px-4 py-3 text-foreground focus:border-heist-red focus:outline-none"
                />
              </div>
            </div>
            <div className="flex justify-end pt-6">
               <Button onClick={() => handleSave("Schedule")} variant="outline" size="sm" isLoading={isSaving}>
                  Update Schedule
               </Button>
            </div>
          </section>

          {/* 3. API CONFIGURATION (Daraja) */}
          <section className="bg-card-bg border border-border-color rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6 border-b border-border-color pb-4">
              <div className="p-2 bg-green-500/10 rounded text-green-500">
                <Key className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-foreground uppercase tracking-wider text-sm">Financial Gateway (Daraja)</h3>
                <p className="text-xs text-foreground/50">M-Pesa STK Push Credentials.</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="relative group">
                <Input 
                  label="Consumer Key" 
                  type="password"
                  value={config.mpesaConsumerKey}
                  readOnly
                  className="font-mono text-xs tracking-widest bg-background/50 cursor-not-allowed opacity-70"
                />
                <div className="absolute right-3 top-9 text-xs text-green-500 font-bold uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                  Encrypted
                </div>
              </div>
              <Input 
                label="Consumer Secret" 
                type="password"
                value={config.mpesaSecret}
                readOnly
                className="font-mono text-xs tracking-widest bg-background/50 cursor-not-allowed opacity-70"
              />
              <div className="bg-yellow-500/10 border border-yellow-500/20 p-3 rounded flex items-start gap-3">
                 <AlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5" />
                 <p className="text-xs text-foreground/70">
                   API Keys are managed in environment variables (`.env`). To rotate keys, contact the System Architect.
                 </p>
              </div>
            </div>
          </section>

        </div>

        {/* RIGHT COLUMN (Alerts & Danger) */}
        <div className="space-y-8">
          
          {/* 4. NOTIFICATIONS */}
          <section className="bg-card-bg border border-border-color rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6 border-b border-border-color pb-4">
              <div className="p-2 bg-heist-red/10 rounded text-heist-red">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-foreground uppercase tracking-wider text-sm">Wiretap (Alerts)</h3>
              </div>
            </div>
            
            <div className="space-y-6">
              
              {/* Sound Toggle */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-foreground">Sound Effects</span>
                <div 
                  onClick={() => setConfig({...config, soundEnabled: !config.soundEnabled})}
                  className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${config.soundEnabled ? 'bg-heist-red' : 'bg-foreground/20'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${config.soundEnabled ? 'left-7' : 'left-1'}`} />
                </div>
              </div>

              {/* Volume Slider */}
              <div className="space-y-3">
                 <div className="flex items-center justify-between text-xs text-foreground/50">
                    <span className="flex items-center gap-1"><Volume2 className="w-3 h-3" /> Siren Volume</span>
                    <span>{config.volume}%</span>
                 </div>
                 <input 
                   type="range" 
                   min="0" max="100" 
                   value={config.volume}
                   onChange={(e) => setConfig({...config, volume: Number(e.target.value)})}
                   className="w-full accent-heist-red h-1 bg-foreground/10 rounded-lg appearance-none cursor-pointer"
                 />
              </div>

            </div>
          </section>

          {/* 5. SYSTEM STATUS */}
          <section className="bg-card-bg border border-border-color rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-foreground uppercase tracking-wider text-sm mb-4">System Status</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm p-3 bg-background border border-border-color rounded">
                 <span className="text-foreground/60">Database</span>
                 <span className="flex items-center gap-2 text-green-500 font-bold text-xs uppercase">
                   <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> Online
                 </span>
              </div>
              <div className="flex justify-between items-center text-sm p-3 bg-background border border-border-color rounded">
                 <span className="text-foreground/60">Payment Gateway</span>
                 <span className="flex items-center gap-2 text-green-500 font-bold text-xs uppercase">
                   <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> Connected
                 </span>
              </div>
              <div className="flex justify-between items-center text-sm p-3 bg-background border border-border-color rounded">
                 <span className="text-foreground/60">Version</span>
                 <span className="font-mono text-xs">v2.4.0 (Heist)</span>
              </div>
            </div>
          </section>

          {/* 6. DANGER ZONE */}
          <section className="bg-red-500/5 border border-red-500/20 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4 text-red-500">
               <AlertTriangle className="w-5 h-5" />
               <h3 className="font-bold uppercase tracking-wider text-sm">Danger Zone</h3>
            </div>
            
            <p className="text-xs text-red-500/70 mb-6 leading-relaxed">
              Advanced actions for system administrators only. 
            </p>

            <div className="space-y-3">
               <Button 
                 onClick={handleSystemReset}
                 variant="outline" 
                 className="w-full border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white justify-start"
               >
                 <RefreshCw className="w-4 h-4 mr-2" /> Reboot Interface
               </Button>
               <Button 
                 variant="outline" 
                 className="w-full border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white justify-start"
                 onClick={() => heistToast.error("Access Denied: Requires Root Priveleges.")}
               >
                 <Power className="w-4 h-4 mr-2" /> Force Shutdown
               </Button>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}