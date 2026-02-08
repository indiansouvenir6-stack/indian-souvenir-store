import { useAppStore } from "../features/store";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080/api";

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = useAppStore.getState().authToken;
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {})
    }
  });

  const json = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = typeof json?.error === "string" ? json.error : "Request failed";
    throw new Error(error);
  }

  return json as T;
}