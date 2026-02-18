'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Megaphone, 
  Tag, 
  Clock, 
  CalendarDays, 
  Plus, 
  Trash2, 
  Save, 
  AlertTriangle, 
  CheckCircle,
  Ticket
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { heistToast } from '@/lib/toast';

// --- TYPES ---
interface Voucher {
  id: string;
  code: string;
  discount: number; // Percentage
  usesLeft: number;
  active: boolean;
}

interface GlobalDeal {
  id: string;
  name: string;
  isActive: boolean;
  priority: number; // 1 = High, 3 = Low (Conflict Resolution)
  description: string;
}

export default function AdminPromotionsPage() {
  
  // 1. ANNOUNCEMENT STATE (The Banner)
  const [announcement, setAnnouncement] = useState("The Mint is open. Secure your caffeine fix.");
  const [isBannerActive, setIsBannerActive] = useState(true);

  // 2. PREDEFINED DEALS STATE
  const [deals, setDeals] = useState<GlobalDeal[]>([
    { id: 'terrific-tuesday', name: 'Terrific Tuesday (BOGO)', isActive: true, priority: 1, description: 'Buy 1 Get 1 Free on tagged items.' },
    { id: 'happy-hour', name: 'Happy Hour Protocol', isActive: false, priority: 3, description: '10% Off all orders between 4PM - 7PM.' },
    { id: 'heist-weekend', name: 'Heist Weekend', isActive: false, priority: 2, description: 'Free Delivery on orders over KES 1000.' },
  ]);

  // 3. VOUCHER STATE
  const [vouchers, setVouchers] = useState<Voucher[]>([
    { id: '1', code: 'PROFESSOR', discount: 20, usesLeft: 50, active: true },
    { id: '2', code: 'BELLA-CIAO', discount: 15, usesLeft: 10, active: true },
  ]);

  const [newVoucher, setNewVoucher] = useState({ code: '', discount: 10, uses: 100 });

  // --- LOGIC HANDLERS ---

  const toggleDeal = (id: string) => {
    setDeals(deals.map(d => {
      if (d.id === id) {
        const newState = !d.isActive;
        // CONFLICT LOGIC: If activating Happy Hour, warn if Tuesday is active
        if (id === 'happy-hour' && newState && deals.find(x => x.id === 'terrific-tuesday')?.isActive) {
          heistToast.info("Note: Specific Item Deals (Tuesday) will take priority over Happy Hour.");
        }
        return { ...d, isActive: newState };
      }
      return d;
    }));
  };

  const addVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVoucher.code) return;
    
    // Check duplicates
    if (vouchers.some(v => v.code === newVoucher.code)) {
      heistToast.error("Code duplication detected. Operation aborted.");
      return;
    }

    const voucher: Voucher = {
      id: Math.random().toString(),
      code: newVoucher.code.toUpperCase(),
      discount: newVoucher.discount,
      usesLeft: newVoucher.uses,
      active: true,
    };

    setVouchers([voucher, ...vouchers]);
    setNewVoucher({ code: '', discount: 10, uses: 100 });
    heistToast.success(`Voucher ${voucher.code} printed.`);
  };

  const deleteVoucher = (id: string) => {
    setVouchers(vouchers.filter(v => v.id !== id));
    heistToast.info("Voucher burned.");
  };

  const saveAnnouncement = () => {
    heistToast.success("Public Address System Updated.");
    // In real app, this pushes to DB
  };

  return (
    <div className="space-y-8 pb-20">
      
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-display uppercase text-foreground">Propaganda & <span className="text-heist-red">Incentives</span></h1>
        <p className="text-foreground/60 text-sm">Manage public announcements, deals, and discount codes.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* COLUMN 1: BROADCASTING & TACTICAL DEALS */}
        <div className="space-y-8">
          
          {/* A. PUBLIC ANNOUNCEMENT SYSTEM */}
          <div className="bg-card-bg border border-border-color rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-heist-red/10 rounded text-heist-red">
                <Megaphone className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-foreground uppercase tracking-wider">Public Address System</h3>
            </div>
            
            <div className="space-y-4">
               <div className="space-y-2">
                 <label className="text-xs font-bold uppercase tracking-widest text-foreground/50">Banner Message</label>
                 <textarea 
                   value={announcement}
                   onChange={(e) => setAnnouncement(e.target.value)}
                   className="w-full bg-background border border-border-color rounded px-4 py-3 text-foreground focus:border-heist-red focus:outline-none min-h-[80px]"
                 />
               </div>
               
               <div className="flex items-center justify-between">
                 <div className="flex items-center gap-2">
                   <input 
                     type="checkbox" 
                     checked={isBannerActive}
                     onChange={() => setIsBannerActive(!isBannerActive)}
                     className="w-4 h-4 accent-heist-red"
                   />
                   <span className="text-sm text-foreground/80">Broadcast to Homepage</span>
                 </div>
                 <Button size="sm" onClick={saveAnnouncement} className="gap-2">
                   <Save className="w-4 h-4" /> Update
                 </Button>
               </div>
            </div>
          </div>

          {/* B. ACTIVE PROTOCOLS (Deals) */}
          <div className="bg-card-bg border border-border-color rounded-xl p-6 shadow-sm">
             <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-heist-gold/10 rounded text-heist-gold">
                <CalendarDays className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-foreground uppercase tracking-wider">Tactical Deals</h3>
            </div>

            <div className="space-y-4">
              {deals.map((deal) => (
                <div key={deal.id} className="flex items-start justify-between p-4 bg-background border border-border-color rounded-lg group hover:border-heist-gold/30 transition-all">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                       <span className="font-bold text-foreground">{deal.name}</span>
                       {deal.isActive && <span className="text-[10px] bg-green-500/10 text-green-500 px-2 py-0.5 rounded font-bold uppercase">Active</span>}
                    </div>
                    <p className="text-xs text-foreground/50 max-w-[250px]">{deal.description}</p>
                    <span className="text-[10px] font-mono text-foreground/30">Priority Level: {deal.priority}</span>
                  </div>
                  
                  <button 
                    onClick={() => toggleDeal(deal.id)}
                    className={`
                      relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300
                      ${deal.isActive ? 'bg-heist-gold' : 'bg-foreground/20'}
                    `}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition duration-300 ${deal.isActive ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>


        {/* COLUMN 2: THE MINT (Vouchers) */}
        <div className="bg-card-bg border border-border-color rounded-xl p-6 shadow-sm h-fit">
          <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-500/10 rounded text-blue-500">
                <Ticket className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-foreground uppercase tracking-wider">The Mint (Vouchers)</h3>
          </div>

          {/* Add Voucher Form */}
          <form onSubmit={addVoucher} className="p-4 bg-background border border-border-color rounded-lg mb-6 space-y-4">
            <h4 className="text-xs font-bold uppercase text-foreground/50">Print New Code</h4>
            <div className="grid grid-cols-2 gap-4">
              <Input 
                placeholder="Code (e.g. HEIST20)" 
                value={newVoucher.code}
                onChange={(e) => setNewVoucher({...newVoucher, code: e.target.value.toUpperCase()})}
                className="uppercase"
                required
              />
              <Input 
                type="number" 
                placeholder="Discount %" 
                value={newVoucher.discount}
                onChange={(e) => setNewVoucher({...newVoucher, discount: Number(e.target.value)})}
                max={100}
                required
              />
            </div>
            <div className="flex gap-4">
               <Input 
                type="number" 
                placeholder="Max Uses" 
                value={newVoucher.uses}
                onChange={(e) => setNewVoucher({...newVoucher, uses: Number(e.target.value)})}
                className="w-1/2"
                required
              />
               <Button type="submit" variant="primary" className="w-1/2">
                 <Plus className="w-4 h-4 mr-2" /> Print
               </Button>
            </div>
          </form>

          {/* Voucher List */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase text-foreground/50 mb-2">Active Circulation</h4>
            <AnimatePresence>
              {vouchers.map((voucher) => (
                <motion.div 
                  key={voucher.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-center justify-between p-3 border border-border-color rounded-lg hover:border-heist-red/30 transition-colors bg-background"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-foreground/5 rounded flex items-center justify-center font-mono font-bold text-foreground/70">
                      %
                    </div>
                    <div>
                      <div className="font-bold text-foreground font-mono">{voucher.code}</div>
                      <div className="text-xs text-foreground/50">
                        {voucher.discount}% Off • {voucher.usesLeft} uses left
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => deleteVoucher(voucher.id)}
                    className="p-2 text-foreground/30 hover:text-red-500 hover:bg-red-500/10 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {vouchers.length === 0 && (
              <div className="text-center py-8 text-foreground/40 text-sm">
                No active codes in circulation.
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}