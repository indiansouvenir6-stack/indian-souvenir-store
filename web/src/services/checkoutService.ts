import type { CartItem } from "../features/types";
import { apiRequest } from "./api";

export type RazorpayOrderResponse = {
  keyId: string;
  amount: number;
  currency: string;
  orderId: string;
  name: string;
  description: string;
  prefill: {
    name?: string;
    email?: string;
  };
  theme: {
    color: string;
  };
};

export async function createCheckoutSession(items: CartItem[]) {
  return apiRequest<RazorpayOrderResponse>("/checkout/session", {
    method: "POST",
    body: JSON.stringify({
      items: items.map((item) => ({ productId: item.id, quantity: item.quantity }))
    })
  });
}
