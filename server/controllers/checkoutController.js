import Razorpay from "razorpay";

import { products } from "../data/products.js";

const razorpayKeyId = process.env.RAZORPAY_KEY_ID || "";
const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET || "";
const razorpay =
  razorpayKeyId && razorpayKeySecret
    ? new Razorpay({
        key_id: razorpayKeyId,
        key_secret: razorpayKeySecret
      })
    : null;

export async function createCheckoutSession(req, res) {
  const { items } = req.body ?? {};

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "items are required" });
  }

  if (!razorpay) {
    return res.status(500).json({ error: "Razorpay is not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET." });
  }

  const catalog = new Map(products.map((product) => [product.id, product]));

  let totalAmountPaise = 0;
  for (const item of items) {
    const quantity = Number(item.quantity);
    const product = catalog.get(item.productId);

    if (!product || !Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ error: "Invalid cart item" });
    }

    totalAmountPaise += Math.round(product.price * 100) * quantity;
  }

  try {
    const order = await razorpay.orders.create({
      amount: totalAmountPaise,
      currency: "INR",
      receipt: `souvenir_${Date.now()}`,
      notes: {
        userId: req.user?.id || "guest"
      }
    });

    return res.json({
      keyId: razorpayKeyId,
      amount: order.amount,
      currency: order.currency,
      orderId: order.id,
      name: "Indian Souvenir Store",
      description: "Purchase of Indian souvenirs",
      prefill: {
        name: req.user?.name || "",
        email: req.user?.email || ""
      },
      theme: {
        color: "#D9A441"
      }
    });
  } catch (error) {
    console.error("Razorpay order creation error:", error);
    return res.status(502).json({
      error: "Unable to start Razorpay checkout. Please verify Razorpay key configuration."
    });
  }
}
