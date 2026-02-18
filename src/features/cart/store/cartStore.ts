import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MenuItem } from '@/features/menu/data';

// --- INTERFACES ---

export interface CartItem extends MenuItem {
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean; 
  cartTotal: number; // Internal reactive total for performance
  
  // ACTIONS
  addItem: (item: MenuItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, delta: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  setItems: (items: CartItem[]) => void; 
  
  // COMPATIBILITY
  total: () => number; // Kept as a function so your CheckoutPage doesn't break
  
  // INTERNAL HELPER (Now typed correctly)
  _updateCart: (newItems: CartItem[], newIsOpen?: boolean) => void;
}

// --- HELPER FUNCTION ---

const calculateTotal = (items: CartItem[]): number => {
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
};

// --- STORE IMPLEMENTATION ---

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      cartTotal: 0, 

      // 1. Internal helper to keep state consistent
      _updateCart: (newItems: CartItem[], newIsOpen?: boolean) => {
        set((state) => ({
          items: newItems,
          cartTotal: calculateTotal(newItems),
          isOpen: newIsOpen !== undefined ? newIsOpen : state.isOpen,
        }));
      },

      addItem: (item) => {
        const currentItems = get().items;
        const existingItem = currentItems.find((i) => i.id === item.id);
        let newItems: CartItem[];

        if (existingItem) {
          // If item exists, increase quantity
          newItems = currentItems.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          );
        } else {
          // Add new item
          newItems = [...currentItems, { ...item, quantity: 1 }];
        }
        
        get()._updateCart(newItems, true); // Open cart on add
      },

      removeItem: (itemId) => {
        const newItems = get().items.filter((i) => i.id !== itemId);
        get()._updateCart(newItems);
      },

      updateQuantity: (itemId, delta) => {
        const currentItems = get().items;
        const targetItem = currentItems.find((i) => i.id === itemId);

        if (!targetItem) return;

        if (targetItem.quantity + delta <= 0) {
          get().removeItem(itemId);
        } else {
          const newItems = currentItems.map((i) =>
            i.id === itemId ? { ...i, quantity: i.quantity + delta } : i
          );
          get()._updateCart(newItems);
        }
      },

      clearCart: () => get()._updateCart([]),

      toggleCart: () => set({ isOpen: !get().isOpen }),
      
      // 2. Explicit Setter (Used by Security Check)
      setItems: (newItems) => {
        get()._updateCart(newItems); 
      },

      // 3. Total Function (Returns cached value for speed)
      total: () => {
        return get().cartTotal;
      }
      
    }),
    {
      name: 'coffee-heist-loot', 
    }
  )
);