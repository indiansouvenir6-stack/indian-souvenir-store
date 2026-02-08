import { useQuery } from "@tanstack/react-query";
import { api } from "../../lib/http";
import type { Product } from "./types";

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: () => api<{ products: Product[] }>("/products").then((r) => r.products)
  });
}

export function useProduct(id: string | undefined) {
  return useQuery({
    queryKey: ["product", id],
    enabled: !!id,
    queryFn: () => api<{ product: Product }>(`/products/${id}`).then((r) => r.product)
  });
}
