'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Radio, Archive, Check, Shield, AlertCircle } from 'lucide-react';
import { AdminReviewCard } from '@/features/reviews/components/AdminReviewCard';
import { heistToast } from '@/lib/toast';
import { supabase } from '@/lib/supabase/client';
import { Review } from '@/features/reviews/data'; // Ensure this type matches DB

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. FETCH LIVE INTEL
  useEffect(() => {
    const fetchReviews = async () => {
      const { data } = await supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) {
        // Map DB fields to Frontend Type
        const formatted = data.map((r: any) => ({
          id: r.id,
          user: r.user_name,
          rating: r.rating,
          content: r.content,
          status: r.status,
          date: new Date(r.created_at).toLocaleDateString(),
          isSecret: r.is_secret
        }));
        setReviews(formatted);
      }
      setLoading(false);
    };

    fetchReviews();
  }, []);

  // 2. LIVE ACTIONS
  const updateStatus = async (id: string, newStatus: string) => {
    // Optimistic Update
    setReviews(prev => prev.map(r => r.id === id ? { ...r, status: newStatus as any } : r));
    
    const { error } = await supabase.from('reviews').update({ status: newStatus }).eq('id', id);

    if (error) {
      heistToast.error("Signal Jammed. Update failed.");
      // Revert if needed (omitted for brevity)
    } else {
      if (newStatus === 'approved') heistToast.success("Transmission Broadcasted.");
      if (newStatus === 'rejected') heistToast.info("Transmission Blocked.");
    }
  };

  const handleDelete = async (id: string) => {
    if(confirm("Permanently burn this record?")) {
      setReviews(prev => prev.filter(r => r.id !== id));
      await supabase.from('reviews').delete().eq('id', id);
      heistToast.info("Record Erased.");
    }
  };

  const pendingReviews = reviews.filter(r => r.status === 'pending');
  const processedReviews = reviews.filter(r => r.status !== 'pending');

  return (
    <div className="space-y-6 h-[calc(100vh-120px)] flex flex-col">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display uppercase text-foreground flex items-center gap-3">
            The <span className="text-heist-red">Wiretap</span>
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-heist-red opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-heist-red"></span>
            </span>
          </h1>
          <p className="text-foreground/60 text-sm">Intercept, verify, and broadcast customer transmissions.</p>
        </div>
        {loading && <div className="text-heist-red animate-pulse font-mono text-sm">SCANNING FREQUENCIES...</div>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1 overflow-hidden min-h-0">
        
        {/* COLUMN 1: PENDING */}
        <div className="flex flex-col bg-card-bg border border-border-color rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 bg-heist-red/5 border-b border-heist-red/10 flex justify-between items-center">
            <h3 className="font-display uppercase text-heist-red flex items-center gap-2 text-sm tracking-wider">
              <MessageSquare className="w-4 h-4" /> Incoming Transmissions
            </h3>
            <span className="bg-heist-red text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-sm">
              {pendingReviews.length}
            </span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-background/50">
            <AnimatePresence mode="popLayout">
              {pendingReviews.length === 0 && !loading ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex flex-col items-center justify-center text-foreground/30">
                  <div className="p-4 bg-foreground/5 rounded-full mb-3"><Check className="w-8 h-8" /></div>
                  <p className="text-sm font-bold uppercase tracking-widest">All frequencies clear</p>
                </motion.div>
              ) : (
                pendingReviews.map(review => (
                  <motion.div key={review.id} layoutId={review.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                    <AdminReviewCard 
                      review={review} 
                      onApprove={() => updateStatus(review.id, 'approved')} 
                      onReject={() => updateStatus(review.id, 'rejected')} 
                    />
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* COLUMN 2: ARCHIVE */}
        <div className="flex flex-col bg-card-bg border border-border-color rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 bg-foreground/5 border-b border-border-color">
            <h3 className="font-display uppercase text-foreground/70 flex items-center gap-2 text-sm tracking-wider">
              <Archive className="w-4 h-4" /> Broadcast Logs
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-background/50">
             <AnimatePresence mode="popLayout">
              {processedReviews.map(review => (
                <motion.div key={review.id} layoutId={review.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                  <AdminReviewCard review={review} onDelete={() => handleDelete(review.id)} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}