'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { 
  Clock, ChefHat, Truck, CheckCircle, AlertCircle, MapPin, Bomb, X, Tag, AlertTriangle
} from 'lucide-react';
import { heistToast } from '@/lib/toast';
import { DetonationModal } from '@/features/admin/components/DetonationModal';
import { supabase } from '@/lib/supabase/client'; 

// --- TYPES ---
type OrderStatus = 'pending' | 'cooking' | 'ready' | 'completed';

// UPDATED: Match the detailed JSONB structure from Checkout
interface OrderItem { 
  name: string; 
  qty: number;            // Billing Quantity
  production_qty?: number;// Actual amount to cook (for BOGO)
  notes?: string;         // Promo details
  price: number; 
}

interface Order { 
  id: string; 
  customer: string; 
  location: string; 
  phone: string; 
  items: OrderItem[]; 
  total: number; 
  status: OrderStatus; 
  timestamp: Date; 
}

// ==========================================
// 💥 THE EXPLOSION TOAST COMPONENT 💥
// ==========================================
const ExplosionToast = ({ t, message }: { t: string | number; message: string }) => {
  const particles = useMemo(() => {
    return [...Array(24)].map((_, i) => ({
      id: i,
      angle: Math.random() * 360,
      distance: 100 + Math.random() * 100,
      size: 4 + Math.random() * 6,
      color: Math.random() > 0.6 ? 'bg-heist-gold' : 'bg-heist-red',
      delay: Math.random() * 0.2,
    }));
  }, []);

  return (
    <div className="relative w-full overflow-visible">
       {/* Shockwave */}
       <motion.div 
         className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-heist-red/30 rounded-full blur-xl z-0"
         initial={{ scale: 0, opacity: 1 }}
         animate={{ scale: 4, opacity: 0 }}
         transition={{ duration: 0.6, ease: "easeOut" }}
       />
       {/* Particles */}
       {particles.map((p) => (
         <motion.div
           key={p.id}
           className={`absolute left-1/2 top-1/2 rounded-sm z-0 ${p.color}`}
           style={{ width: p.size, height: p.size }}
           initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
           animate={{ 
             x: Math.cos(p.angle * (Math.PI / 180)) * p.distance,
             y: Math.sin(p.angle * (Math.PI / 180)) * p.distance,
             opacity: 0,
             scale: 0,
             rotate: p.angle * 2 
           }}
           transition={{ duration: 0.8, ease: "easeOut", delay: p.delay }}
         />
       ))}
      {/* Content */}
      <motion.div 
        initial={{ scale: 0.8, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="relative z-10 bg-[#1a1a1a] border-2 border-heist-red/50 p-4 rounded-xl shadow-2xl shadow-heist-red/20 flex items-center justify-between gap-4 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none" />
        <div className="absolute -left-4 -bottom-4 text-heist-red/10"><Bomb className="w-24 h-24" /></div>
        <div className="flex items-center gap-3 relative z-10">
          <div className="p-2 bg-heist-red rounded-lg animate-pulse"><Bomb className="w-6 h-6 text-white" /></div>
          <div>
            <h4 className="text-white font-display uppercase text-lg tracking-wider">Detonation Confirmed</h4>
            <p className="text-heist-gold text-sm font-mono">{message}</p>
          </div>
        </div>
        <button onClick={() => toast.dismiss(t)} className="text-white/50 hover:text-white"><X className="w-5 h-5" /></button>
      </motion.div>
    </div>
  );
};

// --- COMPONENT: ORDER CARD (UPGRADED UI) ---
const OrderCard = ({ order, onAdvance }: { order: Order; onAdvance: () => void }) => {
    const minutesAgo = Math.floor((Date.now() - order.timestamp.getTime()) / 60000);
    
    // Check if any item in this order has a production mismatch (BOGO)
    const hasPromo = order.items.some(i => (i.production_qty || 0) > i.qty);

    return (
      <motion.div 
        layoutId={order.id} 
        initial={{ opacity: 0, y: 10 }} 
        animate={{ opacity: 1, y: 0 }} 
        exit={{ opacity: 0, scale: 0.9 }} 
        className={`bg-card-bg border rounded-lg p-4 shadow-sm hover:shadow-md transition-all group relative overflow-hidden
          ${hasPromo ? 'border-heist-gold/50' : 'border-border-color hover:border-heist-red/50'}
        `}
      >
        {/* Status Stripe */}
        <div className={`absolute top-0 left-0 bottom-0 w-1 ${order.status === 'pending' ? 'bg-heist-red' : order.status === 'cooking' ? 'bg-heist-gold' : order.status === 'ready' ? 'bg-blue-500' : 'bg-green-500'}`} />
        
        <div className="pl-3">
          {/* Header */}
          <div className="flex justify-between items-start mb-3">
            <div>
              <h4 className="font-bold text-foreground uppercase tracking-wide text-sm">{order.customer}</h4>
              <span className="text-xs font-mono text-foreground/50">{order.id.slice(0,8)}...</span>
            </div>
            <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${minutesAgo > 20 ? 'bg-red-500/10 text-red-500 animate-pulse' : 'bg-foreground/5 text-foreground/60'}`}>
              <Clock className="w-3 h-3" />{minutesAgo}m
            </div>
          </div>

          {/* BOGO ALERT BADGE */}
          {hasPromo && (
            <div className="mb-3 flex items-center gap-2 bg-heist-gold/10 border border-heist-gold/20 p-2 rounded text-[10px] font-bold uppercase text-heist-gold">
              <AlertTriangle className="w-3 h-3" />
              <span>Yield Mismatch Detected (BOGO Active)</span>
            </div>
          )}

          {/* Items List - UPGRADED FOR BOGO */}
          <div className="space-y-2 mb-4">
            {order.items.map((item, i) => {
              const isBogo = (item.production_qty || 0) > item.qty;
              return (
                <div key={i} className={`flex justify-between text-sm p-1 rounded ${isBogo ? 'bg-foreground/5' : ''}`}>
                  <div className="flex flex-col">
                    <span className="text-foreground/90 font-medium">{item.name}</span>
                    {/* Show notes if present (e.g. "BOGO Applied") */}
                    {item.notes && (
                      <span className="text-[10px] text-heist-gold font-mono flex items-center gap-1">
                        <Tag className="w-3 h-3" /> {item.notes}
                      </span>
                    )}
                  </div>
                  
                  <div className="text-right">
                    {isBogo ? (
                      // Show Production Quantity Logic
                      <div className="flex flex-col items-end">
                        <span className="text-xs text-foreground/40 line-through">x{item.qty}</span>
                        <span className="font-bold text-heist-red animate-pulse">COOK: {item.production_qty}</span>
                      </div>
                    ) : (
                      <span className="font-mono text-foreground/50">x{item.qty}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Location & Total */}
          <div className="flex items-center gap-2 text-xs text-foreground/50 mb-4">
            <MapPin className="w-3 h-3" />
            <span className="truncate max-w-[150px]">{order.location}</span>
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between border-t border-border-color pt-3">
            <span className="font-bold text-heist-gold text-sm">KES {order.total}</span>
            {order.status !== 'completed' && (
              <button 
                onClick={onAdvance} 
                className="text-xs font-bold uppercase tracking-wider bg-foreground/5 hover:bg-heist-red hover:text-white px-3 py-1.5 rounded transition-colors flex items-center gap-1"
              >
                {order.status === 'pending' && "Accept"}
                {order.status === 'cooking' && "Mark Ready"}
                {order.status === 'ready' && "Dispatch"}
              </button>
            )}
          </div>
        </div>
      </motion.div>
    );
};

// --- COMPONENT: KANBAN COLUMN ---
const KanbanColumn = ({ title, icon: Icon, orders, status, onAdvanceOrder }: { title: string; icon: any; orders: Order[]; status: OrderStatus; onAdvanceOrder: (id: string) => void; }) => {
    const filteredOrders = orders.filter(o => o.status === status);
    const colors = { pending: "text-heist-red border-heist-red", cooking: "text-heist-gold border-heist-gold", ready: "text-blue-500 border-blue-500", completed: "text-green-500 border-green-500"};
    return (
      <div className="flex flex-col h-full min-w-[300px] bg-foreground/5 rounded-xl border border-border-color overflow-hidden">
        <div className={`p-4 border-b border-border-color bg-card-bg/50 backdrop-blur flex justify-between items-center ${colors[status].split(' ')[0]}`}>
          <div className="flex items-center gap-2"><Icon className="w-5 h-5" /><h3 className="font-display uppercase tracking-widest text-sm">{title}</h3></div>
          <span className="bg-foreground/10 text-foreground text-xs font-bold px-2 py-0.5 rounded-full">{filteredOrders.length}</span>
        </div>
        <div className="flex-1 p-3 space-y-3 overflow-y-auto custom-scrollbar">
          <AnimatePresence mode="popLayout">
            {filteredOrders.length === 0 ? (<div className="h-24 flex items-center justify-center text-foreground/20 text-xs uppercase font-mono border-2 border-dashed border-foreground/10 rounded-lg">No Active Ops</div>) : (filteredOrders.map(order => (<OrderCard key={order.id} order={order} onAdvance={() => onAdvanceOrder(order.id)} />)))}
          </AnimatePresence>
        </div>
      </div>
    );
};


// --- MAIN PAGE ---
export default function LiveOperationsPage() {
  const [orders, setOrders] = useState<Order[]>([]); 
  const [isDetonationModalOpen, setIsDetonationModalOpen] = useState(false);

  // 1. FETCH & SUBSCRIBE
  useEffect(() => {
    const fetchOrders = async () => {
      const { data } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) {
        // Map DB structure to Frontend structure
        const formatted: Order[] = data.map((o: any) => ({
          id: o.id,
          customer: o.customer_name,
          location: o.location,
          phone: o.customer_phone,
          items: o.items, // JSONB array (Now contains production_qty and notes)
          total: o.total_amount,
          status: o.status,
          timestamp: new Date(o.created_at),
        }));
        setOrders(formatted);
      }
    };

    fetchOrders();

    const channel = supabase
      .channel('live-orders')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'orders' }, (payload) => {
        const newOrder = payload.new;
        setOrders((prev) => [{
          id: newOrder.id,
          customer: newOrder.customer_name,
          location: newOrder.location,
          phone: newOrder.customer_phone,
          items: newOrder.items,
          total: newOrder.total_amount,
          status: newOrder.status,
          timestamp: new Date(newOrder.created_at),
        }, ...prev]);

        heistToast.info("NEW INTEL: Order Intercepted!");
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // 2. DETONATION LOGIC
  const handleClearRequest = () => setIsDetonationModalOpen(true);

  const executeClear = async () => {
    setOrders(prev => prev.filter(o => o.status !== 'completed'));
    await supabase.from('orders').delete().eq('status', 'completed');
    toast.custom((t) => (
      <ExplosionToast t={t} message="Evidence destroyed. Archives cleared." />
    ), { duration: 4000 });
  };

  // 3. ADVANCE ORDER LOGIC
  const advanceOrder = async (id: string) => {
    const order = orders.find(o => o.id === id);
    if (!order) return;

    let nextStatus: OrderStatus = order.status;
    let toastMsg = "";

    if (order.status === 'pending') { nextStatus = 'cooking'; toastMsg = "Order Accepted. Kitchen hot."; } 
    else if (order.status === 'cooking') { nextStatus = 'ready'; toastMsg = "Order Ready. Notify Agent."; } 
    else if (order.status === 'ready') { nextStatus = 'completed'; toastMsg = "Mission Accomplished. Funds secured."; }

    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: nextStatus } : o));
    heistToast.info(toastMsg);

    await supabase.from('orders').update({ status: nextStatus }).eq('id', id);
  };

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col">
      
      <DetonationModal 
        isOpen={isDetonationModalOpen} 
        onClose={() => setIsDetonationModalOpen(false)} 
        onConfirm={executeClear} 
      />

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-display uppercase text-foreground flex items-center gap-3">
            Live <span className="text-heist-red">Operations</span>
            <span className="relative flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-heist-red opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-heist-red"></span></span>
          </h1>
          <p className="text-foreground/60 text-sm">Real-time tactical board. Drag capabilities disabled for stability.</p>
        </div>
        
        <div className="flex gap-4 text-xs font-mono uppercase items-center">
           <div className="bg-card-bg border border-border-color px-3 py-2 rounded">
             <span className="text-foreground/50 block">Pending</span>
             <span className="text-heist-red font-bold text-lg">{orders.filter(o => o.status === 'pending').length}</span>
           </div>
           <div className="bg-card-bg border border-border-color px-3 py-2 rounded">
             <span className="text-foreground/50 block">Active</span>
             <span className="text-heist-gold font-bold text-lg">{orders.filter(o => o.status === 'cooking' || o.status === 'ready').length}</span>
           </div>
           
           {orders.some(o => o.status === 'completed') && (
             <button 
               onClick={handleClearRequest} 
               className="flex items-center gap-2 px-3 py-3 rounded bg-red-500/10 text-red-500 border border-red-500/30 hover:bg-red-600 hover:text-white transition-all ml-4 font-bold animate-pulse"
             >
               <Bomb className="w-4 h-4" /> DETONATE EVIDENCE
             </button>
           )}
        </div>
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-4 h-full min-w-full md:min-w-0">
          <KanbanColumn title="Intercepted" icon={AlertCircle} status="pending" orders={orders} onAdvanceOrder={advanceOrder} />
          <KanbanColumn title="Processing" icon={ChefHat} status="cooking" orders={orders} onAdvanceOrder={advanceOrder} />
          <KanbanColumn title="Extraction Ready" icon={Truck} status="ready" orders={orders} onAdvanceOrder={advanceOrder} />
          <KanbanColumn title="Secure (Done)" icon={CheckCircle} status="completed" orders={orders} onAdvanceOrder={advanceOrder} />
        </div>
      </div>
    </div>
  );
}