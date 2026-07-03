import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  selectedColor?: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string, selectedColor?: string) => void;
  updateQuantity: (id: string, quantity: number, selectedColor?: string) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (newItem) => set((state) => {
        const existingItemIndex = state.items.findIndex(
          (item) => item.id === newItem.id && item.selectedColor === newItem.selectedColor
        );

        if (existingItemIndex >= 0) {
          // If item already exists in cart, update quantity
          const updatedItems = [...state.items];
          updatedItems[existingItemIndex].quantity += newItem.quantity;
          return { items: updatedItems };
        } else {
          // Add new item
          return { items: [...state.items, newItem] };
        }
      }),
      
      removeItem: (id, selectedColor) => set((state) => ({
        items: state.items.filter(
          (item) => !(item.id === id && item.selectedColor === selectedColor)
        ),
      })),
      
      updateQuantity: (id, quantity, selectedColor) => set((state) => ({
        items: state.items.map((item) => {
          if (item.id === id && item.selectedColor === selectedColor) {
            return { ...item, quantity: Math.max(1, quantity) };
          }
          return item;
        }),
      })),
      
      clearCart: () => set({ items: [] }),
      
      getTotalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),
      
      getTotalPrice: () => get().items.reduce((total, item) => total + (item.price * item.quantity), 0),
    }),
    {
      name: 'shopping-cart',
    }
  )
);
