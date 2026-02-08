import { products } from "../data/products.js";

export function getProducts(_req, res) {
  return res.json({ products });
}