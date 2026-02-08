import { create } from "zustand";

import type { CartItem, Product, ThemeMode, User } from "./types";

type AppState = {
  theme: ThemeMode;
  cart: CartItem[];
  wishlist: string[];
  authToken: string | null;
  user: User | null;
  setTheme: (theme: ThemeMode) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
};

const STORAGE_KEY = "indian_souvenir_app_state";

type PersistedState = Pick<AppState, "theme" | "cart" | "wishlist" | "authToken" | "user">;

const defaultState: PersistedState = {
  theme: "dark-minimal",
  cart: [],
  wishlist: [],
  authToken: null,
  user: null
};

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as PersistedState;
    return { ...defaultState, ...parsed };
  } catch {
    return defaultState;
  }
}

function saveState(state: PersistedState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const initialState = loadState();

export const useAppStore = create<AppState>((set, get) => ({
  ...initialState,

  setTheme: (theme) => {
    set({ theme });
    saveState({ ...pickPersisted(get()), theme });
  },

  addToCart: (product) => {
    const cart = [...get().cart];
    const item = cart.find((entry) => entry.id === product.id);
    if (item) {
      item.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    set({ cart });
    saveState({ ...pickPersisted(get()), cart });
  },

  removeFromCart: (productId) => {
    const cart = get().cart.filter((item) => item.id !== productId);
    set({ cart });
    saveState({ ...pickPersisted(get()), cart });
  },

  updateQuantity: (productId, quantity) => {
    const normalized = Math.max(1, quantity);
    const cart = get().cart.map((item) =>
      item.id === productId ? { ...item, quantity: normalized } : item
    );
    set({ cart });
    saveState({ ...pickPersisted(get()), cart });
  },

  clearCart: () => {
    set({ cart: [] });
    saveState({ ...pickPersisted(get()), cart: [] });
  },

  toggleWishlist: (productId) => {
    const exists = get().wishlist.includes(productId);
    const wishlist = exists
      ? get().wishlist.filter((id) => id !== productId)
      : [...get().wishlist, productId];

    set({ wishlist });
    saveState({ ...pickPersisted(get()), wishlist });
  },

  setAuth: (user, authToken) => {
    set({ user, authToken });
    saveState({ ...pickPersisted(get()), user, authToken });
  },

  logout: () => {
    set({ user: null, authToken: null });
    saveState({ ...pickPersisted(get()), user: null, authToken: null });
  }
}));

function pickPersisted(state: AppState): PersistedState {
  return {
    theme: state.theme,
    cart: state.cart,
    wishlist: state.wishlist,
    authToken: state.authToken,
    user: state.user
  };
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function cartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}