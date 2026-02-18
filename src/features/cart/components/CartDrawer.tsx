'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/features/cart/store/cartStore';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export function CartDrawer() {
  // 1. Connect to our Zustand Store
  const { 
    isOpen, 
    toggleCart, 
    items, 
    updateQuantity, 
    removeItem, 
    total 
  } = useCartStore();

  // Hydration fix: Zustand persists to local storage, which can cause hydration mismatch
  // This ensures the component only renders after the client has loaded.
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP (Blur Effect) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* DRAWER PANEL */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-[70] w-full max-w-md bg-heist-dark border-l border-white/10 shadow-2xl shadow-black flex flex-col"
          >
            
            {/* 1. HEADER */}
            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-heist-gray/50">
              <h2 className="text-2xl font-display uppercase tracking-wider flex items-center gap-2">
                <ShoppingBag className="text-heist-red" />
                The Loot <span className="text-gray-500 text-base font-sans">({items.length} items)</span>
              </h2>
              <button 
                onClick={toggleCart}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* 2. SCROLLABLE ITEMS LIST */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                  <ShoppingBag className="w-16 h-16 text-gray-600" />
                  <p className="text-xl font-display uppercase">The bag is empty</p>
                  <p className="text-sm">Seize some inventory before the vault closes.</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    {/* Item Image */}
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border border-white/10">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-sm uppercase line-clamp-1">{item.name}</h4>
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="text-gray-500 hover:text-heist-red transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-heist-gold text-sm font-bold">KES {item.price}</p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-6 h-6 rounded bg-white/5 hover:bg-white/20 flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-sm w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-6 h-6 rounded bg-white/5 hover:bg-white/20 flex items-center justify-center transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* 3. FOOTER (Total & Checkout) */}
            {items.length > 0 && (
              <div className="p-6 bg-heist-gray/50 border-t border-white/10 space-y-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span className="text-gray-400 uppercase tracking-widest text-sm">Total Value</span>
                  <span className="text-heist-gold text-2xl font-display">KES {total().toLocaleString()}</span>
                </div>
                
                <Link href="/checkout" onClick={toggleCart} className="block w-full">
                  <Button variant="primary" size="lg" className="w-full">
                    Execute The Plan
                  </Button>
                </Link>
                <p className="text-center text-xs text-gray-500">
                  Calculated delivery fees applied at next step.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}