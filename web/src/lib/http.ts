import { API_BASE_URL } from "./config";
import { useAuthStore } from "../features/auth/authStore";

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

export async function api<T>(path: string, method: HttpMethod = "GET", body?: unknown): Promise<T> {
  const token = useAuthStore.getState().accessToken;

  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      "content-type": "application/json",
      ...(token ? { authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });

  if (res.status === 401) {
    // try refresh once
    const refreshed = await tryRefresh();
    if (refreshed) return api<T>(path, method, body);
  }

  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      const j = await res.json();
      msg = j?.error ? (typeof j.error === "string" ? j.error : JSON.stringify(j.error)) : msg;
    } catch {}
    throw new Error(msg);
  }

  return (await res.json()) as T;
}

async function tryRefresh(): Promise<boolean> {
  const { refreshToken, setTokens, logout } = useAuthStore.getState();
  if (!refreshToken) return false;

  try {
    const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ refreshToken })
    });

    if (!res.ok) throw new Error("refresh failed");
    const data = await res.json();
    setTokens(data.accessToken, data.refreshToken);
    return true;
  } catch {
    logout();
    return false;
  }
}
