export type Category = 'All' | 'Coffee' | 'Food' | 'Dessert';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  isBogo?: boolean;        // Replaces isTerrificTuesday
  salePrice?: number;      // For strike-through pricing
  isTerrificTuesday?: boolean; // Made optional for legacy support
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'The Professor’s Latte',
    description: 'A calculated blend of Arabica and steamed milk. Precise and smooth.',
    price: 350,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=2000&auto=format&fit=crop',
    isTerrificTuesday: false,
  },
  {
    id: '2',
    name: 'Tokyo’s Spicy Burger',
    description: 'Impulsive and fiery. Beef patty, jalapeños, and secret heist sauce.',
    price: 950,
    category: 'Food',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2000&auto=format&fit=crop',
    isTerrificTuesday: true, // This one triggers the deal!
  },
  {
    id: '3',
    name: 'Berlin’s Cheesecake',
    description: 'Rich, classy, and indulgent. A dessert worth sacrificing for.',
    price: 550,
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1524351199678-941a58a3dfcd?q=80&w=2000&auto=format&fit=crop',
    isTerrificTuesday: false,
  },
  {
    id: '4',
    name: 'Nairobi Java',
    description: 'Strong local blend. Keeps you awake for the long nights.',
    price: 300,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2000&auto=format&fit=crop',
    isTerrificTuesday: false,
  },
];