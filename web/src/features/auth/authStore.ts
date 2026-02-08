import { create } from "zustand";

export type User = { id: string; email: string; name?: string | null };

type AuthState = {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;

  setSession: (user: User, accessToken: string, refreshToken: string) => void;
  setTokens: (accessToken: string, refreshToken: string) => void;
  logout: () => void;
};

const LS_KEY = "iss_auth_v1";

function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Pick<AuthState, "user" | "accessToken" | "refreshToken">;
  } catch {
    return null;
  }
}

function save(partial: Pick<AuthState, "user" | "accessToken" | "refreshToken">) {
  localStorage.setItem(LS_KEY, JSON.stringify(partial));
}

export const useAuthStore = create<AuthState>((set) => {
  const initial = load();

  return {
    user: initial?.user ?? null,
    accessToken: initial?.accessToken ?? null,
    refreshToken: initial?.refreshToken ?? null,

    setSession: (user, accessToken, refreshToken) =>
      set(() => {
        const next = { user, accessToken, refreshToken };
        save(next);
        return next;
      }),
    setTokens: (accessToken, refreshToken) =>
      set((s) => {
        const next = { user: s.user, accessToken, refreshToken };
        save(next);
        return { accessToken, refreshToken };
      }),
    logout: () =>
      set(() => {
        localStorage.removeItem(LS_KEY);
        return { user: null, accessToken: null, refreshToken: null };
      })
  };
});
