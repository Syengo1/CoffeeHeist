'use client';

import { useEffect } from 'react';
import { DollarSign, ShoppingBag, Users, Activity } from 'lucide-react';
import { StatCard } from '@/features/admin/components/StatCard';
import { RestaurantStatusToggle } from '@/features/admin/components/RestaurantStatusToggle';

export default function AdminDashboard() {
  
  useEffect(() => {
    // Sound alert simulation logic
    const playAlert = () => {
      console.log("🚨 NEW ORDER DETECTED: PLAYING ALERT SOUND 🚨");
    };
    const timeout = setTimeout(playAlert, 5000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="space-y-8">
      
      {/* 1. HEADER & CONTROLS */}
      <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
        <div>
          <h1 className="text-3xl font-display uppercase text-foreground">Surveillance Deck</h1>
          <p className="text-foreground/70 text-sm">Live feed from Kilimani HQ.</p>
        </div>
        <RestaurantStatusToggle />
      </div>

      {/* 2. STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Heist Value (Today)" 
          value="KES 45,200" 
          trend="+12%" 
          trendUp={true} 
          icon={DollarSign} 
        />
        <StatCard 
          title="Active Operations" 
          value="8 Orders" 
          trend="+2" 
          trendUp={true} 
          icon={ShoppingBag} 
        />
        <StatCard 
          title="Agents on Site" 
          value="24 Visitors" 
          trend="-5%" 
          trendUp={false} 
          icon={Users} 
        />
        <StatCard 
          title="System Health" 
          value="98%" 
          trend="Stable" 
          trendUp={true} 
          icon={Activity} 
        />
      </div>

      {/* 3. RECENT INTERCEPTIONS (Orders Table) */}
      <div className="bg-card-bg border border-border-color rounded-xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-border-color flex justify-between items-center">
          <h3 className="font-display uppercase text-lg text-foreground">Recent Transmissions</h3>
          <button className="text-xs font-bold text-heist-red hover:underline uppercase">View All</button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-foreground/70">
            <thead className="bg-foreground/5 text-foreground uppercase text-xs font-bold tracking-wider">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Operative</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Loot Value</th>
                <th className="px-6 py-4">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-color">
              {/* Row 1 */}
              <tr className="hover:bg-foreground/5 transition-colors">
                <td className="px-6 py-4 font-mono text-foreground font-bold">#HST-9921</td>
                <td className="px-6 py-4">The Professor</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-500/10 text-yellow-600 dark:text-yellow-500 border border-yellow-500/20">
                    Preparing
                  </span>
                </td>
                <td className="px-6 py-4 font-bold text-heist-gold">KES 1,200</td>
                <td className="px-6 py-4">2 mins ago</td>
              </tr>
               {/* Row 2 */}
               <tr className="hover:bg-foreground/5 transition-colors">
                <td className="px-6 py-4 font-mono text-foreground font-bold">#HST-9920</td>
                <td className="px-6 py-4">Tokyo</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/10 text-green-600 dark:text-green-500 border border-green-500/20">
                    Dispatched
                  </span>
                </td>
                <td className="px-6 py-4 font-bold text-heist-gold">KES 3,450</td>
                <td className="px-6 py-4">15 mins ago</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}