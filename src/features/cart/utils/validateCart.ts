import { supabase } from '@/lib/supabase/client';
import { CartItem } from '../store/cartStore';

interface ValidationResult {
  isValid: boolean;
  updatedItems: CartItem[]; // Return corrected items if prices changed
  newTotal: number;
}

export async function validateCartPrices(cartItems: CartItem[]): Promise<ValidationResult> {
  const itemIds = cartItems.map(i => i.id);

  // 1. Fetch LATEST data from the Vault (Database)
  const { data: dbItems, error } = await supabase
    .from('menu_items')
    .select('id, price, sale_price, name, is_available') // Fetch availability too
    .in('id', itemIds);

  if (error || !dbItems) {
    throw new Error("Unable to verify asset prices.");
  }

  let isValid = true;
  let newTotal = 0;

  // 2. Compare Cart vs Database
  const updatedItems = cartItems.map(cartItem => {
    const dbItem = dbItems.find(i => i.id === cartItem.id);

    // If item was deleted or hidden by admin
    if (!dbItem || !dbItem.is_available) {
      isValid = false;
      return null; // Mark for removal
    }

    // Determine what the price SHOULD be right now
    const currentRealPrice = dbItem.sale_price || dbItem.price;

    // Check if the cart has an old/stale price
    if (cartItem.price !== currentRealPrice) {
      isValid = false; // Security Tripwire Triggered
      // Return the item with the NEW, CORRECT price
      return { ...cartItem, price: currentRealPrice };
    }

    newTotal += currentRealPrice * cartItem.quantity;
    return cartItem;
  }).filter(Boolean) as CartItem[]; // Remove nulls (deleted items)

  return { isValid, updatedItems, newTotal };
}