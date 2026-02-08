import type { Product } from "../features/types";
import { apiRequest } from "./api";

export async function getProducts(): Promise<Product[]> {
  const data = await apiRequest<{ products: Product[] }>("/products");
  return data.products;
}