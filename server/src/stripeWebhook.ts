import { Router } from "express";
import express from "express";
import { getStripe } from "./stripe.js";
import { env } from "./env.js";
import { prisma } from "./db.js";

export const stripeWebhookRouter = Router();

// Stripe needs the raw body to verify signatures.
// This middleware will populate req.body as a Buffer.
stripeWebhookRouter.use(express.raw({ type: "application/json" }));

stripeWebhookRouter.post("/", async (req, res) => {
  const stripe = getStripe();
  const sig = req.headers["stripe-signature"];

  let event: any;

  if (env.STRIPE_WEBHOOK_SECRET) {
    if (!sig || typeof sig !== "string") {
      return res.status(400).send("Missing Stripe signature header");
    }
    try {
      event = stripe.webhooks.constructEvent(req.body, sig, env.STRIPE_WEBHOOK_SECRET);
    } catch (err: any) {
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }
  } else {
    // Local dev fallback (NOT for production): accept unverified JSON
    try {
      event = JSON.parse((req.body as Buffer).toString("utf-8"));
    } catch {
      event = null;
    }
  }

  try {
    await handleEvent(event);
    res.json({ received: true, verified: !!env.STRIPE_WEBHOOK_SECRET });
  } catch (err: any) {
    res.status(500).json({ error: err.message ?? "Webhook handling error" });
  }
});

async function handleEvent(event: any) {
  if (!event?.type) return;

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object;
      const orderId = session?.metadata?.orderId;
      if (!orderId) return;

      await prisma.order.update({
        where: { id: orderId },
        data: { status: "paid" }
      });
      return;
    }
    case "checkout.session.expired": {
      const session = event.data.object;
      const orderId = session?.metadata?.orderId;
      if (!orderId) return;

      await prisma.order.update({
        where: { id: orderId },
        data: { status: "canceled" }
      });
      return;
    }
    default:
      return;
  }
}
