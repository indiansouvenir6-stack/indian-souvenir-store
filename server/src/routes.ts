import { Router } from "express";
import { z } from "zod";
import { prisma } from "./db.js";
import { hashPassword, verifyPassword, signAccessToken, signRefreshToken, storeRefreshToken, verifyRefreshToken, isRefreshTokenActive, revokeRefreshToken } from "./auth.js";
import { requireAuth, type AuthedRequest } from "./middleware.js";
import { createCheckoutSession } from "./stripe.js";

export const apiRouter = Router();

// ---- Auth ----
apiRouter.post("/auth/register", async (req, res) => {
  const body = z.object({
    email: z.string().email(),
    password: z.string().min(8),
    name: z.string().min(2).max(50).optional()
  }).safeParse(req.body);

  if (!body.success) return res.status(400).json({ error: body.error.flatten() });

  const { email, password, name } = body.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return res.status(409).json({ error: "Email already registered" });

  const passwordHash = await hashPassword(password);
  const user = await prisma.user.create({ data: { email, passwordHash, name } });

  const claims = { sub: user.id, email: user.email };
  const accessToken = signAccessToken(claims);
  const refreshToken = signRefreshToken(claims);
  await storeRefreshToken(user.id, refreshToken);

  res.json({ user: { id: user.id, email: user.email, name: user.name }, accessToken, refreshToken });
});

apiRouter.post("/auth/login", async (req, res) => {
  const body = z.object({
    email: z.string().email(),
    password: z.string().min(1)
  }).safeParse(req.body);

  if (!body.success) return res.status(400).json({ error: body.error.flatten() });

  const { email, password } = body.data;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const ok = await verifyPassword(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });

  const claims = { sub: user.id, email: user.email };
  const accessToken = signAccessToken(claims);
  const refreshToken = signRefreshToken(claims);
  await storeRefreshToken(user.id, refreshToken);

  res.json({ user: { id: user.id, email: user.email, name: user.name }, accessToken, refreshToken });
});

apiRouter.post("/auth/refresh", async (req, res) => {
  const body = z.object({ refreshToken: z.string().min(10) }).safeParse(req.body);
  if (!body.success) return res.status(400).json({ error: body.error.flatten() });

  const { refreshToken } = body.data;

  try {
    const claims = verifyRefreshToken(refreshToken);
    const active = await isRefreshTokenActive(refreshToken);
    if (!active) return res.status(401).json({ error: "Refresh token revoked" });

    // Rotate refresh token (recommended)
    await revokeRefreshToken(refreshToken);

    const newClaims = { sub: claims.sub, email: claims.email };
    const accessToken = signAccessToken(newClaims);
    const newRefreshToken = signRefreshToken(newClaims);
    await storeRefreshToken(claims.sub, newRefreshToken);

    res.json({ accessToken, refreshToken: newRefreshToken });
  } catch {
    return res.status(401).json({ error: "Invalid refresh token" });
  }
});

apiRouter.post("/auth/logout", async (req, res) => {
  const body = z.object({ refreshToken: z.string().min(10) }).safeParse(req.body);
  if (!body.success) return res.status(400).json({ error: body.error.flatten() });

  await revokeRefreshToken(body.data.refreshToken);
  res.json({ ok: true });
});

apiRouter.get("/auth/me", requireAuth, async (req: AuthedRequest, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user!.id }, select: { id: true, email: true, name: true } });
  res.json({ user });
});

// ---- Products ----
apiRouter.get("/products", async (_req, res) => {
  const products = await prisma.product.findMany({ where: { isActive: true }, orderBy: { createdAt: "desc" } });
  res.json({ products });
});

apiRouter.get("/products/:id", async (req, res) => {
  const product = await prisma.product.findUnique({ where: { id: req.params.id } });
  if (!product || !product.isActive) return res.status(404).json({ error: "Not found" });
  res.json({ product });
});

// ---- Orders ----
apiRouter.get("/orders", requireAuth, async (req: AuthedRequest, res) => {
  const orders = await prisma.order.findMany({
    where: { userId: req.user!.id },
    orderBy: { createdAt: "desc" },
    include: { items: true }
  });
  res.json({ orders });
});

// Create Stripe Checkout session (and a pending order)
apiRouter.post("/checkout/session", requireAuth, async (req: AuthedRequest, res) => {
  const body = z.object({
    items: z.array(z.object({
      productId: z.string(),
      quantity: z.number().int().min(1).max(99)
    })).min(1)
  }).safeParse(req.body);

  if (!body.success) return res.status(400).json({ error: body.error.flatten() });

  // Load products, compute totals
  const ids = body.data.items.map(i => i.productId);
  const products = await prisma.product.findMany({ where: { id: { in: ids }, isActive: true } });
  const byId = new Map(products.map(p => [p.id, p]));

  const orderItems = body.data.items.map(i => {
    const p = byId.get(i.productId);
    if (!p) throw new Error("Invalid product");
    return {
      productId: p.id,
      name: p.name,
      unitPaise: p.pricePaise,
      quantity: i.quantity,
      imageUrl: p.imageUrl
    };
  });

  const totalPaise = orderItems.reduce((sum, it) => sum + it.unitPaise * it.quantity, 0);

  const order = await prisma.order.create({
    data: {
      userId: req.user!.id,
      currency: "inr",
      totalPaise,
      status: "pending",
      items: { create: orderItems }
    },
    include: { items: true }
  });

  const session = await createCheckoutSession({
    orderId: order.id,
    userId: req.user!.id,
    email: req.user!.email,
    currency: "inr",
    items: order.items.map(it => ({
      name: it.name,
      unitAmount: it.unitPaise,
      quantity: it.quantity,
      imageUrl: it.imageUrl
    }))
  });

  await prisma.order.update({ where: { id: order.id }, data: { stripeSessionId: session.id } });

  res.json({ url: session.url, orderId: order.id });
});
