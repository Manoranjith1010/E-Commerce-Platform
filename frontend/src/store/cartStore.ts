import { create } from "zustand";
import type { Product } from "@/lib/api";

export type CartItem = { product: Product; quantity: number };

type CartState = {
  items: CartItem[];
  add: (product: Product) => void;
  remove: (productId: string) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>((set) => ({
  items: [],
  add: (product) => set((state) => {
    const existing = state.items.find((item) => item.product.id === product.id);
    if (existing) return { items: state.items.map((item) => item.product.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) } : item) };
    return { items: [...state.items, { product, quantity: 1 }] };
  }),
  remove: (productId) => set((state) => ({ items: state.items.filter((item) => item.product.id !== productId) })),
  clear: () => set({ items: [] }),
}));
