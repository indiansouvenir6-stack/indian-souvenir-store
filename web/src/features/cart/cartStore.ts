import { create } from "zustand";

export type CartItem = {
  productId: string;
  name: string;
  pricePaise: number;
  imageUrl: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  add: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  remove: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clear: () => void;

  totalQuantity: () => number;
  subtotalPaise: () => number;
};

const LS_KEY = "iss_cart_v1";

function load(): CartItem[] {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || "[]");
  } catch {
    return [];
  }
}

function save(items: CartItem[]) {
  localStorage.setItem(LS_KEY, JSON.stringify(items));
}

export const useCartStore = create<CartState>((set, get) => ({
  items: load(),

  add: (item, qty = 1) =>
    set((s) => {
      const existing = s.items.find((x) => x.productId === item.productId);
      const next = existing
        ? s.items.map((x) => (x.productId === item.productId ? { ...x, quantity: x.quantity + qty } : x))
        : [...s.items, { ...item, quantity: qty }];
      save(next);
      return { items: next };
    }),

  remove: (productId) =>
    set((s) => {
      const next = s.items.filter((x) => x.productId !== productId);
      save(next);
      return { items: next };
    }),

  setQty: (productId, qty) =>
    set((s) => {
      const next = s.items
        .map((x) => (x.productId === productId ? { ...x, quantity: qty } : x))
        .filter((x) => x.quantity > 0);
      save(next);
      return { items: next };
    }),

  clear: () =>
    set(() => {
      save([]);
      return { items: [] };
    }),

  totalQuantity: () => get().items.reduce((sum, it) => sum + it.quantity, 0),
  subtotalPaise: () => get().items.reduce((sum, it) => sum + it.pricePaise * it.quantity, 0)
}));
