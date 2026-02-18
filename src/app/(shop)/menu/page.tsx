'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';
import { BackButton } from '@/components/ui/BackButton';
import { MenuCard } from '@/features/menu/components/MenuCard';
import { Category, MenuItem } from '@/features/menu/data';

// Extended Interface for UI
export interface StoreMenuItem extends MenuItem {
  salePrice?: number;
  isBogo?: boolean;
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [menuItems, setMenuItems] = useState<StoreMenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      const { data, error } = await supabase
        .from('menu_items')
        .select('*')
        .eq('is_available', true)
        .order('name'); // Alphabetical order
      
      if (data) {
        // DATA MAPPING: Convert DB snake_case to Frontend camelCase
        const formattedData: StoreMenuItem[] = data.map((item: any) => ({
          id: item.id,
          name: item.name,
          description: item.description,
          price: item.price,
          category: item.category,
          image: item.image,
          // NEW FIELDS MAPPING
          salePrice: item.sale_price, 
          isBogo: item.is_bogo,       
        }));
        setMenuItems(formattedData);
      }
      setLoading(false);
    };

    fetchMenu();
  }, []);

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <main className="min-h-screen bg-background pt-8 pb-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        
        <BackButton label="Back to Base" />

        <div className="mb-12">
          <h1 className="text-5xl md:text-7xl font-display uppercase text-foreground mb-4">
            The <span className="text-heist-red">Inventory</span>
          </h1>
          <p className="text-foreground/60 text-lg max-w-2xl">
            Select your fuel for the operation. Stocks are limited. Choose wisely.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-20 animate-pulse text-heist-red font-mono tracking-widest">
            [ACCESSING SECURE VAULT...]
          </div>
        ) : (
          <>
            {/* CATEGORY FILTERS */}
            <div className="flex flex-wrap gap-4 mb-12">
              {['All', 'Coffee', 'Food', 'Dessert'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat as Category)}
                  className={`
                    px-6 py-2 rounded-full border text-sm font-bold uppercase tracking-wider transition-all duration-300
                    ${activeCategory === cat 
                      ? 'bg-heist-red border-heist-red text-white shadow-lg shadow-heist-red/20' 
                      : 'border-border-color text-foreground/60 hover:border-heist-red hover:text-heist-red bg-transparent'
                    }
                  `}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* THE GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredItems.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
            
            {filteredItems.length === 0 && (
              <div className="text-center py-12 text-foreground/40 font-mono">
                No assets found in this sector.
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}