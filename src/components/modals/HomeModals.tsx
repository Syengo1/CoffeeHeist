'use client';

import { useState } from 'react';
import { X, Calendar, Star, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { heistToast } from '@/lib/toast';

// --- RESERVATION MODAL ---
export const ReservationModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    heistToast.success("Location Secured. Waiting for the Professor.");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} 
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-md bg-card-bg border border-heist-red p-8 rounded-xl shadow-2xl shadow-heist-red/20"
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-heist-red"><X /></button>
            
            <h2 className="text-3xl font-display uppercase mb-2">Secure <span className="text-heist-red">Table</span></h2>
            <p className="text-gray-400 text-sm mb-6">Reserve a safehouse for your team.</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input label="Date" type="date" required />
              <Input label="Time" type="time" required />
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-gray-500">Operatives</label>
                <select className="w-full bg-background border border-border-color rounded px-4 py-3 text-foreground">
                  <option>2 Agents</option>
                  <option>4 Agents</option>
                  <option>6+ Agents</option>
                </select>
              </div>
              <Button className="w-full mt-4" size="lg">Confirm Plan</Button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// --- REVIEW MODAL ---
export const ReviewModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [rating, setRating] = useState(5);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    heistToast.success("Intel Received. Pending approval.");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} 
          />
          <motion.div 
            initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }}
            className="relative w-full max-w-lg bg-card-bg border border-white/10 p-8 rounded-xl"
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white"><X /></button>
            <h2 className="text-2xl font-display uppercase mb-4 flex items-center gap-2">
              <Star className="text-heist-gold fill-heist-gold" /> Leave Intel
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input label="Codename" placeholder="Tokyo" required />
              <div className="flex gap-2 justify-center py-4">
                {[1,2,3,4,5].map(star => (
                  <button type="button" key={star} onClick={() => setRating(star)}>
                    <Star className={`w-8 h-8 ${star <= rating ? 'text-heist-gold fill-heist-gold' : 'text-gray-600'}`} />
                  </button>
                ))}
              </div>
              <textarea 
                className="w-full bg-background border border-border-color rounded p-4 h-32 text-foreground focus:border-heist-red focus:outline-none"
                placeholder="How was the loot?"
                required
              />
              <Button className="w-full" size="lg">Transmit <Send className="w-4 h-4 ml-2" /></Button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};