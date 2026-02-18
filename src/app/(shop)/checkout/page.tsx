'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Phone, User, Truck, Store, Crosshair, Tag } from 'lucide-react';
import { useCartStore } from '@/features/cart/store/cartStore';
import { BackButton } from '@/components/ui/BackButton';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { heistToast } from '@/lib/toast';
import { supabase } from '@/lib/supabase/client';
import { validateCartPrices } from '@/features/cart/utils/validateCart'; 
import { SecurityBreachModal } from '@/components/modals/SecurityBreachModal';

export default function CheckoutPage() {
  const router = useRouter();
  
  // 1. Get Store Actions
  const { items, total, clearCart, setItems } = useCartStore();
  
  // Local State
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [isLoading, setIsLoading] = useState(false);
  const [deliveryFee, setDeliveryFee] = useState(150);
  const [formData, setFormData] = useState({ name: '', phone: '', instructions: '' });
  
  // Location State
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [addressStatus, setAddressStatus] = useState<string>('');
  
  // Modal State
  const [isBreachModalOpen, setIsBreachModalOpen] = useState(false);

  // Redirect if empty
  useEffect(() => {
    if (items.length === 0) router.push('/menu');
  }, [items, router]);

  const handleLocateMe = () => {
    setAddressStatus('Acquiring Satellite Lock...');
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setAddressStatus('Coordinates Locked.');
        setDeliveryFee(150); // Mock calculation
      }, () => {
        setAddressStatus('Signal Lost. Enter manually.');
      });
    }
  };

  // --- THE PAYMENT LOGIC ---
  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // 1. SECURITY CHECK
      const validation = await validateCartPrices(items);

      if (!validation.isValid) {
        setItems(validation.updatedItems); 
        heistToast.error("Protocol Mismatch: Prices have shifted.");
        setIsBreachModalOpen(true);
        setIsLoading(false);
        return; 
      }

      // 2. CALCULATE FINALS
      const validatedSubtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      const finalTotal = validatedSubtotal + (deliveryMethod === 'delivery' ? deliveryFee : 0);

      // 3. PREPARE KITCHEN INSTRUCTIONS (BOGO LOGIC)
      // If item is BOGO, kitchen needs to know to cook double.
      const kitchenItems = items.map(i => {
        const productionQty = i.isBogo ? i.quantity * 2 : i.quantity;
        const notes = i.isBogo ? "(PROMO: BOGO Applied)" : "";
        
        return { 
          name: i.name, 
          qty: i.quantity, // Billing Qty
          production_qty: productionQty, // Kitchen Qty
          notes: notes,
          price: i.price 
        };
      });

      const orderPayload = {
        customer_name: formData.name,
        customer_phone: formData.phone,
        location: deliveryMethod === 'pickup' ? 'HQ Pickup' : `Drop Zone: ${formData.instructions} (Lat: ${location?.lat || 0})`,
        items: kitchenItems, 
        total_amount: finalTotal,
        status: 'pending',
        payment_method: 'mpesa'
      };

      const { error } = await supabase.from('orders').insert([orderPayload]);

      if (error) throw error;

      heistToast.success("Payment Verified. Order Transmitted.");
      clearCart();
      router.push('/'); 

    } catch (error) {
      console.error(error);
      heistToast.error("Transaction Failed. Network jammed.");
    } finally {
      setIsLoading(false);
    }
  };

  // Display Total Calculation
  const displayTotal = total() + (deliveryMethod === 'delivery' ? deliveryFee : 0);

  return (
    <main className="min-h-screen bg-background pt-8 pb-24 px-4 sm:px-6 lg:px-8">
      
      <SecurityBreachModal 
        isOpen={isBreachModalOpen} 
        onClose={() => setIsBreachModalOpen(false)} 
      />

      <div className="max-w-7xl mx-auto">
        <BackButton label="Abort Checkout" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* LEFT: FORM */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-display uppercase text-foreground mb-2">
                Mission <span className="text-heist-red">Details</span>
              </h1>
              <p className="text-foreground/60">Secure the assets. Confirm your coordinates.</p>
            </div>

            {/* Delivery Toggle */}
            <div className="grid grid-cols-2 gap-4 p-1 bg-card-bg rounded-lg border border-border-color">
              <button
                onClick={() => { setDeliveryMethod('delivery'); setDeliveryFee(150); }}
                className={`flex items-center justify-center gap-2 py-3 rounded transition-all uppercase font-bold text-sm tracking-widest ${
                  deliveryMethod === 'delivery' 
                    ? 'bg-heist-red text-white shadow-lg' 
                    : 'text-foreground/50 hover:text-foreground'
                }`}
              >
                <Truck className="w-4 h-4" /> Drop Zone
              </button>
              <button
                onClick={() => { setDeliveryMethod('pickup'); setDeliveryFee(0); }}
                className={`flex items-center justify-center gap-2 py-3 rounded transition-all uppercase font-bold text-sm tracking-widest ${
                  deliveryMethod === 'pickup' 
                    ? 'bg-heist-red text-white shadow-lg' 
                    : 'text-foreground/50 hover:text-foreground'
                }`}
              >
                <Store className="w-4 h-4" /> HQ Pickup
              </button>
            </div>

            <form id="checkout-form" onSubmit={handlePayment} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input 
                  label="Codename (Name)" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  icon={<User className="w-4 h-4" />} 
                  required 
                />
                <Input 
                  label="Burner Phone" 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  icon={<Phone className="w-4 h-4" />} 
                  type="tel" 
                  required 
                />
              </div>

              {deliveryMethod === 'delivery' ? (
                <div className="space-y-4 p-6 bg-card-bg rounded border border-border-color border-dashed">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold uppercase tracking-widest text-foreground/50">Drop Zone</label>
                    <button type="button" onClick={handleLocateMe} className="text-xs text-heist-gold hover:underline flex items-center gap-1">
                      <Crosshair className="w-3 h-3" /> Auto-Detect
                    </button>
                  </div>
                  
                  <Input 
                    placeholder="Specific Instructions (e.g. Gate code)" 
                    value={formData.instructions}
                    onChange={e => setFormData({...formData, instructions: e.target.value})}
                  />
                  <p className="text-xs text-heist-red font-mono">{addressStatus}</p>
                </div>
              ) : (
                <div className="p-6 bg-card-bg rounded border border-border-color text-center space-y-2">
                  <Store className="w-8 h-8 text-heist-red mx-auto" />
                  <h3 className="font-display uppercase text-lg text-foreground">Pick up at HQ</h3>
                  <p className="text-sm text-foreground/50">Adlife Plaza, Kilimani.<br/>Use the rear entrance.</p>
                </div>
              )}
            </form>
          </div>

          {/* RIGHT: SUMMARY */}
          <div className="lg:pl-12">
            <div className="bg-card-bg p-8 rounded-xl border border-border-color sticky top-24">
              <h3 className="text-xl font-display uppercase mb-6 flex items-center gap-2 text-foreground">
                <span className="w-2 h-8 bg-heist-red rounded-sm"></span> The Ledger
              </h3>

              <div className="space-y-4 mb-8 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm py-2 border-b border-border-color/50 last:border-0">
                    <div className="flex flex-col">
                       <span className="text-foreground font-bold flex items-center gap-2">
                         {item.quantity}x {item.name}
                         {/* BOGO BADGE IN CART */}
                         {item.isBogo && (
                           <span className="text-[10px] bg-heist-gold text-black px-1.5 py-0.5 rounded font-bold uppercase flex items-center gap-1">
                             <Tag className="w-3 h-3" /> 2-for-1
                           </span>
                         )}
                       </span>
                       {item.isBogo && (
                         <span className="text-xs text-heist-gold/80 italic pl-6">
                           ➜ Kitchen preparing: {item.quantity * 2} items
                         </span>
                       )}
                    </div>
                    <span className="font-mono text-foreground/80">
                      {(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-border-color text-sm">
                <div className="flex justify-between text-foreground/50">
                  <span>Subtotal</span>
                  <span>KES {total().toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-foreground/50">
                  <span>Logistics</span>
                  <span>KES {deliveryMethod === 'delivery' ? deliveryFee : 0}</span>
                </div>
                <div className="flex justify-between items-center pt-4 text-xl font-bold text-foreground">
                  <span className="uppercase font-display tracking-wider">Total Required</span>
                  <span className="text-heist-gold">KES {displayTotal.toLocaleString()}</span>
                </div>
              </div>

              <Button type="submit" form="checkout-form" className="w-full mt-8" size="lg" isLoading={isLoading}>
                Initiate M-Pesa Transfer
              </Button>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}