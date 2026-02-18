'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Package, MapPin, Clock, ShieldCheck, Award, TrendingUp, ChevronRight, Edit2, Save, X, ScanFace
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { supabase } from '@/lib/supabase/client';
import { heistToast } from '@/lib/toast';
import { LogoutModal } from '@/components/modals/LogoutModal';
import { ShutdownSequence } from '@/components/modals/ShutdownSequence';

// --- TYPES ---
interface UserProfile {
  full_name: string;
  email: string;
  role: string;
  gold_bars: number;
  rank: 'Recruit' | 'Accomplice' | 'Mastermind';
}

interface OrderHistory {
  id: string;
  created_at: string;
  total_amount: number;
  status: string;
  items: any[];
}

export default function ProfilePage() {
  const router = useRouter();
  
  // DATA STATE
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [orders, setOrders] = useState<OrderHistory[]>([]);
  
  // UI STATE
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  
  // MODAL STATE
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isShuttingDown, setIsShuttingDown] = useState(false);

  // --- 1. DATA FETCHING ---
  useEffect(() => {
    const getDossier = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        
        // Security Redirect
        if (!user) { 
            router.push('/auth/login'); 
            return; 
        }

        // Parallel Fetching for Speed
        const [profileResponse, orderResponse] = await Promise.all([
            supabase.from('profiles').select('*').eq('id', user.id).single(),
            supabase.from('orders').select('*').eq('user_id', user.id).order('created_at', { ascending: false })
        ]);

        const profileData = profileResponse.data;
        const orderData = orderResponse.data;

        // Logic: Rank Calculation
        const gold = profileData?.gold_bars || 0;
        let rank: UserProfile['rank'] = 'Recruit';
        if (gold > 100) rank = 'Accomplice';
        if (gold > 500) rank = 'Mastermind';

        setProfile({
            full_name: profileData?.full_name || 'Unknown Operative',
            email: user.email!,
            role: profileData?.role || 'user',
            gold_bars: gold,
            rank,
        });
        setEditName(profileData?.full_name || '');
        setOrders(orderData || []);
        setLoading(false);
    };
    getDossier();
  }, [router]);

  // --- 2. PROFILE UPDATE LOGIC ---
  const handleUpdateProfile = async () => {
    if (!profile) return;
    
    // Validation: Prevent empty names
    if (!editName.trim()) {
        heistToast.error("Alias cannot be empty.");
        return;
    }

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase
      .from('profiles')
      .update({ full_name: editName })
      .eq('id', user.id);

    if (error) {
      heistToast.error("Update Failed. System locked.");
    } else {
      setProfile({ ...profile, full_name: editName });
      setIsEditing(false);
      heistToast.success("Identity Updated. Dossier saved.");
    }
  };

  // --- 3. LOGOUT SEQUENCE ---
  const handleLogoutConfirm = async () => {
    // A. Close Modal first
    setIsLogoutModalOpen(false);
    
    // B. Trigger Shutdown Animation
    setIsShuttingDown(true);
    
    // C. Wait for animation then kill session
    setTimeout(async () => {
      await supabase.auth.signOut();
      router.push('/');
      router.refresh();
    }, 2600); // Syncs with animation duration
  };

  if (loading) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center gap-4">
        <div className="w-16 h-16 border-4 border-heist-red border-t-transparent rounded-full animate-spin" />
        <div className="text-heist-red font-mono animate-pulse tracking-[0.2em] uppercase">
          Decrypting Dossier...
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">

      {/* --- RENDER MODALS --- */}
      <ShutdownSequence isShuttingDown={isShuttingDown} />
      
      <LogoutModal 
        isOpen={isLogoutModalOpen} 
        onClose={() => setIsLogoutModalOpen(false)} 
        onConfirm={handleLogoutConfirm} 
      />
        
      {/* 1. THE HEADS UP DISPLAY (HUD) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT: THE IDENTITY CARD */}
        <div className="lg:col-span-4 perspective-1000">
          <motion.div 
            initial={{ rotateX: 10, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className={`relative overflow-hidden rounded-xl border p-8 shadow-2xl h-full flex flex-col justify-between min-h-[350px]
              ${profile?.rank === 'Mastermind' 
                ? 'bg-gradient-to-br from-yellow-900 to-black border-heist-gold text-white' 
                : 'bg-card-bg border-border-color text-foreground'
              }
            `}
          >
            {/* Animated Scanning Line Effect */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-xl">
               <div className="w-full h-[2px] bg-heist-red/50 shadow-[0_0_15px_rgba(229,9,20,0.8)] animate-[scan_4s_linear_infinite]" />
            </div>

            {/* Background Texture */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
            <div className="absolute top-0 right-0 w-40 h-40 bg-heist-red/10 blur-3xl rounded-full" />

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-8">
                <ShieldCheck className={`w-12 h-12 ${profile?.rank === 'Mastermind' ? 'text-heist-gold' : 'text-heist-red'}`} />
                <div className="text-right">
                  <span className="font-mono text-[10px] uppercase tracking-widest opacity-60 block">Clearance Level</span>
                  <span className="font-display text-xl uppercase tracking-wider">{profile?.role}</span>
                </div>
              </div>
              
              {/* EDITABLE NAME SECTION */}
              {isEditing ? (
                <div className="flex gap-2 animate-fade-in">
                  <Input 
                    value={editName} 
                    onChange={(e) => setEditName(e.target.value)} 
                    className={`h-9 ${profile?.rank === 'Mastermind' ? 'bg-white/10 border-white/20 text-white' : 'bg-foreground/5 border-border-color text-foreground'}`}
                    autoFocus
                  />
                  <Button size="sm" onClick={handleUpdateProfile} className="bg-green-600 hover:bg-green-700 h-9 w-9 p-0"><Save className="w-4 h-4" /></Button>
                  <Button size="sm" variant="ghost" onClick={() => setIsEditing(false)} className={`h-9 w-9 p-0 ${profile?.rank === 'Mastermind' ? 'text-white/50 hover:text-white' : 'text-foreground/50 hover:text-foreground'}`}><X className="w-4 h-4" /></Button>
                </div>
              ) : (
                <div className="group cursor-pointer" onClick={() => setIsEditing(true)}>
                  <div className="flex items-center gap-2">
                      <h2 className="text-3xl font-display uppercase tracking-wider line-clamp-1">{profile?.full_name}</h2>
                      <Edit2 className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-heist-gold" />
                  </div>
                  <p className="text-xs font-mono opacity-60 uppercase tracking-[0.2em] mt-1 flex items-center gap-1 group-hover:text-heist-gold transition-colors">
                    <ScanFace className="w-3 h-3" /> Tap to edit alias
                  </p>
                </div>
              )}
            </div>

            <div className="relative z-10 space-y-2">
              <div className="flex justify-between items-end">
                  <p className="text-xs opacity-60 uppercase tracking-widest">Loyalty Reserves</p>
                  <p className="text-xs text-heist-gold uppercase font-bold">{profile?.rank}</p>
              </div>
              <div className="flex items-end gap-2 text-heist-gold">
                <span className="text-5xl font-display">{profile?.gold_bars}</span>
                <span className="text-sm font-bold mb-2">GOLD</span>
              </div>
              {/* Rank Progress Bar */}
              <div className="w-full h-1.5 bg-foreground/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '45%' }} 
                  transition={{ delay: 0.5, duration: 1 }}
                  className="h-full bg-heist-red" 
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT: TACTICAL STATS & INFO */}
        <div className="lg:col-span-8 space-y-6">
            
            {/* STATS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
               {/* Stat 1 */}
               <div className="bg-card-bg border border-border-color p-6 rounded-xl flex flex-col justify-center items-center gap-3 hover:bg-foreground/5 transition-colors group">
                  <div className="w-12 h-12 bg-heist-red/10 rounded-full flex items-center justify-center text-heist-red group-hover:scale-110 transition-transform">
                      <Package className="w-6 h-6" />
                  </div>
                  <div className="text-center">
                      <span className="text-2xl font-display text-foreground block">{orders.filter(o => o.status !== 'completed').length}</span>
                      <span className="text-xs font-bold text-foreground/50 uppercase tracking-widest">Active Orders</span>
                  </div>
               </div>

               {/* Stat 2 */}
               <div className="bg-card-bg border border-border-color p-6 rounded-xl flex flex-col justify-center items-center gap-3 hover:bg-foreground/5 transition-colors group">
                  <div className="w-12 h-12 bg-heist-gold/10 rounded-full flex items-center justify-center text-heist-gold group-hover:scale-110 transition-transform">
                      <Award className="w-6 h-6" />
                  </div>
                  <div className="text-center">
                      <span className="text-2xl font-display text-foreground block">{orders.length}</span>
                      <span className="text-xs font-bold text-foreground/50 uppercase tracking-widest">Total Missions</span>
                  </div>
               </div>

               {/* Stat 3 */}
               <div className="bg-card-bg border border-border-color p-6 rounded-xl flex flex-col justify-center items-center gap-3 hover:bg-foreground/5 transition-colors group">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                      <MapPin className="w-6 h-6" />
                  </div>
                  <div className="text-center">
                      <span className="text-2xl font-display text-foreground block">1</span>
                      <span className="text-xs font-bold text-foreground/50 uppercase tracking-widest">Drop Zones</span>
                  </div>
               </div>
            </div>

            {/* SECURITY BOX & LOGOUT */}
            <div className="bg-card-bg border border-border-color p-6 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                    <h3 className="text-foreground font-bold uppercase tracking-wide text-sm">Secure Frequency</h3>
                    <p className="text-foreground/50 text-xs font-mono">{profile?.email}</p>
                    <div className="flex items-center gap-2 mt-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-[10px] text-green-500 font-bold uppercase">Encrypted Connection</span>
                    </div>
                </div>
                
                <Button 
                    variant="outline" 
                    onClick={() => setIsLogoutModalOpen(true)}
                    className="border-red-500/30 text-red-500 hover:bg-red-500/10 hover:text-red-400 w-full sm:w-auto"
                >
                    Disengage Protocol (Logout)
                </Button>
            </div>
        </div>
      </div>

      {/* 2. MISSION LOGS */}
      <div className="space-y-6">
        <div className="flex items-center gap-4">
           <div className="h-px bg-border-color flex-1" />
           <h3 className="font-display uppercase text-2xl text-foreground flex items-center gap-3">
              Mission <span className="text-heist-red">Logs</span>
              <TrendingUp className="w-6 h-6 text-foreground/40" />
           </h3>
           <div className="h-px bg-border-color flex-1" />
        </div>

        <div className="space-y-3">
          {orders.length === 0 ? (
            <div className="py-16 text-center border-2 border-dashed border-border-color rounded-xl bg-card-bg/50">
              <p className="text-foreground/50 font-mono text-sm uppercase">Archive Empty. Initiate your first heist.</p>
              <Button onClick={() => router.push('/menu')} variant="primary" className="mt-4">
                 Go to Menu
              </Button>
            </div>
          ) : (
            orders.map((order, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                key={order.id} 
                className="bg-card-bg border border-border-color p-5 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-foreground/5 hover:border-heist-red/30 transition-all group"
              >
                <div className="flex items-center gap-5">
                  <div className={`p-3 rounded-full ${
                    order.status === 'completed' ? 'bg-green-500/10 text-green-500' : 'bg-heist-gold/10 text-heist-gold'
                  }`}>
                    {order.status === 'completed' ? <ShieldCheck className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-sm uppercase tracking-wider group-hover:text-heist-red transition-colors">
                      Operation #{order.id.slice(0, 8)}
                    </h4>
                    <p className="text-xs text-foreground/50 font-mono mt-1">
                      {new Date(order.created_at).toLocaleDateString()} • {new Date(order.created_at).toLocaleTimeString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-12 flex-1">
                  <div className="text-right">
                    <span className="text-[10px] font-bold uppercase text-foreground/50 block">Total Loot</span>
                    <span className="font-mono font-bold text-foreground text-lg">KES {order.total_amount?.toLocaleString()}</span>
                  </div>
                  
                  <div className={`px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-widest border ${
                    order.status === 'completed' ? 'bg-green-500/5 text-green-500 border-green-500/20' : 
                    order.status === 'pending' ? 'bg-red-500/5 text-red-500 border-red-500/20' : 'bg-yellow-500/5 text-yellow-500 border-yellow-500/20'
                  }`}>
                    {order.status}
                  </div>

                  <div className="w-8 h-8 rounded-full border border-border-color flex items-center justify-center group-hover:bg-heist-red group-hover:border-heist-red group-hover:text-white transition-all text-foreground/40">
                     <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

    </div>
  );
}