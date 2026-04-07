import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  basePrice: number;
  totalPrice: number;
  quantity: number;
  options: {
    breadType: string;
    additions: string[];
  };
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      addItem: (item) => {
        const currentItems = get().items;
        set({
          items: [...currentItems, item],
          total: get().total + item.totalPrice
        });
      },
      removeItem: (id) => {
        const item = get().items.find(i => i.id === id);
        if (!item) return;
        set({
          items: get().items.filter((i) => i.id !== id),
          total: get().total - item.totalPrice
        });
      },
      updateQuantity: (id, quantity) => {
        // Simple implementation for now
        const items = get().items.map((item) => {
          if (item.id === id) {
             const diff = (quantity - item.quantity) * (item.totalPrice / item.quantity);
             return { ...item, quantity, totalPrice: (item.totalPrice / item.quantity) * quantity };
          }
          return item;
        });
        const newTotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
        set({ items, total: newTotal });
      },
      clearCart: () => set({ items: [], total: 0 }),
    }),
    {
      name: 'baraka-cart',
    }
  )
);
