'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, Radio, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function LogoutModal({ isOpen, onClose, onConfirm }: LogoutModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          
          {/* 1. DARK OVERLAY (CRT Power Down feel) */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* 2. THE TERMINAL WINDOW */}
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-md bg-[#0f0f0f] border border-white/10 p-1 rounded-xl shadow-2xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none" />
            
            <div className="relative bg-card-bg p-6 rounded-lg space-y-6">
              
              {/* Header */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                  <LogOut className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h3 className="font-display uppercase text-xl text-white tracking-widest leading-none mb-1">
                    Confirm <span className="text-red-500">Disengage</span>
                  </h3>
                  <p className="text-gray-500 font-mono text-xs uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    Severing Secure Connection
                  </p>
                </div>
                <button onClick={onClose} className="ml-auto text-gray-500 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Message */}
              <div className="bg-black/40 border border-white/5 p-4 rounded text-sm text-gray-400 font-mono leading-relaxed">
                <p className="mb-2 text-white font-bold"> WARNING: SESSION TERMINATION</p>
                <p>
                  You are about to go dark. The Professor will lose contact with your position.
                  Are you sure you want to abort the current session?
                </p>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-4">
                <Button 
                  onClick={onClose} 
                  variant="ghost" 
                  className="border border-white/10 hover:bg-white/5 text-gray-300"
                >
                  Stay Online
                </Button>
                <Button 
                  onClick={() => { onConfirm(); onClose(); }} 
                  className="bg-red-600 hover:bg-red-700 text-white border border-red-500 shadow-lg shadow-red-900/20 gap-2"
                >
                  <Radio className="w-4 h-4" /> Go Dark (Logout)
                </Button>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}