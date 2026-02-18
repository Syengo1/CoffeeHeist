'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, RefreshCw, X, Fingerprint } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface SecurityBreachModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SecurityBreachModal({ isOpen, onClose }: SecurityBreachModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          
          {/* 1. RED ALERT BACKDROP */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-heist-red/20 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* 2. THE TERMINAL WINDOW */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }} 
            animate={{ scale: 1, opacity: 1, y: 0 }} 
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", bounce: 0.4 }}
            className="relative w-full max-w-md bg-[#0a0a0a] border-2 border-heist-red p-1 rounded-xl shadow-[0_0_60px_rgba(229,9,20,0.4)] overflow-hidden"
          >
            {/* Background Scanlines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 bg-[length:100%_4px,6px_100%] pointer-events-none" />
            
            <div className="relative bg-card-bg/90 rounded-lg p-6 space-y-6 z-10 backdrop-blur-md">
              
              {/* Header with Glitch Icon */}
              <div className="flex items-start gap-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-heist-red blur-lg animate-pulse" />
                  <div className="relative p-3 bg-black border border-heist-red rounded-lg">
                    <ShieldAlert className="w-8 h-8 text-heist-red animate-[pulse_2s_infinite]" />
                  </div>
                </div>
                
                <div>
                  <h3 className="font-display uppercase text-2xl text-white tracking-widest leading-none mb-1">
                    Protocol <span className="text-heist-red">Mismatch</span>
                  </h3>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-heist-red rounded-full animate-ping" />
                    <p className="text-heist-gold font-mono text-xs uppercase tracking-widest">
                      Data Synchronization Error
                    </p>
                  </div>
                </div>
              </div>

              {/* The Message */}
              <div className="space-y-4 border-l-2 border-heist-red/30 pl-4 py-2">
                <p className="text-gray-300 text-sm font-mono leading-relaxed">
                  <strong className="text-white">Attention Operative:</strong>
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Market variables have shifted while you were planning. Some assets in your cart had expired offers or price adjustments.
                </p>
                <div className="bg-heist-red/10 border border-heist-red/20 p-3 rounded text-xs text-heist-red font-bold flex items-center gap-2">
                  <Fingerprint className="w-4 h-4" />
                  <span>Your cart has been updated with live values.</span>
                </div>
              </div>

              {/* Actions */}
              <Button 
                onClick={onClose} 
                className="w-full bg-heist-red hover:bg-red-700 text-white shadow-lg shadow-red-900/40 gap-2 h-12 text-sm tracking-widest"
              >
                <RefreshCw className="w-4 h-4" /> ACKNOWLEDGE & REVIEW
              </Button>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}