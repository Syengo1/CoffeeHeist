'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Plus, Tag, AlertTriangle } from 'lucide-react'; 
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/features/cart/store/cartStore';
import { StoreMenuItem } from '@/app/(shop)/menu/page';

interface MenuCardProps {
  item: StoreMenuItem;
}

export function MenuCard({ item }: MenuCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  // Logic: Use Sale Price if available, otherwise Regular Price
  const finalPrice = item.salePrice || item.price;
  const isOnSale = !!item.salePrice;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className={`group relative bg-card-bg rounded-xl overflow-hidden border transition-all duration-300 flex flex-col h-full
        ${isOnSale 
          ? 'border-heist-red/30 hover:border-heist-red shadow-lg shadow-heist-red/5' 
          : 'border-border-color hover:border-heist-gold/50 hover:shadow-lg hover:shadow-heist-gold/5'
        }
      `}
    >
      
      {/* 1. IMAGE SECTION */}
      <div className="relative h-56 w-full overflow-hidden">
        <Image 
          src={item.image || 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=2000'}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale-[20%] group-hover:grayscale-0"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
        
        <div className="absolute top-3 right-3 flex flex-col gap-2 items-end">
          {item.isBogo && (
            <div className="bg-gradient-to-r from-yellow-400 to-heist-gold text-black font-black text-[10px] px-3 py-1 uppercase tracking-widest rounded-sm shadow-lg flex items-center gap-1 transform -rotate-2 group-hover:rotate-0 transition-transform">
              <Tag className="w-3 h-3 fill-black" /> 2 For 1
            </div>
          )}

          {isOnSale && (
            <div className="relative">
              <div className="absolute inset-0 bg-heist-red blur-md animate-pulse"></div>
              <div className="relative bg-heist-red text-white font-bold text-[10px] px-3 py-1 uppercase tracking-widest rounded-sm shadow-lg flex items-center gap-1">
                <AlertTriangle className="w-3 h-3 fill-current" /> Compromised
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 2. CONTENT SECTION */}
      <div className="p-5 flex flex-col flex-1 relative">
        <div className="absolute top-0 right-0 p-2 opacity-10">
           <div className="w-16 h-16 border-t-2 border-r-2 border-foreground rounded-tr-xl"></div>
        </div>

        <div className="mb-3">
          <h3 className="text-xl font-display uppercase text-foreground group-hover:text-heist-red transition-colors duration-300 line-clamp-1 tracking-tight">
            {item.name}
          </h3>
          <div className="h-0.5 w-12 bg-heist-red/50 mt-2 group-hover:w-full transition-all duration-500"></div>
        </div>
        
        <p className="text-foreground/60 text-xs leading-relaxed line-clamp-2 mb-6 flex-1 font-mono">
          {item.description}
        </p>

        {/* PRICE DISPLAY */}
        <div className="flex items-end justify-between mt-auto pt-4 border-t border-border-color/50">
          
          <div className="flex flex-col relative">
            {isOnSale ? (
              <>
                {/* THE CRIME SCENE TAPE PRICE */}
                <div className="relative w-fit mb-1">
                  {/* The Price Text (No line-through, relying on tape) */}
                  <span className="text-xs text-foreground/50 font-mono font-bold relative z-0">
                    KES {item.price}
                  </span>
                  
                  {/* The Tape Overlay (Thin strip) */}
                  <div 
                    className="absolute top-1/2 left-[-10%] right-[-10%] h-1.5 -translate-y-1/2 transform -rotate-6 shadow-sm z-10 opacity-90 pointer-events-none"
                    style={{
                      background: `repeating-linear-gradient(
                        45deg,
                        #EAB308,
                        #EAB308 2px,
                        #000 2px,
                        #000 4px
                      )`
                    }}
                  />
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="font-display text-2xl text-heist-red drop-shadow-sm">
                    KES {finalPrice}
                  </span>
                </div>
              </>
            ) : (
              <span className="font-display text-xl text-heist-gold">
                KES {item.price}
              </span>
            )}
          </div>

          <Button 
            variant="primary" 
            size="sm" 
            className={`
              w-28 gap-1 transition-all duration-300 font-bold tracking-widest
              ${isOnSale 
                ? 'bg-heist-red hover:bg-red-700 shadow-red-900/20' 
                : 'bg-foreground text-background hover:bg-heist-gold hover:text-black'}
            `}
            onClick={() => addItem({ ...item, price: finalPrice })}
          >
            <Plus className="w-4 h-4" /> SEIZE
          </Button>
        </div>
      </div>
    </motion.div>
  );
}