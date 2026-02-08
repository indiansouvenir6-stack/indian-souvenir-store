import Stripe from "stripe";
import { env } from "./env.js";

const stripe = new Stripe(env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-06-20"
});

type CreateSessionArgs = {
  orderId: string;
  userId: string;
  email: string;
  currency: string;
  items: Array<{ name: string; unitAmount: number; quantity: number; imageUrl: string }>;
};

export async function createCheckoutSession(args: CreateSessionArgs) {
  // Stripe Checkout product_data images require absolute URLs. For local dev, we skip images.
  // You can configure WEB_BASE_URL to a public URL and use absolute images if desired.
  const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = args.items.map((it) => ({
    quantity: it.quantity,
    price_data: {
      currency: args.currency,
      unit_amount: it.unitAmount,
      product_data: {
        name: it.name
      }
    }
  }));

  const success_url = `${env.WEB_BASE_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`;
  const cancel_url = `${env.WEB_BASE_URL}/cart?canceled=1`;

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    customer_email: args.email,
    line_items,
    success_url,
    cancel_url,
    metadata: {
      orderId: args.orderId,
      userId: args.userId
    }
  });

  return session;
}

export function getStripe() {
  return stripe;
}
