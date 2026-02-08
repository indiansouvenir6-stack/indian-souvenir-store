import { PropsWithChildren, useEffect } from "react";
import { api } from "../../lib/http";
import { useAuthStore } from "./authStore";

export function AuthBootstrap({ children }: PropsWithChildren) {
  const accessToken = useAuthStore((s) => s.accessToken);
  const user = useAuthStore((s) => s.user);
  const setSession = useAuthStore((s) => s.setSession);
  const setTokens = useAuthStore((s) => s.setTokens);
  const refreshToken = useAuthStore((s) => s.refreshToken);

  useEffect(() => {
    let cancelled = false;

    async function loadMe() {
      if (!accessToken && refreshToken) {
        // Attempt refresh to recover session
        try {
          const r = await fetch(`${import.meta.env.VITE_API_BASE_URL}/auth/refresh`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ refreshToken })
          });
          if (r.ok) {
            const data = await r.json();
            setTokens(data.accessToken, data.refreshToken);
          }
        } catch {}
      }

      if (!useAuthStore.getState().accessToken) return;

      try {
        const me = await api<{ user: any }>("/auth/me");
        if (!cancelled && me.user) {
          setSession(me.user, useAuthStore.getState().accessToken!, useAuthStore.getState().refreshToken!);
        }
      } catch {
        // ignore: api() will logout if refresh fails
      }
    }

    if (!user) loadMe();

    return () => {
      cancelled = true;
    };
  }, [accessToken, refreshToken, setSession, setTokens, user]);

  return children;
}
