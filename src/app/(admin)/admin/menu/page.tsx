'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Plus, Pencil, Trash2, X, Save, Search, Tag, AlertCircle, Percent, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { heistToast } from '@/lib/toast';
import { supabase } from '@/lib/supabase/client'; // 1. Import Supabase
import { Category } from '@/features/menu/data';

// 2. Define the exact shape of our Frontend Item
interface AdminMenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  salePrice?: number;
  category: Category;
  image: string;
  isBogo: boolean;
}

export default function AdminMenuPage() {
  // STATE
  const [items, setItems] = useState<AdminMenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AdminMenuItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Form State
  const [formData, setFormData] = useState<Partial<AdminMenuItem>>({
    name: '',
    category: 'Coffee',
    price: 0,
    salePrice: undefined,
    description: '',
    image: '',
    isBogo: false,
  });

  // 3. FETCH DATA (READ)
  const fetchInventory = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('menu_items')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      heistToast.error("Failed to access vault inventory.");
      console.error(error);
    } else if (data) {
      // Map DB (snake_case) to Frontend (camelCase)
      const mappedItems: AdminMenuItem[] = data.map((item: any) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        price: item.price,
        salePrice: item.sale_price, // Mapping
        category: item.category,
        image: item.image,
        isBogo: item.is_bogo,       // Mapping
      }));
      setItems(mappedItems);
    }
    setIsLoading(false);
  };

  // Load on mount
  useEffect(() => {
    fetchInventory();
  }, []);

  // 4. OPEN MODAL
  const openModal = (item?: AdminMenuItem) => {
    if (item) {
      setEditingItem(item);
      setFormData(item);
    } else {
      setEditingItem(null);
      setFormData({
        name: '',
        category: 'Coffee',
        price: 0,
        salePrice: undefined,
        description: '',
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=2000',
        isBogo: false,
      });
    }
    setIsModalOpen(true);
  };

  // 5. SAVE DATA (CREATE / UPDATE)
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Validation
    if (formData.salePrice && formData.price && formData.salePrice >= formData.price) {
      heistToast.error("Logic Error: Sale price must be lower than original price.");
      setIsSaving(false);
      return;
    }

    // Prepare Payload for DB (Convert back to snake_case)
    const payload = {
      name: formData.name,
      description: formData.description,
      price: formData.price,
      sale_price: formData.salePrice || null,
      category: formData.category,
      image: formData.image,
      is_bogo: formData.isBogo,
    };

    if (editingItem) {
      // UPDATE
      const { error } = await supabase
        .from('menu_items')
        .update(payload)
        .eq('id', editingItem.id);

      if (error) {
        heistToast.error("Update failed. Asset locked.");
      } else {
        heistToast.success("Asset Protocol Updated.");
        fetchInventory(); // Refresh list
        setIsModalOpen(false);
      }
    } else {
      // CREATE
      const { error } = await supabase
        .from('menu_items')
        .insert([payload]);

      if (error) {
        heistToast.error("Creation failed. Database rejected payload.");
      } else {
        heistToast.success("New Asset Secured in Vault.");
        fetchInventory(); // Refresh list
        setIsModalOpen(false);
      }
    }
    setIsSaving(false);
  };

  // 6. DELETE DATA
  const handleDelete = async (id: string) => {
    if (confirm("CONFIRM BURN: This asset will be permanently deleted from the database.")) {
      const { error } = await supabase
        .from('menu_items')
        .delete()
        .eq('id', id);

      if (error) {
        heistToast.error("Burn failed. Asset persisted.");
      } else {
        setItems(items.filter(i => i.id !== id)); // Optimistic update
        heistToast.info("Asset Burned.");
      }
    }
  };

  // FILTER LOGIC
  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* HEADER & ACTIONS */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display uppercase text-foreground">Menu <span className="text-heist-red">Arsenal</span></h1>
          <p className="text-foreground/60 text-sm">Manage inventory, tactical pricing, and offers.</p>
        </div>
        <div className="flex gap-2">
            <Button onClick={fetchInventory} variant="outline" className="px-3" title="Refresh Vault">
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </Button>
            <Button onClick={() => openModal()} variant="primary" className="gap-2">
                <Plus className="w-4 h-4" /> Add New Asset
            </Button>
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/50 w-4 h-4" />
        <input 
          type="text" 
          placeholder="Search by name or category..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-card-bg border border-border-color rounded px-10 py-3 text-foreground focus:outline-none focus:border-heist-red transition-all shadow-sm placeholder:text-foreground/40"
        />
      </div>

      {/* INVENTORY TABLE */}
      <div className="bg-card-bg border border-border-color rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-foreground/70">
            <thead className="bg-foreground/5 text-foreground uppercase text-xs font-bold tracking-wider">
              <tr>
                <th className="px-6 py-4">Asset Preview</th>
                <th className="px-6 py-4">Details</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Valuation (Price)</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-color">
              {isLoading ? (
                  // Loading Skeleton
                  [...Array(3)].map((_, i) => (
                      <tr key={i} className="animate-pulse">
                          <td className="px-6 py-4"><div className="w-16 h-16 bg-foreground/5 rounded"></div></td>
                          <td className="px-6 py-4"><div className="h-4 w-32 bg-foreground/5 rounded mb-2"></div><div className="h-3 w-48 bg-foreground/5 rounded"></div></td>
                          <td className="px-6 py-4"><div className="h-6 w-16 bg-foreground/5 rounded"></div></td>
                          <td className="px-6 py-4"><div className="h-4 w-12 bg-foreground/5 rounded"></div></td>
                          <td className="px-6 py-4"></td>
                      </tr>
                  ))
              ) : filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-foreground/5 transition-colors group">
                  {/* Image */}
                  <td className="px-6 py-4">
                    <div className="relative w-16 h-16 rounded overflow-hidden border border-border-color shadow-sm">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                      {item.salePrice && (
                        <div className="absolute top-0 right-0 bg-heist-red text-white text-[10px] font-bold px-1.5 py-0.5 rounded-bl">
                          SALE
                        </div>
                      )}
                    </div>
                  </td>
                  
                  {/* Name & Desc */}
                  <td className="px-6 py-4">
                    <div className="font-bold text-foreground text-base mb-1 flex flex-wrap items-center gap-2">
                      {item.name}
                      {item.isBogo && (
                         <span className="text-[10px] bg-heist-gold/10 text-heist-gold border border-heist-gold/20 px-1.5 py-0.5 rounded uppercase font-bold tracking-wide flex items-center gap-1">
                           <Tag className="w-3 h-3" /> BOGO Free
                         </span>
                      )}
                    </div>
                    <div className="text-xs text-foreground/50 line-clamp-1 max-w-[200px]">{item.description}</div>
                  </td>

                  {/* Category */}
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-foreground/5 text-foreground/70 border border-border-color">
                      {item.category}
                    </span>
                  </td>

                  {/* Price */}
                  <td className="px-6 py-4 font-mono">
                    {item.salePrice ? (
                      <div className="flex flex-col">
                        <span className="text-heist-red font-bold">KES {item.salePrice}</span>
                        <span className="text-foreground/40 line-through text-xs">KES {item.price}</span>
                      </div>
                    ) : (
                      <span className="text-heist-gold font-bold">KES {item.price}</span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => openModal(item)}
                        className="p-2 hover:bg-blue-500/10 hover:text-blue-500 rounded transition-colors"
                        title="Edit Protocol"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(item.id)}
                        className="p-2 hover:bg-red-500/10 hover:text-red-500 rounded transition-colors"
                        title="Burn Asset"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {!isLoading && filteredItems.length === 0 && (
            <div className="p-12 text-center text-foreground/50 flex flex-col items-center gap-2">
              <AlertCircle className="w-8 h-8 opacity-50" />
              <p>No assets found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* 4. CREATE/EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-card-bg border border-border-color w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden animate-slide-up">
            
            <div className="px-6 py-4 border-b border-border-color flex justify-between items-center bg-foreground/5">
              <h2 className="text-xl font-display uppercase text-foreground">
                {editingItem ? 'Edit Asset Protocol' : 'New Asset Protocol'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-foreground/50 hover:text-heist-red transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input 
                  label="Asset Name" 
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value})} 
                  required 
                />
                
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground/50">Category</label>
                  <select 
                    className="w-full bg-background border border-border-color rounded px-4 py-3 text-foreground focus:border-heist-red focus:outline-none transition-colors appearance-none"
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value as Category})}
                  >
                    <option value="Coffee">Coffee</option>
                    <option value="Food">Food</option>
                    <option value="Dessert">Dessert</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input 
                  label="Regular Price (KES)" 
                  type="number" 
                  value={formData.price} 
                  onChange={e => setFormData({...formData, price: Number(e.target.value)})} 
                  required 
                />

                <Input 
                  label="Sale Price (Optional)" 
                  type="number" 
                  value={formData.salePrice || ''} 
                  onChange={e => setFormData({...formData, salePrice: e.target.value ? Number(e.target.value) : undefined})} 
                  icon={<Percent className="w-3 h-3 text-heist-red" />}
                />
                
                <div className="flex flex-col justify-center space-y-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-foreground/50">Offers</label>
                   <div 
                    onClick={() => setFormData({...formData, isBogo: !formData.isBogo})}
                    className={`
                      h-12 rounded border flex items-center px-4 cursor-pointer transition-all
                      ${formData.isBogo 
                        ? 'bg-heist-gold/10 border-heist-gold text-heist-gold' 
                        : 'bg-background border-border-color text-foreground/50 hover:border-foreground/30'}
                    `}
                  >
                    <div className="flex items-center gap-2 font-bold text-sm uppercase">
                      <Tag className={`w-4 h-4 ${formData.isBogo ? 'fill-current' : ''}`} /> 
                      {formData.isBogo ? "BOGO Active" : "No Offer"}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-foreground/50">Description</label>
                <textarea 
                  className="w-full bg-background border border-border-color rounded px-4 py-3 text-foreground focus:border-heist-red focus:outline-none min-h-[100px] transition-colors"
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  required
                />
              </div>

              <Input 
                 label="Image URL" 
                 value={formData.image} 
                 onChange={e => setFormData({...formData, image: e.target.value})} 
                 placeholder="https://..."
              />

              <div className="flex justify-end gap-3 pt-4 border-t border-border-color mt-4">
                <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                <Button type="submit" variant="primary" className="gap-2" isLoading={isSaving}>
                  <Save className="w-4 h-4" /> Secure Asset
                </Button>
              </div>
            </form>

          </div>
        </div>
      )}
    </div>
  );
}