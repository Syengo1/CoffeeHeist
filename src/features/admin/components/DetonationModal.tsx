'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Bomb, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface DetonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DetonationModal({ isOpen, onClose, onConfirm }: DetonationModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          
          {/* 1. BACKDROP (Red tinted blur) */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* 2. THE MODAL */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, rotateX: 20 }} 
            animate={{ scale: 1, opacity: 1, rotateX: 0 }} 
            exit={{ scale: 0.9, opacity: 0, rotateX: -20 }}
            className="relative w-full max-w-md bg-[#1a1a1a] border-2 border-heist-red p-1 rounded-xl shadow-[0_0_50px_rgba(229,9,20,0.3)] overflow-hidden"
          >
            {/* Striped Hazard Background */}
            <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#E5091410_10px,#E5091410_20px)] pointer-events-none" />
            
            <div className="relative bg-card-bg rounded-lg p-6 space-y-6">
              
              {/* Header */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-heist-red/10 rounded-lg border border-heist-red/20 animate-pulse">
                  <AlertTriangle className="w-8 h-8 text-heist-red" />
                </div>
                <div>
                  <h3 className="font-display uppercase text-2xl text-heist-red tracking-wider">
                    Protocol Omega
                  </h3>
                  <p className="text-heist-gold font-mono text-xs uppercase tracking-widest">
                    Authorization Required
                  </p>
                </div>
                <button onClick={onClose} className="ml-auto text-foreground/40 hover:text-foreground">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <p className="text-foreground font-bold">
                  Are you sure you want to detonate the archives?
                </p>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  This action will permanently burn all records of completed missions. 
                  <span className="text-red-500 font-bold"> This cannot be undone.</span>
                </p>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <Button 
                  onClick={onClose} 
                  variant="outline" 
                  className="border-foreground/20 hover:bg-foreground/10"
                >
                  Abort
                </Button>
                <Button 
                  onClick={() => { onConfirm(); onClose(); }} 
                  className="bg-heist-red hover:bg-red-700 text-white shadow-lg shadow-red-900/40 gap-2 border border-red-500"
                >
                  <Bomb className="w-4 h-4" /> CONFIRM DETONATION
                </Button>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}